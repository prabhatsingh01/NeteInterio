import { useId, useState } from 'react';
import type { Faq } from '../data/services';

export function FaqList({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <div className="border-t border-line">
      {items.map((item, i) => (
        <div key={item.q} className="border-b border-line">
          <h3>
            <button type="button" id={`${id}q${i}`} aria-expanded={open === i} aria-controls={`${id}a${i}`} onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between gap-6 py-6 text-left text-xl transition-colors hover:text-burgundy md:text-2xl">
              {item.q}
              <span className="relative size-4 shrink-0" aria-hidden>
                <span className="absolute inset-x-0 top-1/2 h-px bg-current" />
                <span className={`absolute inset-x-0 top-1/2 h-px bg-current transition-transform duration-500 ease-settle ${open === i ? '' : 'rotate-90'}`} />
              </span>
            </button>
          </h3>
          <div className="fold" data-open={open === i} id={`${id}a${i}`} role="region" aria-labelledby={`${id}q${i}`}>
            <div><p className="max-w-2xl pb-8 text-umber">{item.a}</p></div>
          </div>
        </div>
      ))}
    </div>
  );
}
