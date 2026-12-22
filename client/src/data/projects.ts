import type { ImageName } from '../components/Picture';

export const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'residential', label: 'Residential' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'hospitality', label: 'Hospitality' },
  { id: 'kitchens', label: 'Kitchens' },
  { id: 'bedrooms', label: 'Bedrooms' },
  { id: 'living-spaces', label: 'Living Spaces' },
] as const;
export type FilterId = (typeof FILTERS)[number]['id'];

export interface Project {
  slug: string; name: string; title: string; category: 'Residential' | 'Commercial' | 'Hospitality';
  tags: FilterId[]; location: string; year: string; style: string; scope: string; body: string;
  service: string; images: { name: ImageName; alt: string }[];
}

// Text is from the studio's original case studies. Alt text describes what each image shows.
export const projects: Project[] = [
  {
    slug: 'living-room', name: 'Living Room', title: 'Modern Minimalist Living Room', category: 'Residential', tags: ['residential', 'living-spaces'],
    location: 'Delhi', year: '2025', style: 'Warm Minimalism / Contemporary', scope: 'Full Living Room Renovation & Lighting Design', service: 'residential-interior-design',
    body: 'A serene living space anchored by natural materials, bespoke Italian marble flooring, and diffused atmospheric light. The layout was orchestrated around daily rituals (morning coffee by the window, evening reading on the low-profile sofa), creating an environment that feels both expansive and intimate.',
    images: [
      { name: 'living-room-1', alt: 'Living room with two deep green sofas, a round glass coffee table and lit wall niches' },
      { name: 'living-room-2', alt: 'Living room with a red sofa, slatted media wall and marble-look floor' },
      { name: 'living-room-4', alt: 'Living room with a floral corner sofa, red panelled wall and arched wall art' },
    ],
  },
  {
    slug: 'bedroom-5', name: 'Master Bedroom', title: 'Contemporary Minimalist Bedroom Suite', category: 'Residential', tags: ['residential', 'bedrooms'],
    location: 'Gurugram', year: '2025', style: 'Warm Modern Minimalist', scope: 'Master Suite, Fluted Paneling, Ambient Lighting & Joinery', service: 'residential-interior-design',
    body: 'A serene contemporary bedroom suite designed with bespoke acoustic wall paneling, integrated floating bedside tables, and soft diffused accent lighting creating a restful, uncluttered sanctuary.',
    images: [
      { name: 'bedroom-5', alt: 'Bedroom with a channelled headboard, floral artwork and brass wall lights' },
      { name: 'bedroom-5-1', alt: 'Fitted wardrobes and a dressing table with an arched mirror beside full-height curtains' },
      { name: 'bedroom-5-2', alt: 'Bedroom with bronze-framed glass wardrobes and cove lighting' },
    ],
  },
  {
    slug: 'modular-kitchen-6', name: 'Modular Kitchen', title: 'Contemporary Matte Modular Kitchen', category: 'Residential', tags: ['residential', 'kitchens'],
    location: 'Noida', year: '2025', style: 'Contemporary European Minimalist', scope: 'Modular Kitchen, Acrylic Shutters, Quartz Countertop & Profile Lighting', service: 'modular-kitchen-design',
    body: 'A high-efficiency contemporary modular kitchen featuring seamless handleless cabinetry, durable quartz countertops, smart Blum soft-close hardware, and concealed LED profile illumination.',
    images: [
      { name: 'modular-kitchen-6', alt: 'Grey modular kitchen with a dark countertop, lit glass cabinets and two bar stools' },
      { name: 'modular-kitchen-6-1', alt: 'Kitchen with a tall lit display unit and a marble-look backsplash' },
    ],
  },
  {
    slug: 'conference', name: 'Meeting Room', title: 'Executive Boardroom & Conference Suite', category: 'Commercial', tags: ['commercial'],
    location: 'Gurugram', year: '2024', style: 'Modern Corporate', scope: 'Conference Room, AV Integration, Custom Conference Table', service: 'commercial-interior-design',
    body: 'An executive boardroom engineered for high-stakes decision making. Featuring integrated smart video conferencing technology, acoustic timber slat paneling, leather seating, and custom conference table joinery.',
    images: [{ name: 'conference', alt: 'Boardroom with a long timber table, mesh chairs and a wall-mounted screen' }],
  },
  {
    slug: 'reception', name: 'Reception', title: 'Corporate Reception & Lobby', category: 'Commercial', tags: ['commercial'],
    location: 'Delhi', year: '2024', style: 'Monumental Modernism', scope: 'Lobby Interior, Backlit Travertine & Bespoke Signage', service: 'commercial-interior-design',
    body: 'The first impression of a brand distilled into spatial form. This corporate reception area uses scale, symmetry, polished travertine, and a curated material palette to communicate authority and welcome in equal measure.',
    images: [{ name: 'corporate-reception', alt: 'Reception with a curved timber desk, black pendant lights and a slatted partition' }],
  },
  {
    slug: 'dining-area', name: 'Dining Area', title: 'Contemporary Dining & Bar Lounge', category: 'Residential', tags: ['residential', 'living-spaces'],
    location: 'Garden Villa', year: '2024', style: 'Warm Modern Luxury', scope: 'Dining Room, Custom Marble Table & Bar Integration', service: 'residential-interior-design',
    body: 'An inviting entertaining zone blending an 8-seater custom Italian marble dining table, bespoke fluted glass bar unit, and curated pendant lighting.',
    images: [
      { name: 'dining-area', alt: 'Dining area with upholstered chairs, a dark media wall and sliding glass doors' },
      { name: 'breakfast-counter', alt: 'Breakfast counter with two woven chairs beside panelled, patterned walls' },
    ],
  },
  {
    slug: 'bedroom-3', name: 'Luxury Master Bedroom', title: 'Luxury Master Bedroom Suite', category: 'Residential', tags: ['residential', 'bedrooms'],
    location: 'Gurugram', year: '2025', style: 'Contemporary Luxury', scope: 'Master Suite, Walk-in Wardrobe & Acoustic Bedhead', service: 'residential-interior-design',
    body: 'A tranquil sanctuary designed for deep rest. Custom fluted paneling, soft atmospheric cove lighting, integrated nightstands, and a muted textural palette create a restful haven detached from urban hustle.',
    images: [
      { name: 'bedroom-3', alt: 'Bedroom with a grey bed, two wingback chairs and layered ceiling lighting' },
      { name: 'bedroom-4', alt: 'Bedroom with a blush panelled headboard wall and hand-drawn bird wallpaper' },
      { name: 'bedroom-view-1', alt: 'Bedroom with a navy and yellow bed, timber floor and yellow armchairs' },
      { name: 'bedroom-view-2', alt: 'The same navy and yellow bedroom seen towards the desk and television' },
    ],
  },
  {
    slug: 'modular-kitchen', name: 'Island Kitchen', title: 'Luxury Modular Island Kitchen', category: 'Residential', tags: ['residential', 'kitchens'],
    location: 'Noida', year: '2025', style: 'Modern European Minimalist', scope: 'Modular Kitchen, Quartz Island, German Hardware & Pantry', service: 'modular-kitchen-design',
    body: 'A high-performance modular kitchen crafted for culinary enthusiasts. Anti-fingerprint matte PU shutters, seamless quartz waterfall island, smart Blum soft-close fittings, and concealed pantry storage harmonize function and beauty.',
    images: [
      { name: 'modular-kitchen-5', alt: 'L-shaped kitchen with pale shutters, a black granite counter and open timber shelves' },
      { name: 'modular-kitchen-4', alt: 'Kitchen with blush cabinets, a marble-look backsplash and lit plinths' },
    ],
  },
  {
    slug: 'library', name: 'Study & Library', title: 'Study Room & Custom Home Library', category: 'Residential', tags: ['residential', 'living-spaces'],
    location: 'Delhi', year: '2024', style: 'Classical Contemporary', scope: 'Floor-to-Ceiling Millwork, Desk Joinery & Reading Nook', service: 'custom-furniture-joinery',
    body: 'A quiet intellectual retreat equipped with floor-to-ceiling custom oak millwork, brass ladder rail, integrated warm LED shelf lighting, and ergonomic writing desk.',
    images: [{ name: 'library', alt: 'Study with full-height bookshelves, a white desk and a pink sofa with patterned cushions' }],
  },
  {
    slug: 'false-ceiling', name: 'False Ceiling', title: 'Architectural Ceiling & Ambient Lighting', category: 'Residential', tags: ['residential'],
    location: 'Delhi', year: '2025', style: 'Modern Architectural', scope: 'Cove Lighting, Magnetic Tracks & Gypsum Ceiling Framing', service: 'residential-interior-design',
    body: 'Precision-crafted gypsum ceilings with concealed magnetic track lights, indirect cove illumination, and flush air-conditioning vents for seamless minimal interiors.',
    images: [
      { name: 'false-ceiling-1', alt: 'Circular ceiling recess with concealed lighting, seen from below' },
      { name: 'false-ceiling-2', alt: 'Plain white ceiling with recessed downlights and two fans' },
    ],
  },
  {
    slug: 'workspace', name: 'Office Workstation', title: 'Modern Corporate Workspace', category: 'Commercial', tags: ['commercial'],
    location: 'Noida', year: '2024', style: 'Industrial Chic & Biophilic', scope: 'Open Plan Office, Executive Cabins & Acoustic Design', service: 'commercial-interior-design',
    body: 'An open-plan commercial workspace designed to balance collaboration with focused, deep work. Acoustic zoning, biophilic elements, ergonomic workstations, and a restrained material palette create a professional environment that does not sacrifice warmth.',
    images: [
      { name: 'workspace', alt: 'Meeting space with a long table, light-bulb wall graphics and a world map' },
      { name: 'office-workstation', alt: 'Office with a long counter, glass screens and black ceiling baffles' },
    ],
  },
  {
    slug: 'chamber', name: 'Chamber', title: 'Private Executive Law Chamber', category: 'Commercial', tags: ['commercial'],
    location: 'Delhi', year: '2024', style: 'Sophisticated Traditional Modern', scope: 'Senior Partner Chamber, Briefcase Storage & Library', service: 'commercial-interior-design',
    body: 'An executive chamber reflecting stature, trust, and intellect. Dark walnut paneling, brass accents, bespoke legal document storage, and rich leather executive armchairs.',
    images: [{ name: 'chamber', alt: 'Private chamber with a sculptural timber desk, window blinds and a timber-framed wall panel' }],
  },
  {
    slug: 'salon', name: 'Salon', title: 'Boutique Beauty Salon Interior', category: 'Commercial', tags: ['commercial'],
    location: 'Ghaziabad', year: '2024', style: 'Chic Parisian Modern', scope: 'Hair Styling Stations, Spa Rooms & Lighting Optimization', service: 'commercial-interior-design',
    body: 'A high-end salon space designed with CRI 95+ true-color mirror lighting, terrazzo flooring, curved arches, and plush velvet waiting chairs.',
    images: [{ name: 'salon', alt: 'Salon with grey styling chairs, lit mirrors and black pendant lamps' }],
  },
  {
    slug: 'cafe-interior', name: 'Cafe', title: 'Boutique Artisan Cafe & Coffee Bar', category: 'Hospitality', tags: ['hospitality'],
    location: 'Jaipur', year: '2024', style: 'Warm Contemporary Bistro', scope: 'Cafe Interior, Espresso Bar, Curved Millwork & Dining Layout', service: 'commercial-interior-design',
    body: 'An artisanal cafe concept harmonizing curved natural wood finishes, warm cove lighting, and plush velvet seating to curate an inviting, design-forward gathering space.',
    images: [
      { name: 'cafe', alt: 'Cafe with tan bench seating, timber columns and marble-topped tables' },
      { name: 'cafe-top-view', alt: 'Cutaway model of the cafe seen from above' },
    ],
  },
  {
    slug: 'rooftop-restaurant', name: 'Rooftop Restaurant', title: 'Skyline Rooftop Lounge & Restaurant', category: 'Hospitality', tags: ['hospitality'],
    location: 'Goa', year: '2024', style: 'Mediterranean Tropical Modern', scope: 'Terrace Dining, Weatherproof Pergola & Mood Lighting', service: 'commercial-interior-design',
    body: 'A vibrant rooftop hospitality venue offering panoramic city views, lush landscaping, custom rattan furniture, and architectural pergolas.',
    images: [{ name: 'rooftop-restaurant', alt: 'Rooftop restaurant at night with woven tables, planting and a slatted pergola' }],
  },
  {
    slug: 'hotel-lobby', name: 'Hotel Lobby', title: 'Grand Hospitality Reception & Lounge', category: 'Hospitality', tags: ['hospitality'],
    location: 'Udaipur', year: '2024', style: 'Contemporary Hospitality', scope: 'Reception Desk, Waiting Lounge, Ambient Lighting & Spatial Planning', service: 'commercial-interior-design',
    body: 'A welcoming hospitality reception area featuring warm brick textures, architectural spotlighting, a bespoke reception desk, and comfortable guest lounge seating.',
    images: [{ name: 'hospitality-reception', alt: 'Reception with a brick feature wall, angled marble and timber desk and tan seating' }],
  },
  {
    slug: 'fine-dining', name: 'Fine Dining Area', title: 'Contemporary Dining & Breakfast Lounge', category: 'Hospitality', tags: ['hospitality'],
    location: 'Mumbai', year: '2024', style: 'Warm Modern Luxury', scope: 'Dining Counter, Custom Stools, Wallpaper Paneling & Cove Lighting', service: 'commercial-interior-design',
    body: 'An intimate dining and lounge space blending a contemporary breakfast counter, designer seating, custom wall mouldings, and architectural ceiling fixtures.',
    images: [{ name: 'breakfast-counter', alt: 'Dining counter with woven chairs, patterned wall panels and crescent ceiling lights' }],
  },
];

export const featured = projects.slice(0, 6);
export const findProject = (slug?: string) => projects.find((p) => p.slug === slug);
