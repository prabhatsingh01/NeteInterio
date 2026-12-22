import { BRAND } from '../data/brand';
import { Link } from 'react-router';
import { FaqList } from '../components/Faq';
import { MaterialStatement } from '../components/MaterialStatement';
import { Picture } from '../components/Picture';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { ClosingCta, ParallaxImage, ProjectCard } from '../components/sections';
import { ServiceIndex } from '../components/ServiceIndex';
import { Testimonials } from '../components/Testimonials';
import { ArrowLink, delay, MaskedLines, Reveal, WhatsAppLink, Unbroken } from '../components/ui';
import { faqs } from '../data/content';
import { featured } from '../data/projects';
import { standards, stats } from '../data/site';

const layout = [
  { span: 'md:col-span-7', ratio: 'aspect-[4/3]' }, { span: 'md:col-span-5 md:mt-40', ratio: 'aspect-[4/5]' },
  { span: 'md:col-span-5', ratio: 'aspect-[4/5]' }, { span: 'md:col-span-7 md:mt-28', ratio: 'aspect-[3/2]' },
  { span: 'md:col-span-7', ratio: 'aspect-[3/2]' }, { span: 'md:col-span-5 md:mt-28', ratio: 'aspect-square' },
];

export default function Home() {
  return (
    <>
      <section className="on-dark relative isolate flex h-svh min-h-[40rem] flex-col justify-end overflow-hidden bg-ink text-paper">
        <div className="hero-zoom absolute inset-0 -z-20"><Picture name="hero" alt="Warm living room with a cream sectional sofa, round marble table and timber wall panels" priority /></div>
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/35 to-ink/45" />
        <div className="shell grid items-end gap-6 pb-24 max-md:text-center md:gap-8 md:pb-14 lg:grid-cols-12">
          <h1 className="text-hero leading-[0.9] lg:col-span-8"><MaskedLines lines={['Designed to', 'Fit Your Life']} start={150} /></h1>
          <div className="fade-up lg:col-span-4 lg:pb-3" style={delay(650)}>
            <p className="max-w-md max-md:mx-auto">Architectural interiors for homes, kitchens and workplaces across Delhi NCR, from first sketch to final finish.</p>
            <div className="mt-6 flex flex-wrap gap-3 max-md:mx-auto max-md:max-w-xs max-md:flex-col">
              <Link to="/projects" className="btn btn-light">Explore Our Projects</Link>
              <Link to="/contact" className="btn btn-line">Book a Consultation</Link>
            </div>
            <WhatsAppLink className="link mt-3">Chat on WhatsApp</WhatsAppLink>
          </div>
        </div>
        <div className="scroll-cue absolute bottom-0 left-1/2 hidden lg:block" aria-hidden />
      </section>

      <MaterialStatement />

      <section className="section-gap" aria-labelledby="intro">
        <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <Reveal kind="gable" className="lg:col-span-7"><div className="aspect-[4/3]"><Picture name="services-banner" alt="Living room with a cream sofa, marble coffee table and an indoor tree by a courtyard" sizes="(min-width: 1024px) 56vw, 92vw" /></div></Reveal>
          <div className="self-end lg:col-span-5">
            <Reveal><h2 id="intro" className="text-heading">Designing spaces that inspire life.</h2></Reveal>
            <Reveal wait={100}><p className="mt-6 max-w-lg text-lg text-umber">Founded with a conviction that good design transforms human well-being, {BRAND} has emerged as a bespoke architectural and interior design studio. We reject cookie-cutter trends in favor of timeless materials, thoughtful spatial ergonomics, and contextual harmony.</p>
              <ArrowLink to="/about" className="mt-6">About the studio</ArrowLink></Reveal>
          </div>
          <dl className="grid grid-cols-3 gap-4 border-t border-line pt-8 lg:col-span-12">
            {stats.map((s) => <div key={s.label} className="flex flex-col-reverse justify-end"><dt className="text-sm text-umber md:text-base">{s.label}</dt><dd className="font-label text-5xl leading-none text-burgundy md:text-7xl">{s.value}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section-gap bg-linen" aria-labelledby="services">
        <div className="shell">
          <Reveal className="mb-12 md:mb-20"><h2 id="services" className="max-w-4xl text-title">Spaces we create, experiences you live.</h2></Reveal>
          <ServiceIndex />
        </div>
      </section>

      <section className="section-gap" aria-labelledby="works">
        <div className="shell">
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-20"><h2 id="works" className="text-title">Selected Works</h2><ArrowLink to="/projects">View all projects</ArrowLink></Reveal>
          <div className="grid gap-x-10 gap-y-14 md:grid-cols-12 md:gap-y-24">
            {featured.map((p, i) => <Reveal key={p.slug} kind={i % 2 ? 'rise' : 'wipe'} className={layout[i].span}><div><ProjectCard project={p} ratio={layout[i].ratio} sizes="(min-width: 768px) 55vw, 92vw" /></div></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section-gap border-t border-line" aria-labelledby="process">
        <div className="shell">
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-20"><h2 id="process" className="text-title">How we work</h2><ArrowLink to="/process">View full process</ArrowLink></Reveal>
          <ProcessTimeline />
        </div>
      </section>

      <section className="on-dark bg-teal text-paper" aria-labelledby="why">
        <div className="grid lg:grid-cols-12">
          <ParallaxImage name="modular-kitchen-6" alt="Grey modular kitchen with warm under-cabinet lighting" sizes="(min-width: 1024px) 42vw, 100vw" className="aspect-[4/3] lg:col-span-5 lg:aspect-auto lg:min-h-[52rem]" />
          <div className="shell section-gap lg:col-span-7 lg:pl-20">
            <Reveal><h2 id="why" className="text-heading">Why choose {BRAND}</h2>
              <p className="mt-6 max-w-xl text-lg text-linen">Our multi-disciplinary team brings together interior architects, modular kitchen engineers, lighting consultants, and master artisans.</p></Reveal>
            <ul className="mt-12">
              {standards.map((s, i) => <Reveal as="li" key={s.title} wait={i * 90} className="grid gap-x-10 gap-y-2 border-t border-paper/25 py-7 md:grid-cols-2"><h3 className="text-2xl"><Unbroken>{s.title}</Unbroken></h3><p className="text-linen">{s.body}</p></Reveal>)}
            </ul>
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="section-gap" aria-labelledby="faq">
        <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4"><div className="lg:sticky lg:top-32"><h2 id="faq" className="text-heading">Frequently asked questions</h2><p className="mt-5 max-w-sm text-umber">Find answers to common questions about hiring interior designers, timelines, budgets, and our design process.</p></div></Reveal>
          <div className="lg:col-span-8"><FaqList items={faqs} /></div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
