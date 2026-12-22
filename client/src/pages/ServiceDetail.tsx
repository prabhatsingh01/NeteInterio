import { BRAND } from '../data/brand';
import { Link, useParams } from 'react-router';
import { FaqList } from '../components/Faq';
import { Picture } from '../components/Picture';
import { ClosingCta, PageIntro, ProjectCard } from '../components/sections';
import { ArrowLink, Reveal, WhatsAppLink, Unbroken } from '../components/ui';
import { projects } from '../data/projects';
import { findService, services } from '../data/services';
import { standards, whatsapp } from '../data/site';
import NotFound from './NotFound';

export default function ServiceDetail() {
  const service = findService(useParams().slug);
  if (!service) return <NotFound />;
  const chat = whatsapp.service(service.name);
  const related = projects.filter((p) => p.service === service.slug).slice(0, 2);
  const others = services.filter((s) => s !== service).slice(0, 5);
  return (
    <div key={service.slug}>
      <PageIntro trail={[{ label: 'Home', to: '/' }, { label: 'Services', to: '/services' }, { label: service.name }]} lines={[service.h1]}><p className="font-display text-2xl leading-snug italic">{service.quote}</p></PageIntro>
      <div className="shell"><div className="fade-up aspect-[4/3] overflow-hidden md:aspect-[2/1]"><Picture name={service.image} alt={service.imageAlt} priority sizes="92vw" /></div></div>

      <section className="section-gap" aria-label="Overview">
        <div className="shell grid gap-x-16 gap-y-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-8"><p className="max-w-4xl font-display text-[clamp(1.6rem,2.6vw,2.5rem)] leading-snug">{service.body}</p></Reveal>
          <Reveal className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end" wait={100}>
            <Link to="/contact" className="btn btn-solid">Book a Consultation</Link>
            <WhatsAppLink href={chat}>Ask about this service</WhatsAppLink>
          </Reveal>
        </div>
      </section>

      <section className="section-gap bg-linen" aria-labelledby="scope">
        <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <Reveal kind="gable" className="lg:col-span-5"><div className="aspect-[4/5]"><Picture name={service.detailImage} alt={service.detailAlt} sizes="(min-width: 1024px) 38vw, 92vw" /></div></Reveal>
          <div className="self-center lg:col-span-7">
            <Reveal><h2 id="scope" className="text-heading">What we take care of</h2></Reveal>
            <ul className="mt-10">{service.scope.map((s, i) => <Reveal as="li" key={s} wait={i * 50} className="border-t border-line py-5 font-label text-xl last:border-b md:text-2xl">{s}</Reveal>)}</ul>
          </div>
        </div>
      </section>

      <section className="section-gap" aria-labelledby="standard">
        <div className="shell">
          <Reveal><h2 id="standard" className="text-heading">The {BRAND} standard</h2></Reveal>
          <ul className="mt-10 grid gap-x-10 md:grid-cols-3">{standards.map((s) => <li key={s.title} className="border-t border-line py-7"><h3 className="text-2xl"><Unbroken>{s.title}</Unbroken></h3><p className="mt-3 text-umber">{s.body}</p></li>)}</ul>
        </div>
      </section>

      {related.length > 0 && (
        <section className="pb-[clamp(5rem,11vw,11rem)]" aria-labelledby="related">
          <div className="shell">
            <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6"><h2 id="related" className="text-heading">Related work</h2><ArrowLink to="/projects">View all projects</ArrowLink></Reveal>
            <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">{related.map((p) => <Reveal key={p.slug} kind="wipe"><div><ProjectCard project={p} sizes="(min-width: 768px) 46vw, 92vw" ratio="aspect-[3/2]" /></div></Reveal>)}</div>
          </div>
        </section>
      )}

      <section className="section-gap border-t border-line" aria-labelledby="faq">
        <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <h2 id="faq" className="text-heading lg:col-span-4">Common questions</h2>
          <div className="lg:col-span-8"><FaqList items={service.faqs} /></div>
        </div>
      </section>

      <nav className="shell pb-24" aria-label="Other services">
        <h2 className="mb-6 font-label text-2xl tracking-normal">Explore other services</h2>
        <ul className="flex flex-wrap gap-x-8 gap-y-1">{others.map((s) => <li key={s.slug}><Link className="link" to={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul>
      </nav>
      <ClosingCta chatHref={chat} image={service.image === 'bedroom-5-2' ? 'hero' : 'bedroom-5-2'} />
    </div>
  );
}
