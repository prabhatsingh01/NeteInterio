import { BRAND } from '../data/brand';
import { Picture } from '../components/Picture';
import { ClosingCta, PageIntro, ParallaxImage } from '../components/sections';
import { ArrowLink, Reveal, Unbroken } from '../components/ui';
import { standards, stats } from '../data/site';

export default function About() {
  return (
    <>
      <PageIntro trail={[{ label: 'Home', to: '/' }, { label: 'About Studio' }]} lines={['The story behind', 'the spaces we shape']} />
      <div className="shell"><div className="fade-up aspect-[4/3] overflow-hidden md:aspect-[21/9]"><Picture name="services-banner" alt="Living room with a cream sofa, marble coffee table and an indoor tree by a courtyard" priority sizes="92vw" /></div></div>
      <section className="section-gap" aria-labelledby="story">
        <div className="shell grid gap-x-16 gap-y-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5"><h2 id="story" className="text-heading">Designing spaces that inspire life.</h2></Reveal>
          <Reveal className="space-y-6 text-lg text-umber lg:col-span-6 lg:col-start-7" wait={100}>
            <p>Founded with a conviction that good design transforms human well-being, {BRAND} has emerged as a bespoke architectural and interior design studio. We reject cookie-cutter trends in favor of timeless materials, thoughtful spatial ergonomics, and contextual harmony.</p>
            <p>Our multi-disciplinary team brings together interior architects, modular kitchen engineers, lighting consultants, and master artisans. With over 50 completed projects, we stand firmly behind our guaranteed 60-day turnkey delivery.</p>
            <ArrowLink to="/services" className="text-base text-ink">See our services</ArrowLink>
          </Reveal>
        </div>
      </section>
      <section className="on-dark bg-teal text-paper" aria-label="Studio in numbers">
        <dl className="shell grid gap-10 py-16 sm:grid-cols-3 md:py-24">
          {stats.map((s) => <div key={s.label} className="flex flex-col-reverse justify-end gap-2"><dt>{s.label}</dt><dd className="font-label text-7xl leading-none md:text-8xl">{s.value}</dd></div>)}
        </dl>
      </section>
      <section className="section-gap" aria-labelledby="standard">
        <div className="shell grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
          <ParallaxImage name="bedroom-5" alt="Bedroom with a channelled headboard, floral artwork and brass wall lights" sizes="(min-width: 1024px) 45vw, 92vw" className="aspect-[4/5] lg:col-span-6" />
          <div className="lg:col-span-6">
            <Reveal><h2 id="standard" className="text-heading">The {BRAND} standard</h2></Reveal>
            <ul className="mt-10">{standards.map((s) => <Reveal as="li" key={s.title} className="border-t border-line py-7"><h3 className="text-2xl"><Unbroken>{s.title}</Unbroken></h3><p className="mt-2 max-w-lg text-umber">{s.body}</p></Reveal>)}</ul>
            <ArrowLink to="/process">See how we work</ArrowLink>
          </div>
        </div>
      </section>
      <ClosingCta image="modular-kitchen-6-1" />
    </>
  );
}
