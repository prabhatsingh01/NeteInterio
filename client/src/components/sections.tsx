import { useRef, type ReactNode } from 'react';
import { Link } from 'react-router';
import { whatsapp } from '../data/site';
import type { Project } from '../data/projects';
import { useScrollEffect, useTouchFocus } from '../lib/motion';
import { Picture, type ImageName } from './Picture';
import { MaskedLines, Reveal, WhatsAppLink, delay } from './ui';

export function Breadcrumbs({ trail, light = false }: { trail: { label: string; to?: string }[]; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className="fade-up">
      <ol className={`flex flex-wrap gap-x-2 text-sm ${light ? 'text-paper' : 'text-umber'}`}>
        {trail.map((t, i) => (
          <li key={t.label} className="flex gap-2">
            {t.to ? <Link to={t.to} className="py-1 underline-offset-4 hover:underline">{t.label}</Link> : <span aria-current="page" className="py-1">{t.label}</span>}
            {i < trail.length - 1 && <span aria-hidden className="py-1">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageIntro({ trail, lines, children }: { trail: { label: string; to?: string }[]; lines: ReactNode[]; children?: ReactNode }) {
  return (
    <div className="shell pt-36 pb-14 md:pt-44 md:pb-20">
      <Breadcrumbs trail={trail} />
      <div className="mt-8 grid items-end gap-8 lg:grid-cols-12">
        <h1 className="text-title lg:col-span-8"><MaskedLines lines={lines} /></h1>
        {children && <div className="fade-up max-w-md text-lg text-umber lg:col-span-4" style={delay(450)}>{children}</div>}
      </div>
    </div>
  );
}

/** An image that travels slightly slower than the page. */
export function ParallaxImage({ name, alt, sizes, className = '' }: { name: ImageName; alt: string; sizes?: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollEffect(ref, ({ gsap, root }) => {
    gsap.fromTo(root.firstElementChild, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div className="h-full w-full scale-[1.13]"><Picture name={name} alt={alt} sizes={sizes} /></div>
    </div>
  );
}

export function ProjectCard({ project, sizes, ratio = 'aspect-[4/3]', level: H = 'h3' }: { project: Project; sizes: string; ratio?: string; level?: 'h2' | 'h3' }) {
  const link = useTouchFocus<HTMLAnchorElement>();
  return (
    <Link ref={link} to={`/projects/${project.slug}`} className="group block">
      <div className={`zoom ${ratio}`}><Picture name={project.images[0].name} alt={project.images[0].alt} sizes={sizes} /></div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <H className="font-label text-xl font-normal tracking-normal transition-colors duration-300 group-hover:text-burgundy group-current:text-burgundy md:text-2xl">{project.name}</H>
        <p className="shrink-0 text-sm text-umber">{project.category}</p>
      </div>
    </Link>
  );
}

export function ClosingCta({ image = 'bedroom-5-2', chatHref = whatsapp.general() }: { image?: ImageName; chatHref?: string }) {
  return (
    <section className="on-dark relative isolate flex min-h-[38rem] items-end overflow-hidden bg-ink text-paper md:min-h-[88vh]" aria-labelledby="closing-title">
      <ParallaxImage name={image} alt="" sizes="100vw" className="absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/95 via-ink/60 to-ink/25" />
      <div className="shell grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7"><h2 id="closing-title" className="text-title">Have a project in mind?</h2></Reveal>
        <Reveal className="lg:col-span-5" wait={120}>
          <p className="max-w-md">We take on a limited number of projects each season to ensure thoughtful design and personal attention.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link to="/contact" className="btn btn-light">Discuss Your Project</Link>
            <Link to="/projects" className="btn btn-line">Explore Our Work</Link>
            <WhatsAppLink href={chatHref}>WhatsApp Enquiry</WhatsAppLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
