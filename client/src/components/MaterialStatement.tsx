import { useRef } from 'react';
import { useScrollEffect } from '../lib/motion';
import { Picture, type ImageName } from './Picture';
import { ArrowLink } from './ui';

const TEXT = 'We strip away the superfluous to reveal the essential poetry of light, material, and form.';
// Resting offset of each piece once the board has come apart, in percent of the board. `tall` is for portrait screens.
const PIECES: { name: ImageName; x: number; y: number; r: number; tall: [x: number, y: number] }[] = [
  { name: 'board-wood', x: -20, y: 25, r: -5, tall: [6, 54] },
  { name: 'board-stone', x: 22, y: 27, r: 6, tall: [-8, 44] },
  { name: 'board-travertine', x: 20, y: -21, r: 4, tall: [-12, -58] },
  { name: 'board-terrazzo', x: 2, y: 82, r: -3, tall: [-6, 100] },
  { name: 'board-marble', x: -22, y: -20, r: -4, tall: [4, -56] },
];

/** The studio's own material board comes apart as the statement darkens word by word. */
export function MaterialStatement() {
  const ref = useRef<HTMLElement>(null);
  useScrollEffect(ref, ({ gsap, root, portrait }) => {
    // On small screens the pieces cross the text, so it waits until they have parted.
    const late = portrait || window.innerHeight < 500;
    const words = [...root.querySelectorAll('.scrub-word')];
    const copy = root.querySelector('.statement-copy')!;
    root.classList.add('scrub-on');
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.6,
        onUpdate: ({ progress }) => { const lit = Math.max(0, (progress - (late ? 0.5 : 0.4)) / (late ? 0.38 : 0.45)) * words.length; words.forEach((w, i) => w.classList.toggle('is-lit', i < lit)); },
      },
    });
    timeline
      .fromTo('.board-piece', { x: 0, y: 0, xPercent: 0, yPercent: 0, rotation: 0, scale: portrait ? 0.64 : 0.86 }, { xPercent: (i: number) => (portrait ? PIECES[i].tall[0] : PIECES[i].x), yPercent: (i: number) => (portrait ? PIECES[i].tall[1] : PIECES[i].y), rotation: (i: number) => PIECES[i].r, scale: 1, duration: 0.55, ease: 'power2.inOut', stagger: 0.02 }, 0.04)
      .from(copy, { autoAlpha: 0, y: 40, duration: 0.2 }, late ? 0.42 : 0.3)
      .to({}, { duration: 0.12 });
    return () => root.classList.remove('scrub-on');
  });
  return (
    <section ref={ref} className="statement" aria-labelledby="statement">
      <div className="statement-stage">
        <div className="statement-board" aria-hidden>
          {PIECES.map((p) => (
            <div key={p.name} className="board-piece" style={{ '--x': `${p.x}%`, '--y': `${p.y}%`, '--tx': `${p.tall[0]}%`, '--ty': `${p.tall[1]}%`, '--r': `${p.r}deg` } as React.CSSProperties}>
              <Picture name={p.name} alt="" fit="contain" sizes="(orientation: landscape) 80vw, 140vw" />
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
