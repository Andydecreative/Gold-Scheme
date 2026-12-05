"""Applies migrations/0001 to an in-memory SQLite DB and exercises the financial integrity rules.
Run: python3 tests/migration_check.py"""
import sqlite3, pathlib, sys
db = sqlite3.connect(":memory:"); db.execute("PRAGMA foreign_keys=ON")
db.executescript(pathlib.Path(__file__).parent.parent.joinpath("migrations/0001_initial_schema.sql").read_text())
ok = fail = 0
def run(sql, *a): return db.execute(sql, a)
def expect_ok(name, sql, *a):
    global ok, fail
    try: run(sql, *a); ok += 1; print("PASS", name)
    except Exception as e: fail += 1; print("FAIL", name, "->", e)
def expect_err(name, sql, *a):
    global ok, fail
    try: run(sql, *a); fail += 1; print("FAIL (should be rejected)", name)
    except sqlite3.IntegrityError as e: ok += 1; print("PASS rejected:", name, "|", str(e)[:70])

# fixtures (dummy data)
for uid, role, mob, em in [("owner","OWNER","+919000000001","o@example.test"),("admin","ADMIN","+919000000002","a@example.test"),
                           ("staff","STAFF","+919000000003","s@example.test"),("cust","CUSTOMER","+919000000004",None)]:
    run("INSERT INTO users(id,role,mobile_e164,email) VALUES(?,?,?,?)", uid, role, mob, em)
expect_err("bad mobile format", "INSERT INTO users(id,role,mobile_e164) VALUES('x','CUSTOMER','+911234567890')")
expect_err("staff needs email", "INSERT INTO users(id,role,mobile_e164) VALUES('x','STAFF','+919000000009')")
run("INSERT INTO schemes(id,code,scheme_type,gold_purity,created_by) VALUES('s1','FIX22','FIXED_MONTHLY','22K','admin')")
run("INSERT INTO scheme_versions(id,scheme_id,version_number,name,duration_months,fixed_instalment_paise,payment_frequency,terms_markdown,terms_sha256,created_by) VALUES('v1','s1',1,'Dummy',11,500000,'MONTHLY','t','h','admin')")
expect_err("enrol on DRAFT version", "INSERT INTO scheme_enrolments(id,enrolment_code,customer_user_id,scheme_id,scheme_version_id,start_date,maturity_date,terms_accepted_at,terms_accepted_sha256) VALUES('e0','E0','cust','s1','v1','2026-01-01','2026-12-01','2026-01-01','h')")
expect_ok("publish version", "UPDATE scheme_versions SET status='PUBLISHED',published_by='admin',published_at='2026-01-01' WHERE id='v1'")
expect_err("edit published version", "UPDATE scheme_versions SET duration_months=12 WHERE id='v1'")
expect_ok("enrol on PUBLISHED", "INSERT INTO scheme_enrolments(id,enrolment_code,customer_user_id,scheme_id,scheme_version_id,start_date,maturity_date,terms_accepted_at,terms_accepted_sha256) VALUES('e1','E1','cust','s1','v1','2026-01-01','2026-12-01','2026-01-01','h')")
expect_err("change enrolment version", "UPDATE scheme_enrolments SET scheme_version_id='v2' WHERE id='e1'")

# rates
expect_ok("rate proposed", "INSERT INTO gold_rates(id,purity,price_per_gram_paise,effective_from,created_by) VALUES('r1','22K',1000000,'2026-01-01T00:00:00.000Z','admin')")
expect_err("self-approval of rate", "UPDATE gold_rates SET approval_status='APPROVED',approved_by='admin',approved_at='x' WHERE id='r1'")
expect_ok("rate approved by owner", "UPDATE gold_rates SET approval_status='APPROVED',approved_by='owner',approved_at='2026-01-01' WHERE id='r1'")
expect_err("edit approved rate price", "UPDATE gold_rates SET price_per_gram_paise=1 WHERE id='r1'")
expect_err("delete rate", "DELETE FROM gold_rates WHERE id='r1'")

# offline payment flow
expect_ok("offline payment recorded", "INSERT INTO payments(id,payment_ref,customer_user_id,enrolment_id,amount_paise,channel,method,status,offline_reference,recorded_by_user_id,idempotency_key) VALUES('p1','PAY1','cust','e1',500000,'OFFLINE','CASH','PENDING','RCPT-1','staff','k1')")
expect_err("credit before payment successful", "INSERT INTO gold_ledger(id,customer_user_id,enrolment_id,payment_id,entry_type,gold_purity,gold_micrograms,contribution_amount_paise,rate_id,rate_per_gram_paise,rate_effective_at,description) VALUES('l1','cust','e1','p1','GOLD_CREDIT','22K',500000,500000,'r1',1000000,'2026-01-01T00:00:00.000Z','x')")
expect_err("maker approves own payment", "INSERT INTO payment_approvals(id,payment_id,decision,decided_by) VALUES('a1','p1','APPROVED','staff')")
expect_err("reject without reason", "INSERT INTO payment_approvals(id,payment_id,decision,decided_by) VALUES('a1','p1','REJECTED','admin')")
expect_ok("admin approves", "INSERT INTO payment_approvals(id,payment_id,decision,decided_by) VALUES('a1','p1','APPROVED','admin')")
expect_err("SUCCESSFUL without locked rate", "UPDATE payments SET status='SUCCESSFUL' WHERE id='p1'")
expect_ok("SUCCESSFUL with locked rate", "UPDATE payments SET status='SUCCESSFUL',locked_rate_id='r1',rate_locked_at='2026-01-02',confirmed_at='2026-01-02' WHERE id='p1'")
expect_err("change locked rate", "UPDATE payments SET locked_rate_id='r9' WHERE id='p1'")
expect_err("change payment amount", "UPDATE payments SET amount_paise=1 WHERE id='p1'")

CREDIT = "INSERT INTO gold_ledger(id,customer_user_id,enrolment_id,payment_id,entry_type,gold_purity,gold_micrograms,contribution_amount_paise,rate_id,rate_per_gram_paise,rate_effective_at,description) VALUES(?,'cust','e1','p1','GOLD_CREDIT','22K',?,500000,'r1',1000000,'2026-01-01T00:00:00.000Z','x')"
expect_err("wrong gold quantity (rounding rule)", CREDIT, "l1", 500001)
expect_ok("correct credit: 5000 INR @ 10000/g = 0.5 g", CREDIT, "l1", 500000)
expect_err("double credit same payment", CREDIT, "l2", 500000)
print("balance (ug):", run("SELECT balance_micrograms FROM v_gold_balances WHERE enrolment_id='e1'").fetchone()[0])
expect_err("update ledger", "UPDATE gold_ledger SET gold_micrograms=1 WHERE id='l1'")
expect_err("delete ledger", "DELETE FROM gold_ledger WHERE id='l1'")

# redemption
expect_ok("redemption requested by staff", "INSERT INTO redemptions(id,redemption_code,customer_user_id,enrolment_id,invoice_number,gold_purity,gold_micrograms,requested_by_user_id) VALUES('d1','RD1','cust','e1','INV-1','22K',600000,'staff')")
expect_ok("redemption approved", "UPDATE redemptions SET status='APPROVED',decided_by_user_id='admin',decided_at='x' WHERE id='d1'")
DEBIT = "INSERT INTO gold_ledger(id,customer_user_id,enrolment_id,redemption_id,entry_type,gold_purity,gold_micrograms,rate_id,rate_per_gram_paise,rate_effective_at,description,created_by_user_id) VALUES(?,'cust','e1','d1','JEWELLERY_REDEMPTION','22K',?,'r1',1000000,'2026-01-01T00:00:00.000Z','x','admin')"
expect_err("redeem more than balance", DEBIT, "l3", -600000)
run("UPDATE redemptions SET status='REJECTED',rejection_reason='x' WHERE id='d1'")
expect_ok("second redemption (0.3 g)", "INSERT INTO redemptions(id,redemption_code,customer_user_id,enrolment_id,invoice_number,gold_purity,gold_micrograms,requested_by_user_id) VALUES('d2','RD2','cust','e1','INV-2','22K',300000,'staff')")
run("UPDATE redemptions SET status='APPROVED',decided_by_user_id='admin',decided_at='x' WHERE id='d2'")
DEBIT2 = DEBIT.replace("'d1'","'d2'")
expect_ok("redeem 0.3 g", DEBIT2, "l4", -300000)
expect_err("redeem same request twice", DEBIT2, "l5", -300000)
print("balance (ug):", run("SELECT balance_micrograms FROM v_gold_balances WHERE enrolment_id='e1'").fetchone()[0])
expect_err("direct purity mismatch (24K on 22K scheme)", DEBIT2.replace("'22K'","'24K'"), "l6", -1)
run("INSERT INTO audit_logs(id,action,entity_type) VALUES('au1','t','t')")
expect_err("update audit log", "UPDATE audit_logs SET action='x'")
expect_err("delete audit log", "DELETE FROM audit_logs")
print(f"\n{ok} passed, {fail} failed"); sys.exit(1 if fail else 0)
