import {
  AddOnOption,
  CategoryKey,
  CategoryStripItem,
  CustomizationConfig,
  DeliveryFeeBreakdown,
  DesignStyleOption,
  MaterialType,
  PincodeEstimate,
  Product,
  SizeOption,
  UpholsteryOption,
  WoodFinishOption,
} from '../types/furniture';

export const HERO_SHOWCASE_IMAGE =
  '/src/assets/images/hero_living_showcase_1796658358517.jpg';

export const SHOWROOM_SHORT = 'MGR Bus Stand Near Madurai';
export const SHOWROOM_ADDRESS = 'MGR Bus Stand Near Madurai, Tamil Nadu';
export const SHOWROOM_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=MGR+Bus+Stand+Madurai+Tamil+Nadu';
export const SHOWROOM_EMAIL = 'woodrafurniture@gmail.com';
export const SHOWROOM_GMAIL_URL =
  'https://mail.google.com/mail/?view=cm&fs=1&to=woodrafurniture@gmail.com';

export const ROOM_CATEGORIES: Exclude<CategoryKey, 'All'>[] = [
  'Living Room Furniture',
  'Bed Room Furniture',
  'Office Room Furniture',
  'Study Room Furniture',
  'Mattress & Bedding',
  'Kitchen & Dining Room',
  'Utilities & Home Organizers',
];

export const MATERIAL_TYPES: MaterialType[] = [
  'Wood',
  'Leather & Fabric',
  'Steel & Metal',
  'Plastic & Fiber',
];

export const PRODUCTS: Product[] = [
  // ==========================================
  // 1. LIVING ROOM FURNITURE (12 items)
  // ==========================================
  {
    id: 'vaigai-sofa',
    name: 'Vaigai Solid Teak 3-Seater Sofa',
    category: 'Living Room Furniture',
    categoryStripKey: 'living-room',
    material: 'Wood',
    rating: 4.9,
    reviewCount: 184,
    price: 28999,
    mrp: 38500,
    dimensionsFt: '6.5 × 2.8 ft',
    lengthFt: 6.5,
    widthFt: 2.8,
    highlightTag: 'Best Seller',
    isCustomizable: true,
    deliveryLabel: 'Delivery in 7–10 Days',
    shortDesc:
      'Handcrafted in Madurai from kiln-seasoned Nilambur teak in plush emerald velvet & brass bolster accents.',
    imageUrl: '/src/assets/images/unique/vaigai-sofa.jpg',
    illustration: 'vaigai-sofa',
    hasUpholstery: true,
    popularityRank: 1,
  },
  {
    id: 'royal-carved-maharaja-sofa',
    name: 'Royal Carved Teakwood Maharaja Sofa Set',
    category: 'Living Room Furniture',
    categoryStripKey: 'living-room',
    material: 'Wood',
    rating: 5.0,
    reviewCount: 98,
    price: 44999,
    mrp: 58999,
    dimensionsFt: '7.0 × 3.0 ft',
    lengthFt: 7.0,
    widthFt: 3.0,
    highlightTag: 'Royal Carved',
    isCustomizable: true,
    deliveryLabel: 'Delivery in 10–14 Days',
    shortDesc:
      'Ornate South Indian hand-carved rosewood & teakwood 5-seater crown sofa set with diamond-tufted ivory cushioning.',
    imageUrl: '/src/assets/images/unique/royal-carved-maharaja-sofa.jpg',
    illustration: 'vaigai-sofa',
    hasUpholstery: true,
    popularityRank: 2,
  },
  {
    id: 'chettinad-wooden-oonjal',
    name: 'Chettinad Traditional Wooden Swing / Oonjal',
    category: 'Living Room Furniture',
    categoryStripKey: 'living-room',
    material: 'Wood',
    rating: 5.0,
    reviewCount: 112,
    price: 18499,
    mrp: 24500,
    dimensionsFt: '5.0 × 2.2 ft',
    lengthFt: 5.0,
    widthFt: 2.2,
    highlightTag: 'Heritage Craft',
    isCustomizable: true,
    deliveryLabel: 'Delivery in 7–10 Days',
    shortDesc:
      'Hand-carved Chettinad temple-motif teakwood oonjal with heavy solid brass chains and terracotta silk bolsters.',
    imageUrl: '/src/assets/images/unique/chettinad-wooden-oonjal.jpg',
    illustration: 'kodaikanal-rattan-chair',
    hasUpholstery: true,
    popularityRank: 3,
  },
  {
    id: 'marudham-tv-unit',
    name: 'Marudham Solid Wood TV Wall Unit',
    category: 'Living Room Furniture',
    categoryStripKey: 'living-room',
    material: 'Wood',
    rating: 4.8,
    reviewCount: 68,
    price: 14999,
    mrp: 19999,
    dimensionsFt: '5.5 × 1.5 ft',
    lengthFt: 5.5,
    widthFt: 1.5,
    highlightTag: 'Cable Hidden',
    isCustomizable: true,
    deliveryLabel: 'Delivery in 7–10 Days',
    shortDesc:
      'Low-profile media console with slatted acoustic cabinets for set-top boxes and warm brushed brass legs.',
    imageUrl: '/src/assets/images/unique/marudham-tv-unit.jpg',
    illustration: 'marudham-tv-unit',
    hasUpholstery: false,
    popularityRank: 10,
  },
  {
    id: 'podhigai-pooja-mandapam',
    name: 'Podhigai Handcrafted Teakwood Pooja Mandapam',
    category: 'Living Room Furniture',
    categoryStripKey: 'living-room',
    material: 'Wood',
    rating: 5.0,
    reviewCount: 231,
    price: 11499,
    mrp: 15499,
    dimensionsFt: '2.5 × 1.5 ft',
    lengthFt: 2.5,
    widthFt: 1.5,
    highlightTag: 'Artisan Choice',
    isCustomizable: true,
    deliveryLabel: 'Delivery in 7–10 Days',
    shortDesc:
      'Sacred Madurai temple-inspired gopuram crown, solid brass bells, pull-out prasadam tray, and deep sambrani drawer.',
    imageUrl: '/src/assets/images/unique/podhigai-pooja-mandapam.jpg',
    illustration: 'podhigai-pooja-mandapam',
    hasUpholstery: false,
    popularityRank: 6,
  },
  {
    id: 'madurai-recliner-sofa',
    name: 'Madurai Heritage Leatherette Recliner Sofa',
    category: 'Living Room Furniture',
    categoryStripKey: 'living-room',
    material: 'Leather & Fabric',
    rating: 4.9,
    reviewCount: 94,
    price: 24999,
    mrp: 33499,
    dimensionsFt: '6.2 × 3.2 ft',
    lengthFt: 6.2,
    widthFt: 3.2,
    highlightTag: 'Plush Comfort',
    isCustomizable: true,
    deliveryLabel: 'Delivery in 7–10 Days',
    shortDesc:
      'Deep lumbar lounge cushioning wrapped in breathable cognac-tan performance leatherette on a seasoned teak frame.',
    imageUrl: '/src/assets/images/unique/madurai-recliner-sofa.jpg',
    illustration: 'vaigai-sofa',
    hasUpholstery: true,
    popularityRank: 8,
  },
  {
    id: 'l-shape-cushion-lounger',
    name: 'L-Shape Cushion Lounger Sofa',
    category: 'Living Room Furniture',
    categoryStripKey: 'living-room',
    material: 'Leather & Fabric',
    rating: 4.9,
    reviewCount: 109,
    price: 32499,
    mrp: 42999,
    dimensionsFt: '8.5 × 5.5 ft',
    lengthFt: 8.5,
    widthFt: 5.5,
    highlightTag: 'Family Size',
    isCustomizable: true,
    deliveryLabel: 'Delivery in 8–12 Days',
    shortDesc:
      'Reversible chaise sectional upholstered in sage-linen woven fabric over high-density pocketed foam.',
    imageUrl: '/src/assets/images/unique/l-shape-cushion-lounger.jpg',
    illustration: 'madurai-l-sofa',
    hasUpholstery: true,
    popularityRank: 5,
  },
  {
    id: 'wrought-iron-sofa-bed',
    name: 'Wrought Iron & Steel Folding Sofa-Cum-Bed',
    category: 'Living Room Furniture',
    categoryStripKey: 'living-room',
    material: 'Steel & Metal',
    rating: 4.7,
    reviewCount: 77,
    price: 13999,
    mrp: 18499,
    dimensionsFt: '6.3 × 4.0 ft',
    lengthFt: 6.3,
    widthFt: 4.0,
    highlightTag: 'Space Saver',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 3–5 Days',
    shortDesc:
      'Powder-coated matte black wrought iron frame that converts from a daytime sofa into a full guest bed in seconds.',
    imageUrl: '/src/assets/images/unique/wrought-iron-sofa-bed.jpg',
    illustration: 'vaigai-sofa',
    hasUpholstery: true,
    popularityRank: 17,
  },
  {
    id: 'steel-glass-teapoy',
    name: 'Steel & Tempered Glass Teapoy Center Table',
    category: 'Living Room Furniture',
    categoryStripKey: 'living-room',
    material: 'Steel & Metal',
    rating: 4.6,
    reviewCount: 64,
    price: 5499,
    mrp: 7499,
    dimensionsFt: '3.2 × 1.8 ft',
    lengthFt: 3.2,
    widthFt: 1.8,
    highlightTag: 'Toughened Glass',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 2–4 Days',
    shortDesc:
      '8mm shatter-resistant tinted tempered glass top supported by geometric rust-proof stainless steel legs.',
    imageUrl: '/src/assets/images/unique/steel-glass-teapoy.jpg',
    illustration: 'marudham-tv-unit',
    hasUpholstery: false,
    popularityRank: 26,
  },
  {
    id: 'molded-plastic-armchairs',
    name: 'Molded Plastic Living Armchairs - Set of 2',
    category: 'Living Room Furniture',
    categoryStripKey: 'living-room',
    material: 'Plastic & Fiber',
    rating: 4.6,
    reviewCount: 138,
    price: 2499,
    mrp: 3499,
    dimensionsFt: '2.0 × 1.9 ft',
    lengthFt: 2.0,
    widthFt: 1.9,
    highlightTag: 'Value Pair',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 2–3 Days',
    shortDesc:
      'UV-stabilized virgin polymer armchairs in terracotta & muted teal tones for living rooms, balconies, and verandas.',
    imageUrl: '/src/assets/images/unique/molded-plastic-armchairs.jpg',
    illustration: 'kodaikanal-rattan-chair',
    hasUpholstery: false,
    popularityRank: 30,
  },
  {
    id: 'molded-plastic-armrest-chair',
    name: 'Molded Armrest Plastic Chair',
    category: 'Living Room Furniture',
    categoryStripKey: 'living-room',
    material: 'Plastic & Fiber',
    rating: 4.7,
    reviewCount: 115,
    price: 1199,
    mrp: 1699,
    dimensionsFt: '1.9 × 1.9 ft',
    lengthFt: 1.9,
    widthFt: 1.9,
    highlightTag: 'Heavy Duty',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 1–3 Days',
    shortDesc:
      'Ergonomic wide-armrest molded polypropylene chair crafted for patios, dining corners, and daily home seating.',
    imageUrl: '/src/assets/images/unique/molded-plastic-armrest-chair.jpg',
    illustration: 'kodaikanal-rattan-chair',
    hasUpholstery: false,
    popularityRank: 32,
  },
  {
    id: 'boho-woven-swing-chair',
    name: 'Boho Woven Fiber Swing Chair with Stand',
    category: 'Living Room Furniture',
    categoryStripKey: 'living-room',
    material: 'Plastic & Fiber',
    rating: 4.9,
    reviewCount: 152,
    price: 9999,
    mrp: 13499,
    dimensionsFt: '3.4 × 3.4 ft',
    lengthFt: 3.4,
    widthFt: 3.4,
    highlightTag: 'Trending',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 3–5 Days',
    shortDesc:
      'All-weather hand-plaited rattan-style fiber cocoon basket with mustard velvet cushion and heavy charcoal steel stand.',
    imageUrl: '/src/assets/images/unique/boho-woven-swing-chair.jpg',
    illustration: 'kodaikanal-rattan-chair',
    hasUpholstery: true,
    popularityRank: 9,
  },

  // ==========================================
  // 2. BED ROOM FURNITURE (8 items)
  // ==========================================
  {
    id: 'chettinad-king-cot',
    name: 'Chettinad Carved Teakwood King Cot',
    category: 'Bed Room Furniture',
    categoryStripKey: 'bedroom',
    material: 'Wood',
    rating: 4.9,
    reviewCount: 215,
    price: 32999,
    mrp: 44000,
    dimensionsFt: '6.8 × 6.2 ft',
    lengthFt: 6.8,
    widthFt: 6.2,
    highlightTag: 'Artisan Choice',
    isCustomizable: true,
    deliveryLabel: 'Delivery in 10–12 Days',
    shortDesc:
      'Inspired by Karaikudi & Madurai heritage pillars, featuring hand-chiselled headboard motifs and mortise-tenon joinery.',
    imageUrl: '/src/assets/images/unique/chettinad-king-cot.jpg',
    illustration: 'chettinad-king-cot',
    hasUpholstery: false,
    popularityRank: 4,
  },
  {
    id: 'aruvi-hydraulic-queen-bed',
    name: 'Aruvi Hydraulic Storage Queen Bed',
    category: 'Bed Room Furniture',
    categoryStripKey: 'bedroom',
    material: 'Wood',
    rating: 4.8,
    reviewCount: 129,
    price: 27499,
    mrp: 36500,
    dimensionsFt: '6.5 × 5.2 ft',
    lengthFt: 6.5,
    widthFt: 5.2,
    highlightTag: 'Storage Ready',
    isCustomizable: true,
    deliveryLabel: 'Delivery in 8–10 Days',
    shortDesc:
      'Effortless German hydraulic lift-up underbed storage paired with a warm walnut finish and sloped reading backrest.',
    imageUrl: '/src/assets/images/unique/aruvi-hydraulic-queen-bed.jpg',
    illustration: 'aruvi-queen-bed',
    hasUpholstery: true,
    popularityRank: 11,
  },
  {
    id: 'nila-wooden-wardrobe',
    name: 'Nila 3-Door Teak Finish Wooden Wardrobe',
    category: 'Bed Room Furniture',
    categoryStripKey: 'bedroom',
    material: 'Wood',
    rating: 4.8,
    reviewCount: 87,
    price: 24999,
    mrp: 32999,
    dimensionsFt: '6.5 × 2.0 ft',
    lengthFt: 6.5,
    widthFt: 2.0,
    highlightTag: 'Soft Close',
    isCustomizable: true,
    deliveryLabel: 'Delivery in 8–12 Days',
    shortDesc:
      'Three spacious bays with full-length saree hanging rail, lockable jewel drawer, and warm vertical teak grain doors.',
    imageUrl: '/src/assets/images/unique/nila-wooden-wardrobe.jpg',
    illustration: 'nila-sliding-wardrobe',
    hasUpholstery: false,
    popularityRank: 12,
  },
  {
    id: 'solid-wood-dressing-table',
    name: 'Solid Wood Dressing Table with Full Mirror',
    category: 'Bed Room Furniture',
    categoryStripKey: 'bedroom',
    material: 'Wood',
    rating: 4.7,
    reviewCount: 74,
    price: 9499,
    mrp: 12999,
    dimensionsFt: '2.8 × 1.5 ft',
    lengthFt: 2.8,
    widthFt: 1.5,
    highlightTag: 'Brass Mirror',
    isCustomizable: true,
    deliveryLabel: 'Delivery in 7–10 Days',
    shortDesc:
      'Seasoned solid wood vanity unit with tall distortion-free mirror, velvet-lined bangle tray, and hidden shelving.',
    imageUrl: '/src/assets/images/unique/solid-wood-dressing-table.jpg',
    illustration: 'podhigai-pooja-mandapam',
    hasUpholstery: false,
    popularityRank: 19,
  },
  {
    id: 'royal-tan-headboard-cot',
    name: 'Royal Tan Leatherette Upholstered Headboard Cot',
    category: 'Bed Room Furniture',
    categoryStripKey: 'bedroom',
    material: 'Leather & Fabric',
    rating: 4.9,
    reviewCount: 92,
    price: 29999,
    mrp: 39999,
    dimensionsFt: '6.8 × 6.0 ft',
    lengthFt: 6.8,
    widthFt: 6.0,
    highlightTag: 'Luxury Tufted',
    isCustomizable: true,
    deliveryLabel: 'Delivery in 10–12 Days',
    shortDesc:
      'Diamond-tufted royal tan leatherette winged headboard over a solid teak platform bed frame.',
    imageUrl: '/src/assets/images/unique/royal-tan-headboard-cot.jpg',
    illustration: 'chettinad-king-cot',
    hasUpholstery: true,
    popularityRank: 14,
  },
  {
    id: 'steel-double-cot',
    name: 'Powder-Coated Heavy-Duty Steel Double Cot',
    category: 'Bed Room Furniture',
    categoryStripKey: 'bedroom',
    material: 'Steel & Metal',
    rating: 4.7,
    reviewCount: 118,
    price: 11999,
    mrp: 15999,
    dimensionsFt: '6.5 × 5.0 ft',
    lengthFt: 6.5,
    widthFt: 5.0,
    highlightTag: 'Termite Proof',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 3–5 Days',
    shortDesc:
      '16-gauge CRCA tubular steel double bed finished in matte charcoal epoxy with noise-free rubberized slat locks.',
    imageUrl: '/src/assets/images/unique/steel-double-cot.jpg',
    illustration: 'aruvi-queen-bed',
    hasUpholstery: false,
    popularityRank: 21,
  },
  {
    id: '3-door-steel-almirah',
    name: '3-Door Steel Almirah / Bureau with Locker',
    category: 'Bed Room Furniture',
    categoryStripKey: 'bedroom',
    material: 'Steel & Metal',
    rating: 4.8,
    reviewCount: 146,
    price: 14499,
    mrp: 19499,
    dimensionsFt: '4.5 × 1.8 ft',
    lengthFt: 4.5,
    widthFt: 1.8,
    highlightTag: 'Dual Lock Safe',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 3–5 Days',
    shortDesc:
      'Signature forest-teal & charcoal powder-coated steel bureau with internal secret locker and heavy-duty hanging rod.',
    imageUrl: '/src/assets/images/unique/3-door-steel-almirah.jpg',
    illustration: 'nila-sliding-wardrobe',
    hasUpholstery: false,
    popularityRank: 15,
  },
  {
    id: 'plastic-chest-drawers',
    name: 'Multi-Tier Plastic Chest of Drawers',
    category: 'Bed Room Furniture',
    categoryStripKey: 'bedroom',
    material: 'Plastic & Fiber',
    rating: 4.5,
    reviewCount: 98,
    price: 3299,
    mrp: 4499,
    dimensionsFt: '2.0 × 1.3 ft',
    lengthFt: 2.0,
    widthFt: 1.3,
    highlightTag: 'Easy Glide',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 2–3 Days',
    shortDesc:
      '5-drawer modular matte beige & sage organizer chest on concealed rollers—washable, lightweight, and kid-safe.',
    imageUrl: '/src/assets/images/unique/plastic-chest-drawers.jpg',
    illustration: 'nila-sliding-wardrobe',
    hasUpholstery: false,
    popularityRank: 34,
  },

  // ==========================================
  // 3. OFFICE ROOM FURNITURE (5 items)
  // ==========================================
  {
    id: 'executive-boss-table',
    name: 'Executive Solid Wood Boss Table',
    category: 'Office Room Furniture',
    categoryStripKey: 'office',
    material: 'Wood',
    rating: 4.9,
    reviewCount: 76,
    price: 19999,
    mrp: 26500,
    dimensionsFt: '5.5 × 2.8 ft',
    lengthFt: 5.5,
    widthFt: 2.8,
    highlightTag: 'Executive Grade',
    isCustomizable: true,
    deliveryLabel: 'Delivery in 7–10 Days',
    shortDesc:
      'Commanding solid teakwood director desk featuring lockable side pedestal, modesty panel, and brass wire grommets.',
    imageUrl: '/src/assets/images/unique/executive-boss-table.jpg',
    illustration: 'teppakulam-study-desk',
    hasUpholstery: false,
    popularityRank: 13,
  },
  {
    id: 'meenakshi-executive-chair',
    name: 'Meenakshi High-Back Leatherette Executive Chair',
    category: 'Office Room Furniture',
    categoryStripKey: 'office',
    material: 'Leather & Fabric',
    rating: 4.8,
    reviewCount: 112,
    price: 7999,
    mrp: 10999,
    dimensionsFt: '2.2 × 2.1 ft',
    lengthFt: 2.2,
    widthFt: 2.1,
    highlightTag: 'Ergonomic',
    isCustomizable: true,
    deliveryLabel: 'Delivery in 5–7 Days',
    shortDesc:
      'Supple charcoal & tan quilted leatherette high-back seat with curved wood accents, class-4 gas lift, and tilt lock.',
    imageUrl: '/src/assets/images/unique/meenakshi-executive-chair.jpg',
    illustration: 'meenakshi-office-chair',
    hasUpholstery: true,
    popularityRank: 16,
  },
  {
    id: 'mesh-steel-rolling-chair',
    name: 'Ergonomic Mesh & Steel-Base Rolling Office Chair',
    category: 'Office Room Furniture',
    categoryStripKey: 'office',
    material: 'Steel & Metal',
    rating: 4.7,
    reviewCount: 134,
    price: 5999,
    mrp: 8299,
    dimensionsFt: '2.1 × 2.0 ft',
    lengthFt: 2.1,
    widthFt: 2.0,
    highlightTag: 'Breathable Mesh',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 2–4 Days',
    shortDesc:
      'Korean-grade airy mesh lumbar support over a chrome steel 5-star caster wheelbase built for 10-hour WFH comfort.',
    imageUrl: '/src/assets/images/unique/mesh-steel-rolling-chair.jpg',
    illustration: 'meenakshi-office-chair',
    hasUpholstery: true,
    popularityRank: 20,
  },
  {
    id: 'slotted-angle-steel-rack',
    name: 'Slotted-Angle 5-Shelf Steel Office Rack',
    category: 'Office Room Furniture',
    categoryStripKey: 'office',
    material: 'Steel & Metal',
    rating: 4.6,
    reviewCount: 83,
    price: 4299,
    mrp: 5799,
    dimensionsFt: '3.0 × 1.3 ft',
    lengthFt: 3.0,
    widthFt: 1.3,
    highlightTag: '120kg / Shelf',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 2–4 Days',
    shortDesc:
      'Industrial-strength bolted steel shelving unit in slate grey powder coat for office box files, printers, and archives.',
    imageUrl: '/src/assets/images/unique/slotted-angle-steel-rack.jpg',
    illustration: 'nila-sliding-wardrobe',
    hasUpholstery: false,
    popularityRank: 29,
  },
  {
    id: 'plastic-office-chairs-4',
    name: 'Molded Plastic Armless Office Chairs - Pack of 4',
    category: 'Office Room Furniture',
    categoryStripKey: 'office',
    material: 'Plastic & Fiber',
    rating: 4.5,
    reviewCount: 69,
    price: 3499,
    mrp: 4899,
    dimensionsFt: '1.8 × 1.7 ft',
    lengthFt: 1.8,
    widthFt: 1.7,
    highlightTag: 'Stackable Pack',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 2–3 Days',
    shortDesc:
      'Set of 4 lightweight muted teal shell armless chairs with anti-skid glides for clinics, offices, and waiting rooms.',
    imageUrl: '/src/assets/images/unique/plastic-office-chairs-4.jpg',
    illustration: 'meenakshi-office-chair',
    hasUpholstery: false,
    popularityRank: 33,
  },

  // ==========================================
  // 4. STUDY ROOM FURNITURE (6 items)
  // ==========================================
  {
    id: 'teppakulam-study-desk',
    name: 'Teppakulam Solid Wood Study & WFH Desk',
    category: 'Study Room Furniture',
    categoryStripKey: 'study',
    material: 'Wood',
    rating: 4.9,
    reviewCount: 162,
    price: 8999,
    mrp: 12299,
    dimensionsFt: '4.0 × 2.0 ft',
    lengthFt: 4.0,
    widthFt: 2.0,
    highlightTag: 'Best Seller',
    isCustomizable: true,
    deliveryLabel: 'Delivery in 7–10 Days',
    shortDesc:
      'Clean-lined work desk featuring twin soft-close drawers, matte slate writing surface, and concealed wire tray.',
    imageUrl: '/src/assets/images/unique/teppakulam-study-desk.jpg',
    illustration: 'teppakulam-study-desk',
    hasUpholstery: false,
    popularityRank: 7,
  },
  {
    id: 'glass-door-bookshelf',
    name: 'Glass-Door Solid Wood Bookshelf',
    category: 'Study Room Furniture',
    categoryStripKey: 'study',
    material: 'Wood',
    rating: 4.8,
    reviewCount: 71,
    price: 10499,
    mrp: 13999,
    dimensionsFt: '3.0 × 1.3 ft',
    lengthFt: 3.0,
    widthFt: 1.3,
    highlightTag: 'Dust Free',
    isCustomizable: true,
    deliveryLabel: 'Delivery in 7–10 Days',
    shortDesc:
      '5-shelf seasoned teakwood bookcase with toughened clear glass shutters and warm honey oak satin polish.',
    imageUrl: '/src/assets/images/glass_door_wood_bookshelf_1796685380418.jpg',
    illustration: 'nila-sliding-wardrobe',
    hasUpholstery: false,
    popularityRank: 22,
  },
  {
    id: 'steel-study-desk-bench',
    name: '2-Seater Steel Frame Study Desk & Bench',
    category: 'Study Room Furniture',
    categoryStripKey: 'study',
    material: 'Steel & Metal',
    rating: 4.8,
    reviewCount: 104,
    price: 6499,
    mrp: 8999,
    dimensionsFt: '4.0 × 2.5 ft',
    lengthFt: 4.0,
    widthFt: 2.5,
    highlightTag: 'Dual Desk & Bench',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 3–5 Days',
    shortDesc:
      'Heavy-gauge powder-coated steel dual-seater study desk & slatted wooden bench for home study corners and classrooms.',
    imageUrl: '/src/assets/images/unique/steel-study-desk-bench.jpg',
    illustration: 'teppakulam-study-desk',
    hasUpholstery: false,
    popularityRank: 23,
  },
  {
    id: 'steel-writing-pad-chair',
    name: 'Steel Student Chair with Writing Pad',
    category: 'Study Room Furniture',
    categoryStripKey: 'study',
    material: 'Steel & Metal',
    rating: 4.8,
    reviewCount: 128,
    price: 3899,
    mrp: 5299,
    dimensionsFt: '2.2 × 2.0 ft',
    lengthFt: 2.2,
    widthFt: 2.0,
    highlightTag: 'Tablet Arm',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 2–4 Days',
    shortDesc:
      'Tubular steel frame study chair with cushioned royal blue seat and fold-away solid laminate writing pad desk arm.',
    imageUrl: '/src/assets/images/unique/steel-writing-pad-chair.jpg',
    illustration: 'meenakshi-office-chair',
    hasUpholstery: true,
    popularityRank: 25,
  },
  {
    id: 'metal-computer-table',
    name: 'Metal-Frame Compact Computer Table',
    category: 'Study Room Furniture',
    categoryStripKey: 'study',
    material: 'Steel & Metal',
    rating: 4.6,
    reviewCount: 95,
    price: 4499,
    mrp: 6199,
    dimensionsFt: '3.5 × 1.8 ft',
    lengthFt: 3.5,
    widthFt: 1.8,
    highlightTag: 'Compact WFH',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 2–4 Days',
    shortDesc:
      'Matte charcoal tubular steel A-frame workstation paired with a scratch-resistant ash grey laminated top.',
    imageUrl: '/src/assets/images/unique/metal-computer-table.jpg',
    illustration: 'teppakulam-study-desk',
    hasUpholstery: false,
    popularityRank: 27,
  },
  {
    id: 'kids-plastic-study-combo',
    name: "Kids' Molded Plastic Study Table & Chair Combo",
    category: 'Study Room Furniture',
    categoryStripKey: 'study',
    material: 'Plastic & Fiber',
    rating: 4.7,
    reviewCount: 84,
    price: 2199,
    mrp: 2999,
    dimensionsFt: '2.2 × 1.5 ft',
    lengthFt: 2.2,
    widthFt: 1.5,
    highlightTag: 'Child Safe',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 2–3 Days',
    shortDesc:
      'Rounded-edge teal & warm cream non-toxic polymer desk and ergonomic backrest chair with built-in stationery groove.',
    imageUrl: '/src/assets/images/unique/kids-plastic-study-combo.jpg',
    illustration: 'teppakulam-study-desk',
    hasUpholstery: false,
    popularityRank: 36,
  },

  // ==========================================
  // 5. MATTRESS & BEDDING (4 items)
  // ==========================================
  {
    id: 'orthopedic-memory-mattress',
    name: 'Orthopedic Memory Foam King Mattress',
    category: 'Mattress & Bedding',
    categoryStripKey: 'mattress',
    material: 'Leather & Fabric',
    rating: 4.9,
    reviewCount: 196,
    price: 12999,
    mrp: 17499,
    dimensionsFt: '6.5 × 6.0 ft',
    lengthFt: 6.5,
    widthFt: 6.0,
    highlightTag: 'Ortho Support',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 2–4 Days',
    shortDesc:
      '8-inch cooling gel memory foam layered over high-density HR spine base in quilted organic sage-trimmed knit fabric.',
    imageUrl: '/src/assets/images/unique/orthopedic-memory-mattress.jpg',
    illustration: 'chettinad-king-cot',
    hasUpholstery: true,
    popularityRank: 18,
  },
  {
    id: 'pocket-spring-queen-mattress',
    name: 'Pocket Spring Luxury Queen Mattress',
    category: 'Mattress & Bedding',
    categoryStripKey: 'mattress',
    material: 'Leather & Fabric',
    rating: 4.9,
    reviewCount: 141,
    price: 14499,
    mrp: 19999,
    dimensionsFt: '6.5 × 5.0 ft',
    lengthFt: 6.5,
    widthFt: 5.0,
    highlightTag: 'Zero Motion',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 2–4 Days',
    shortDesc:
      'Individually encased tempered steel pocket coils topped with pillow-soft plush euro-top quilting in terracotta & ivory.',
    imageUrl: '/src/assets/images/unique/pocket-spring-queen-mattress.jpg',
    illustration: 'aruvi-queen-bed',
    hasUpholstery: true,
    popularityRank: 24,
  },
  {
    id: 'natural-coir-latex-mattress',
    name: 'Natural Coir & Latex Spine-Support Mattress',
    category: 'Mattress & Bedding',
    categoryStripKey: 'mattress',
    material: 'Leather & Fabric',
    rating: 4.8,
    reviewCount: 108,
    price: 9999,
    mrp: 13499,
    dimensionsFt: '6.2 × 5.0 ft',
    lengthFt: 6.2,
    widthFt: 5.0,
    highlightTag: 'Natural Coir',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 2–4 Days',
    shortDesc:
      'South Indian rubberized coconut coir core topped with breathable pin-core natural latex for cool, firm Madurai summers.',
    imageUrl: '/src/assets/images/unique/natural-coir-latex-mattress.jpg',
    illustration: 'aruvi-queen-bed',
    hasUpholstery: true,
    popularityRank: 28,
  },
  {
    id: 'foldable-travel-floor-mat',
    name: 'Foldable Travel Foam & PVC Floor Mat',
    category: 'Mattress & Bedding',
    categoryStripKey: 'mattress',
    material: 'Plastic & Fiber',
    rating: 4.6,
    reviewCount: 164,
    price: 1499,
    mrp: 2199,
    dimensionsFt: '6.0 × 3.0 ft',
    lengthFt: 6.0,
    widthFt: 3.0,
    highlightTag: 'Tri-Fold Portable',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 1–3 Days',
    shortDesc:
      'Water-resistant wipe-clean PVC & high-resilience tri-fold guest mat with zippered carry bag in teal-indigo trim.',
    imageUrl: '/src/assets/images/unique/foldable-travel-floor-mat.jpg',
    illustration: 'aruvi-queen-bed',
    hasUpholstery: false,
    popularityRank: 38,
  },

  // ==========================================
  // 6. KITCHEN & DINING ROOM (4 items)
  // ==========================================
  {
    id: 'kaveri-6-seater-dining',
    name: 'Kaveri 6-Seater Solid Sheesham Dining Set',
    category: 'Kitchen & Dining Room',
    categoryStripKey: 'dining',
    material: 'Wood',
    rating: 4.9,
    reviewCount: 147,
    price: 36499,
    mrp: 48500,
    dimensionsFt: '5.8 × 3.2 ft',
    lengthFt: 5.8,
    widthFt: 3.2,
    highlightTag: 'Best Seller',
    isCustomizable: true,
    deliveryLabel: 'Delivery in 8–12 Days',
    shortDesc:
      'Generous six-person solid Sheesham dining table with chamfered edges and emerald velvet cushioned solid wood chairs.',
    imageUrl: '/src/assets/images/unique/kaveri-6-seater-dining.jpg',
    illustration: 'kaveri-dining-set',
    hasUpholstery: true,
    popularityRank: 9,
  },
  {
    id: 'leatherette-dining-chairs-4',
    name: 'Leatherette Cushioned Dining Chairs - Set of 4',
    category: 'Kitchen & Dining Room',
    categoryStripKey: 'dining',
    material: 'Leather & Fabric',
    rating: 4.8,
    reviewCount: 89,
    price: 11999,
    mrp: 15999,
    dimensionsFt: '1.6 × 1.6 ft',
    lengthFt: 1.6,
    widthFt: 1.6,
    highlightTag: 'Cognac Tan',
    isCustomizable: true,
    deliveryLabel: 'Delivery in 6–9 Days',
    shortDesc:
      'Set of 4 stitched cognac-tan spill-resistant leatherette dining chairs with contoured lumbar curve and tapered legs.',
    imageUrl: '/src/assets/images/unique/leatherette-dining-chairs-4.jpg',
    illustration: 'palani-dining-table',
    hasUpholstery: true,
    popularityRank: 25,
  },
  {
    id: 'steel-marble-dining-set',
    name: 'Stainless Steel & Marble-Top 4-Seater Dining Set',
    category: 'Kitchen & Dining Room',
    categoryStripKey: 'dining',
    material: 'Steel & Metal',
    rating: 4.8,
    reviewCount: 63,
    price: 16999,
    mrp: 22999,
    dimensionsFt: '4.5 × 3.0 ft',
    lengthFt: 4.5,
    widthFt: 3.0,
    highlightTag: 'Carrara Finish',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 4–6 Days',
    shortDesc:
      'Brushed stainless steel base supporting a stain-sealed white marble top with two-tone emerald & tan accent seating.',
    imageUrl: '/src/assets/images/unique/steel-marble-dining-set.jpg',
    illustration: 'kaveri-dining-set',
    hasUpholstery: true,
    popularityRank: 31,
  },
  {
    id: 'fiber-plastic-dining-set',
    name: 'All-Weather Fiber & Plastic 4-Seater Dining Set',
    category: 'Kitchen & Dining Room',
    categoryStripKey: 'dining',
    material: 'Plastic & Fiber',
    rating: 4.6,
    reviewCount: 72,
    price: 6499,
    mrp: 8999,
    dimensionsFt: '3.8 × 2.8 ft',
    lengthFt: 3.8,
    widthFt: 2.8,
    highlightTag: 'Indoor / Patio',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 2–4 Days',
    shortDesc:
      'Rattan-textured polypropylene waterproof 4-seater dining table and chairs ideal for kitchens, terraces, and garden cafes.',
    imageUrl: '/src/assets/images/unique/fiber-plastic-dining-set.jpg',
    illustration: 'palani-dining-table',
    hasUpholstery: false,
    popularityRank: 37,
  },

  // ==========================================
  // 7. UTILITIES & HOME ORGANIZERS (5 items)
  // ==========================================
  {
    id: 'teak-shoe-rack-seat',
    name: 'Teakwood Ventilated Shoe Rack with Cushioned Seat',
    category: 'Utilities & Home Organizers',
    categoryStripKey: 'utilities',
    material: 'Wood',
    rating: 4.9,
    reviewCount: 131,
    price: 5999,
    mrp: 7999,
    dimensionsFt: '3.2 × 1.3 ft',
    lengthFt: 3.2,
    widthFt: 1.3,
    highlightTag: 'Foyer Bench',
    isCustomizable: true,
    deliveryLabel: 'Delivery in 7–9 Days',
    shortDesc:
      'Solid teakwood 6-compartment ventilated entryway organizer topped with a plush sage-green linen cushion seat.',
    imageUrl: '/src/assets/images/unique/teak-shoe-rack-seat.jpg',
    illustration: 'teak-shoe-rack',
    hasUpholstery: true,
    popularityRank: 35,
  },
  {
    id: '5-tier-steel-shoe-rack',
    name: '5-Tier Powder-Coated Steel Shoe Rack',
    category: 'Utilities & Home Organizers',
    categoryStripKey: 'utilities',
    material: 'Steel & Metal',
    rating: 4.7,
    reviewCount: 158,
    price: 2499,
    mrp: 3499,
    dimensionsFt: '2.5 × 1.0 ft',
    lengthFt: 2.5,
    widthFt: 1.0,
    highlightTag: 'Holds 15 Pairs',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 2–3 Days',
    shortDesc:
      'Anti-rust powder-coated steel 5-shelf shoe rack with ventilated metal tiers and side utility hooks.',
    imageUrl: '/src/assets/images/five_tier_steel_shoe_rack_1796685380899.jpg',
    illustration: 'teak-shoe-rack',
    hasUpholstery: false,
    popularityRank: 39,
  },
  {
    id: 'foldable-steel-mesh-shoe-rack',
    name: 'Foldable 3-Tier Steel Mesh Shoe Rack',
    category: 'Utilities & Home Organizers',
    categoryStripKey: 'utilities',
    material: 'Steel & Metal',
    rating: 4.8,
    reviewCount: 126,
    price: 1799,
    mrp: 2499,
    dimensionsFt: '1.7 × 0.9 ft',
    lengthFt: 1.7,
    widthFt: 0.9,
    highlightTag: 'Foldable Frame',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 1–3 Days',
    shortDesc:
      'Heavy-duty matte black tubular steel 3-tier perforated mesh shoe rack with arched carry rail and space-saving foldable X-braces.',
    imageUrl: '/src/assets/images/foldable_steel_shoe_rack_1796685063286.jpg',
    illustration: 'teak-shoe-rack',
    hasUpholstery: false,
    popularityRank: 37,
  },
  {
    id: 'wall-mounted-steel-shoe-cabinet',
    name: 'Wall-Mounted 4-Tier Steel Shoe Rack Cabinet',
    category: 'Utilities & Home Organizers',
    categoryStripKey: 'utilities',
    material: 'Steel & Metal',
    rating: 4.9,
    reviewCount: 144,
    price: 6499,
    mrp: 8499,
    dimensionsFt: '2.2 × 0.6 ft',
    lengthFt: 2.2,
    widthFt: 0.6,
    highlightTag: 'Slim Tipping Rack',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 3–5 Days',
    shortDesc:
      'Ultra-slim wall-mounted powder-coated dual-tone steel shoe cabinet featuring 4 lockable ventilated tilt-out compartments.',
    imageUrl: '/src/assets/images/wall_steel_shoe_cabinet_1796685063088.jpg',
    illustration: 'teak-shoe-rack',
    hasUpholstery: false,
    popularityRank: 36,
  },
  {
    id: 'foldable-steel-drying-stand',
    name: 'Foldable Heavy-Duty Steel Cloth Drying Stand',
    category: 'Utilities & Home Organizers',
    categoryStripKey: 'utilities',
    material: 'Steel & Metal',
    rating: 4.8,
    reviewCount: 204,
    price: 2199,
    mrp: 3199,
    dimensionsFt: '4.8 × 2.0 ft',
    lengthFt: 4.8,
    widthFt: 2.0,
    highlightTag: 'Rust Free',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 1–3 Days',
    shortDesc:
      '3-tier gull-wing stainless steel & grey-coated balcony cloth airer with 24 drying rods and anti-slip feet.',
    imageUrl: '/src/assets/images/unique/foldable-steel-drying-stand.jpg',
    illustration: 'marudham-tv-unit',
    hasUpholstery: false,
    popularityRank: 40,
  },
  {
    id: 'foldable-plastic-step-stool',
    name: 'Foldable Heavy-Duty Plastic Step Stool',
    category: 'Utilities & Home Organizers',
    categoryStripKey: 'utilities',
    material: 'Plastic & Fiber',
    rating: 4.7,
    reviewCount: 142,
    price: 799,
    mrp: 1199,
    dimensionsFt: '1.2 × 0.9 ft',
    lengthFt: 1.2,
    widthFt: 0.9,
    highlightTag: 'Fold & Carry',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 1–2 Days',
    shortDesc:
      'Flat-folding heavy-load plastic step stool with grip-dotted top and built-in carry handle for kitchens and closets.',
    imageUrl: '/src/assets/images/unique/foldable-plastic-step-stool.jpg',
    illustration: 'marudham-tv-unit',
    hasUpholstery: false,
    popularityRank: 41,
  },
  {
    id: 'stackable-plastic-shoe-stool',
    name: 'Woven Fiber & Plastic Storage Stool Set',
    category: 'Utilities & Home Organizers',
    categoryStripKey: 'utilities',
    material: 'Plastic & Fiber',
    rating: 4.6,
    reviewCount: 119,
    price: 1299,
    mrp: 1899,
    dimensionsFt: '1.6 × 1.3 ft',
    lengthFt: 1.6,
    widthFt: 1.3,
    highlightTag: 'Storage Ottoman',
    isCustomizable: false,
    deliveryLabel: 'Delivery in 1–2 Days',
    shortDesc:
      'Dual-purpose woven fiber-look heavy polymer ottoman stools with padded lift-off tops for hidden utility & shoe storage.',
    imageUrl: '/src/assets/images/unique/stackable-plastic-shoe-stool.jpg',
    illustration: 'marudham-tv-unit',
    hasUpholstery: false,
    popularityRank: 42,
  },
];

export const CATEGORY_STRIP_ITEMS: CategoryStripItem[] = [
  {
    key: 'all',
    label: 'All Furniture',
    subtitle: 'Full 46-Piece Catalog',
    categoryFilter: 'All',
    imageUrl: HERO_SHOWCASE_IMAGE,
  },
  {
    key: 'living-room',
    label: 'Living Room Furniture',
    subtitle: 'Sofas, Oonjals & Plastic Chairs',
    categoryFilter: 'Living Room Furniture',
    imageUrl: '/src/assets/images/unique/vaigai-sofa.jpg',
  },
  {
    key: 'bedroom',
    label: 'Bed Room Furniture',
    subtitle: 'Teak Cots, Steel Bureaus & Mirrors',
    categoryFilter: 'Bed Room Furniture',
    imageUrl: '/src/assets/images/unique/chettinad-king-cot.jpg',
  },
  {
    key: 'office',
    label: 'Office Room Furniture',
    subtitle: 'Boss Tables, Chairs & Racks',
    categoryFilter: 'Office Room Furniture',
    imageUrl: '/src/assets/images/unique/meenakshi-executive-chair.jpg',
  },
  {
    key: 'study',
    label: 'Study Room Furniture',
    subtitle: 'Desks, Benches & Writing Chairs',
    categoryFilter: 'Study Room Furniture',
    imageUrl: '/src/assets/images/unique/steel-study-desk-bench.jpg',
  },
  {
    key: 'mattress',
    label: 'Mattress & Bedding',
    subtitle: 'Memory Foam, Spring & Coir',
    categoryFilter: 'Mattress & Bedding',
    imageUrl: '/src/assets/images/unique/orthopedic-memory-mattress.jpg',
  },
  {
    key: 'dining',
    label: 'Kitchen & Dining Room',
    subtitle: 'Sheesham, Marble & Patio Sets',
    categoryFilter: 'Kitchen & Dining Room',
    imageUrl: '/src/assets/images/unique/steel-marble-dining-set.jpg',
  },
  {
    key: 'utilities',
    label: 'Utilities & Home Organizers',
    subtitle: 'Shoe Racks, Drying Stands & Stools',
    categoryFilter: 'Utilities & Home Organizers',
    imageUrl: '/src/assets/images/unique/teak-shoe-rack-seat.jpg',
  },
];

export const DESIGN_STYLES: DesignStyleOption[] = [
  {
    id: 'modern-minimalist',
    label: 'Modern Minimalist',
    description: 'Clean bevels, tapered legs, slim joinery',
    priceDelta: 0,
  },
  {
    id: 'chettinad-carved',
    label: 'Classic Chettinad Carved',
    description: 'Hand-chiselled Madurai floral & temple motifs',
    priceDelta: 2500,
  },
  {
    id: 'boho-rattan',
    label: 'Boho Rattan',
    description: 'Natural woven cane inlays with airy silhouettes',
    priceDelta: 1500,
  },
  {
    id: 'mid-century',
    label: 'Mid-Century Contemporary',
    description: 'Sculpted armrests and warm angled proportions',
    priceDelta: 1000,
  },
];

export const WOOD_FINISHES: WoodFinishOption[] = [
  {
    id: 'natural-golden-teak',
    name: 'Natural Golden Teak',
    woodOrigin: 'Nilambur Teak Satin Coat',
    hex: '#B58246',
    grainHex: '#8E602D',
    priceDelta: 0,
  },
  {
    id: 'rich-roasted-walnut',
    name: 'Rich Roasted Walnut',
    woodOrigin: 'Deep Matte Lacquer',
    hex: '#5E3C26',
    grainHex: '#3B2212',
    priceDelta: 1200,
  },
  {
    id: 'warm-honey-oak',
    name: 'Warm Honey Oak',
    woodOrigin: 'Sunlit Oil Rubbed Finish',
    hex: '#C89B62',
    grainHex: '#9E733E',
    priceDelta: 800,
  },
  {
    id: 'matte-espresso',
    name: 'Matte Espresso',
    woodOrigin: 'Low-Sheen Charcoal Timber',
    hex: '#382B24',
    grainHex: '#201813',
    priceDelta: 1500,
  },
  {
    id: 'dual-tone-beige-teak',
    name: 'Dual-Tone Beige & Teak',
    woodOrigin: 'Alabaster Frame + Teak Trim',
    hex: '#D8CBB3',
    grainHex: '#A67C46',
    priceDelta: 1800,
  },
];

export const UPHOLSTERY_OPTIONS: UpholsteryOption[] = [
  {
    id: 'terracotta-linen',
    name: 'Terracotta Linen',
    fabricType: '380 GSM Breathable Cotton-Linen',
    hex: '#B85042',
    weaveHex: '#933A2E',
    priceDelta: 0,
  },
  {
    id: 'muted-teal-velvet',
    name: 'Muted Teal Velvet',
    fabricType: 'Plush Performance Micro-Velvet',
    hex: '#3B6E6C',
    weaveHex: '#28504E',
    priceDelta: 1400,
  },
  {
    id: 'warm-beige-jute',
    name: 'Warm Beige Cotton-Jute',
    fabricType: 'Handloom Textured Natural Weave',
    hex: '#DDD7C1',
    weaveHex: '#BDB59B',
    priceDelta: 0,
  },
  {
    id: 'charcoal-weave',
    name: 'Charcoal Weave',
    fabricType: 'Heavy-Duty Herringbone Blend',
    hex: '#3E3C38',
    weaveHex: '#272522',
    priceDelta: 900,
  },
  {
    id: 'royal-tan-leatherette',
    name: 'Royal Tan Leatherette',
    fabricType: 'Supple Matte Saddle Finish',
    hex: '#9A5B32',
    weaveHex: '#73411F',
    priceDelta: 2200,
  },
];

export const SIZE_OPTIONS: SizeOption[] = [
  {
    id: 'standard',
    label: 'Standard',
    detail: 'Original factory dimensions',
    multiplier: 1.0,
  },
  {
    id: 'compact',
    label: 'Compact (Apartment Fit)',
    detail: '8% trimmer footprint for urban rooms',
    multiplier: 0.92,
  },
  {
    id: 'king',
    label: 'King / Oversized',
    detail: '18% wider & deeper lounge proportions',
    multiplier: 1.18,
  },
  {
    id: 'custom',
    label: 'Custom Length × Width',
    detail: 'Exact tailor-made feet dimensions',
    multiplier: 1.12,
  },
];

export const ADD_ON_OPTIONS: AddOnOption[] = [
  {
    id: 'hydraulic-storage',
    label: 'Hydraulic Storage',
    description: 'German gas-lift concealed compartment',
    price: 3500,
  },
  {
    id: 'brass-inlay',
    label: 'Brass Inlay Detailing',
    description: 'Hand-fitted matte brass geometric accents',
    price: 2000,
  },
  {
    id: 'fabric-guard',
    label: 'Stain-Resistant Fabric Guard',
    description: 'Spill-repellent nano upholstery shield',
    price: 1200,
  },
  {
    id: 'extra-cushions',
    label: 'Extra Cushion Set',
    description: 'Pair of matching accent bolsters or throws',
    price: 1800,
  },
];

export const BESPOKE_BASE_PRICE = 25000;
export const BESPOKE_BASE_MRP = 33000;

export function formatINR(amount: number): string {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}

export function getDiscountPercent(price: number, mrp: number): number {
  if (mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

export function createDefaultCustomization(productId = 'vaigai-sofa'): CustomizationConfig {
  const product = PRODUCTS.find((p) => p.id === productId);
  return {
    baseProductId: productId,
    designStyleId: 'modern-minimalist',
    woodFinishId: 'natural-golden-teak',
    upholsteryId: 'warm-beige-jute',
    sizeTierId: 'standard',
    customLengthFt: product ? product.lengthFt : 6.0,
    customWidthFt: product ? product.widthFt : 3.0,
    addOnIds: [],
    styleNotes: '',
  };
}

export function calculateCustomPrice(config: CustomizationConfig) {
  const product = PRODUCTS.find((p) => p.id === config.baseProductId);
  const basePrice = product ? product.price : BESPOKE_BASE_PRICE;
  const baseMrp = product ? product.mrp : BESPOKE_BASE_MRP;
  const designStyle =
    DESIGN_STYLES.find((d) => d.id === config.designStyleId) ?? DESIGN_STYLES[0];
  const woodFinish =
    WOOD_FINISHES.find((w) => w.id === config.woodFinishId) ?? WOOD_FINISHES[0];
  const upholstery =
    UPHOLSTERY_OPTIONS.find((u) => u.id === config.upholsteryId) ?? UPHOLSTERY_OPTIONS[0];
  const sizeOption =
    SIZE_OPTIONS.find((s) => s.id === config.sizeTierId) ?? SIZE_OPTIONS[0];

  let sizeAdjustedBase = Math.round(basePrice * sizeOption.multiplier);
  if (config.sizeTierId === 'custom' && product) {
    const baseArea = Math.max(1, product.lengthFt * product.widthFt);
    const customArea = Math.max(
      1,
      (config.customLengthFt || product.lengthFt) * (config.customWidthFt || product.widthFt),
    );
    const areaRatio = Math.min(1.85, Math.max(0.85, customArea / baseArea));
    sizeAdjustedBase = Math.round(basePrice * areaRatio + 1500);
  } else if (config.sizeTierId === 'custom') {
    const areaFactor = Math.max(1, (config.customLengthFt * config.customWidthFt) / 18);
    sizeAdjustedBase = Math.round(BESPOKE_BASE_PRICE * Math.min(1.8, Math.max(0.9, areaFactor)) + 1500);
  }

  const selectedAddOns = ADD_ON_OPTIONS.filter((a) => config.addOnIds.includes(a.id));
  const addOnsTotal = selectedAddOns.reduce((sum, item) => sum + item.price, 0);

  const hasUpholstery = product ? product.hasUpholstery : true;
  const upholsteryDelta = hasUpholstery ? upholstery.priceDelta : 0;

  const finalPrice =
    sizeAdjustedBase + designStyle.priceDelta + woodFinish.priceDelta + upholsteryDelta + addOnsTotal;

  const finalMrp = Math.round(
    Math.max(
      finalPrice * 1.24,
      baseMrp * sizeOption.multiplier +
        designStyle.priceDelta +
        woodFinish.priceDelta +
        upholsteryDelta +
        addOnsTotal,
    ),
  );

  const dimensionLabel =
    config.sizeTierId === 'custom'
      ? `${config.customLengthFt.toFixed(1)} × ${config.customWidthFt.toFixed(1)} ft (Custom)`
      : product
        ? `${product.dimensionsFt} · ${sizeOption.label}`
        : `${sizeOption.label}`;

  return {
    product,
    basePrice,
    sizeAdjustedBase,
    designStyle,
    woodFinish,
    upholstery,
    sizeOption,
    selectedAddOns,
    addOnsTotal,
    upholsteryDelta,
    hasUpholstery,
    finalPrice,
    finalMrp,
    dimensionLabel,
  };
}

export interface PincodeDirectoryEntry {
  pincode: string;
  area: string;
  group: 'Madurai City' | 'Madurai District' | 'Tamil Nadu & Puducherry';
  lat: number;
  lng: number;
}

export const PINCODE_DIRECTORY: PincodeDirectoryEntry[] = [
  // Madurai City
  { pincode: '625001', area: 'Town Hall / Meenakshi Temple / Periyar', group: 'Madurai City', lat: 9.9195, lng: 78.1193 },
  { pincode: '625002', area: 'Tallakulam / Goripalayam / Sellur', group: 'Madurai City', lat: 9.9348, lng: 78.1262 },
  { pincode: '625003', area: 'Subramaniapuram / South Veli', group: 'Madurai City', lat: 9.9085, lng: 78.1125 },
  { pincode: '625004', area: 'Pasumalai / Pykara', group: 'Madurai City', lat: 9.8955, lng: 78.0825 },
  { pincode: '625005', area: 'Thiruparankundram', group: 'Madurai City', lat: 9.8782, lng: 78.0715 },
  { pincode: '625006', area: 'Thirunagar / Harveypatti', group: 'Madurai City', lat: 9.8832, lng: 78.0628 },
  { pincode: '625007', area: 'Mattuthavani / MGR Bus Stand', group: 'Madurai City', lat: 9.9415, lng: 78.1558 },
  { pincode: '625008', area: 'Arasaradi / HMS Colony', group: 'Madurai City', lat: 9.9278, lng: 78.0985 },
  { pincode: '625009', area: 'Teppakulam / Munichalai', group: 'Madurai City', lat: 9.9118, lng: 78.1462 },
  { pincode: '625010', area: 'S.S. Colony / Ponmeni', group: 'Madurai City', lat: 9.9188, lng: 78.0985 },
  { pincode: '625011', area: 'Palanganatham / Jaihindpuram', group: 'Madurai City', lat: 9.9045, lng: 78.0992 },
  { pincode: '625012', area: 'Avaniyapuram / Villapuram', group: 'Madurai City', lat: 9.8885, lng: 78.1195 },
  { pincode: '625014', area: 'Thiruppalai / Iyer Bungalow', group: 'Madurai City', lat: 9.9612, lng: 78.1338 },
  { pincode: '625016', area: 'Kalavasal / Arapalayam / Ellis Nagar', group: 'Madurai City', lat: 9.9178, lng: 78.0942 },
  { pincode: '625017', area: 'Anaiyur / Koodal Nagar', group: 'Madurai City', lat: 9.9585, lng: 78.1095 },
  { pincode: '625018', area: 'Vilangudi / Koodal Nagar', group: 'Madurai City', lat: 9.9472, lng: 78.0968 },
  { pincode: '625019', area: 'Nagamalai Pudukkottai', group: 'Madurai City', lat: 9.9375, lng: 78.0155 },
  { pincode: '625020', area: 'Anna Nagar / K.K. Nagar / Vandiyur', group: 'Madurai City', lat: 9.9235, lng: 78.1483 },
  { pincode: '625021', area: 'Vadapalanji / MKU Campus', group: 'Madurai City', lat: 9.9412, lng: 78.0085 },
  { pincode: '625022', area: 'Madurai Airport / Perungudi', group: 'Madurai City', lat: 9.8345, lng: 78.0934 },
  // Madurai District
  { pincode: '625106', area: 'Melur', group: 'Madurai District', lat: 10.0315, lng: 78.3385 },
  { pincode: '625107', area: 'Othakadai / Uthangudi', group: 'Madurai District', lat: 9.9562, lng: 78.1825 },
  { pincode: '625214', area: 'Sholavandan', group: 'Madurai District', lat: 10.0225, lng: 77.9612 },
  { pincode: '625218', area: 'Vadipatti', group: 'Madurai District', lat: 10.0928, lng: 77.9688 },
  { pincode: '625301', area: 'Alagar Kovil', group: 'Madurai District', lat: 10.0752, lng: 78.2125 },
  { pincode: '625402', area: 'Paravai / Samayanallur', group: 'Madurai District', lat: 9.9832, lng: 78.0635 },
  { pincode: '625501', area: 'Alanganallur', group: 'Madurai District', lat: 10.0598, lng: 78.0912 },
  { pincode: '625532', area: 'Usilampatti', group: 'Madurai District', lat: 9.9652, lng: 77.7885 },
  { pincode: '625706', area: 'Thirumangalam', group: 'Madurai District', lat: 9.8234, lng: 77.9868 },
  { pincode: '625708', area: 'Peraiyur / T. Kallupatti', group: 'Madurai District', lat: 9.7265, lng: 77.7912 },
  // Tamil Nadu & Puducherry
  { pincode: '600001', area: 'Chennai', group: 'Tamil Nadu & Puducherry', lat: 13.0827, lng: 80.2707 },
  { pincode: '605001', area: 'Puducherry', group: 'Tamil Nadu & Puducherry', lat: 11.9416, lng: 79.8083 },
  { pincode: '612001', area: 'Kumbakonam', group: 'Tamil Nadu & Puducherry', lat: 10.9617, lng: 79.3881 },
  { pincode: '613001', area: 'Thanjavur', group: 'Tamil Nadu & Puducherry', lat: 10.787, lng: 79.1378 },
  { pincode: '620001', area: 'Tiruchirappalli (Trichy)', group: 'Tamil Nadu & Puducherry', lat: 10.7905, lng: 78.7047 },
  { pincode: '622001', area: 'Pudukkottai', group: 'Tamil Nadu & Puducherry', lat: 10.3797, lng: 78.8208 },
  { pincode: '623501', area: 'Ramanathapuram', group: 'Tamil Nadu & Puducherry', lat: 9.3639, lng: 78.8395 },
  { pincode: '623526', area: 'Rameswaram', group: 'Tamil Nadu & Puducherry', lat: 9.2876, lng: 79.3129 },
  { pincode: '624001', area: 'Dindigul', group: 'Tamil Nadu & Puducherry', lat: 10.3624, lng: 77.9695 },
  { pincode: '624101', area: 'Kodaikanal', group: 'Tamil Nadu & Puducherry', lat: 10.2381, lng: 77.4892 },
  { pincode: '624601', area: 'Palani', group: 'Tamil Nadu & Puducherry', lat: 10.4489, lng: 77.5209 },
  { pincode: '625531', area: 'Theni', group: 'Tamil Nadu & Puducherry', lat: 10.0104, lng: 77.4768 },
  { pincode: '626001', area: 'Virudhunagar', group: 'Tamil Nadu & Puducherry', lat: 9.568, lng: 77.9624 },
  { pincode: '626101', area: 'Aruppukottai', group: 'Tamil Nadu & Puducherry', lat: 9.5082, lng: 78.0962 },
  { pincode: '626117', area: 'Rajapalayam', group: 'Tamil Nadu & Puducherry', lat: 9.4519, lng: 77.5546 },
  { pincode: '626123', area: 'Sivakasi', group: 'Tamil Nadu & Puducherry', lat: 9.4533, lng: 77.8024 },
  { pincode: '627001', area: 'Tirunelveli', group: 'Tamil Nadu & Puducherry', lat: 8.7139, lng: 77.7567 },
  { pincode: '628001', area: 'Thoothukudi (Tuticorin)', group: 'Tamil Nadu & Puducherry', lat: 8.7642, lng: 78.1348 },
  { pincode: '628501', area: 'Kovilpatti', group: 'Tamil Nadu & Puducherry', lat: 9.1715, lng: 77.8705 },
  { pincode: '629001', area: 'Nagercoil', group: 'Tamil Nadu & Puducherry', lat: 8.1833, lng: 77.4119 },
  { pincode: '629702', area: 'Kanyakumari', group: 'Tamil Nadu & Puducherry', lat: 8.0883, lng: 77.5385 },
  { pincode: '630001', area: 'Karaikudi', group: 'Tamil Nadu & Puducherry', lat: 10.0735, lng: 78.7732 },
  { pincode: '630561', area: 'Sivaganga', group: 'Tamil Nadu & Puducherry', lat: 9.8433, lng: 78.4809 },
  { pincode: '632001', area: 'Vellore', group: 'Tamil Nadu & Puducherry', lat: 12.9165, lng: 79.1325 },
  { pincode: '635109', area: 'Hosur', group: 'Tamil Nadu & Puducherry', lat: 12.7409, lng: 77.8253 },
  { pincode: '636001', area: 'Salem', group: 'Tamil Nadu & Puducherry', lat: 11.6643, lng: 78.146 },
  { pincode: '637001', area: 'Namakkal', group: 'Tamil Nadu & Puducherry', lat: 11.2189, lng: 78.1674 },
  { pincode: '638001', area: 'Erode', group: 'Tamil Nadu & Puducherry', lat: 11.341, lng: 77.7172 },
  { pincode: '639001', area: 'Karur', group: 'Tamil Nadu & Puducherry', lat: 10.9601, lng: 78.0766 },
  { pincode: '641001', area: 'Coimbatore', group: 'Tamil Nadu & Puducherry', lat: 11.0168, lng: 76.9558 },
  { pincode: '641601', area: 'Tiruppur', group: 'Tamil Nadu & Puducherry', lat: 11.1085, lng: 77.3411 },
  { pincode: '642001', area: 'Pollachi', group: 'Tamil Nadu & Puducherry', lat: 10.6609, lng: 77.0048 },
];

export function estimatePincodeDelivery(rawPincode: string): PincodeEstimate | null {
  const clean = rawPincode.replace(/\D/g, '').slice(0, 6);
  if (clean.length !== 6 || clean.startsWith('0') || clean.startsWith('9')) return null;

  const exact = PINCODE_DIRECTORY.find((entry) => entry.pincode === clean);
  if (exact) {
    const distanceKm = haversineRoadKm(SHOP_COORDS.lat, SHOP_COORDS.lng, exact.lat, exact.lng);
    if (exact.group === 'Madurai City') {
      return {
        pincode: clean,
        areaName: exact.area,
        distanceKm,
        zoneLabel: 'Madurai City Express Zone',
        deliveryWindow: '24–48 Hours (Ready Stock) · 10 Days (Custom)',
        assemblyInfo: 'White-Glove Doorstep Delivery & Carpenter Assembly (Free above ₹15,000)',
        shippingFee: 0,
        isMaduraiLocal: true,
      };
    }
    if (exact.group === 'Madurai District') {
      return {
        pincode: clean,
        areaName: exact.area,
        distanceKm,
        zoneLabel: 'Madurai District & Suburbs',
        deliveryWindow: '2–3 Days (Ready Stock) · 10–12 Days (Custom)',
        assemblyInfo: 'Doorstep Delivery & In-Home Installation (Free above ₹15,000)',
        shippingFee: 0,
        isMaduraiLocal: true,
      };
    }
    return {
      pincode: clean,
      areaName: exact.area,
      distanceKm,
      zoneLabel: 'Tamil Nadu & Pondicherry Network',
      deliveryWindow: '4–6 Days (Ready Stock) · 12–14 Days (Custom)',
      assemblyInfo: 'Scheduled Assembly across Tamil Nadu (Free above ₹15,000)',
      shippingFee: 0,
      isMaduraiLocal: false,
    };
  }

  const num = Number(clean);
  if (num >= 625001 && num <= 625025) {
    return {
      pincode: clean,
      areaName: 'Madurai City',
      distanceKm: 6.0,
      zoneLabel: 'Madurai City Express Zone',
      deliveryWindow: '24–48 Hours (Ready Stock) · 10 Days (Custom)',
      assemblyInfo: 'White-Glove Doorstep Delivery & Carpenter Assembly (Free above ₹15,000)',
      shippingFee: 0,
      isMaduraiLocal: true,
    };
  }
  if (clean.startsWith('625')) {
    return {
      pincode: clean,
      areaName: 'Madurai & Theni District',
      distanceKm: 24.0,
      zoneLabel: 'Madurai District & Suburbs',
      deliveryWindow: '2–3 Days (Ready Stock) · 10–12 Days (Custom)',
      assemblyInfo: 'Doorstep Delivery & In-Home Installation (Free above ₹15,000)',
      shippingFee: 0,
      isMaduraiLocal: true,
    };
  }
  if (num >= 600001 && num <= 643999) {
    return {
      pincode: clean,
      areaName: 'Tamil Nadu / Puducherry',
      distanceKm: 165.0,
      zoneLabel: 'Tamil Nadu & Pondicherry Network',
      deliveryWindow: '4–6 Days (Ready Stock) · 12–14 Days (Custom)',
      assemblyInfo: 'Scheduled Assembly across Tamil Nadu (Free above ₹15,000)',
      shippingFee: 0,
      isMaduraiLocal: false,
    };
  }
  if (clean.startsWith('6')) {
    return {
      pincode: clean,
      areaName: 'Kerala & Lakshadweep Region',
      distanceKm: 260.0,
      zoneLabel: 'South India Timber Freight',
      deliveryWindow: '5–7 Days (Ready Stock) · 14 Days (Custom)',
      assemblyInfo: 'Scheduled Carpenter Setup (Free above ₹15,000)',
      shippingFee: 0,
      isMaduraiLocal: false,
    };
  }
  if (clean.startsWith('5')) {
    return {
      pincode: clean,
      areaName: 'Karnataka / AP / Telangana',
      distanceKm: 430.0,
      zoneLabel: 'South India Timber Freight',
      deliveryWindow: '5–8 Days (Ready Stock) · 14–16 Days (Custom)',
      assemblyInfo: 'Insured Freight & Partner Assembly (Free above ₹15,000)',
      shippingFee: 0,
      isMaduraiLocal: false,
    };
  }
  return {
    pincode: clean,
    areaName: 'All-India Serviceable PIN',
    zoneLabel: 'Pan-India Insured Timber Freight',
    deliveryWindow: '7–10 Business Days',
    assemblyInfo: 'Complimentary Virtual or Partner Carpenter Setup (Free above ₹15,000)',
    shippingFee: 0,
    isMaduraiLocal: false,
  };
}

export const SHOP_COORDS = { lat: 9.9391, lng: 78.1518 };
export const DELIVERY_RATE_PER_KM = 25;

interface LocationNode {
  label: string;
  aliases: string[];
  pincodes?: string[];
  lat: number;
  lng: number;
}

const LOCATION_DIRECTORY: LocationNode[] = [
  {
    label: 'MGR Bus Stand / Mattuthavani, Madurai',
    aliases: ['mgr bus stand', 'mattuthavani', 'maattuthavani', 'uthamaputhur', 'omni bus stand'],
    pincodes: ['625007'],
    lat: 9.9415,
    lng: 78.1558,
  },
  {
    label: 'Uthangudi, Madurai',
    aliases: ['uthangudi', 'high court madurai', 'madurai high court'],
    pincodes: ['625107'],
    lat: 9.9512,
    lng: 78.1618,
  },
  {
    label: 'Vandiyur / Lake Area, Madurai',
    aliases: ['vandiyur', 'lake area', 'lake view'],
    pincodes: ['625020'],
    lat: 9.9235,
    lng: 78.1612,
  },
  {
    label: 'K.K. Nagar, Madurai',
    aliases: ['kk nagar', 'k k nagar', 'k.k. nagar', 'k.k nagar'],
    pincodes: ['625020'],
    lat: 9.9278,
    lng: 78.1412,
  },
  {
    label: 'Anna Nagar, Madurai',
    aliases: ['anna nagar', 'annanagar'],
    pincodes: ['625020'],
    lat: 9.9195,
    lng: 78.1483,
  },
  {
    label: 'Gomathipuram, Madurai',
    aliases: ['gomathipuram', 'melamadai'],
    pincodes: ['625020'],
    lat: 9.9242,
    lng: 78.1705,
  },
  {
    label: 'Tallakulam, Madurai',
    aliases: ['tallakulam', 'thallakulam', 'tamukkam'],
    pincodes: ['625002'],
    lat: 9.9348,
    lng: 78.1262,
  },
  {
    label: 'Goripalayam, Madurai',
    aliases: ['goripalayam'],
    pincodes: ['625002'],
    lat: 9.9301,
    lng: 78.1235,
  },
  {
    label: 'Narayanapuram, Madurai',
    aliases: ['narayanapuram', 'bibikulam'],
    pincodes: ['625014'],
    lat: 9.9542,
    lng: 78.1328,
  },
  {
    label: 'Iyer Bungalow, Madurai',
    aliases: ['iyer bungalow', 'iyer bangalow'],
    pincodes: ['625014'],
    lat: 9.9612,
    lng: 78.1338,
  },
  {
    label: 'Thiruppalai, Madurai',
    aliases: ['thiruppalai', 'tiruppalai'],
    pincodes: ['625014'],
    lat: 9.9702,
    lng: 78.1415,
  },
  {
    label: 'Sellur, Madurai',
    aliases: ['sellur'],
    pincodes: ['625002'],
    lat: 9.9332,
    lng: 78.1155,
  },
  {
    label: 'Teppakulam, Madurai',
    aliases: ['teppakulam', 'theppakulam', 'munichalai', 'kamarajar salai'],
    pincodes: ['625009'],
    lat: 9.9118,
    lng: 78.1462,
  },
  {
    label: 'Karuppayurani, Madurai',
    aliases: ['karuppayurani'],
    lat: 9.9412,
    lng: 78.1912,
  },
  {
    label: 'Othakadai, Madurai',
    aliases: ['othakadai', 'y narasingam'],
    lat: 9.9605,
    lng: 78.1922,
  },
  {
    label: 'Simmakkal / Nelpettai, Madurai',
    aliases: ['simmakkal', 'nelpettai', 'goripalayam bridge'],
    pincodes: ['625001'],
    lat: 9.9234,
    lng: 78.1211,
  },
  {
    label: 'Meenakshi Temple / Town Hall, Madurai',
    aliases: ['meenakshi temple', 'town hall', 'masi street', 'avani moola', 'chithirai street'],
    pincodes: ['625001'],
    lat: 9.9195,
    lng: 78.1193,
  },
  {
    label: 'Periyar Bus Stand / Madurai Junction',
    aliases: ['periyar', 'periyar bus stand', 'madurai junction', 'railway station'],
    pincodes: ['625001'],
    lat: 9.9168,
    lng: 78.1128,
  },
  {
    label: 'Koodal Nagar, Madurai',
    aliases: ['koodal nagar', 'anaiyur'],
    pincodes: ['625018', '625017'],
    lat: 9.9562,
    lng: 78.1058,
  },
  {
    label: 'Arapalayam, Madurai',
    aliases: ['arapalayam', 'aarapalayam'],
    pincodes: ['625016'],
    lat: 9.9288,
    lng: 78.1045,
  },
  {
    label: 'Vilangudi, Madurai',
    aliases: ['vilangudi'],
    pincodes: ['625018'],
    lat: 9.9472,
    lng: 78.0968,
  },
  {
    label: 'Villapuram / South Gate, Madurai',
    aliases: ['villapuram', 'south gate', 'keeraithurai'],
    pincodes: ['625012'],
    lat: 9.9035,
    lng: 78.1222,
  },
  {
    label: 'Kalavasal / Bypass Road, Madurai',
    aliases: ['kalavasal', 'bypass road', 'ponmeni', 'ss colony', 's s colony'],
    pincodes: ['625016', '625010'],
    lat: 9.9178,
    lng: 78.0942,
  },
  {
    label: 'Ellis Nagar, Madurai',
    aliases: ['ellis nagar'],
    pincodes: ['625016'],
    lat: 9.9135,
    lng: 78.0998,
  },
  {
    label: 'Palanganatham / Jaihindpuram, Madurai',
    aliases: ['palanganatham', 'jaihindpuram', 'tvs nagar', 'subramaniapuram'],
    pincodes: ['625003', '625011'],
    lat: 9.9045,
    lng: 78.0992,
  },
  {
    label: 'Kochadai, Madurai',
    aliases: ['kochadai', 'theni main road'],
    pincodes: ['625016'],
    lat: 9.9312,
    lng: 78.0812,
  },
  {
    label: 'Avaniyapuram, Madurai',
    aliases: ['avaniyapuram', 'avaniapuram'],
    pincodes: ['625012'],
    lat: 9.8785,
    lng: 78.1172,
  },
  {
    label: 'Pasumalai, Madurai',
    aliases: ['pasumalai'],
    pincodes: ['625004'],
    lat: 9.8955,
    lng: 78.0825,
  },
  {
    label: 'Thirunagar, Madurai',
    aliases: ['thirunagar', 'tirunagar', 'harveypatti'],
    pincodes: ['625006'],
    lat: 9.8832,
    lng: 78.0628,
  },
  {
    label: 'Thiruparankundram, Madurai',
    aliases: ['thiruparankundram', 'tiruparankundram', 'thirupparankundram'],
    pincodes: ['625005'],
    lat: 9.8782,
    lng: 78.0715,
  },
  {
    label: 'Paravai, Madurai',
    aliases: ['paravai'],
    pincodes: ['625402'],
    lat: 9.9742,
    lng: 78.0735,
  },
  {
    label: 'Samayanallur, Madurai',
    aliases: ['samayanallur'],
    pincodes: ['625402'],
    lat: 9.9922,
    lng: 78.0545,
  },
  {
    label: 'Nagamalai Pudukkottai, Madurai',
    aliases: ['nagamalai', 'pudukkottai madurai', 'kamaraj university', 'mku'],
    pincodes: ['625019'],
    lat: 9.9375,
    lng: 78.0155,
  },
  {
    label: 'Madurai Airport (Perungudi)',
    aliases: ['airport', 'madurai airport', 'perungudi'],
    pincodes: ['625022'],
    lat: 9.8345,
    lng: 78.0934,
  },
  {
    label: 'Alagar Kovil, Madurai',
    aliases: ['alagar kovil', 'azhagar kovil', 'alagarkoil'],
    pincodes: ['625301'],
    lat: 10.0752,
    lng: 78.2125,
  },
  {
    label: 'Alanganallur, Madurai',
    aliases: ['alanganallur'],
    pincodes: ['625501'],
    lat: 10.0598,
    lng: 78.0912,
  },
  {
    label: 'Sholavandan',
    aliases: ['sholavandan'],
    pincodes: ['625214'],
    lat: 10.0225,
    lng: 77.9612,
  },
  {
    label: 'Thirumangalam',
    aliases: ['thirumangalam', 'tirumangalam'],
    pincodes: ['625706'],
    lat: 9.8234,
    lng: 77.9868,
  },
  {
    label: 'Melur',
    aliases: ['melur'],
    pincodes: ['625106'],
    lat: 10.0315,
    lng: 78.3385,
  },
  {
    label: 'Vadipatti',
    aliases: ['vadipatti'],
    pincodes: ['625218'],
    lat: 10.0928,
    lng: 77.9688,
  },
  {
    label: 'Usilampatti',
    aliases: ['usilampatti'],
    pincodes: ['625532'],
    lat: 9.9652,
    lng: 77.7885,
  },
  {
    label: 'Sivaganga',
    aliases: ['sivaganga', 'sivagangai'],
    pincodes: ['630561'],
    lat: 9.8433,
    lng: 78.4809,
  },
  {
    label: 'Virudhunagar',
    aliases: ['virudhunagar'],
    pincodes: ['626001'],
    lat: 9.568,
    lng: 77.9624,
  },
  {
    label: 'Aruppukottai',
    aliases: ['aruppukottai'],
    pincodes: ['626101'],
    lat: 9.5082,
    lng: 78.0962,
  },
  {
    label: 'Dindigul',
    aliases: ['dindigul'],
    pincodes: ['624001', '624002', '624003'],
    lat: 10.3624,
    lng: 77.9695,
  },
  {
    label: 'Sivakasi',
    aliases: ['sivakasi'],
    pincodes: ['626123'],
    lat: 9.4533,
    lng: 77.8024,
  },
  {
    label: 'Theni',
    aliases: ['theni'],
    pincodes: ['625531'],
    lat: 10.0104,
    lng: 77.4768,
  },
  {
    label: 'Karaikudi',
    aliases: ['karaikudi', 'chettinad'],
    pincodes: ['630001'],
    lat: 10.0735,
    lng: 78.7732,
  },
  {
    label: 'Rajapalayam',
    aliases: ['rajapalayam'],
    pincodes: ['626117'],
    lat: 9.4519,
    lng: 77.5546,
  },
  {
    label: 'Kovilpatti',
    aliases: ['kovilpatti'],
    pincodes: ['628501'],
    lat: 9.1715,
    lng: 77.8705,
  },
  {
    label: 'Pudukkottai',
    aliases: ['pudukkottai', 'pudukottai'],
    pincodes: ['622001'],
    lat: 10.3797,
    lng: 78.8208,
  },
  {
    label: 'Palani',
    aliases: ['palani'],
    pincodes: ['624601'],
    lat: 10.4489,
    lng: 77.5209,
  },
  {
    label: 'Kodaikanal',
    aliases: ['kodaikanal'],
    pincodes: ['624101'],
    lat: 10.2381,
    lng: 77.4892,
  },
  {
    label: 'Ramanathapuram',
    aliases: ['ramanathapuram', 'ramnad'],
    pincodes: ['623501'],
    lat: 9.3639,
    lng: 78.8395,
  },
  {
    label: 'Rameswaram',
    aliases: ['rameswaram', 'rameshwaram'],
    pincodes: ['623526'],
    lat: 9.2876,
    lng: 79.3129,
  },
  {
    label: 'Tiruchirappalli (Trichy)',
    aliases: ['trichy', 'tiruchirappalli', 'tiruchirapalli'],
    pincodes: ['620001'],
    lat: 10.7905,
    lng: 78.7047,
  },
  {
    label: 'Karur',
    aliases: ['karur'],
    pincodes: ['639001'],
    lat: 10.9601,
    lng: 78.0766,
  },
  {
    label: 'Thoothukudi (Tuticorin)',
    aliases: ['thoothukudi', 'tuticorin'],
    pincodes: ['628001'],
    lat: 8.7642,
    lng: 78.1348,
  },
  {
    label: 'Tirunelveli',
    aliases: ['tirunelveli', 'nellai'],
    pincodes: ['627001'],
    lat: 8.7139,
    lng: 77.7567,
  },
  {
    label: 'Pollachi',
    aliases: ['pollachi'],
    pincodes: ['642001'],
    lat: 10.6609,
    lng: 77.0048,
  },
  {
    label: 'Thanjavur',
    aliases: ['thanjavur', 'tanjore'],
    pincodes: ['613001'],
    lat: 10.787,
    lng: 79.1378,
  },
  {
    label: 'Tiruppur',
    aliases: ['tiruppur', 'tirupur'],
    pincodes: ['641601'],
    lat: 11.1085,
    lng: 77.3411,
  },
  {
    label: 'Erode',
    aliases: ['erode'],
    pincodes: ['638001'],
    lat: 11.341,
    lng: 77.7172,
  },
  {
    label: 'Coimbatore',
    aliases: ['coimbatore', 'kovai'],
    pincodes: ['641001'],
    lat: 11.0168,
    lng: 76.9558,
  },
  {
    label: 'Kumbakonam',
    aliases: ['kumbakonam'],
    pincodes: ['612001'],
    lat: 10.9617,
    lng: 79.3881,
  },
  {
    label: 'Nagercoil',
    aliases: ['nagercoil'],
    pincodes: ['629001'],
    lat: 8.1833,
    lng: 77.4119,
  },
  {
    label: 'Salem',
    aliases: ['salem'],
    pincodes: ['636001'],
    lat: 11.6643,
    lng: 78.146,
  },
  {
    label: 'Kanyakumari',
    aliases: ['kanyakumari', 'kanniyakumari'],
    pincodes: ['629702'],
    lat: 8.0883,
    lng: 77.5385,
  },
  {
    label: 'Puducherry',
    aliases: ['puducherry', 'pondicherry', 'pondy'],
    pincodes: ['605001'],
    lat: 11.9416,
    lng: 79.8083,
  },
  {
    label: 'Vellore',
    aliases: ['vellore'],
    pincodes: ['632001'],
    lat: 12.9165,
    lng: 79.1325,
  },
  {
    label: 'Hosur',
    aliases: ['hosur'],
    pincodes: ['635109'],
    lat: 12.7409,
    lng: 77.8253,
  },
  {
    label: 'Bengaluru',
    aliases: ['bengaluru', 'bangalore'],
    pincodes: ['560001'],
    lat: 12.9716,
    lng: 77.5946,
  },
  {
    label: 'Chennai',
    aliases: ['chennai', 'madras'],
    pincodes: ['600001', '600002', '600020', '600040'],
    lat: 13.0827,
    lng: 80.2707,
  },
];

function toRadians(deg: number): number {
  return (deg * Math.PI) / 180;
}

function haversineRoadKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const straightKm = R * c;
  const roadFactor = straightKm <= 30 ? 1.25 : straightKm <= 150 ? 1.2 : 1.12;
  return Math.max(0.5, Number((straightKm * roadFactor).toFixed(1)));
}

export function estimateDistanceFromShop(locationInput: string): {
  matchedPlace: string;
  distanceKm: number;
  isKnownLocation: boolean;
} {
  const trimmed = locationInput.trim();
  if (!trimmed) {
    return { matchedPlace: '', distanceKm: 0, isKnownLocation: false };
  }

  const normalized = trimmed.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();

  // 1. Find longest alias match so specific neighborhoods override generic "madurai"
  let bestNode: LocationNode | null = null;
  let bestAliasLen = 0;

  for (const node of LOCATION_DIRECTORY) {
    for (const alias of node.aliases) {
      const cleanAlias = alias.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
      if (normalized.includes(cleanAlias) && cleanAlias.length > bestAliasLen) {
        bestNode = node;
        bestAliasLen = cleanAlias.length;
      }
    }
  }

  if (bestNode) {
    return {
      matchedPlace: bestNode.label,
      distanceKm: haversineRoadKm(SHOP_COORDS.lat, SHOP_COORDS.lng, bestNode.lat, bestNode.lng),
      isKnownLocation: true,
    };
  }

  // 2. Check for a 6-digit pincode inside the input
  const pinMatch = trimmed.match(/\b(\d{6})\b/);
  if (pinMatch) {
    const pin = pinMatch[1];
    const pinNode = LOCATION_DIRECTORY.find((node) => node.pincodes?.includes(pin));
    if (pinNode) {
      return {
        matchedPlace: `${pinNode.label} (${pin})`,
        distanceKm: haversineRoadKm(SHOP_COORDS.lat, SHOP_COORDS.lng, pinNode.lat, pinNode.lng),
        isKnownLocation: true,
      };
    }
    if (pin.startsWith('625')) {
      return {
        matchedPlace: `Madurai District (${pin})`,
        distanceKm: 22.0,
        isKnownLocation: true,
      };
    }
    if (pin.startsWith('6')) {
      return {
        matchedPlace: `Tamil Nadu (${pin})`,
        distanceKm: 145.0,
        isKnownLocation: true,
      };
    }
    return {
      matchedPlace: `Outstation PIN (${pin})`,
      distanceKm: 420.0,
      isKnownLocation: true,
    };
  }

  // 3. Generic "madurai" fallback
  if (normalized.includes('madurai')) {
    return {
      matchedPlace: 'Madurai City Area',
      distanceKm: 5.8,
      isKnownLocation: true,
    };
  }

  // 4. Deterministic fallback for custom/unlisted area names
  return {
    matchedPlace: `${trimmed} (Estimated)`,
    distanceKm: 15.0,
    isKnownLocation: false,
  };
}

export function calculateDeliveryFee(
  subtotal: number,
  locationInput: string,
): DeliveryFeeBreakdown {
  const hasLocation = locationInput.trim().length > 0;
  const dist = hasLocation
    ? estimateDistanceFromShop(locationInput)
    : { matchedPlace: '', distanceKm: 0, isKnownLocation: false };

  let freeKmLimit = 0;
  let tierLabel = '';

  if (subtotal > 15000) {
    freeKmLimit = Infinity;
    tierLabel = 'Above ₹15,000 · Free delivery everywhere';
  } else if (subtotal >= 10000) {
    freeKmLimit = 10;
    tierLabel = '₹10,000 – ₹15,000 · First 10 km free, then ₹25/km';
  } else if (subtotal >= 5000) {
    freeKmLimit = 5;
    tierLabel = '₹5,000 – ₹10,000 · First 5 km free, then ₹25/km';
  } else {
    freeKmLimit = 0;
    tierLabel =
      subtotal >= 1000
        ? '₹1,000 – ₹5,000 · Distance delivery fee (₹25/km)'
        : 'Under ₹5,000 · Distance delivery fee (₹25/km)';
  }

  if (subtotal > 15000) {
    return {
      locationQuery: locationInput.trim(),
      matchedPlace: dist.matchedPlace,
      distanceKm: dist.distanceKm,
      freeKmLimit,
      chargeableKm: 0,
      ratePerKm: DELIVERY_RATE_PER_KM,
      deliveryFee: 0,
      tierLabel,
      isKnownLocation: dist.isKnownLocation,
      hasLocation,
    };
  }

  if (!hasLocation) {
    return {
      locationQuery: '',
      matchedPlace: '',
      distanceKm: 0,
      freeKmLimit,
      chargeableKm: 0,
      ratePerKm: DELIVERY_RATE_PER_KM,
      deliveryFee: 0,
      tierLabel,
      isKnownLocation: false,
      hasLocation: false,
    };
  }

  const chargeableKm = Math.max(0, Number((dist.distanceKm - freeKmLimit).toFixed(1)));
  const deliveryFee =
    chargeableKm > 0 ? Math.max(50, Math.round(chargeableKm * DELIVERY_RATE_PER_KM)) : 0;

  return {
    locationQuery: locationInput.trim(),
    matchedPlace: dist.matchedPlace,
    distanceKm: dist.distanceKm,
    freeKmLimit,
    chargeableKm,
    ratePerKm: DELIVERY_RATE_PER_KM,
    deliveryFee,
    tierLabel,
    isKnownLocation: dist.isKnownLocation,
    hasLocation,
  };
}
