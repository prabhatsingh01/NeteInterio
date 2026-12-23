import { useEffect, useRef, type RefObject } from 'react';
import type Lenis from 'lenis';

/** Scroll effects run on every screen unless the visitor asked their device for less motion. */
const MOTION_OK = '(prefers-reduced-motion: no-preference)';
/** Wheel smoothing is for a mouse only. Touch screens already have their own momentum. */
const SMOOTH_WHEEL = `(min-width: 1024px) and (pointer: fine) and ${MOTION_OK}`;
export const PORTRAIT = '(orientation: portrait)';

type Gsap = typeof import('gsap')['gsap'];
type ST = typeof import('gsap/ScrollTrigger')['ScrollTrigger'];
let loading: Promise<{ gsap: Gsap; ScrollTrigger: ST }> | undefined;
let lenis: Lenis | undefined;

const loadGsap = () => (loading ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([g, s]) => {
  g.gsap.registerPlugin(s.ScrollTrigger);
  return { gsap: g.gsap, ScrollTrigger: s.ScrollTrigger };
}));

/** Resolves once the page has loaded and the browser has a quiet moment, so effects never delay the first view. */
const settled = () => new Promise<void>((resolve) => {
  const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(() => resolve(), { timeout: 1500 }) : setTimeout(resolve, 200));
  if (document.readyState === 'complete') idle(); else window.addEventListener('load', idle, { once: true });
});

/** Runs a GSAP setup inside `ref`. Loaded when the section is close, cleaned up on unmount, and set up again if the screen is turned. */
export function useScrollEffect(ref: RefObject<HTMLElement | null>, setup: (tools: { gsap: Gsap; ScrollTrigger: ST; root: HTMLElement; portrait: boolean }) => void | (() => void)) {
  const saved = useRef(setup);
  useEffect(() => {
    const allowed = matchMedia(MOTION_OK);
    const portrait = matchMedia(PORTRAIT);
    let revert: (() => void) | undefined;
    let run = 0;
    let near = false;
    const update = () => {
      revert?.();
      revert = undefined;
      const id = ++run;
      if (!allowed.matches || !near) return;
      void settled().then(loadGsap).then((tools) => {
        if (id !== run || !ref.current) return;
        const ctx = tools.gsap.context(() => saved.current({ ...tools, root: ref.current!, portrait: portrait.matches }), ref.current);
        revert = () => ctx.revert();
      });
    };
    const approach = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      approach.disconnect();
      near = true;
      update();
    }, { rootMargin: '1500px 0px' });
    approach.observe(ref.current!);
    allowed.addEventListener('change', update);
    portrait.addEventListener('change', update);
    return () => { run = -1; approach.disconnect(); allowed.removeEventListener('change', update); portrait.removeEventListener('change', update); revert?.(); };
  }, [ref]);
}

/** Marks the `group` item crossing the middle of a touch screen, which then shows what a mouse would show on hover. */
let centre: IntersectionObserver | undefined;
export function useTouchFocus<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia('(hover: none)').matches) return;
    centre ??= new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) target.toggleAttribute('data-current', isIntersecting);
    }, { rootMargin: '-49% 0px -50% 0px' });
    centre.observe(el);
    return () => centre!.unobserve(el);
  }, []);
  return ref;
}

/** Smooth wheel scrolling, driven by GSAP's ticker so the two never drift apart. */
export function useSmoothScroll() {
  useEffect(() => {
    if (!matchMedia(SMOOTH_WHEEL).matches) return;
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
