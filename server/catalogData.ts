export interface CatalogProductSummary {
  id: string;
  name: string;
  category: string;
  material: string;
  price: number;
  dimensionsFt: string;
  isCustomizable: boolean;
  hasUpholstery: boolean;
}

export interface WoodFinishSummary {
  id: string;
  name: string;
  origin: string;
  hex: string;
}

export interface UpholsterySummary {
  id: string;
  name: string;
  fabricType: string;
  hex: string;
}

export const CATALOG_PRODUCTS_SUMMARY: CatalogProductSummary[] = [
  { id: 'vaigai-sofa', name: 'Vaigai Solid Teak 3-Seater Sofa', category: 'Living Room Furniture', material: 'Wood', price: 28999, dimensionsFt: '6.5 × 2.8 ft', isCustomizable: true, hasUpholstery: true },
  { id: 'royal-carved-maharaja-sofa', name: 'Royal Carved Teakwood Maharaja Sofa Set', category: 'Living Room Furniture', material: 'Wood', price: 44999, dimensionsFt: '7.0 × 3.0 ft', isCustomizable: true, hasUpholstery: true },
  { id: 'chettinad-wooden-oonjal', name: 'Chettinad Traditional Wooden Swing / Oonjal', category: 'Living Room Furniture', material: 'Wood', price: 18499, dimensionsFt: '5.0 × 2.2 ft', isCustomizable: true, hasUpholstery: true },
  { id: 'marudham-tv-unit', name: 'Marudham Solid Wood TV Wall Unit', category: 'Living Room Furniture', material: 'Wood', price: 14999, dimensionsFt: '5.5 × 1.5 ft', isCustomizable: true, hasUpholstery: false },
  { id: 'podhigai-pooja-mandapam', name: 'Podhigai Handcrafted Teakwood Pooja Mandapam', category: 'Living Room Furniture', material: 'Wood', price: 11499, dimensionsFt: '2.5 × 1.5 ft', isCustomizable: true, hasUpholstery: false },
  { id: 'madurai-recliner-sofa', name: 'Madurai Heritage Leatherette Recliner Sofa', category: 'Living Room Furniture', material: 'Leather & Fabric', price: 24999, dimensionsFt: '6.2 × 3.2 ft', isCustomizable: true, hasUpholstery: true },
  { id: 'l-shape-cushion-lounger', name: 'L-Shape Cushion Lounger Sofa', category: 'Living Room Furniture', material: 'Leather & Fabric', price: 32499, dimensionsFt: '8.5 × 5.5 ft', isCustomizable: true, hasUpholstery: true },
  { id: 'wrought-iron-sofa-bed', name: 'Wrought Iron & Steel Folding Sofa-Cum-Bed', category: 'Living Room Furniture', material: 'Steel & Metal', price: 13999, dimensionsFt: '6.3 × 4.0 ft', isCustomizable: false, hasUpholstery: true },
  { id: 'steel-glass-teapoy', name: 'Steel & Tempered Glass Teapoy Center Table', category: 'Living Room Furniture', material: 'Steel & Metal', price: 5499, dimensionsFt: '3.2 × 1.8 ft', isCustomizable: false, hasUpholstery: false },
  { id: 'molded-plastic-armchairs', name: 'Molded Plastic Living Armchairs - Set of 2', category: 'Living Room Furniture', material: 'Plastic & Fiber', price: 2499, dimensionsFt: '2.0 × 1.9 ft', isCustomizable: false, hasUpholstery: false },
  { id: 'molded-plastic-armrest-chair', name: 'Molded Armrest Plastic Chair', category: 'Living Room Furniture', material: 'Plastic & Fiber', price: 1199, dimensionsFt: '1.9 × 1.9 ft', isCustomizable: false, hasUpholstery: false },
  { id: 'boho-woven-swing-chair', name: 'Boho Woven Fiber Swing Chair with Stand', category: 'Living Room Furniture', material: 'Plastic & Fiber', price: 9999, dimensionsFt: '3.4 × 3.4 ft', isCustomizable: false, hasUpholstery: true },
  { id: 'chettinad-king-cot', name: 'Chettinad Carved Teakwood King Cot', category: 'Bed Room Furniture', material: 'Wood', price: 32999, dimensionsFt: '6.8 × 6.2 ft', isCustomizable: true, hasUpholstery: false },
  { id: 'aruvi-hydraulic-queen-bed', name: 'Aruvi Hydraulic Storage Queen Bed', category: 'Bed Room Furniture', material: 'Wood', price: 27499, dimensionsFt: '6.5 × 5.2 ft', isCustomizable: true, hasUpholstery: true },
  { id: 'nila-wooden-wardrobe', name: 'Nila 3-Door Teak Finish Wooden Wardrobe', category: 'Bed Room Furniture', material: 'Wood', price: 24999, dimensionsFt: '6.5 × 2.0 ft', isCustomizable: true, hasUpholstery: false },
  { id: 'solid-wood-dressing-table', name: 'Solid Wood Dressing Table with Full Mirror', category: 'Bed Room Furniture', material: 'Wood', price: 9499, dimensionsFt: '2.8 × 1.5 ft', isCustomizable: true, hasUpholstery: false },
  { id: 'royal-tan-headboard-cot', name: 'Royal Tan Leatherette Upholstered Headboard Cot', category: 'Bed Room Furniture', material: 'Leather & Fabric', price: 29999, dimensionsFt: '6.8 × 6.0 ft', isCustomizable: true, hasUpholstery: true },
  { id: 'steel-double-cot', name: 'Powder-Coated Heavy-Duty Steel Double Cot', category: 'Bed Room Furniture', material: 'Steel & Metal', price: 11999, dimensionsFt: '6.5 × 5.0 ft', isCustomizable: false, hasUpholstery: false },
  { id: '3-door-steel-almirah', name: '3-Door Steel Almirah / Bureau with Locker', category: 'Bed Room Furniture', material: 'Steel & Metal', price: 14499, dimensionsFt: '4.5 × 1.8 ft', isCustomizable: false, hasUpholstery: false },
  { id: 'plastic-chest-drawers', name: 'Multi-Tier Plastic Chest of Drawers', category: 'Bed Room Furniture', material: 'Plastic & Fiber', price: 3299, dimensionsFt: '2.0 × 1.3 ft', isCustomizable: false, hasUpholstery: false },
  { id: 'executive-boss-table', name: 'Executive Solid Wood Boss Table', category: 'Office Room Furniture', material: 'Wood', price: 19999, dimensionsFt: '5.5 × 2.8 ft', isCustomizable: true, hasUpholstery: false },
  { id: 'meenakshi-executive-chair', name: 'Meenakshi High-Back Leatherette Executive Chair', category: 'Office Room Furniture', material: 'Leather & Fabric', price: 7999, dimensionsFt: '2.2 × 2.1 ft', isCustomizable: true, hasUpholstery: true },
  { id: 'mesh-steel-rolling-chair', name: 'Ergonomic Mesh & Steel-Base Rolling Office Chair', category: 'Office Room Furniture', material: 'Steel & Metal', price: 5999, dimensionsFt: '2.1 × 2.0 ft', isCustomizable: false, hasUpholstery: true },
  { id: 'slotted-angle-steel-rack', name: 'Slotted-Angle 5-Shelf Steel Office Rack', category: 'Office Room Furniture', material: 'Steel & Metal', price: 4299, dimensionsFt: '3.0 × 1.3 ft', isCustomizable: false, hasUpholstery: false },
  { id: 'plastic-office-chairs-4', name: 'Molded Plastic Armless Office Chairs - Pack of 4', category: 'Office Room Furniture', material: 'Plastic & Fiber', price: 3499, dimensionsFt: '1.8 × 1.7 ft', isCustomizable: false, hasUpholstery: false },
  { id: 'teppakulam-study-desk', name: 'Teppakulam Solid Wood Study & WFH Desk', category: 'Study Room Furniture', material: 'Wood', price: 8999, dimensionsFt: '4.0 × 2.0 ft', isCustomizable: true, hasUpholstery: false },
  { id: 'glass-door-bookshelf', name: 'Glass-Door Solid Wood Bookshelf', category: 'Study Room Furniture', material: 'Wood', price: 10499, dimensionsFt: '3.0 × 1.3 ft', isCustomizable: true, hasUpholstery: false },
  { id: 'steel-study-desk-bench', name: '2-Seater Steel Frame Study Desk & Bench', category: 'Study Room Furniture', material: 'Steel & Metal', price: 6499, dimensionsFt: '4.0 × 2.5 ft', isCustomizable: false, hasUpholstery: false },
  { id: 'steel-writing-pad-chair', name: 'Steel Student Chair with Writing Pad', category: 'Study Room Furniture', material: 'Steel & Metal', price: 3899, dimensionsFt: '2.2 × 2.0 ft', isCustomizable: false, hasUpholstery: true },
  { id: 'metal-computer-table', name: 'Metal-Frame Compact Computer Table', category: 'Study Room Furniture', material: 'Steel & Metal', price: 4499, dimensionsFt: '3.5 × 1.8 ft', isCustomizable: false, hasUpholstery: false },
  { id: 'kids-plastic-study-combo', name: "Kids' Molded Plastic Study Table & Chair Combo", category: 'Study Room Furniture', material: 'Plastic & Fiber', price: 2199, dimensionsFt: '2.2 × 1.5 ft', isCustomizable: false, hasUpholstery: false },
  { id: 'orthopedic-memory-mattress', name: 'Orthopedic Memory Foam King Mattress', category: 'Mattress & Bedding', material: 'Leather & Fabric', price: 12999, dimensionsFt: '6.5 × 6.0 ft', isCustomizable: false, hasUpholstery: true },
  { id: 'pocket-spring-queen-mattress', name: 'Pocket Spring Luxury Queen Mattress', category: 'Mattress & Bedding', material: 'Leather & Fabric', price: 14499, dimensionsFt: '6.5 × 5.0 ft', isCustomizable: false, hasUpholstery: true },
  { id: 'natural-coir-latex-mattress', name: 'Natural Coir & Latex Spine-Support Mattress', category: 'Mattress & Bedding', material: 'Leather & Fabric', price: 9999, dimensionsFt: '6.2 × 5.0 ft', isCustomizable: false, hasUpholstery: true },
  { id: 'foldable-travel-floor-mat', name: 'Foldable Travel Foam & PVC Floor Mat', category: 'Mattress & Bedding', material: 'Plastic & Fiber', price: 1499, dimensionsFt: '6.0 × 3.0 ft', isCustomizable: false, hasUpholstery: false },
  { id: 'kaveri-6-seater-dining', name: 'Kaveri 6-Seater Solid Sheesham Dining Set', category: 'Kitchen & Dining Room', material: 'Wood', price: 36499, dimensionsFt: '5.8 × 3.2 ft', isCustomizable: true, hasUpholstery: true },
  { id: 'leatherette-dining-chairs-4', name: 'Leatherette Cushioned Dining Chairs - Set of 4', category: 'Kitchen & Dining Room', material: 'Leather & Fabric', price: 11999, dimensionsFt: '1.6 × 1.6 ft', isCustomizable: true, hasUpholstery: true },
  { id: 'steel-marble-dining-set', name: 'Stainless Steel & Marble-Top 4-Seater Dining Set', category: 'Kitchen & Dining Room', material: 'Steel & Metal', price: 16999, dimensionsFt: '4.5 × 3.0 ft', isCustomizable: false, hasUpholstery: true },
  { id: 'fiber-plastic-dining-set', name: 'All-Weather Fiber & Plastic 4-Seater Dining Set', category: 'Kitchen & Dining Room', material: 'Plastic & Fiber', price: 6499, dimensionsFt: '3.8 × 2.8 ft', isCustomizable: false, hasUpholstery: false },
  { id: 'teak-shoe-rack-seat', name: 'Teakwood Ventilated Shoe Rack with Cushioned Seat', category: 'Utilities & Home Organizers', material: 'Wood', price: 5999, dimensionsFt: '3.2 × 1.3 ft', isCustomizable: true, hasUpholstery: true },
  { id: '5-tier-steel-shoe-rack', name: '5-Tier Powder-Coated Steel Shoe Rack', category: 'Utilities & Home Organizers', material: 'Steel & Metal', price: 2499, dimensionsFt: '2.5 × 1.0 ft', isCustomizable: false, hasUpholstery: false },
  { id: 'foldable-steel-mesh-shoe-rack', name: 'Foldable 3-Tier Steel Mesh Shoe Rack', category: 'Utilities & Home Organizers', material: 'Steel & Metal', price: 1799, dimensionsFt: '1.7 × 0.9 ft', isCustomizable: false, hasUpholstery: false },
  { id: 'wall-mounted-steel-shoe-cabinet', name: 'Wall-Mounted 4-Tier Steel Shoe Rack Cabinet', category: 'Utilities & Home Organizers', material: 'Steel & Metal', price: 6499, dimensionsFt: '2.2 × 0.6 ft', isCustomizable: false, hasUpholstery: false },
  { id: 'foldable-steel-drying-stand', name: 'Foldable Heavy-Duty Steel Cloth Drying Stand', category: 'Utilities & Home Organizers', material: 'Steel & Metal', price: 2199, dimensionsFt: '4.8 × 2.0 ft', isCustomizable: false, hasUpholstery: false },
  { id: 'foldable-plastic-step-stool', name: 'Foldable Heavy-Duty Plastic Step Stool', category: 'Utilities & Home Organizers', material: 'Plastic & Fiber', price: 799, dimensionsFt: '1.2 × 0.9 ft', isCustomizable: false, hasUpholstery: false },
  { id: 'stackable-plastic-shoe-stool', name: 'Woven Fiber & Plastic Storage Stool Set', category: 'Utilities & Home Organizers', material: 'Plastic & Fiber', price: 1299, dimensionsFt: '1.6 × 1.3 ft', isCustomizable: false, hasUpholstery: false },
];

export const WOOD_FINISHES_SUMMARY: WoodFinishSummary[] = [
  { id: 'natural-golden-teak', name: 'Natural Golden Teak', origin: 'Nilambur Teak Satin Coat', hex: '#B58246' },
  { id: 'rich-roasted-walnut', name: 'Rich Roasted Walnut', origin: 'Deep Matte Lacquer', hex: '#5E3C26' },
  { id: 'warm-honey-oak', name: 'Warm Honey Oak', origin: 'Sunlit Oil Rubbed Finish', hex: '#C89B62' },
  { id: 'matte-espresso', name: 'Matte Espresso', origin: 'Low-Sheen Charcoal Timber', hex: '#382B24' },
  { id: 'dual-tone-beige-teak', name: 'Dual-Tone Beige & Teak', origin: 'Alabaster Frame + Teak Trim', hex: '#D8CBB3' },
];

export const UPHOLSTERY_SUMMARY: UpholsterySummary[] = [
  { id: 'terracotta-linen', name: 'Terracotta Linen', fabricType: '380 GSM Breathable Cotton-Linen', hex: '#B85042' },
  { id: 'muted-teal-velvet', name: 'Muted Teal Velvet', fabricType: 'Plush Performance Micro-Velvet', hex: '#3B6E6C' },
  { id: 'warm-beige-jute', name: 'Warm Beige Cotton-Jute', fabricType: 'Handloom Textured Natural Weave', hex: '#DDD7C1' },
  { id: 'charcoal-weave', name: 'Charcoal Weave', fabricType: 'Heavy-Duty Herringbone Blend', hex: '#3E3C38' },
  { id: 'royal-tan-leatherette', name: 'Royal Tan Leatherette', fabricType: 'Supple Matte Saddle Finish', hex: '#9A5B32' },
];
