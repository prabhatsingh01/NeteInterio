import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { services } from '../data/services';
import { useWarmImages } from '../lib/motion';
import { Picture } from './Picture';

/** Large service list. On wide screens, pointing at a row changes the picture; on small screens each row has its own. */
export function ServiceIndex() {
  const stack = useWarmImages<HTMLDivElement>();
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-x-16 lg:grid-cols-12">
      <ul className="lg:col-span-7">
        {services.map((s, i) => (
          <li key={s.slug} className="border-b border-line first:border-t">
            <Link to={`/services/${s.slug}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} className="group block py-7 lg:py-8">
              <div className="zoom mb-5 aspect-[3/2] lg:hidden"><Picture name={s.image} alt={s.imageAlt} sizes="92vw" /></div>
              <h3 className="font-display text-[clamp(1.9rem,3.1vw,3rem)] leading-tight font-medium tracking-tight transition-[translate,color] duration-500 ease-settle group-hover:text-burgundy lg:group-hover:translate-x-3">{s.name}</h3>
              <div className="mt-2 flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
                <p className="max-w-md text-umber">{s.short}</p>
                <span className="link">Explore Service<ArrowRight size={17} aria-hidden /></span>
              </div>
            </Link>
          </li>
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
