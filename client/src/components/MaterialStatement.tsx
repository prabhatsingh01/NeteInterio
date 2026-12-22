import { useRef } from 'react';
import { useScrollEffect } from '../lib/motion';
import { Picture, type ImageName } from './Picture';
import { ArrowLink } from './ui';

const TEXT = 'We strip away the superfluous to reveal the essential poetry of light, material, and form.';
// Resting offset of each piece once the board has come apart, in percent of the board.
const PIECES: { name: ImageName; x: number; y: number; r: number }[] = [
  { name: 'board-wood', x: -20, y: 25, r: -5 },
  { name: 'board-stone', x: 22, y: 27, r: 6 },
  { name: 'board-travertine', x: 20, y: -21, r: 4 },
  { name: 'board-terrazzo', x: 2, y: 82, r: -3 },
  { name: 'board-marble', x: -22, y: -20, r: -4 },
];

/** The studio's own material board comes apart as the statement darkens word by word. */
export function MaterialStatement() {
  const ref = useRef<HTMLElement>(null);
  useScrollEffect(ref, ({ gsap, root }) => {
    const words = [...root.querySelectorAll('.scrub-word')];
    const copy = root.querySelector('.statement-copy')!;
    root.classList.add('scrub-on');
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.6,
        onUpdate: ({ progress }) => { const lit = Math.max(0, (progress - 0.4) / 0.45) * words.length; words.forEach((w, i) => w.classList.toggle('is-lit', i < lit)); },
      },
    });
    timeline
      .fromTo('.board-piece', { x: 0, y: 0, xPercent: 0, yPercent: 0, rotation: 0, scale: 0.86 }, { xPercent: (i: number) => PIECES[i].x, yPercent: (i: number) => PIECES[i].y, rotation: (i: number) => PIECES[i].r, scale: 1, duration: 0.55, ease: 'power2.inOut', stagger: 0.02 }, 0.04)
      .from(copy, { autoAlpha: 0, y: 40, duration: 0.2 }, 0.3)
      .to({}, { duration: 0.12 });
    return () => root.classList.remove('scrub-on');
  });
  return (
    <section ref={ref} className="statement" aria-labelledby="statement">
      <div className="statement-stage">
        <div className="statement-board" aria-hidden>
          {PIECES.map((p) => (
            <div key={p.name} className="board-piece" style={{ '--x': `${p.x}%`, '--y': `${p.y}%`, '--r': `${p.r}deg` } as React.CSSProperties}>
              <Picture name={p.name} alt="" fit="contain" sizes="(min-width: 1024px) 80vw, 100vw" />
            </div>
          ))}
        </div>
        <div className="statement-copy">
          <h2 id="statement" className="text-statement leading-[1.08]">
            {TEXT.split(' ').map((w, i) => <span key={i} className="scrub-word">{w} </span>)}
          </h2>
          <ArrowLink to="/about" className="mt-8">Discover our approach</ArrowLink>
        </div>
      </div>
    </section>
  );
}
