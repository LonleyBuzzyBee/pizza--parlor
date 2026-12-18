import { useState } from 'react';
export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="bg-tomato text-paper site-header">
    <div className="shell header-inner flex items-center justify-between gap-4">
      <a className="wordmark" href="#top" aria-label="Bonnie’s Pizza Parlor home">
        <span className="brand-name">BONNIE’S</span>
        <span className="brand-ribbon">PIZZA PARLOR</span>
      </a>
      <button type="button" className="menu-toggle md:hidden" onClick={() => setOpen(v=>!v)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="site-nav"><span/><span/><span/></button>
      <nav id="site-nav" aria-label="Main navigation" className={`site-nav ${open ? 'is-open' : ''}`}>
        <a href="#classics" onClick={()=>setOpen(false)}>The Classics</a>
        <a href="#custom" onClick={()=>setOpen(false)}>Build Your Own</a>
      </nav>
    </div>
  </header>;
}
