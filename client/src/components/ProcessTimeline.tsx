import { useEffect, useRef, useState } from 'react';
import { process } from '../data/content';
import { useScrollEffect, useWarmImages } from '../lib/motion';
import { Picture } from './Picture';
import { Reveal } from './ui';

/** Numbered stages. The stage nearest the middle of the screen is highlighted and sets the picture beside it. */
export function ProcessTimeline({ detailed = false }: { detailed?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const stack = useWarmImages<HTMLDivElement>();
  const [active, setActive] = useState(0);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.stage));
    }, { rootMargin: '-45% 0px -50% 0px' });
    ref.current!.querySelectorAll('[data-stage]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useScrollEffect(ref, ({ gsap, root }) => {
    gsap.from('.stage-line', { scaleY: 0, ease: 'none', scrollTrigger: { trigger: root, start: 'top 55%', end: 'bottom 55%', scrub: true } });
  });
  return (
    <div ref={ref} className="grid gap-x-16 lg:grid-cols-12">
      <div ref={stack} className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-[14vh] h-[72vh] overflow-hidden">
          {process.map((s, i) => (
            <div key={s.name} aria-hidden={active !== i} className="absolute inset-0 transition-[clip-path] duration-1000 ease-settle" style={{ clipPath: i <= active ? 'inset(0)' : 'inset(100% 0 0 0)', zIndex: i }}>
              <Picture name={s.image} alt={s.alt} sizes="40vw" />
            </div>
          ))}
        </div>
      </div>
      <div className="relative lg:col-span-7">
        <div className="absolute inset-y-0 left-0 w-px bg-line" aria-hidden />
        <div className="stage-line absolute inset-y-0 left-0 w-px origin-top bg-burgundy" aria-hidden />
        <ol>
          {process.map((s, i) => (
            <li key={s.name} data-stage={i} className={`pl-7 md:pl-14 ${detailed ? 'py-12 lg:py-[14vh]' : 'py-10 lg:flex lg:min-h-[52vh] lg:flex-col lg:justify-center lg:py-0'}`}>
              <Reveal>
                <p className={`font-label text-6xl leading-none transition-colors duration-700 md:text-8xl ${active === i ? 'text-burgundy' : 'text-[#8c8278]'}`} aria-hidden>0{i + 1}</p>
                <h3 className="mt-5 font-display text-heading font-medium tracking-tight">{s.name}</h3>
                <p className="mt-3 max-w-md text-lg text-umber">{s.summary}</p>
              </Reveal>
              <Reveal kind="wipe" className="mt-8 lg:hidden"><div className="aspect-[3/2] overflow-hidden"><Picture name={s.image} alt={s.alt} sizes="90vw" /></div></Reveal>
              {detailed && s.steps.map((step) => (
                <Reveal key={step.title} className="mt-10 max-w-xl border-t border-line pt-6">
                  <h4 className="font-label text-2xl">{step.title}</h4>
                  <p className="mt-3 text-umber">{step.body}</p>
                </Reveal>
              ))}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
