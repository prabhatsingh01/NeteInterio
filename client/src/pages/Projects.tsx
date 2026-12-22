import { AnimatePresence, domAnimation, LazyMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { useEffect, useState } from 'react';
import { ClosingCta, PageIntro, ProjectCard } from '../components/sections';
import { FILTERS, projects, type FilterId } from '../data/projects';

// Repeating rhythm of wide and narrow frames.
const rhythm = [
  { span: 'md:col-span-7', ratio: 'aspect-[3/2]' }, { span: 'md:col-span-5', ratio: 'aspect-[4/3] md:aspect-[15/14]' },
  { span: 'md:col-span-5', ratio: 'aspect-[4/3] md:aspect-[15/14]' }, { span: 'md:col-span-7', ratio: 'aspect-[3/2]' },
  { span: 'md:col-span-12', ratio: 'aspect-[4/3] md:aspect-[21/9]' },
];

export default function Projects() {
  const [filter, setFilter] = useState<FilterId>('all');
  useEffect(() => {
    const wanted = new URLSearchParams(location.search).get('category');
    if (FILTERS.some((f) => f.id === wanted)) setFilter(wanted as FilterId);
  }, []);
  const choose = (id: FilterId) => {
    setFilter(id);
    history.replaceState(history.state, '', id === 'all' ? location.pathname : `?category=${id}`);
  };
  const shown = projects.filter((p) => filter === 'all' || p.tags.includes(filter));
  return (
    <>
      <PageIntro trail={[{ label: 'Home', to: '/' }, { label: 'Projects' }]} lines={['Projects', 'and gallery']}><p>A curated selection of residential, commercial, and hospitality projects.</p></PageIntro>
      <section className="shell pb-24 md:pb-40" aria-label="Projects">
        <div role="group" aria-label="Filter projects" className="-mx-1 mb-8 flex flex-wrap gap-x-6 gap-y-1 border-y border-line py-3">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => choose(f.id)} className="relative min-h-11 px-1 text-umber transition-colors hover:text-burgundy aria-pressed:text-burgundy aria-pressed:underline aria-pressed:decoration-1 aria-pressed:underline-offset-8">{f.label}</button>
          ))}
        </div>
        <p className="mb-8 text-sm text-umber" aria-live="polite">{shown.length} {shown.length === 1 ? 'project' : 'projects'}</p>
        <LazyMotion features={domAnimation}>
          <div className="relative grid gap-x-10 gap-y-14 md:grid-cols-12 md:gap-y-20">
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((p, i) => {
                const cell = shown.length < 3 ? { span: 'md:col-span-6', ratio: 'aspect-[4/3]' } : rhythm[i % 5];
                return (
                  <m.div key={p.slug} className={cell.span} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.55, delay: Math.min(i, 5) * 0.05, ease: [0.22, 1, 0.36, 1] }}>
                    <ProjectCard project={p} ratio={cell.ratio} level="h2" sizes={cell.span.endsWith('12') ? '92vw' : '(min-width: 768px) 54vw, 92vw'} />
                  </m.div>
                );
              })}
            </AnimatePresence>
          </div>
        </LazyMotion>
      </section>
      <ClosingCta />
    </>
  );
}
