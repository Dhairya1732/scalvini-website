export type Category = 'sofas' | 'lounge-chairs' | 'dining' | 'benches-pouffes'

export const categories: { id: Category; label: string; description: string }[] = [
  {
    id: 'sofas',
    label: 'Sofas',
    description: 'Sculptural sectionals and three seaters, made to be lived on.',
  },
  {
    id: 'lounge-chairs',
    label: 'Lounge Chairs',
    description: 'Soft curves and confident character for reading corners and living rooms.',
  },
  {
    id: 'dining',
    label: 'Dining',
    description: 'Minimal Nordic forms for the table at the heart of the home.',
  },
  {
    id: 'benches-pouffes',
    label: 'Benches & Pouffes',
    description: 'Occasional pieces that finish a room with quiet detail.',
  },
]

export type Product = {
  slug: string
  name: string
  category: Category
  type: string
  collection?: string
  tagline: string
  description: string
  features: string[]
  image: string
}

// Product names follow the official Scalvini catalogue exactly.
// Images in /images/products are illustrative renders; replace them with
// studio photographs of each piece using the same file names.
export const products: Product[] = [
  {
    slug: 'moroso-pebble-rubble-sofa',
    name: 'Moroso Pebble Rubble Sofa',
    category: 'sofas',
    type: 'Modular Sectional Sofa',
    collection: 'Moroso Collection',
    tagline: 'Organic sculptural comfort for modern spaces.',
    description:
      'Turn your living room into a modern art gallery — with a sofa you actually want to sit on. The Moroso Pebble Rubble Sofa brings together rounded, pebble-like modules into a sculptural sectional that is as inviting as it is striking.',
    features: ['Modular sectional configuration', 'Organic, pebble-inspired forms', 'Fully upholstered construction'],
    image: '/images/products/moroso-pebble-rubble-sofa.jpg',
  },
  {
    slug: 'roma-slatted-arm-lounge-chair',
    name: 'Roma Slatted-Arm Lounge Chair',
    category: 'lounge-chairs',
    type: 'Lounge Chair',
    collection: 'Roma Lounge Chair',
    tagline: 'Soft curves. Bold character.',
    description:
      'Sink into sculpted comfort — a lounge chair that turns everyday sitting into pure relaxation. Softly curved cushioning is framed by distinctive slatted arms.',
    features: ['Slatted arm design', 'Sculpted, curved seat and back', 'Upholstered cushioning'],
    image: '/images/products/roma-slatted-arm-lounge-chair.jpg',
  },
  {
    slug: 'nordic-curved-base-dining-table',
    name: 'Nordic Curved-Base Dining Table',
    category: 'dining',
    type: 'Dining Table',
    collection: 'Nordic Collection',
    tagline: 'The art of living.',
    description:
      'Transform your space with the Nordic collection, blending minimalist aesthetics with maximum elegance. A gently curved base gives this dining table its calm, architectural presence.',
    features: ['Curved base', 'Minimalist Nordic design', 'A centrepiece for dining spaces'],
    image: '/images/products/nordic-curved-base-dining-table.jpg',
  },
  {
    slug: 'tarash-rounded-arm-lounge-chair',
    name: 'Tarash Rounded-Arm Lounge Chair',
    category: 'lounge-chairs',
    type: 'Lounge Chair',
    tagline: 'Generous curves, quietly confident.',
    description:
      'The Tarash lounge chair is defined by its softly rounded arms — an enveloping silhouette designed for unhurried evenings and comfortable conversation.',
    features: ['Rounded arms', 'Enveloping, upholstered silhouette', 'Designed for relaxed seating'],
    image: '/images/products/tarash-rounded-arm-lounge-chair.jpg',
  },
  {
    slug: 'floral-pattern-spherical-leg-bench',
    name: 'Floral-Pattern Spherical-Leg Bench',
    category: 'benches-pouffes',
    type: 'Bench',
    tagline: 'Pattern and form in quiet balance.',
    description:
      'An upholstered bench dressed in a floral pattern and set on spherical legs — a playful yet refined accent for entryways, bedrooms and living spaces.',
    features: ['Floral-pattern upholstery', 'Spherical legs', 'Versatile occasional seating'],
    image: '/images/products/floral-pattern-spherical-leg-bench.jpg',
  },
  {
    slug: 'anza-three-seater-sofa-with-wooden-base',
    name: 'Anza Three Seater Sofa with Wooden Base',
    category: 'sofas',
    type: 'Three Seater Sofa',
    tagline: 'Clean lines, grounded in wood.',
    description:
      'A three seater sofa with a clean contemporary profile, resting on a wooden base that adds warmth and a sense of permanence to the room.',
    features: ['Three seater', 'Wooden base', 'Contemporary profile'],
    image: '/images/products/anza-three-seater-sofa-wooden-base.jpg',
  },
  {
    slug: 'mobileria-three-seater-sofa-with-rounded-arm-ends',
    name: 'Mobileria Three Seater Sofa with Rounded Arm Ends',
    category: 'sofas',
    type: 'Three Seater Sofa',
    tagline: 'Softened edges, timeless shape.',
    description:
      'The Mobileria three seater pairs a relaxed, low silhouette with rounded arm ends — a softly modern sofa that settles easily into any living space.',
    features: ['Three seater', 'Rounded arm ends', 'Relaxed, low silhouette'],
    image: '/images/products/mobileria-three-seater-sofa-rounded-arm.jpg',
  },
  {
    slug: 'homiof-curved-base-accent-bench',
    name: 'Homiof Curved-Base Accent Bench',
    category: 'benches-pouffes',
    type: 'Accent Bench',
    tagline: 'A sculpted arc beneath a soft seat.',
    description:
      'An accent bench lifted on a curved base, the Homiof brings sculptural interest to the foot of a bed, a hallway or a window seat.',
    features: ['Curved base', 'Upholstered seat', 'Accent seating'],
    image: '/images/products/homiof-curved-base-accent-bench.jpg',
  },
  {
    slug: 'smile-ring-base-pouffe',
    name: 'Smile Ring-Base Pouffe',
    category: 'benches-pouffes',
    type: 'Pouffe',
    tagline: 'A small piece with a light touch.',
    description:
      'A rounded, upholstered pouffe poised on a ring base — equally at home as a footrest, an extra seat or a soft side surface.',
    features: ['Ring base', 'Rounded upholstered form', 'Footrest or occasional seat'],
    image: '/images/products/smile-ring-base-pouffe.jpg',
  },
]

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug)
}

export function getCategoryLabel(category: Category) {
  return categories.find((c) => c.id === category)?.label ?? ''
}

export function getRelatedProducts(product: Product, limit = 3) {
  const sameCategory = products.filter((p) => p.category === product.category && p.slug !== product.slug)
  const others = products.filter((p) => p.category !== product.category)
  return [...sameCategory, ...others].slice(0, limit)
}

export const featuredCollections = [
  {
    name: 'Moroso Collection',
    tagline: 'Organic sculptural comfort for modern spaces',
    description: 'Turn your living room into a modern art gallery — with a sofa you actually want to sit on.',
    slug: 'moroso-pebble-rubble-sofa',
    image: '/images/products/moroso-pebble-rubble-sofa.jpg',
  },
  {
    name: 'Roma Lounge Chair',
    tagline: 'Soft curves. Bold character',
    description: 'Sink into sculpted comfort, a lounge chair that turns everyday sitting into pure relaxation.',
    slug: 'roma-slatted-arm-lounge-chair',
    image: '/images/products/roma-slatted-arm-lounge-chair.jpg',
  },
  {
    name: 'Nordic Collection',
    tagline: 'The art of living',
    description: 'Blending minimalist aesthetics with maximum elegance.',
    slug: 'nordic-curved-base-dining-table',
    image: '/images/products/nordic-curved-base-dining-table.jpg',
  },
]
