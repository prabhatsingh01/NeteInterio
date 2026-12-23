import { BRAND } from '../data/brand';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { nav, site } from '../data/site';
import { lockScroll } from '../lib/motion';
import { WhatsAppLink } from './ui';

export function Header({ overImage }: { overImage: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const wide = matchMedia('(min-width: 73rem)');
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { close(); toggle.current?.focus(); }
      if (e.key !== 'Tab') return;
      // Keep focus inside the open menu.
      const items = [...header.current!.querySelectorAll<HTMLElement>('a, button')].filter((el) => el.offsetParent);
      const edge = e.shiftKey ? items[0] : items[items.length - 1];
      if (document.activeElement === edge) { e.preventDefault(); (e.shiftKey ? items[items.length - 1] : items[0]).focus(); }
    };
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', close);
    return () => { lockScroll(false); document.removeEventListener('keydown', onKey); wide.removeEventListener('change', close); };
  }, [open]);

  const light = open || (overImage && !scrolled);
  return (
    <header ref={header} className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${light ? 'on-dark text-paper' : 'text-ink'}`}>
      <div className={`absolute inset-0 border-b border-line bg-paper transition-opacity duration-500 ${light ? 'opacity-0' : scrolled ? 'opacity-100' : 'border-transparent opacity-100'}`} />
      <div className={`shell relative z-20 flex items-center justify-between gap-6 transition-[height] duration-500 ${scrolled && !open ? 'h-[4.5rem]' : 'h-24'}`}>
        <Link to="/" className="relative flex h-full items-center" aria-label={`${BRAND}, home`}>
          <span aria-hidden className="font-display text-[1.9rem] leading-none font-medium tracking-tight md:text-[2.1rem]">{BRAND}</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 nav:flex">
          <ul className="flex items-center gap-7 text-[0.9375rem]">
            {nav.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'} className="group relative block py-3">
                  {item.label}
                  <span className="absolute inset-x-0 bottom-2 h-px origin-left scale-x-0 bg-current transition-transform duration-500 ease-settle group-hover:scale-x-100 group-aria-[current=page]:scale-x-100" />
                </NavLink>
              </li>
            ))}
          </ul>
          <Link to="/contact" className={`btn min-h-12 px-6 ${light ? 'btn-light' : 'btn-solid'}`}>Get a Free Consultation</Link>
        </nav>
        <button ref={toggle} type="button" className="relative -mr-3 grid size-12 place-items-center nav:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <span className={`absolute h-px w-7 bg-current transition-transform duration-500 ease-settle ${open ? 'rotate-45' : '-translate-y-1'}`} />
          <span className={`absolute h-px w-7 bg-current transition-transform duration-500 ease-settle ${open ? '-rotate-45' : 'translate-y-1'}`} />
        </button>
      </div>
      <div id="mobile-menu" data-open={open} inert={!open} className="menu-panel fixed inset-0 z-10 h-dvh overflow-y-auto bg-teal text-paper nav:hidden">
        <nav aria-label="Mobile" className="shell flex min-h-full flex-col justify-between gap-10 pt-28 pb-10">
          <ul>
            {nav.map((item, i) => (
              <li key={item.to} style={{ '--i': i } as React.CSSProperties}>
                <NavLink to={item.to} end={item.to === '/'} className="block py-1.5 font-display text-[clamp(2.4rem,11vw,3.75rem)] leading-tight transition-transform duration-300 active:translate-x-2 aria-[current=page]:italic">{item.label}</NavLink>
              </li>
            ))}
          </ul>
          <ul className="grid gap-3">
            <li style={{ '--i': 6 } as React.CSSProperties}><Link to="/contact" className="btn btn-light w-full">Get a Free Consultation</Link></li>
            <li style={{ '--i': 7 } as React.CSSProperties} className="flex flex-wrap justify-between gap-x-6"><a className="link" href={site.phone.href}>{site.phone.display}</a><WhatsAppLink>WhatsApp</WhatsAppLink></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
