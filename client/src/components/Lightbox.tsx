import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { AnimatePresence, domAnimation, LazyMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { useEffect, useRef } from 'react';
import type { Project } from '../data/projects';
import { lockScroll } from '../lib/motion';
import { Picture } from './Picture';

interface Props { images: Project['images']; index: number | null; onChange: (index: number | null) => void }

export function Lightbox({ images, index, onChange }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);
  const open = index !== null;
  useEffect(() => {
    if (!open) return;
    const el = dialog.current!;
    el.showModal();
    lockScroll(true);
    return () => { el.close(); lockScroll(false); };
  }, [open]);
  const move = (by: number) => index !== null && onChange((index + by + images.length) % images.length);
  const control = 'grid size-12 place-items-center border border-paper/40 transition-colors hover:bg-paper hover:text-ink';
  return (
    <dialog ref={dialog} className="lightbox on-dark" aria-label="Project images" onCancel={(e) => { e.preventDefault(); onChange(null); }}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1); }}
      onTouchStart={(e) => { touch.current = e.changedTouches[0].clientX; }}
      onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) move(d < 0 ? 1 : -1); }}>
      {index !== null && (
        <div className="flex h-full flex-col gap-4 p-4 md:p-8">
          <div className="flex items-center justify-between">
            <p aria-live="polite">Image {index + 1} of {images.length}</p>
            <button type="button" autoFocus className={control} aria-label="Close images" onClick={() => onChange(null)}><X size={20} /></button>
          </div>
          <div className="relative min-h-0 flex-1">
            <LazyMotion features={domAnimation}>
              <AnimatePresence initial={false}>
                <m.div key={index} className="absolute inset-0 [&_img]:h-full [&_img]:w-full [&_img]:object-contain" initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                  <Picture name={images[index].name} alt={images[index].alt} fit="contain" sizes="100vw" />
                </m.div>
              </AnimatePresence>
            </LazyMotion>
          </div>
          <div className="flex items-center justify-between gap-4">
            <p className="max-w-xl text-sm">{images[index].alt}</p>
            {images.length > 1 && (
              <div className="flex shrink-0 gap-2">
                <button type="button" className={control} aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft size={20} /></button>
                <button type="button" className={control} aria-label="Next image" onClick={() => move(1)}><ArrowRight size={20} /></button>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
