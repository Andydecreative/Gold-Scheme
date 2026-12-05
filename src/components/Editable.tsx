/** Renders each [bracketed] segment as a visible dashed-underline placeholder so nothing unapproved looks final. */
export function Editable({ value }: { value: string }) {
  const parts = value.split(/(\[[^\]]+\])/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('[') && part.endsWith(']') ? (
          <span
            key={i}
            className="border-b border-dashed border-gold-deep/70 text-charcoal/70"
            title="Placeholder: replace with approved business information"
          >
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}
