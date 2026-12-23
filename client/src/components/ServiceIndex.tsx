import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { services, type Service } from '../data/services';
import { useTouchFocus, useWarmImages } from '../lib/motion';
import { Picture } from './Picture';
import { Reveal } from './ui';

/** Large service list. On wide screens, pointing at a row changes the picture; on small screens each row has its own. */
export function ServiceIndex() {
  const stack = useWarmImages<HTMLDivElement>();
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-x-16 lg:grid-cols-12">
      <ul className="lg:col-span-7">
        {services.map((s, i) => (
          <Row key={s.slug} service={s} onPick={() => setActive(i)} />
        ))}
      </ul>
      <div ref={stack} className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-28 h-[min(76vh,46rem)] overflow-hidden">
          {services.map((s, i) => (
            <div key={s.slug} aria-hidden={active !== i} className="absolute inset-0 transition-[clip-path,scale] duration-900 ease-settle" style={{ clipPath: active === i ? 'inset(0)' : 'inset(0 0 100% 0)', scale: active === i ? '1' : '1.06', zIndex: active === i ? 2 : 1 }}>
              <Picture name={s.image} alt={s.imageAlt} sizes="38vw" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Row({ service: s, onPick }: { service: Service; onPick: () => void }) {
  const link = useTouchFocus<HTMLAnchorElement>();
  return (
    <li className="border-b border-line first:border-t">
      <Link ref={link} to={`/services/${s.slug}`} onMouseEnter={onPick} onFocus={onPick} className="group block py-7 lg:py-8">
        <Reveal kind="wipe" className="mb-5 lg:hidden"><div className="zoom aspect-[3/2]"><Picture name={s.image} alt={s.imageAlt} sizes="92vw" /></div></Reveal>
        <h3 className="font-display text-[clamp(1.9rem,3.1vw,3rem)] leading-tight font-medium tracking-tight transition-[translate,color] duration-500 ease-settle group-hover:text-burgundy group-current:translate-x-2 group-current:text-burgundy lg:group-hover:translate-x-3">{s.name}</h3>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <p className="max-w-md text-umber">{s.short}</p>
          <span className="link">Explore Service<ArrowRight size={17} aria-hidden /></span>
        </div>
      </Link>
    </li>
  );
}
