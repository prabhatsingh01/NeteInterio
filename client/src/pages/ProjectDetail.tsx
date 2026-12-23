import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { Lightbox } from '../components/Lightbox';
import { Picture } from '../components/Picture';
import { Breadcrumbs, ClosingCta } from '../components/sections';
import { ArrowLink, MaskedLines, Reveal, WhatsAppLink } from '../components/ui';
import { findProject, projects, type Project } from '../data/projects';
import { findService } from '../data/services';
import { whatsapp } from '../data/site';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const project = findProject(useParams().slug);
  return project ? <Detail key={project.slug} project={project} /> : <NotFound />;
}

function Detail({ project }: { project: Project }) {
  const [open, setOpen] = useState<number | null>(null);
  const at = projects.indexOf(project);
  const previous = projects[(at - 1 + projects.length) % projects.length];
  const next = projects[(at + 1) % projects.length];
  const chat = whatsapp.project(project.title);
  const service = findService(project.service)!;
  const facts = [['Category', project.category], ['Style', project.style], ['Location', project.location], ['Year', project.year], ['Scope', project.scope]];
  return (
    <>
      <section className="on-dark relative isolate flex h-[86svh] min-h-[34rem] items-end overflow-hidden bg-ink text-paper">
        <div className="hero-zoom absolute inset-0 -z-20"><Picture name={project.images[0].name} alt={project.images[0].alt} priority /></div>
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/30 to-ink/60" />
        <div className="shell pb-12 md:pb-16">
          <Breadcrumbs light trail={[{ label: 'Home', to: '/' }, { label: 'Projects', to: '/projects' }, { label: project.name }]} />
          <h1 className="mt-4 max-w-5xl text-title"><MaskedLines lines={[project.title]} /></h1>
        </div>
      </section>

      <section className="section-gap" aria-label="Project details">
        <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="font-display text-[clamp(1.6rem,2.6vw,2.5rem)] leading-snug">{project.body}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <WhatsAppLink href={chat} className="btn btn-solid">Enquire about this project</WhatsAppLink>
              <ArrowLink to={`/services/${service.slug}`}>{service.name}</ArrowLink>
            </div>
          </Reveal>
          <dl className="lg:col-span-5">
            {facts.map(([k, v]) => <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 border-t border-line py-4 last:border-b"><dt className="text-umber">{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="shell pb-24 md:pb-36" aria-labelledby="gallery">
        <h2 id="gallery" className="mb-8 text-heading">Gallery</h2>
        <div className="grid gap-6 md:grid-cols-12 md:gap-10">
          {project.images.map((img, i) => (
            <Reveal key={img.name} kind="wipe" className={project.images.length === 1 || i % 3 === 0 ? 'md:col-span-12' : 'md:col-span-6'}>
              <button type="button" onClick={() => setOpen(i)} aria-label={`Open image ${i + 1}: ${img.alt}`} className="zoom block w-full cursor-zoom-in">
                <span className={`block ${project.images.length === 1 || i % 3 === 0 ? 'aspect-[3/2] md:aspect-[16/9]' : 'aspect-[3/2]'}`}><Picture name={img.name} alt="" sizes={i % 3 === 0 ? '92vw' : '(min-width: 768px) 46vw, 92vw'} /></span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <nav aria-label="More projects" className="grid border-t border-line md:grid-cols-2">
        {([[previous, 'Previous project'], [next, 'Next project']] as const).map(([p, label], i) => (
          <Link key={label} to={`/projects/${p.slug}`} className={`group px-[clamp(1.25rem,4.5vw,5rem)] py-10 transition-colors duration-500 hover:bg-linen active:bg-linen md:py-16 ${i ? 'border-t border-line md:border-t-0 md:border-l md:text-right' : ''}`}>
            <span className={`flex items-center gap-3 text-umber ${i ? 'md:justify-end' : ''}`}>{!i && <ArrowLeft size={17} aria-hidden />}{label}{!!i && <ArrowRight size={17} aria-hidden />}</span>
            <span className="mt-2 block font-display text-3xl leading-tight transition-colors group-hover:text-burgundy md:text-4xl">{p.title}</span>
          </Link>
        ))}
      </nav>
      <ClosingCta chatHref={chat} image={project.slug === 'bedroom-5' ? 'hero' : 'bedroom-5-2'} />
      <Lightbox images={project.images} index={open} onChange={setOpen} />
    </>
  );
}
