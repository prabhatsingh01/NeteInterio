import { BRAND } from '../data/brand';
import { Suspense, useEffect, useRef, useState } from 'react';
import { Outlet, ScrollRestoration, useLocation, useMatches } from 'react-router';
import { settleScroll, useSmoothScroll } from '../lib/motion';
import { applySeo } from '../lib/seo';
import { Footer } from './Footer';
import { Header } from './Header';
import { WhatsAppIcon } from './ui';
import { whatsapp } from '../data/site';
import { findProject } from '../data/projects';
import { findService } from '../data/services';

function chatLink(pathname: string) {
  const slug = pathname.split('/')[2];
  const project = pathname.startsWith('/projects/') ? findProject(slug) : undefined;
  const service = pathname.startsWith('/services/') ? findService(slug) : undefined;
  return project ? whatsapp.project(project.title) : service ? whatsapp.service(service.name) : whatsapp.general();
}

export function Layout() {
  const { pathname } = useLocation();
  const overImage = useMatches().some((m) => (m.handle as { overImage?: boolean } | undefined)?.overImage);
  const [client, setClient] = useState(false);
  const previous = useRef(pathname);
  const main = useRef<HTMLElement>(null);
  const [visit, setVisit] = useState(0);
  useSmoothScroll();
  useEffect(() => setClient(true), []);
  // iPhones only show pressed states once the page listens for touches.
  useEffect(() => { const noop = () => {}; document.addEventListener('touchstart', noop, { passive: true }); return () => document.removeEventListener('touchstart', noop); }, []);
  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    applySeo(pathname);
    setVisit((v) => v + 1);
    main.current?.focus({ preventScroll: true });
    settleScroll();
  }, [pathname]);

  return (
    <>
      <a href="#main" className="fixed top-3 left-3 z-[70] -translate-y-24 bg-ink px-5 py-3 text-paper focus:translate-y-0">Skip to content</a>
      <Header overImage={overImage} />
      <main id="main" ref={main} tabIndex={-1} className="outline-none"><Suspense><Outlet /></Suspense></main>
      <Footer />
      <a href={chatLink(pathname)} target="_blank" rel="noopener noreferrer" aria-label={`Chat with ${BRAND} on WhatsApp`}
        className="float-in fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full border border-paper/40 bg-teal text-paper transition-colors duration-300 hover:bg-burgundy active:bg-burgundy md:right-7 md:bottom-7">
        <WhatsAppIcon size={27} />
      </a>
      {visit > 0 && <div key={visit} className="page-veil" aria-hidden />}
      {client && <ScrollRestoration />}
    </>
  );
}
