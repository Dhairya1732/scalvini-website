export type Category = 'sofas' | 'curved-sofas' | 'sectionals' | 'lounge-chairs'

export const categories: { id: Category; label: string; description: string }[] = [
  {
    id: 'sofas',
    label: 'Sofas',
    description: 'Three-seaters and sofa sets, hand-finished in teakwood and fabric.',
  },
  {
    id: 'curved-sofas',
    label: 'Curved Sofas',
    description: 'Low, sweeping curves designed to be seen from every side.',
  },
  {
    id: 'sectionals',
    label: 'Sectionals & Modular',
    description: 'L-shaped and modular seating, made to the space.',
  },
  {
    id: 'lounge-chairs',
    label: 'Lounge Chairs',
    description: 'Sculptural armchairs with teakwood and metal detailing.',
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

// Source: "The Italian Finish — Sofa & Lounge Collection" catalogue (29 pieces).
// Every piece is customisable in size, fabric and teakwood finish, built to order in Bhiwandi.
export const products: Product[] = [
  {
    slug: 'milano-3-seater-sofa',
    name: 'Milano 3-Seater Sofa',
    category: 'sofas',
    type: '3-Seater Sofa',
    collection: 'The Italian Finish',
    tagline: 'The quiet centrepiece of comfort.',
    description:
      'A low, generous silhouette wrapped in bouclé-soft upholstery, anchored by a hand-cut teakwood ring armrest. Milano is the quiet centrepiece of a room built around comfort.',
    features: ['Armrest: Hand-cut teakwood ring'],
    image: '/images/products/milano-3-seater-sofa.jpg',
  },
  {
    slug: 'portofino-3-seater-sofa',
    name: 'Portofino 3-Seater Sofa',
    category: 'sofas',
    type: '3-Seater Sofa',
    collection: 'The Italian Finish',
    tagline: 'A quiet dual-tone statement.',
    description:
      'A tailored three-seater finished in a dual-tone effect for a considered, layered look, built for a clean, quietly confident living room presence.',
    features: ['Dual-tone finish'],
    image: '/images/products/portofino-3-seater-sofa.jpg',
  },
  {
    slug: 'positano-3-seater-sofa',
    name: 'Positano 3-Seater Sofa',
    category: 'sofas',
    type: '3-Seater Sofa',
    collection: 'The Italian Finish',
    tagline: 'A lighter, more architectural stance.',
    description:
      'Rolled bolster arms and a slender exposed teakwood frame give Positano a lighter, more architectural stance among our seating.',
    features: ['Armrest: Rolled bolster arms', 'Structure: Exposed teakwood frame'],
    image: '/images/products/positano-3-seater-sofa.jpg',
  },
  {
    slug: 'torino-3-seater-sofa',
    name: 'Torino 3-Seater Sofa',
    category: 'sofas',
    type: '3-Seater Sofa',
    collection: 'The Italian Finish',
    tagline: 'An armrest that doubles as a table.',
    description:
      'Torino pairs a tailored, deep-seated silhouette with square armrests topped in a plywood-and-veneer tray — a considered, versatile presence that doubles as a side table for any living room.',
    features: ['Armrest: Plywood-and-veneer tray top, side-table function'],
    image: '/images/products/torino-3-seater-sofa.jpg',
  },
  {
    slug: 'venezia-3-seater-sofa',
    name: 'Venezia 3-Seater Sofa',
    category: 'sofas',
    type: '3-Seater Sofa',
    collection: 'The Italian Finish',
    tagline: 'A statement for minimal interiors.',
    description:
      'Set on a teakwood base finished with a stone accent of choice on the front face, Venezia is the most architectural piece in the collection — a statement for open, minimal interiors.',
    features: ['Base: Teakwood, stone accent of choice on front face'],
    image: '/images/products/venezia-3-seater-sofa.jpg',
  },
  {
    slug: 'firenze-3-seater-sofa',
    name: 'Firenze 3-Seater Sofa',
    category: 'sofas',
    type: '3-Seater Sofa',
    collection: 'The Italian Finish',
    tagline: 'Tradition, cleanly reworked.',
    description:
      'A classic tufted silhouette in a rich upholstered finish, detailed with a veneer of choice on the reverse face for a quietly super-luxury touch.',
    features: ['Backside: Veneer of choice'],
    image: '/images/products/firenze-3-seater-sofa.jpg',
  },
  {
    slug: 'sorrento-3-seater-sofa',
    name: 'Sorrento 3-Seater Sofa',
    category: 'sofas',
    type: '3-Seater Sofa',
    collection: 'The Italian Finish',
    tagline: 'Warm palette, familiar restraint.',
    description:
      'Fluted teakwood arms wrap around a low, tailored seat in Sorrento, balancing a warm palette with the same restraint that defines the collection.',
    features: ['Armrest: Fluted teakwood panel'],
    image: '/images/products/sorrento-3-seater-sofa.jpg',
  },
  {
    slug: 'lucca-3-seater-sofa',
    name: 'Lucca 3-Seater Sofa',
    category: 'sofas',
    type: '3-Seater Sofa',
    collection: 'The Italian Finish',
    tagline: 'More room, at the pull of a backrest.',
    description:
      'Low, rounded arms and an adjustable backrest give Lucca the flexibility to open into extra depth — a relaxed, daybed-style stretch when you want more space.',
    features: ['Mechanism: Adjustable backrest, daybed-style'],
    image: '/images/products/lucca-3-seater-sofa.jpg',
  },
  {
    slug: 'cortina-3-seater-sofa',
    name: 'Cortina 3-Seater Sofa',
    category: 'sofas',
    type: '3-Seater Sofa',
    collection: 'The Italian Finish',
    tagline: 'Comfort, elegantly proportioned.',
    description:
      'Cortina brings tailored comfort into a genuinely elegant frame — angled teakwood legs, a refined seat line, and an adjustable backrest that opens for extra depth, daybed-style.',
    features: ['Legs: Angled teakwood legs', 'Mechanism: Adjustable backrest, daybed-style'],
    image: '/images/products/cortina-3-seater-sofa.jpg',
  },
  {
    slug: 'lecce-3-seater-sofa',
    name: 'Lecce 3-Seater Sofa',
    category: 'sofas',
    type: '3-Seater Sofa',
    collection: 'The Italian Finish',
    tagline: 'Softness, held between two lines of wood.',
    description:
      'Deep, rounded bouclé cushions sit inside a sculpted teakwood side panel that rises from the floor and wraps each arm. Lecce keeps its upholstery generous and lets the wood draw the outline.',
    features: ['Armrest: Sculpted teakwood side panel'],
    image: '/images/products/lecce-3-seater-sofa.jpg',
  },
  {
    slug: 'genova-3-seater-sofa',
    name: 'Genova 3-Seater Sofa',
    category: 'sofas',
    type: '3-Seater Sofa',
    collection: 'The Italian Finish',
    tagline: 'Two tones, one grounded line.',
    description:
      'A textured fabric seat set into a contrast leatherette base that sweeps up around each arm, topped with rolled bolster backrests. Genova sits low and wide, with a relaxed lounge feel.',
    features: ['Base: Contrast leatherette wrap', 'Backrest: Rolled bolster cushions'],
    image: '/images/products/genova-3-seater-sofa.jpg',
  },
  {
    slug: 'treviso-sofa-set',
    name: 'Treviso Sofa Set (3 + 2)',
    category: 'sofas',
    type: 'Sofa Set (3 + 2)',
    collection: 'The Italian Finish',
    tagline: 'A pair made to face each other.',
    description:
      'Softly rounded arms, a gently scalloped back and turned teakwood legs give Treviso a warm, familiar character — shown here as a three-seater and two-seater pairing for a complete living room.',
    features: ['Legs: Turned teakwood legs', 'Configuration: 3-seater + 2-seater'],
    image: '/images/products/treviso-sofa-set.jpg',
  },
  {
    slug: 'ravenna-3-seater-sofa',
    name: 'Ravenna 3-Seater Sofa',
    category: 'sofas',
    type: '3-Seater Sofa',
    collection: 'The Italian Finish',
    tagline: 'Light on its feet, generous in the seat.',
    description:
      'Wing-style armrests are carried on slim angled metal supports, lifting a deep, softly upholstered seat clear of the floor on splayed legs. Ravenna pairs a relaxed sit with a lean, contemporary outline.',
    features: ['Armrest: Wing arm on angled metal support', 'Legs: Splayed metal legs'],
    image: '/images/products/ravenna-3-seater-sofa.jpg',
  },
  {
    slug: 'alba-3-seater-sofa',
    name: 'Alba 3-Seater Sofa',
    category: 'sofas',
    type: '3-Seater Sofa',
    collection: 'The Italian Finish',
    tagline: 'Comfort, stacked in soft layers.',
    description:
      'Rounded, pillow-like modules are layered one over another to form the arms and back, all wrapped in a textured bouclé with no visible frame or legs. Alba sits low and deep, with a cloud-soft, sculptural presence.',
    features: ['Armrest: Stacked double-roll arms', 'Backrest: Layered bolster back'],
    image: '/images/products/alba-3-seater-sofa.jpg',
  },
  {
    slug: 'como-modular-lounge',
    name: 'Como Modular Lounge',
    category: 'sectionals',
    type: 'Modular Lounge',
    collection: 'The Italian Finish',
    tagline: 'Comfort as luxury, no hard edges.',
    description:
      'An organic, curved form finished entirely in plush bouclé — no hard edges, no visible frame. Como is Scalvini’s purest expression of comfort as luxury, designed to be the centre of a room.',
    features: ['Organic, curved form', 'Plush bouclé upholstery', 'No visible frame'],
    image: '/images/products/como-modular-lounge.jpg',
  },
  {
    slug: 'salerno-curved-sofa',
    name: 'Salerno Curved Sofa',
    category: 'curved-sofas',
    type: 'Curved Sofa',
    collection: 'The Italian Finish',
    tagline: 'A room built around one curve.',
    description:
      'Low, wide and unmistakably curved, Salerno is designed to be walked around and lived in from every side — a quiet centrepiece for open-plan rooms.',
    features: ['Low, wide, curved silhouette', 'Designed to be seen from every side'],
    image: '/images/products/salerno-curved-sofa.jpg',
  },
  {
    slug: 'modena-curved-chaise',
    name: 'Modena Curved Chaise',
    category: 'curved-sofas',
    type: 'Curved Chaise',
    collection: 'The Italian Finish',
    tagline: 'Refinement, traced in one curve.',
    description:
      'Modena’s long, unbroken curve sits on a slim teakwood base with a PVD-coated metal ring accent, finished with a fine dark piping and a teakwood frame skirting along the backside — the most refined silhouette in the collection.',
    features: ['Base: PVD-coated metal ring, teakwood', 'Backside: Teakwood frame skirting'],
    image: '/images/products/modena-curved-chaise.jpg',
  },
  {
    slug: 'parma-curved-sofa',
    name: 'Parma Curved Sofa',
    category: 'curved-sofas',
    type: 'Curved Sofa',
    collection: 'The Italian Finish',
    tagline: 'A gentle arc, with a place to set things down.',
    description:
      'A long, softly curved seat finished with a contrast leatherette band along the base and a teakwood tray armrest at each end. Parma is scaled for larger living rooms and made to be seen from every side.',
    features: ['Armrest: Teakwood tray top', 'Base: Contrast leatherette band, metal feet'],
    image: '/images/products/parma-curved-sofa.jpg',
  },
  {
    slug: 'bergamo-curved-sofa-and-chaise',
    name: 'Bergamo Curved Sofa & Chaise',
    category: 'curved-sofas',
    type: 'Curved Sofa & Chaise',
    collection: 'The Italian Finish',
    tagline: 'Two curves in conversation.',
    description:
      'A kidney-shaped sofa paired with an open-ended chaise, both wrapped in a fine textured weave with a low, continuous back. Bergamo is designed as a set — two soft curves arranged around a single centre table.',
    features: ['Configuration: Curved sofa + open-end chaise', 'Sizing: Made-to-space'],
    image: '/images/products/bergamo-curved-sofa-and-chaise.jpg',
  },
  {
    slug: 'verona-l-shaped-sectional',
    name: 'Verona L-Shaped Sectional',
    category: 'sectionals',
    type: 'L-Shaped Sectional',
    collection: 'The Italian Finish',
    tagline: 'Built for the way families gather.',
    description:
      'Built for the way families actually gather, Verona pairs a tailored two-tone upholstery with a floating chaise for open-plan living rooms. Configurable left or right, in any width the space calls for.',
    features: ['Configuration: L-Shape, left / right chaise', 'Sizing: Made-to-space'],
    image: '/images/products/verona-l-shaped-sectional.jpg',
  },
  {
    slug: 'siena-l-shaped-sectional',
    name: 'Siena L-Shaped Sectional',
    category: 'sectionals',
    type: 'L-Shaped Sectional',
    collection: 'The Italian Finish',
    tagline: 'Bold in colour, built for company.',
    description:
      'Bold in colour and generously scaled, Siena is set on a teakwood base and finished with a tailored leatherette strap detail across a deep chaise, built for open, sociable living rooms.',
    features: ['Base: Teakwood', 'Straps: Leatherette', 'Configuration: L-Shape, left / right chaise', 'Sizing: Made-to-space'],
    image: '/images/products/siena-l-shaped-sectional.jpg',
  },
  {
    slug: 'perugia-modular-lounge',
    name: 'Perugia Modular Lounge',
    category: 'sectionals',
    type: 'Modular Lounge',
    collection: 'The Italian Finish',
    tagline: 'Soft forms, set on a single wooden line.',
    description:
      'Pebble-soft modules in bouclé and leatherette rest on a continuous teakwood plinth, with a console unit built in between the seats. Perugia can be arranged as a chaise, a sofa or a full lounge.',
    features: ['Base: Teakwood plinth', 'Console: Integrated, stone top of choice', 'Configuration: Modular', 'Sizing: Made-to-space'],
    image: '/images/products/perugia-modular-lounge.jpg',
  },
  {
    slug: 'trento-modular-sectional',
    name: 'Trento Modular Sectional',
    category: 'sectionals',
    type: 'Modular Sectional',
    collection: 'The Italian Finish',
    tagline: 'Arranged around the room, not the wall.',
    description:
      'Individual cushioned modules come together as a generous, gently curving sectional, finished with a metal band accent and a tray console built in between the seats. Trento can be reconfigured as the room changes.',
    features: ['Accent: PVD-finish metal band', 'Console: Integrated tray top', 'Configuration: Modular', 'Sizing: Made-to-space'],
    image: '/images/products/trento-modular-sectional.jpg',
  },
  {
    slug: 'amalfi-lounge-armchair',
    name: 'Amalfi Lounge Armchair',
    category: 'lounge-chairs',
    type: 'Lounge Armchair',
    collection: 'The Italian Finish',
    tagline: 'One gesture, unmistakably drawn.',
    description:
      'A sculptural reading chair where a hand-turned teakwood loop becomes the armrest itself. Amalfi is designed as a single, unmistakable gesture — equally at home as an accent or in pairs.',
    features: ['Armrest: Handcrafted teakwood loop'],
    image: '/images/products/amalfi-lounge-armchair.jpg',
  },
  {
    slug: 'bellagio-lounge-armchair',
    name: 'Bellagio Lounge Armchair',
    category: 'lounge-chairs',
    type: 'Lounge Armchair',
    collection: 'The Italian Finish',
    tagline: 'A quieter companion to Amalfi.',
    description:
      'A quietly sculptural companion to Amalfi, defined by a ladder-rung teakwood armrest and a deep, cushioned seat built for long afternoons.',
    features: ['Armrest: Ladder-rung teakwood'],
    image: '/images/products/bellagio-lounge-armchair.jpg',
  },
  {
    slug: 'capri-swivel-lounge-chair',
    name: 'Capri Swivel Lounge Chair',
    category: 'lounge-chairs',
    type: 'Swivel Lounge Chair',
    collection: 'The Italian Finish',
    tagline: 'Sculpted rather than assembled.',
    description:
      'Fluted teakwood panelling wraps the arms of Capri in a rhythm of vertical lines, paired with a plush upholstered back and a 360-degree swivel base — a piece that feels sculpted rather than assembled.',
    features: ['Armrest: Fluted teakwood panel', 'Base: 360-degree swivel'],
    image: '/images/products/capri-swivel-lounge-chair.jpg',
  },
  {
    slug: 'taormina-lounge-armchair',
    name: 'Taormina Lounge Armchair',
    category: 'lounge-chairs',
    type: 'Lounge Armchair',
    collection: 'The Italian Finish',
    tagline: 'Structure, worn as an accent.',
    description:
      'Taormina’s deep, channel-textured seat sits within a curved frame that combines teakwood with a PVD-plated metal band, on tilted stainless-steel legs finished in the same PVD plating — a compact, architectural companion piece, sold in pairs.',
    features: ['Structure: Teakwood and PVD-plated metal band, curved', 'Legs: Tilted stainless steel, PVD plating', 'Sold in pairs'],
    image: '/images/products/taormina-lounge-armchair.jpg',
  },
  {
    slug: 'stresa-lounge-armchair',
    name: 'Stresa Lounge Armchair',
    category: 'lounge-chairs',
    type: 'Lounge Armchair',
    collection: 'The Italian Finish',
    tagline: 'Softness, held in a wooden shell.',
    description:
      'A deep tub seat in plush shearling-style fabric, wrapped at the back in a curved veneer shell and raised on slim metal legs. Stresa is a compact accent chair with a soft, inviting presence.',
    features: ['Shell: Curved veneer back', 'Legs: Slim metal, brass finish'],
    image: '/images/products/stresa-lounge-armchair.jpg',
  },
  {
    slug: 'assisi-lounge-armchair',
    name: 'Assisi Lounge Armchair',
    category: 'lounge-chairs',
    type: 'Lounge Armchair',
    collection: 'The Italian Finish',
    tagline: 'The frame is the ornament.',
    description:
      'A turned and ribbed teakwood frame carries loose, double-stacked seat cushions and a generous back cushion. Assisi brings a crafted, furniture-forward character to the collection.',
    features: ['Frame: Turned, ribbed teakwood', 'Seat: Loose double cushion'],
    image: '/images/products/assisi-lounge-armchair.jpg',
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
    name: 'Capri Swivel Lounge Chair',
    tagline: 'Sculpted rather than assembled',
    description: 'Fluted teakwood panelling, a plush upholstered back and a 360-degree swivel base.',
    slug: 'capri-swivel-lounge-chair',
    image: '/images/products/capri-swivel-lounge-chair.jpg',
  },
  {
    name: 'Como Modular Lounge',
    tagline: 'Comfort as luxury, no hard edges',
    description: 'An organic, curved form finished entirely in plush bouclé, designed to be the centre of a room.',
    slug: 'como-modular-lounge',
    image: '/images/products/como-modular-lounge.jpg',
  },
  {
    name: 'Trento Modular Sectional',
    tagline: 'Arranged around the room, not the wall',
    description: 'Cushioned modules with a metal band accent and a built-in tray console, reconfigurable as the room changes.',
    slug: 'trento-modular-sectional',
    image: '/images/products/trento-modular-sectional.jpg',
  },
]