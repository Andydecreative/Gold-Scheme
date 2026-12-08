import { ArrowRight, Search, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Section } from '../components/Section';
import { Container } from '../components/Layout';
import { usePageTitle } from '../lib/usePageTitle';

const categories = [
  { name: 'Gold jewellery', description: 'Explore timeless gold designs', image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85' },
  { name: 'Diamond jewellery', description: 'Discover the brilliance of diamonds', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85' },
  { name: 'Bridal edits', description: 'Jewellery for the moments that matter', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85' },
  { name: 'Everyday elegance', description: 'Beautiful details for every day', image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85' },
];

const edits = [
  { name: 'The Gold Edit', text: 'A celebration of enduring gold style.', image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=85' },
  { name: 'The Celebration Edit', text: 'Pieces to make special occasions memorable.', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85' },
];

export default function CataloguePage() {
  usePageTitle('Jewellery Catalogue | Sri Adhilakshmi Jewellers');
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => categories.filter(c => (c.name + ' ' + c.description).toLowerCase().includes(query.toLowerCase())), [query]);
  return <>
    <section className="bg-[#f6f1e8]">
      <Container className="grid min-h-[420px] items-center gap-8 py-14 md:grid-cols-2 md:py-20">
        <div className="motion-enter"><p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#98742c]">Sri Adhilakshmi Jewellers · The jewellery catalogue</p><h1 className="mt-5 font-serif text-5xl leading-[1.05] text-[#173e31] sm:text-6xl">Find the piece<br/>that feels like you.</h1><p className="mt-6 max-w-lg text-base leading-8 text-charcoal/70">Explore jewellery inspirations for celebrations, meaningful moments and everyday elegance. Visit our showrooms to discover available designs.</p><div className="mt-8 flex flex-wrap gap-3"><a href="#shop-categories" className="inline-flex items-center gap-2 bg-[#174735] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0e3327]">Explore categories <ArrowRight size={16}/></a><Link to="/contact" className="inline-flex items-center border border-[#174735]/30 px-6 py-3 text-sm font-semibold text-[#174735]">Visit a showroom</Link></div></div>
        <div className="relative min-h-[300px] overflow-hidden motion-enter-delay md:min-h-[390px]"><img src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1400&q=90" alt="Gold jewellery collection detail" className="absolute inset-0 h-full w-full object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent"/><p className="absolute bottom-6 left-6 font-serif text-3xl text-white">Crafted for your moments</p></div>
      </Container>
    </section>
    <Section tone="white">
      <div id="shop-categories" className="scroll-mt-36">
        <div className="text-center"><p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#98742c]">Explore the collection</p><h2 className="mt-3 font-serif text-4xl text-[#173e31] sm:text-5xl">Shop by category</h2><p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-charcoal/65">Browse our jewellery inspirations. Product availability and designs can be confirmed with our showroom team.</p></div>
        <div className="mx-auto mt-8 flex max-w-xl items-center gap-3 border-b border-[#b89a58]/50 px-2 py-3"><Search size={18} className="text-[#98742c]"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a category..." aria-label="Search jewellery categories" className="w-full bg-transparent text-sm outline-none placeholder:text-charcoal/45"/></div>
        <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">{filtered.map(c=><Link to="/contact" key={c.name} className="group text-center"><div className="mx-auto aspect-square max-w-[260px] overflow-hidden rounded-full bg-[#f1ece2]"><img src={c.image} alt={c.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"/></div><h3 className="mt-5 font-serif text-xl text-[#173e31] sm:text-2xl">{c.name}</h3><p className="mt-2 text-xs text-charcoal/60">{c.description}</p><span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#98742c]">Enquire <ArrowRight size={13}/></span></Link>)}</div>
        {filtered.length===0 && <p className="py-12 text-center text-sm text-charcoal/60">No categories match that search.</p>}
      </div>
    </Section>
    <Section>
      <div id="collections" className="scroll-mt-36"><div className="mb-9 text-center"><p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#98742c]">Stories in gold</p><h2 className="mt-3 font-serif text-4xl text-[#173e31] sm:text-5xl">Explore our edits</h2></div><div className="grid gap-6 md:grid-cols-2">{edits.map(e=><Link to="/contact" key={e.name} className="group relative min-h-[340px] overflow-hidden bg-[#173e31]"><img src={e.image} alt={e.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"/><div className="absolute bottom-0 p-7 text-white sm:p-9"><p className="text-xs uppercase tracking-[0.2em] text-[#e4c777]">Sri Adhilakshmi collection</p><h3 className="mt-3 font-serif text-3xl sm:text-4xl">{e.name}</h3><p className="mt-2 text-sm text-white/80">{e.text}</p></div></Link>)}</div></div>
    </Section>
    <Section tone="green"><div className="grid gap-7 md:grid-cols-[1fr_auto] md:items-center"><div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e4c777]">Discover in person</p><h2 className="mt-3 font-serif text-3xl text-white sm:text-4xl">The right piece deserves a closer look.</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-white/70">Visit either Sri Adhilakshmi Jewellers showroom to explore available designs and speak with our team.</p></div><Link to="/contact" className="inline-flex items-center gap-2 border border-[#e4c777] px-6 py-3 text-sm font-semibold text-[#e4c777] hover:bg-[#e4c777] hover:text-[#173e31]">Find a showroom <ArrowRight size={16}/></Link></div></Section>
    <Section tone="white"><div className="flex flex-col items-center text-center"><Sparkles className="text-[#98742c]" size={28}/><h2 className="mt-4 font-serif text-3xl text-[#173e31]">Planning something special?</h2><p className="mt-3 max-w-xl text-sm leading-7 text-charcoal/65">Explore the Sri Adhilakshmi Gold Savings Scheme and learn how your confirmed contributions are recorded as gold.</p><Link to="/schemes" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#98742c] underline underline-offset-4">Discover gold savings <ArrowRight size={16}/></Link></div></Section>
  </>;
}
