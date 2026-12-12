import { PORTFOLIO_IMAGES, ABOUT_ASSETS, FLOATING_PHOTOS } from './assets';

export const PORTFOLIO_CATEGORIES = [
  'All',
  'Portraits',
  'Fashion',
  'Weddings',
  'Commercial',
  'Editorial',
  'Fine Art',
];

export const PORTFOLIO_WORKS = [
  {
    id: 'work-01',
    title: 'Crimson Silhouette',
    category: 'Fashion',
    year: '2026',
    location: 'Milan Studio',
    camera: 'Sony α7R V · 24mm f/1.4 GM',
    aspect: 'portrait',
    image: PORTFOLIO_IMAGES.highFashionModel,
    featured: true,
    size: 'tall',
  },
  {
    id: 'work-02',
    title: 'Golden Hour Solitude',
    category: 'Portraits',
    year: '2026',
    location: 'Paris',
    camera: 'Sony α7R V · 85mm f/1.4 GM',
    aspect: 'portrait',
    image: PORTFOLIO_IMAGES.femalePortrait,
    featured: true,
    size: 'medium',
  },
  {
    id: 'work-03',
    title: 'Vows in Monochrome',
    category: 'Weddings',
    year: '2025',
    location: 'Lake Como',
    camera: 'Sony α1 · 50mm f/1.2 GM',
    aspect: 'landscape',
    image: PORTFOLIO_IMAGES.weddingBrideGroom,
    featured: true,
    size: 'wide',
  },
  {
    id: 'work-04',
    title: 'Chronograph Study',
    category: 'Commercial',
    year: '2026',
    location: 'Geneva',
    camera: 'Sony α7R V · 90mm Macro',
    aspect: 'portrait',
    image: PORTFOLIO_IMAGES.wristwatchCommercial,
    featured: true,
    size: 'medium',
  },
  {
    id: 'work-05',
    title: 'Brutalist Light',
    category: 'Editorial',
    year: '2025',
    location: 'Tokyo',
    camera: 'Sony α7R V · 24mm f/1.4 GM',
    aspect: 'portrait',
    image: PORTFOLIO_IMAGES.architectureConcrete,
    featured: true,
    size: 'tall',
  },
  {
    id: 'work-06',
    title: 'Alpine Mist',
    category: 'Fine Art',
    year: '2025',
    location: 'Dolomites',
    camera: 'Sony α1 · 35mm f/1.4 GM',
    aspect: 'landscape',
    image: PORTFOLIO_IMAGES.mountainPeaks,
    featured: true,
    size: 'wide',
  },
  {
    id: 'work-07',
    title: 'Chiaroscuro Study',
    category: 'Portraits',
    year: '2026',
    location: 'London',
    camera: 'Sony α7R V · 85mm f/1.4 GM',
    aspect: 'portrait',
    image: PORTFOLIO_IMAGES.monochromePortrait,
    featured: false,
    size: 'medium',
  },
  {
    id: 'work-08',
    title: 'Big Sur Dusk',
    category: 'Fine Art',
    year: '2025',
    location: 'California',
    camera: 'Sony α1 · 24mm f/1.4 GM',
    aspect: 'landscape',
    image: PORTFOLIO_IMAGES.coastalCliffside,
    featured: false,
    size: 'wide',
  },
  {
    id: 'work-09',
    title: 'Nocturne Passage',
    category: 'Editorial',
    year: '2026',
    location: 'Prague',
    camera: 'Sony α7R V · 35mm f/1.4 GM',
    aspect: 'landscape',
    image: PORTFOLIO_IMAGES.loneFigureStreet,
    featured: false,
    size: 'medium',
  },
  {
    id: 'work-10',
    title: 'Gaze in Shadow',
    category: 'Portraits',
    year: '2025',
    location: 'New York',
    camera: 'Sony α7R V · 85mm f/1.4 GM',
    aspect: 'portrait',
    image: PORTFOLIO_IMAGES.malePortrait,
    featured: false,
    size: 'medium',
  },
  {
    id: 'work-11',
    title: 'Quiet Devotion',
    category: 'Weddings',
    year: '2026',
    location: 'Vienna',
    camera: 'Sony α1 · 50mm f/1.2 GM',
    aspect: 'landscape',
    image: PORTFOLIO_IMAGES.romanticCouple,
    featured: false,
    size: 'wide',
  },
  {
    id: 'work-12',
    title: 'Kinetic Grace',
    category: 'Fine Art',
    year: '2026',
    location: 'Berlin',
    camera: 'Sony α1 · 50mm f/1.2 GM',
    aspect: 'landscape',
    image: PORTFOLIO_IMAGES.dancerSilhouette,
    featured: false,
    size: 'medium',
  },
];

// Spatial 3D coordinates for all 24 floating printed photographs
// Safely inset (15%..85% X, 22%..82% Y) and positive Z-planes (>=15px) so all 24 plates are unclipped & hoverable
export const FLOATING_GALLERY_ITEMS = FLOATING_PHOTOS.map((src, idx) => {
  const layer = idx % 3; // 0: foreground, 1: midground, 2: background
  const col = idx % 6;
  const row = Math.floor(idx / 6);

  const leftPct = 15 + col * 14 + (row % 2 === 0 ? -1 : 1);
  const topPct = 22 + row * 19 + ((idx % 3) - 1) * 2.5;

  const zDepth = layer === 0 ? 130 : layer === 1 ? 65 : 15;
  const rotY = ((idx % 5) - 2) * 5;
  const rotX = ((idx % 3) - 1) * 3.5;
  const rotZ = ((idx % 7) - 3) * 2.8;
  const width = layer === 0 ? 195 : layer === 1 ? 170 : 145;

  return {
    id: `float-${idx + 1}`,
    src,
    layer,
    leftPct,
    topPct,
    z: zDepth,
    rotateX: rotX,
    rotateY: rotY,
    rotateZ: rotZ,
    width,
    label: `Plate ${String(idx + 1).padStart(2, '0')}`,
  };
});

export const SERVICES_DATA = [
  {
    id: 'portrait',
    number: '01',
    title: 'Portrait Photography',
    description:
      'Intimate, character-driven studio and environmental portraiture sculpted with directional cinema lighting.',
    image: PORTFOLIO_IMAGES.femalePortrait,
    deliverables: ['Editorial Lighting Setup', 'Medium-Format Retouching', 'Archival Fine Prints'],
  },
  {
    id: 'wedding',
    number: '02',
    title: 'Wedding Photography',
    description:
      'Documentary elegance and timeless emotional storytelling for destination weddings and private celebrations.',
    image: ABOUT_ASSETS.capturingWedding,
    deliverables: ['Full-Day Coverage', 'Film & Digital Hybrid', 'Heirloom Linen Album'],
  },
  {
    id: 'fashion',
    number: '03',
    title: 'Fashion Photography',
    description:
      'High-contrast runway, lookbook, and campaign imagery crafted for luxury ateliers and independent designers.',
    image: ABOUT_ASSETS.capturingFashion,
    deliverables: ['Creative Direction', 'Studio & Location Production', 'Campaign Grading'],
  },
  {
    id: 'commercial',
    number: '04',
    title: 'Commercial Photography',
    description:
      'Precision product and luxury brand storytelling engineered for global print, billboard, and digital campaigns.',
    image: PORTFOLIO_IMAGES.wristwatchCommercial,
    deliverables: ['Macro & Still Life', 'Tethered Art Direction', 'Multi-Ratio Licensing'],
  },
  {
    id: 'event',
    number: '05',
    title: 'Event Photography',
    description:
      'Discreet, atmospheric coverage of gallery openings, private galas, and cultural exhibitions.',
    image: ABOUT_ASSETS.exhibitionSpace,
    deliverables: ['Same-Night Press Selects', 'Ambient Low-Light Capture', 'Private Online Gallery'],
  },
  {
    id: 'editorial',
    number: '06',
    title: 'Creative Editorial Photography',
    description:
      'Conceptual visual essays and architectural studies designed for magazines, monographs, and cultural journals.',
    image: ABOUT_ASSETS.studioLighting,
    deliverables: ['Visual Concepting', 'Bespoke Set Lighting', 'Exhibition-Ready Plates'],
  },
];
