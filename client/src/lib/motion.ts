import { useEffect, useRef, type RefObject } from 'react';
import type Lenis from 'lenis';

/** Heavy scroll effects are for large screens with a mouse and no reduced-motion preference. */
export const RICH_MOTION = '(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

type Gsap = typeof import('gsap')['gsap'];
type ST = typeof import('gsap/ScrollTrigger')['ScrollTrigger'];
let loading: Promise<{ gsap: Gsap; ScrollTrigger: ST }> | undefined;
let lenis: Lenis | undefined;

const loadGsap = () => (loading ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([g, s]) => {
  g.gsap.registerPlugin(s.ScrollTrigger);
  return { gsap: g.gsap, ScrollTrigger: s.ScrollTrigger };
}));

/** Runs a GSAP setup inside `ref`, loaded on demand and cleaned up on unmount or when the screen changes. */
export function useScrollEffect(ref: RefObject<HTMLElement | null>, setup: (tools: { gsap: Gsap; ScrollTrigger: ST; root: HTMLElement }) => void | (() => void)) {
  const saved = useRef(setup);
  useEffect(() => {
    const query = matchMedia(RICH_MOTION);
    let revert: (() => void) | undefined;
    let run = 0;
    const update = () => {
      revert?.();
      revert = undefined;
      const id = ++run;
      if (!query.matches) return;
      void loadGsap().then((tools) => {
        if (id !== run || !ref.current) return;
        const ctx = tools.gsap.context(() => saved.current({ ...tools, root: ref.current! }), ref.current);
        revert = () => ctx.revert();
      });
    };
    update();
    query.addEventListener('change', update);
    return () => { run = -1; query.removeEventListener('change', update); revert?.(); };
  }, [ref]);
}

/** Smooth wheel scrolling, driven by GSAP's ticker so the two never drift apart. */
export function useSmoothScroll() {
  useEffect(() => {
    if (!matchMedia(RICH_MOTION).matches) return;
    let stop: (() => void) | undefined;
    let cancelled = false;
    void Promise.all([loadGsap(), import('lenis')]).then(([{ gsap, ScrollTrigger }, { default: LenisClass }]) => {
      if (cancelled) return;
      const instance = new LenisClass({ lerp: 0.12, anchors: { offset: -96 } });
      const tick = (time: number) => instance.raf(time * 1000);
      instance.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      lenis = instance;
      stop = () => { gsap.ticker.remove(tick); instance.destroy(); lenis = undefined; };
    });
    return () => { cancelled = true; stop?.(); };
  }, []);
}

export function lockScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? 'hidden' : '';
  if (locked) lenis?.stop(); else lenis?.start();
}

/** Clears leftover momentum after a page change and re-measures scroll positions. */
export function settleScroll() {
  lenis?.stop();
  lenis?.start();
  void loading?.then(({ ScrollTrigger }) => ScrollTrigger.refresh());
}

let observer: IntersectionObserver | undefined;
function observe(el: Element) {
  observer ??= new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('is-in'); observer!.unobserve(entry.target); }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });
  observer.observe(el);
  return () => observer!.unobserve(el);
}

/** Browsers skip lazy images hidden by a clip-path, so start them once their section is close. */
let warmer: IntersectionObserver | undefined;
function warmImages(el: Element) {
  warmer ??= new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) if (isIntersecting) {
      target.querySelectorAll<HTMLImageElement>('img[loading=lazy]').forEach((img) => { if (img.offsetParent) img.loading = 'eager'; });
      warmer!.unobserve(target);
    }
  }, { rootMargin: '900px 0px' });
  warmer.observe(el);
  return () => warmer!.unobserve(el);
}

export function useWarmImages<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => (ref.current ? warmImages(ref.current) : undefined), []);
  return ref;
}

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (!ref.current) return;
    const stops = [observe(ref.current), warmImages(ref.current)];
    return () => stops.forEach((stop) => stop());
  }, []);
  return ref;
}
