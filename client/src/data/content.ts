import { BRAND, CONTACT } from './brand';
import type { ImageName } from '../components/Picture';
import type { Faq } from './services';

export const process: { name: string; summary: string; image: ImageName; alt: string; steps: { title: string; body: string }[] }[] = [
  {
    name: 'Discovery', summary: 'Understanding your goals, challenges and vision.', image: 'services-banner', alt: 'Warm living room looking out to a courtyard',
    steps: [{ title: 'Discovery & Briefing', body: 'We begin with deep listening. We learn your story, your needs, and how you live. We study your space, light, and style preferences to lay the foundation.' }],
  },
  {
    name: 'Concept', summary: 'Exploring ideas and crafting the right strategy.', image: 'material-board', alt: 'Marble, timber, terrazzo and stone samples laid out with a vase of leaves',
    steps: [
      { title: 'Concept Development', body: 'Ideas take shape as mood boards, spatial diagrams, and initial layouts. We explore multiple directions, not to overwhelm, but to find the one that feels inevitable.' },
      { title: '3D Visualization', body: 'Photorealistic renders bring your future space to life. Lighting, textures, and every detail, previewed so there are no surprises, only excitement.' },
      { title: 'Material Selection', body: 'We curate a refined library for your project, from veneers and stones to fabrics and finishes. Every choice is made for beauty, durability, and harmony.' },
    ],
  },
  {
    name: 'Execution', summary: 'Precision build with creativity and technology.', image: 'modular-kitchen-6-1', alt: 'Fitted kitchen with lit glass cabinetry',
    steps: [{ title: 'Execution & Craftsmanship', body: 'Our trusted network of artisans and contractors bring the design to life with precision. We manage timelines, quality checks, and deliver excellence at every milestone.' }],
  },
  {
    name: 'Handover', summary: 'Delivering, supporting and ensuring your success.', image: 'bedroom-5', alt: 'Finished bedroom with panelled walls and brass lights',
    steps: [{ title: 'Handover & Styling', body: 'The final reveal. We style, accessorize, and fine-tune every element to ensure your space feels complete and truly yours.' }],
  },
];

export const faqs: Faq[] = [
  { q: `What interior design services does ${BRAND} offer?`, a: `${BRAND} provides comprehensive interior design services, including luxury residential interiors (villas, apartments, penthouses), commercial and office spaces, modular kitchens, 3D visualization, custom furniture & joinery, and complete 60-day turnkey interior execution.` },
  { q: `How does the interior design process work at ${BRAND}?`, a: 'Our structured 6-step process includes: 1. Discovery & Site Briefing, 2. Concept & Spatial Planning, 3. 3D Photorealistic Visualization, 4. Material Selection & BOQ Finalization, 5. Turnkey Execution & Craftsmanship, and 6. Final Handover & Styling.' },
  { q: 'How long does a residential interior project take?', a: 'Most complete residential projects take between 45 to 60 days from final 3D design approval, backed by our guaranteed turnkey delivery timeline.' },
  { q: 'What is the cost of interior design services?', a: 'The cost varies depending on the project scope, square footage, material selections, and turnkey requirements. After the initial consultation and site survey, we provide a detailed, itemized BOQ with transparent pricing.' },
  { q: 'How do I book an interior design consultation?', a: `You can book a consultation directly by filling out the contact form on our website, emailing us at ${CONTACT.email}, or calling our team at ${CONTACT.phone}.` },
  { q: `What types of commercial spaces does ${BRAND} design?`, a: 'We design IT offices, corporate headquarters, law chambers, financial consultancies, co-working spaces, healthcare clinics, retail boutiques, and upscale hospitality venues.' },
  { q: `Why should I choose ${BRAND} over other interior designers?`, a: `${BRAND} offers an architectural design philosophy, 100% itemized transparent pricing with no hidden costs, guaranteed 60-day turnkey project handover, factory-grade precision joinery, and a 10-year warranty on modular fittings.` },
  { q: 'Where do you provide interior design services?', a: 'Our studio executes projects across prominent residential and commercial developments, as well as surrounding metropolitan regions.' },
];

/** Add genuine client feedback here. The home page section appears once there is at least one entry. */
export const testimonials: { quote: string; name?: string; project?: string }[] = [];
