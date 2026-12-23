import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { Picture } from '../components/Picture';
import { ClosingCta, PageIntro } from '../components/sections';
import { Reveal } from '../components/ui';
import { useTouchFocus } from '../lib/motion';
import { services, type Service } from '../data/services';

export default function Services() {
  return (
    <>
      <PageIntro trail={[{ label: 'Home', to: '/' }, { label: 'Services' }]} lines={['End-to-end', 'design services']}><p>From concept to creation, we bring spaces to life with creativity, precision, and care.</p></PageIntro>
      <div className="shell space-y-20 pb-24 md:space-y-32 md:pb-40">
        {services.map((s, i) => (
          <Entry key={s.slug} service={s} i={i} />
        ))}
      </div>
      <ClosingCta />
    </>
  );
}

function Entry({ service: s, i }: { service: Service; i: number }) {
  const link = useTouchFocus<HTMLAnchorElement>();
  return (
    <article>
      <Link ref={link} to={`/services/${s.slug}`} className="group grid items-center gap-x-16 gap-y-7 lg:grid-cols-12">
        <Reveal kind={i === 0 ? 'rise' : 'wipe'} className={i % 2 ? 'lg:order-2 lg:col-span-6 lg:col-start-7' : 'lg:col-span-7'}>
          <div className={`zoom ${i % 2 ? 'aspect-[5/4]' : 'aspect-[3/2]'}`}><Picture name={s.image} alt={s.imageAlt} priority={i === 0} sizes="(min-width: 1024px) 55vw, 92vw" /></div>
        </Reveal>
        <Reveal className={i % 2 ? 'lg:order-1 lg:col-span-5 lg:row-start-1' : 'lg:col-span-5'}>
          <h2 className="text-heading transition-colors duration-300 group-hover:text-burgundy group-current:text-burgundy">{s.name}</h2>
          <p className="mt-5 max-w-md text-lg text-umber">{s.short}</p>
          <span className="link mt-5">Explore Service<ArrowRight size={17} aria-hidden /></span>
        </Reveal>
      </Link>
    </article>
  );
}
