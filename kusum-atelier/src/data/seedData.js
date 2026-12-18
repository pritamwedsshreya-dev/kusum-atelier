// =============================================================================
// ★ INITIAL CATEGORIES, SUBCATEGORIES, SAMPLE PRODUCTS & DESIGNERS
// Replace sample image URLs with your Cloudinary URLs right inside /admin!
// =============================================================================

export const SEED_CATEGORIES = [
  {
    id: 'subhokusum',
    slug: 'subhokusum',
    name: 'SubhoKusum',
    bengaliName: 'শুভকুসুম',
    subtitle: 'Bengali Wedding Accessories',
    description:
      'Sacred ceremonial essentials painted in sindur crimson and luminous gold for your wedding day.',
    theme: 'sindur', // ★ Special rich crimson Bengali wedding theme!
    featured: true,
    image:
      'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'kusum-bostro',
    slug: 'kusum-bostro',
    name: 'Kusum Bostro',
    bengaliName: 'কুসুম বস্ত্র',
    subtitle: 'Hand-Painted Panjabi & Sarees',
    description:
      'Bespoke muslin, silk, and cotton panjabis and sarees painted by master Bengali artisans.',
    theme: 'default',
    featured: false,
    image:
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'kusumkoli',
    slug: 'kusumkoli',
    name: 'Kusumkoli',
    bengaliName: 'কুসুমকলি',
    subtitle: 'Baby & Kids Wear',
    description:
      'Soft, skin-safe hand-painted festive wear for little ones celebrating Annaprashan & Pujas.',
    theme: 'default',
    featured: false,
    image:
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'kusum-silpo',
    slug: 'kusum-silpo',
    name: 'Kusum Silpo',
    bengaliName: 'কুসুম শিল্প',
    subtitle: 'Artisan Home Decor',
    description:
      'Statement wall plates, painted pots, wooden trays, and heritage pieces for warm Bengali homes.',
    theme: 'default',
    featured: false,
    image:
      'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1000&q=80',
  },
];

export const SEED_SUBCATEGORIES = [
  // SubhoKusum wedding subcategories
  { id: 'gachkouto', categoryId: 'subhokusum', name: 'Gachkouto', bengaliName: 'গাছকৌটো' },
  { id: 'kulo', categoryId: 'subhokusum', name: 'Kulo', bengaliName: 'কুলো' },
  { id: 'pire', categoryId: 'subhokusum', name: 'Pire', bengaliName: 'পিঁড়ি' },
  { id: 'patasi', categoryId: 'subhokusum', name: 'Patasi', bengaliName: 'পাটাশি' },
  { id: 'topor', categoryId: 'subhokusum', name: 'Topor', bengaliName: 'টোপড়' },
  { id: 'mukut', categoryId: 'subhokusum', name: 'Mukut', bengaliName: 'মুকুট' },
  { id: 'sindur-kouto', categoryId: 'subhokusum', name: 'Sindur Kouto', bengaliName: 'সিঁদুর কৌটো' },
  { id: 'wedding-platter', categoryId: 'subhokusum', name: 'Totto Platter', bengaliName: 'তত্ত্ব ডালা' },

  // Kusum Bostro
  { id: 'panjabi', categoryId: 'kusum-bostro', name: 'Hand-Painted Panjabi', bengaliName: 'পাঞ্জাবি' },
  { id: 'saree', categoryId: 'kusum-bostro', name: 'Hand-Painted Saree', bengaliName: 'শাড়ি' },
  { id: 'couple-set', categoryId: 'kusum-bostro', name: 'Couple Set', bengaliName: 'কাপল সেট' },

  // Kusumkoli
  { id: 'baby-panjabi', categoryId: 'kusumkoli', name: 'Baby Panjabi', bengaliName: 'ছোটদের পাঞ্জাবি' },
  { id: 'annaprashan-set', categoryId: 'kusumkoli', name: 'Annaprashan Set', bengaliName: 'অন্নপ্রাশন সেট' },

  // Kusum Silpo
  { id: 'wall-art', categoryId: 'kusum-silpo', name: 'Wall Plates & Art', bengaliName: 'ওয়াল প্লেট' },
  { id: 'tableware', categoryId: 'kusum-silpo', name: 'Painted Decor', bengaliName: 'সাজসজ্জা' },
];

// Default garment & item measurement scales (inches)
export const DEFAULT_MEASUREMENTS = {
  S: { chest: 38, length: 40, shoulder: 17, sleeve: 23.5 },
  M: { chest: 40, length: 41.5, shoulder: 18, sleeve: 24 },
  L: { chest: 42, length: 43, shoulder: 18.5, sleeve: 24.5 },
  XL: { chest: 44, length: 44, shoulder: 19.5, sleeve: 25 },
  XXL: { chest: 46, length: 45, shoulder: 20, sleeve: 25.5 },
};

export const DECOR_MEASUREMENTS = {
  Standard: { diameter: 10, height: 12, width: 10 },
  Large: { diameter: 14, height: 16, width: 14 },
  Royal: { diameter: 18, height: 20, width: 18 },
};

export const SEED_PRODUCTS = [
  {
    id: 'sk-gachkouto-01',
    name: 'Sindur Alpona Royal Gachkouto',
    bengaliName: 'সিঁদুর আলপনা গাছকৌটো',
    categoryId: 'subhokusum',
    subcategoryId: 'gachkouto',
    price: 1650,
    mrp: 2200,
    trending: true,
    inStock: true,
    deliveryDays: '7–10 days',
    fabric: 'Hand-Turned Wood with Acrylic & Gold Leaf Finish',
    description:
      'A classic Bengali bridal gachkouto hand-painted in deep sindur red with delicate white alpona motifs, lotus petals, and sealed antique gold accents.',
    images: [
      'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1617627143750-d86bc21e425a?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=85',
    ],
    colors: [
      { name: 'Sindur Crimson', hex: '#8F0B19' },
      { name: 'Alta Maroon', hex: '#59050E' },
      { name: 'Ivory Gold', hex: '#F3E5AB' },
    ],
    sizes: ['Standard', 'Large', 'Royal'],
    measurementType: 'decor',
    measurements: DECOR_MEASUREMENTS,
  },
  {
    id: 'sk-kulo-01',
    name: 'Shubho Bibaho Painted Kulo',
    bengaliName: 'শুভ বিবাহ কুলো',
    categoryId: 'subhokusum',
    subcategoryId: 'kulo',
    price: 1850,
    mrp: 2400,
    trending: true,
    inStock: true,
    deliveryDays: '7–12 days',
    fabric: 'Woven Bamboo with Waterproof Art Coating',
    description:
      'Traditional Bengali wedding kulo customized with couple initials, wedding date, kalki borders, and lotus artistry.',
    images: [
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=85',
    ],
    colors: [
      { name: 'Sindur & Gold', hex: '#8F0B19' },
      { name: 'Turmeric & Red', hex: '#C59B43' },
    ],
    sizes: ['Standard', 'Large'],
    measurementType: 'decor',
    measurements: DECOR_MEASUREMENTS,
  },
  {
    id: 'sk-pire-01',
    name: 'Bridal Alpona Wooden Pire Pair',
    bengaliName: 'আলপনা কাঠের পিঁড়ি',
    categoryId: 'subhokusum',
    subcategoryId: 'pire',
    price: 2950,
    mrp: 3600,
    trending: false,
    inStock: true,
    deliveryDays: '10–14 days',
    fabric: 'Solid Teak Wood with Gloss Varnish',
    description:
      'Sturdy bridal & groom wooden pire set painted with intricate lotus mandalas and bordered with celebratory Bengali motifs.',
    images: [
      'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1617627143750-d86bc21e425a?auto=format&fit=crop&w=1000&q=85',
    ],
    colors: [
      { name: 'Crimson Red', hex: '#9E1320' },
      { name: 'Classic White & Red', hex: '#FAF6F0' },
    ],
    sizes: ['Standard', 'Large'],
    measurementType: 'decor',
    measurements: DECOR_MEASUREMENTS,
  },
  {
    id: 'sk-topor-01',
    name: 'Shola Royal Groom Topor',
    bengaliName: 'শোলার রাজকীয় টোপড়',
    categoryId: 'subhokusum',
    subcategoryId: 'topor',
    price: 2450,
    mrp: 3100,
    trending: true,
    inStock: true,
    deliveryDays: '8–10 days',
    fabric: 'Hand-Carved Shola Pith with Gold Zari Accents',
    description:
      'Lightweight heirloom groom topor handcrafted by traditional Malakar artisans with delicate floral filigree.',
    images: [
      'https://images.unsplash.com/photo-1617627143750-d86bc21e425a?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=1000&q=85',
    ],
    colors: [
      { name: 'Pure Shola Ivory', hex: '#FAF6F0' },
      { name: 'Gold Rim Ivory', hex: '#E5C67D' },
    ],
    sizes: ['Standard', 'Large'],
    measurementType: 'decor',
    measurements: DECOR_MEASUREMENTS,
  },
  {
    id: 'kb-panjabi-01',
    name: 'Poddo Motif Hand-Painted Panjabi',
    bengaliName: 'পদ্ম আঁকা পাঞ্জাবি',
    categoryId: 'kusum-bostro',
    subcategoryId: 'panjabi',
    price: 3490,
    mrp: 4200,
    trending: true,
    inStock: true,
    deliveryDays: '7–10 days',
    fabric: 'Pure Mulberry Silk-Cotton Blend',
    description:
      'Signature ivory panjabi adorned with freehand lotus and kalki brushstrokes across the placket, collar, and cuffs.',
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1617627143750-d86bc21e425a?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=1000&q=85',
    ],
    colors: [
      { name: 'Ivory Cream', hex: '#FAF6F0' },
      { name: 'Royal Maroon', hex: '#5E1922' },
      { name: 'Turmeric Gold', hex: '#C59B43' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    measurementType: 'garment',
    measurements: DEFAULT_MEASUREMENTS,
  },
  {
    id: 'kb-saree-01',
    name: 'Bishnupur Lotus Painted Silk Saree',
    bengaliName: 'পদ্ম আঁকা সিল্ক শাড়ি',
    categoryId: 'kusum-bostro',
    subcategoryId: 'saree',
    price: 5850,
    mrp: 7200,
    trending: true,
    inStock: true,
    deliveryDays: '12–15 days',
    fabric: 'Pure Bishnupur Katan Silk',
    description:
      'An heirloom silk drape featuring a hand-painted pallu inspired by terracotta temples and Bengali bridal folklore.',
    images: [
      'https://images.unsplash.com/photo-1617627143750-d86bc21e425a?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=85',
    ],
    colors: [
      { name: 'Sindur Red', hex: '#8F0B19' },
      { name: 'Antique Gold', hex: '#C59B43' },
    ],
    sizes: ['Free Size'],
    measurementType: 'decor',
    measurements: {
      'Free Size': { length: 216, width: 47 },
    },
  },
  {
    id: 'kk-baby-01',
    name: 'Annaprashan Koli Painted Set',
    bengaliName: 'অন্নপ্রাশন কলি সেট',
    categoryId: 'kusumkoli',
    subcategoryId: 'annaprashan-set',
    price: 1790,
    mrp: 2290,
    trending: false,
    inStock: true,
    deliveryDays: '6–8 days',
    fabric: '100% Breathable Handloom Cotton',
    description:
      'Gentle organic cotton baby panjabi and dhoti painted with non-toxic wash-proof floral artwork.',
    images: [
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=1000&q=85',
    ],
    colors: [
      { name: 'Ivory & Red', hex: '#FAF6F0' },
      { name: 'Haldi Yellow', hex: '#E5B94E' },
    ],
    sizes: ['0-6M', '6-12M', '1-2Y', '2-4Y'],
    measurementType: 'garment',
    measurements: {
      '0-6M': { chest: 20, length: 14, shoulder: 8.5, sleeve: 9 },
      '6-12M': { chest: 22, length: 16, shoulder: 9.5, sleeve: 10 },
      '1-2Y': { chest: 24, length: 18, shoulder: 10.5, sleeve: 11.5 },
      '2-4Y': { chest: 26, length: 20, shoulder: 11.5, sleeve: 13 },
    },
  },
  {
    id: 'ks-decor-01',
    name: 'Zamindari Hand-Painted Wall Plate',
    bengaliName: 'জমিদারি ওয়াল প্লেট',
    categoryId: 'kusum-silpo',
    subcategoryId: 'wall-art',
    price: 1450,
    mrp: 1900,
    trending: true,
    inStock: true,
    deliveryDays: '5–8 days',
    fabric: 'Terracotta / Ceramic Composite with Brass Hook',
    description:
      'Museum-inspired Bengali heritage wall plate painted by hand with intricate borders and protective matte sealant.',
    images: [
      'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=1000&q=85',
    ],
    colors: [
      { name: 'Terracotta Maroon', hex: '#5E1922' },
      { name: 'Indigo Gold', hex: '#2B3A67' },
    ],
    sizes: ['Standard', 'Large'],
    measurementType: 'decor',
    measurements: DECOR_MEASUREMENTS,
  },
];

// ★ Your 4 Designers (Editable inside /admin → Designers)
export const SEED_DESIGNERS = [
  {
    id: 'des-1',
    name: 'Designer 1 (Ananya)',
    whatsapp: '919800000001',
    specialty: 'SubhoKusum Wedding Accessories (Kulo, Gachkouto, Pire)',
    ratePerItem: '₹800 – ₹1,400',
    deliveryTime: '6–8 days',
    notes: 'Edit name, WhatsApp number, rate & turnaround in Admin → Designers.',
  },
  {
    id: 'des-2',
    name: 'Designer 2 (Rituparna)',
    whatsapp: '919800000002',
    specialty: 'Hand-Painted Panjabi & Couple Sets',
    ratePerItem: '₹1,200 – ₹2,000',
    deliveryTime: '7–10 days',
    notes: 'Specializes in lotus, kalki & Jamdani brushwork.',
  },
  {
    id: 'des-3',
    name: 'Designer 3 (Sujoy)',
    whatsapp: '919800000003',
    specialty: 'Hand-Painted Sarees & Silk Drapes',
    ratePerItem: '₹1,800 – ₹3,200',
    deliveryTime: '10–14 days',
    notes: 'Handles pure silk, katan & bridal pallu orders.',
  },
  {
    id: 'des-4',
    name: 'Designer 4 (Mitali)',
    whatsapp: '919800000004',
    specialty: 'Kusumkoli Baby Wear & Home Decor',
    ratePerItem: '₹600 – ₹1,100',
    deliveryTime: '5–7 days',
    notes: 'Uses certified skin-safe non-toxic fabric paints.',
  },
];
