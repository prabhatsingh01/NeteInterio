import { useState } from 'react';
import { testimonials } from '../data/content';

/** Shows nothing until real client feedback is added to data/content.ts. */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  if (!testimonials.length) return null;
  const item = testimonials[index];
  const move = (by: number) => setIndex((index + by + testimonials.length) % testimonials.length);
  return (
    <section className="section-gap bg-linen" aria-labelledby="clients">
      <div className="shell max-w-5xl text-center">
        <h2 id="clients" className="text-heading">In our clients' words</h2>
        <figure key={index} className="fade-up mt-12" aria-live="polite">
          <blockquote className="font-display text-3xl leading-snug md:text-4xl">{item.quote}</blockquote>
          <figcaption className="mt-6 text-umber">{[item.name, item.project].filter(Boolean).join(', ')}</figcaption>
        </figure>
        {testimonials.length > 1 && (
          <div className="mt-10 flex justify-center gap-4">
            <button type="button" className="btn btn-line" onClick={() => move(-1)}>Previous</button>
            <button type="button" className="btn btn-line" onClick={() => move(1)}>Next</button>
          </div>
        )}
      </div>
    </section>
  );
}
