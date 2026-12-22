import { BRAND } from './brand';
import type { ImageName } from '../components/Picture';

export interface Faq { q: string; a: string }
export interface Service {
  slug: string; name: string; h1: string; short: string; quote: string; body: string;
  image: ImageName; imageAlt: string; detailImage: ImageName; detailAlt: string;
  scope: string[]; faqs: Faq[]; metaTitle: string; metaDescription: string;
}

export const services: Service[] = [
  {
    slug: 'residential-interior-design', name: 'Residential Interiors', h1: 'Residential Interior Design',
    short: 'Bespoke living spaces shaped around how you actually inhabit your home.',
    quote: 'Tailored living spaces shaped around how you actually inhabit your home.',
    body: `At ${BRAND}, our residential interior design services merge architectural elegance with everyday comfort. From modern minimalist apartments to expansive luxury villas, we craft personalized homes tailored to your lifestyle, aesthetics, and functional requirements.`,
    image: 'services-banner', imageAlt: 'Living room with a cream sectional sofa, marble coffee table and warm cove lighting',
    detailImage: 'bedroom-5', detailAlt: 'Bedroom with a channelled upholstered headboard and panelled walls',
    scope: ['Custom spatial layout and floor planning', 'Full-home turnkey interior execution', 'Living room and master suite concept styling', 'Architectural lighting and false ceiling design', 'Custom built-in wardrobes and storage joinery', 'Premium material and finish curation'],
    faqs: [
      { q: 'What is included in full-home residential interior design?', a: 'Our residential interior design covers end-to-end solutions: initial concept moodboards, 2D layout planning, 3D photorealistic visualization, material selection, false ceiling & electrical layout, custom furniture manufacturing, modular kitchen integration, and turnkey on-site execution.' },
      { q: 'How long does a residential interior project take?', a: 'Most complete residential projects take between 45 to 60 days from final 3D design approval, backed by our guaranteed turnkey delivery timeline.' },
      { q: 'Do you design individual rooms or only full homes?', a: 'While we specialize in comprehensive full-home transformations, we also take on individual luxury master bedrooms, living rooms, and specialized dining or lounge spaces.' },
    ],
    metaTitle: `Residential Interior Design in Delhi NCR | ${BRAND}`,
    metaDescription: `Residential interior design for apartments and villas in Delhi NCR: layouts, 3D visualization, wardrobes, lighting and turnkey execution by ${BRAND}.`,
  },
  {
    slug: 'modular-kitchen-design', name: 'Modular Kitchens', h1: 'Modular Kitchen Design',
    short: 'Precision-engineered kitchen systems that balance ergonomics and warmth.',
    quote: 'Precision-engineered kitchens balancing effortless workflow and timeless aesthetics.',
    body: `Craft the culinary heart of your home with ${BRAND}'s custom modular kitchen design. Combining German-engineered hardware (Blum/Hettich), anti-scratch acrylic and PU finishes, quartz and granite countertops, and smart pantry units, our kitchens are built for durability, efficiency, and timeless beauty.`,
    image: 'modular-kitchen-6', imageAlt: 'Grey handleless modular kitchen with glass display units and a breakfast counter',
    detailImage: 'modular-kitchen-6-1', detailAlt: 'Tall glass-fronted kitchen unit with internal lighting',
    scope: ['Island, parallel, L-shaped and U-shaped kitchen layouts', 'German soft-close hinges and tandem drawers', 'Anti-fingerprint acrylic, PU and veneer shutters', 'Seamless quartz countertops and backsplashes', 'Smart pull-out pantries, magic corners and cutlery trays', 'Built-in appliance integration (oven, hob, chimney)'],
    faqs: [
      { q: 'What materials do you use for modular kitchens?', a: 'We utilize boiling waterproof (BWP / Marine grade) HDHMR and plywood carcasses, finished with anti-scratch acrylic, PU lacquer, laminate, or natural veneer, fitted with premium Blum or Hettich hardware.' },
      { q: 'What is the typical warranty on modular kitchens?', a: 'Our modular kitchens come with up to a 10-year warranty on hardware mechanisms and comprehensive structural guarantees on all cabinetry.' },
    ],
    metaTitle: `Modular Kitchen Design in Delhi NCR | ${BRAND}`,
    metaDescription: `Custom modular kitchen design with soft-close German hardware, acrylic and PU finishes, quartz countertops and smart storage, by ${BRAND} in Delhi NCR.`,
  },
  {
    slug: 'commercial-interior-design', name: 'Commercial & Office Interiors', h1: 'Commercial & Office Interiors',
    short: 'Offices, retail, and hospitality environments designed for impact and productivity.',
    quote: 'High-performance workspaces that inspire productivity and reflect brand prestige.',
    body: `${BRAND} delivers sophisticated commercial interior design for corporate headquarters, boutique offices, executive chambers, conference rooms, cafes, and retail spaces. We engineer environments that foster collaboration, reflect brand identity, and enhance operational workflow.`,
    image: 'conference', imageAlt: 'Conference room with a long timber table, mesh chairs and a suspended light frame',
    detailImage: 'office-workstation', detailAlt: 'Office with a long reception counter and linear ceiling baffles',
    scope: ['Ergonomic open-plan and executive workstations', 'Acoustic wall paneling and sound isolation', 'Brand-centric reception and client lounges', 'High-tech conference and boardroom automation', 'Commercial HVAC, lighting and safety integration', 'Durable high-traffic commercial materials'],
    faqs: [
      { q: `What types of commercial spaces does ${BRAND} design?`, a: 'We design IT offices, corporate headquarters, law chambers, financial consultancies, co-working spaces, healthcare clinics, retail boutiques, and upscale hospitality venues.' },
      { q: 'How do you handle acoustic management in commercial spaces?', a: 'We incorporate acoustic felt wall paneling, sound-absorbing ceiling baffles, double-glazed acoustic glass partitions, and specialized carpeting to minimize reverberation.' },
    ],
    metaTitle: `Commercial & Office Interior Design in Delhi NCR | ${BRAND}`,
    metaDescription: 'Commercial interior design for offices, conference rooms, chambers, cafes and retail in Delhi NCR, planned around your brand and how your team works.',
  },
  {
    slug: 'turnkey-interior-execution', name: 'Turnkey Contracting', h1: 'Turnkey Interior Execution',
    short: 'End-to-end project delivery within a guaranteed 60-day timeline.',
    quote: 'A seamless single-window execution with guaranteed 60-day project handover.',
    body: `${BRAND}'s turnkey interior contracting service takes care of everything from civil modifications, plumbing, electricals, false ceiling, painting, carpentry, to final handover. You get a single point of accountability, transparent milestone-based billing, and zero contractor coordination hassles.`,
    image: 'bedroom-5-2', imageAlt: 'Finished bedroom with glass-fronted wardrobes, full-height curtains and a polished floor',
    detailImage: 'false-ceiling-1', detailAlt: 'Circular false ceiling with concealed cove lighting around a fan',
    scope: ['Guaranteed 60-day on-time delivery', 'Dedicated on-site project manager and daily logs', 'Civil, plumbing, electrical and HVAC contracting', 'False ceiling, wall treatments and premium painting', 'Factory-finished joinery and precision installation', 'Post-handover deep cleaning and quality certification'],
    faqs: [
      { q: 'What does turnkey interior execution include?', a: 'Turnkey execution means we manage the entire project from bare shell to move-in ready handover, including all procurement, labor supervision, civil work, carpentry, electrical, plumbing, painting, and site cleaning.' },
      { q: 'How do you guarantee a 60-day timeline?', a: 'For standard 2BHK, 3BHK, and 4BHK residences, our turnkey execution is completed within a guaranteed 60-day timeline from civil clearance, backed by standardized production and dedicated supervision.' },
    ],
    metaTitle: `Turnkey Interior Solutions in Delhi NCR | ${BRAND}`,
    metaDescription: 'Turnkey interior contracting in Delhi NCR: civil, electrical, false ceiling, carpentry, painting and handover with one point of accountability.',
  },
  {
    slug: '3d-interior-visualization', name: '3D Visualization', h1: '3D Interior Visualization',
    short: "Photorealistic renders that let you walk through your space before it's real.",
    quote: 'Walk through your finished space in photorealistic detail before construction begins.',
    body: `Eliminate guesswork with ${BRAND}'s high-definition 3D architectural visualization services. We produce true-to-scale 3D models with realistic lighting calculations, exact material textures, and walkthrough animations so you can visualize and refine every element before work begins on-site.`,
    image: 'cafe-top-view', imageAlt: 'Cutaway 3D model of a cafe seen from above, showing seating and lighting in each room',
    detailImage: 'bedroom-3', detailAlt: 'Bedroom visualization with layered ceiling lighting, armchairs and a grey rug',
    scope: ['4K photorealistic still renders and material previews', '360-degree panoramic virtual walkthroughs', 'Accurate daylight and artificial lighting simulation', 'Exact texture mapping (marbles, woods, fabrics)', '2D furniture layout to 3D spatial translation', 'Zero-error pre-execution design validation'],
    faqs: [
      { q: 'How accurate are the 3D renders compared to final execution?', a: 'Our 3D renders are 1:1 true-to-scale architectural representations using exact materials, finishes, lighting fixtures, and dimensions sourced from our approved vendors.' },
    ],
    metaTitle: `3D Interior Visualization & Walkthroughs | ${BRAND}`,
    metaDescription: `See your interior before work begins. True-to-scale 3D renders, lighting simulation and walkthroughs from the ${BRAND} studio in Delhi NCR.`,
  },
  {
    slug: 'custom-furniture-joinery', name: 'Custom Furniture', h1: 'Custom Furniture & Joinery',
    short: 'Custom millwork, built-in storage, and bespoke pieces crafted for you.',
    quote: 'Artisan-crafted furniture tailored to the precise proportions of your space.',
    body: `When off-the-shelf furniture fails to fit your dimensions or match your aesthetic vision, ${BRAND} crafts bespoke furniture and joinery. From walk-in closets and TV consoles to dining tables and accent armchairs, our master carpenters construct durable, elegant pieces tailored to your exact lifestyle.`,
    image: 'library', imageAlt: 'Study with full-height white bookshelves, a slim desk and a pink sofa',
    detailImage: 'bedroom-5-1', detailAlt: 'Full-height fitted wardrobes beside a dressing table with an arched mirror',
    scope: ['Custom modular wardrobes and walk-in closets', 'Bespoke dining tables, console units and coffee tables', 'Integrated media walls, TV units and acoustic panels', 'Library bookcases, home office desks and storage', 'Hand-selected veneers, solid woods, leathers and fabrics', 'Precision German hardware'],
    faqs: [
      { q: 'Can you manufacture furniture to match my existing decor?', a: 'Yes. Our designers create bespoke pieces that harmonize with your existing architectural style, matching wood stains, metal hardware, and upholstery fabrics perfectly.' },
    ],
    metaTitle: `Custom Furniture & Joinery in Delhi NCR | ${BRAND}`,
    metaDescription: `Bespoke wardrobes, media walls, bookcases, dining tables and storage, made to the exact proportions of your space by ${BRAND}.`,
  },
];

export const findService = (slug?: string) => services.find((s) => s.slug === slug);
