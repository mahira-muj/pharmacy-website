/**
 * MediCare Plus - Product Catalog Database & Helper Utilities
 * Comprehensive healthcare, OTC & wellness catalog
 */

const PRODUCTS_DATA = [
  {
    id: "med-001",
    name: "Paracetamol 500mg Tablets (Strip of 15)",
    brand: "MediPharma",
    category: "Medicines",
    categorySlug: "medicines",
    subcategory: "Fever & Pain",
    description: "Fast and effective relief from mild to moderate pain including headache, migraine, toothache, muscle aches, and fever reducer.",
    fullDescription: "Paracetamol 500mg tablets provide prompt analgesic and antipyretic relief. Suitable for adults and children over 12 years under medical guidance. Gentle on the stomach.",
    ingredients: "Paracetamol IP 500mg, Excipients q.s.",
    usage: "Take 1-2 tablets every 4 to 6 hours as required. Do not exceed 8 tablets in 24 hours. Always read the patient leaflet.",
    safetyWarning: "Prescription or OTC recommendation. Do not exceed recommended dosage. Overdose may cause severe liver damage. Consult a healthcare professional before use.",
    prescriptionRequired: false,
    mrp: 65,
    discountPercent: 20,
    price: 52,
    rating: 4.8,
    reviewsCount: 1420,
    inStock: true,
    stockCount: 450,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80",
    thumbnails: [
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=600&q=80"
    ],
    popularity: 98,
    isFeatured: true,
    isTrending: true
  },
  {
    id: "med-002",
    name: "Vitamin C 1000mg + Zinc Effervescent (20 Tabs)",
    brand: "NutriLife",
    category: "Vitamins & Supplements",
    categorySlug: "vitamins",
    subcategory: "Immunity Boosters",
    description: "Orange flavored effervescent tablets packed with Vitamin C and Elemental Zinc to supercharge daily immunity and boost cellular defense.",
    fullDescription: "Formulated with pure ascorbic acid and bioavailable zinc citrate. Fast absorbing liquid formulation after dissolution. Supports radiant skin, collagen synthesis, and immune stamina.",
    ingredients: "Ascorbic Acid (Vitamin C) 1000mg, Zinc Sulfate 10mg, Amla Extract 100mg",
    usage: "Dissolve 1 tablet in 200ml of water and drink immediately after full dissolution. Recommended once daily after breakfast.",
    safetyWarning: "Dietary supplement. Not intended for medicinal use. Consult your physician if pregnant or lactating.",
    prescriptionRequired: false,
    mrp: 399,
    discountPercent: 25,
    price: 299,
    rating: 4.9,
    reviewsCount: 890,
    inStock: true,
    stockCount: 220,
    badge: "Trending",
    image: "https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&w=600&q=80",
    thumbnails: [
      "https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=600&q=80"
    ],
    popularity: 96,
    isFeatured: true,
    isTrending: true
  },
  {
    id: "med-003",
    name: "Daily Gold Multivitamin & Minerals (60 Softgels)",
    brand: "VitalMax",
    category: "Vitamins & Supplements",
    categorySlug: "vitamins",
    subcategory: "Daily Wellness",
    description: "Complete daily nutrition with 24 essential vitamins, minerals, and ginseng extract for sustained energy, mental alertness, and vitality.",
    fullDescription: "VitalMax Daily Gold is designed specifically for active lifestyles. Combines B-Complex vitamins with Vitamin D3, Magnesium, Iron, and Korean Red Ginseng.",
    ingredients: "Vitamins A, B-Complex, C, D3, E, K2, Zinc, Selenium, Ginseng Extract 42.5mg",
    usage: "One softgel daily with a glass of water, preferably with your primary meal.",
    safetyWarning: "Keep out of reach of children. Store in a cool dry place below 25°C.",
    prescriptionRequired: false,
    mrp: 650,
    discountPercent: 30,
    price: 455,
    rating: 4.7,
    reviewsCount: 650,
    inStock: true,
    stockCount: 140,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1577401239170-897942555fb3?auto=format&fit=crop&w=600&q=80",
    thumbnails: [
      "https://images.unsplash.com/photo-1577401239170-897942555fb3?auto=format&fit=crop&w=600&q=80"
    ],
    popularity: 91,
    isFeatured: true,
    isTrending: false
  },
  {
    id: "med-004",
    name: "Accu-Chek Instant Blood Glucose Monitoring Kit",
    brand: "Accu-Chek",
    category: "Diabetes Care",
    categorySlug: "diabetes",
    subcategory: "Monitoring Devices",
    description: "Accurate, instant blood sugar meter with target range indicator, 10 test strips, and softclix lancing device included.",
    fullDescription: "ISO 15197:2013 certified accuracy. Features effortless wireless sync with mobile apps, instant test results in under 4 seconds, and tiny 0.6 µL blood sample requirement.",
    ingredients: "1 Glucose Meter, 10 Test Strips, 1 Lancing Device, 10 Lancets, User Manual, Carry Pouch",
    usage: "Insert test strip, apply small droplet of capillary blood to the yellow edge, read result on the display.",
    safetyWarning: "For in vitro diagnostic self-testing. Always consult your diabetologist for dosage and therapeutic decisions.",
    prescriptionRequired: false,
    mrp: 1499,
    discountPercent: 20,
    price: 1199,
    rating: 4.9,
    reviewsCount: 2310,
    inStock: true,
    stockCount: 85,
    badge: "Certified",
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=600&q=80",
    thumbnails: [
      "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=600&q=80"
    ],
    popularity: 95,
    isFeatured: true,
    isTrending: true
  },
  {
    id: "med-005",
    name: "Precision Digital Infrared Forehead Thermometer",
    brand: "Omron Health",
    category: "First Aid & Devices",
    categorySlug: "firstaid",
    subcategory: "Diagnostic Devices",
    description: "Non-contact medical-grade infrared fever detection with instant 1-second temperature readout and 3-color fever alarm.",
    fullDescription: "Engineered for accurate non-contact readings from 1-3cm distance. Dual mode for human body and surface/room temperature measuring. Backlit LCD display with 32 memory recalls.",
    ingredients: "1 Infrared Thermometer, 2 AAA Batteries, Storage Bag, Quality Certificate",
    usage: "Aim sensor toward center of forehead at 1-3cm distance, press trigger, result displays within 1 second.",
    safetyWarning: "Do not expose device to extreme moisture or direct sunlight. Clean sensor tip with gentle alcohol swab.",
    prescriptionRequired: false,
    mrp: 1899,
    discountPercent: 35,
    price: 1234,
    rating: 4.6,
    reviewsCount: 512,
    inStock: true,
    stockCount: 60,
    badge: "Essential",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80",
    thumbnails: [
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80"
    ],
    popularity: 88,
    isFeatured: true,
    isTrending: false
  },
  {
    id: "med-006",
    name: "Herbal Cough & Throat Soothing Syrup 100ml",
    brand: "Himalaya Herbals",
    category: "Medicines",
    categorySlug: "medicines",
    subcategory: "Cold & Cough",
    description: "Natural Ayurvedic formulation enriched with Tulsi, Vasaka, and Honey to relieve dry and productive cough without causing drowsiness.",
    fullDescription: "Non-sedative herbal cough syrup. Helps liquefy mucus, soothes irritated bronchial pathways, and provides natural antimicrobial protection for sore throat.",
    ingredients: "Ocimum sanctum (Tulsi), Adhatoda vasica (Vasaka), Glycyrrhiza glabra (Mulethi), Honey Base",
    usage: "Adults: 2 teaspoonfuls (10ml) 3-4 times daily. Children: 1 teaspoonful (5ml) 2-3 times daily.",
    safetyWarning: "Shake well before use. If symptoms persist beyond 7 days, consult a qualified physician.",
    prescriptionRequired: false,
    mrp: 140,
    discountPercent: 15,
    price: 119,
    rating: 4.8,
    reviewsCount: 780,
    inStock: true,
    stockCount: 310,
    badge: "Ayurvedic",
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=600&q=80",
    thumbnails: [
      "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=600&q=80"
    ],
    popularity: 90,
    isFeatured: false,
    isTrending: true
  },
  {
    id: "med-007",
    name: "DermaClean Gentle Skin Cleanser 250ml",
    brand: "Cetaphil",
    category: "Skin Care",
    categorySlug: "skincare",
    subcategory: "Face Care",
    description: "Dermatologist recommended soap-free, non-comedogenic cleanser designed for sensitive, dry, and acne-prone skin types.",
    fullDescription: "Hydrating cleanser formulated with Vitamin B3 (Niacinamide), Vitamin B5 (Panthenol), and hydrating glycerin. Preserves skin's natural moisture barrier.",
    ingredients: "Aqua, Cetyl Alcohol, Propylene Glycol, Sodium Lauryl Sulfate, Stearyl Alcohol, Methylparaben",
    usage: "Apply cleanser to wet skin, massage gently in circular motions, and rinse thoroughly with lukewarm water or remove with soft cloth.",
    safetyWarning: "For external dermatological use only. Avoid direct contact with eyes. Discontinue use if irritation occurs.",
    prescriptionRequired: false,
    mrp: 495,
    discountPercent: 12,
    price: 435,
    rating: 4.9,
    reviewsCount: 1890,
    inStock: true,
    stockCount: 190,
    badge: "Top Rated",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80",
    thumbnails: [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80"
    ],
    popularity: 97,
    isFeatured: true,
    isTrending: true
  },
  {
    id: "med-008",
    name: "Baby Nourishing Body Lotion & Massage Oil Kit",
    brand: "Sebamed Baby",
    category: "Baby Care",
    categorySlug: "babycare",
    subcategory: "Baby Skin",
    description: "pH 5.5 balanced ultra-gentle lotion with chamomile extract and natural sweet almond oil for sensitive newborn skin.",
    fullDescription: "Clinically proven to promote development of the skin's acid mantle. Hypoallergenic, 0% parabens, 0% mineral oils, and free of phthalates.",
    ingredients: "Water, Sweet Almond Oil, Chamomile Extract, Allantoin, Panthenol, Glycerin",
    usage: "Pump a small amount onto palms, warm slightly, and gently massage into baby's skin after bathing.",
    safetyWarning: "For external baby care only. Store in ambient room temperature. Do not ingest.",
    prescriptionRequired: false,
    mrp: 850,
    discountPercent: 18,
    price: 697,
    rating: 4.8,
    reviewsCount: 420,
    inStock: true,
    stockCount: 95,
    badge: "Pediatrician Choice",
    image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=600&q=80",
    thumbnails: [
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=600&q=80"
    ],
    popularity: 84,
    isFeatured: true,
    isTrending: false
  },
  {
    id: "med-009",
    name: "Amoxicillin 500mg Antibiotic Capsules (Strip of 10)",
    brand: "Novartis Rx",
    category: "Medicines",
    categorySlug: "medicines",
    subcategory: "Prescription Antibiotics",
    description: "Broad-spectrum beta-lactam penicillin-class antibiotic for treating bacterial ear, nose, throat, skin, and urinary tract infections.",
    fullDescription: "A prescription medicine that works by inhibiting bacterial cell wall synthesis. Valid medical prescription from a registered doctor is mandatory prior to dispensing.",
    ingredients: "Amoxicillin Trihydrate IP equivalent to Amoxicillin 500mg",
    usage: "Strictly as prescribed by your treating physician. Complete full course even if symptoms improve.",
    safetyWarning: "Rx REQUIRED. Prescription may be required. Please consult a qualified healthcare professional before use. Never self-medicate with antibiotics.",
    prescriptionRequired: true,
    mrp: 120,
    discountPercent: 10,
    price: 108,
    rating: 4.7,
    reviewsCount: 310,
    inStock: true,
    stockCount: 150,
    badge: "Rx Required",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=600&q=80",
    thumbnails: [
      "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=600&q=80"
    ],
    popularity: 89,
    isFeatured: false,
    isTrending: false
  },
  {
    id: "med-010",
    name: "100% Whey Isolate Protein Powder Vanilla 1kg",
    brand: "Optimum Nutrition",
    category: "Personal Care",
    categorySlug: "personalcare",
    subcategory: "Sports & Fitness",
    description: "Ultra-filtered whey protein isolate providing 25g pure protein, 5.5g BCAAs, and zero added sugars per serving for muscle recovery.",
    fullDescription: "Fast-absorbing, easy-mixing protein supplement ideal for pre-workout and post-workout muscle repair, strength building, and healthy weight management.",
    ingredients: "Whey Protein Isolate, Cocoa/Vanilla Flavour, Sunflower Lecithin, Stevia Leaf Extract",
    usage: "Mix 1 scoop (30g) in 250ml cold water or skim milk. Shake vigorously in a shaker bottle for 20 seconds.",
    safetyWarning: "Not for medicinal use. Contains milk derivatives. Consult a sports nutritionist for personalized dosing.",
    prescriptionRequired: false,
    mrp: 3299,
    discountPercent: 22,
    price: 2573,
    rating: 4.9,
    reviewsCount: 1450,
    inStock: true,
    stockCount: 75,
    badge: "Gym Choice",
    image: "https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=600&q=80",
    thumbnails: [
      "https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=600&q=80"
    ],
    popularity: 93,
    isFeatured: true,
    isTrending: true
  },
  {
    id: "med-011",
    name: "Advanced First Aid Trauma & Emergency Kit (48 Pcs)",
    brand: "MediCare Plus",
    category: "First Aid & Devices",
    categorySlug: "firstaid",
    subcategory: "First Aid Kits",
    description: "Comprehensive home, travel, and vehicle emergency medical kit with bandages, antiseptic wipes, burn gel, surgical tape, and scissors.",
    fullDescription: "Packaged in a waterproof, heavy-duty zipper case. Equipped with emergency sterile dressings, cotton rolls, iodine solution, safety pins, and emergency CPR mask.",
    ingredients: "Sterile Gauze, Bandages, Adhesive Plasters, Antiseptic Betadine, Scissors, Tweezer, Microporous Tape",
    usage: "Ideal for immediate treatment of cuts, burns, sprains, bleeding wounds, and sports injuries.",
    safetyWarning: "Replenish used components regularly. For serious or arterial trauma, seek immediate hospital emergency care.",
    prescriptionRequired: false,
    mrp: 999,
    discountPercent: 30,
    price: 699,
    rating: 4.8,
    reviewsCount: 390,
    inStock: true,
    stockCount: 110,
    badge: "Must Have",
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=600&q=80",
    thumbnails: [
      "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=600&q=80"
    ],
    popularity: 87,
    isFeatured: true,
    isTrending: false
  },
  {
    id: "med-012",
    name: "Anti-Hair Fall Therapeutic Redensyl Serum 50ml",
    brand: "Biotique Pro",
    category: "Hair Care",
    categorySlug: "haircare",
    subcategory: "Hair Growth",
    description: "Clinically tested hair vitality serum formulated with 3% Redensyl, 2% Anagain, and Biotin to reduce hair shedding and stimulate follicles.",
    fullDescription: "Promotes thicker, denser hair without oily residue. Targets hormonal hair thinning, post-stress shedding, and strengthens hair roots.",
    ingredients: "Redensyl, Anagain, Procapil, Biotin, Rosemary Extract, Green Tea Extract, Purified Aqua",
    usage: "Apply 1ml using dropper onto scalp areas with thinning hair every night. Massage gently with fingertips. Leave overnight.",
    safetyWarning: "For topical scalp application only. Perform a patch test 24 hours before initial use.",
    prescriptionRequired: false,
    mrp: 990,
    discountPercent: 35,
    price: 643,
    rating: 4.7,
    reviewsCount: 680,
    inStock: true,
    stockCount: 160,
    badge: "Best Value",
    image: "https://images.unsplash.com/photo-1608248597359-bb58377e8105?auto=format&fit=crop&w=600&q=80",
    thumbnails: [
      "https://images.unsplash.com/photo-1608248597359-bb58377e8105?auto=format&fit=crop&w=600&q=80"
    ],
    popularity: 88,
    isFeatured: false,
    isTrending: true
  }
];

const CATEGORIES_DATA = [
  {
    id: "medicines",
    name: "Medicines",
    slug: "medicines",
    count: "4,500+ items",
    color: "#eff6ff",
    iconColor: "#0066cc",
    icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>`
  },
  {
    id: "vitamins",
    name: "Vitamins & Supplements",
    slug: "vitamins",
    count: "1,200+ items",
    color: "#fef3c7",
    iconColor: "#d97706",
    icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`
  },
  {
    id: "personalcare",
    name: "Personal Care",
    slug: "personalcare",
    count: "2,100+ items",
    color: "#ecfdf5",
    iconColor: "#059669",
    icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="4"/><path d="M5.5 21a8.38 8.38 0 0 1 13 0"/></svg>`
  },
  {
    id: "babycare",
    name: "Baby Care",
    slug: "babycare",
    count: "850+ items",
    color: "#fce7f3",
    iconColor: "#db2777",
    icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.5 1.5 1 2 1s1.5-.5 2-1"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/></svg>`
  },
  {
    id: "diabetes",
    name: "Diabetes Care",
    slug: "diabetes",
    count: "640+ items",
    color: "#e0e7ff",
    iconColor: "#4f46e5",
    icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m16 6-4 4-4-4"/></svg>`
  },
  {
    id: "skincare",
    name: "Skin Care",
    slug: "skincare",
    count: "1,500+ items",
    color: "#fff1f2",
    iconColor: "#e11d48",
    icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`
  },
  {
    id: "haircare",
    name: "Hair Care",
    slug: "haircare",
    count: "780+ items",
    color: "#f5f3ff",
    iconColor: "#7c3aed",
    icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`
  },
  {
    id: "firstaid",
    name: "First Aid & Devices",
    slug: "firstaid",
    count: "920+ items",
    color: "#e0f2fe",
    iconColor: "#0284c7",
    icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16m-8-8h16"/><rect x="2" y="2" width="20" height="20" rx="4"/></svg>`
  }
];

// Helper Functions
function getAllProducts() {
  return [...PRODUCTS_DATA];
}

function getProductById(id) {
  return PRODUCTS_DATA.find(p => p.id === id) || null;
}

function getCategories() {
  return [...CATEGORIES_DATA];
}

function getFeaturedProducts() {
  return PRODUCTS_DATA.filter(p => p.isFeatured);
}

function getTrendingProducts() {
  return PRODUCTS_DATA.filter(p => p.isTrending);
}

function searchProducts(query) {
  if (!query || !query.trim()) return [];
  const q = query.toLowerCase().trim();
  return PRODUCTS_DATA.filter(p => 
    p.name.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.subcategory.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q)
  );
}

function renderProductCard(p) {
  const isWishlisted = typeof isInWishlist === 'function' ? isInWishlist(p.id) : false;
  return `
    <div class="product-card" id="product-${p.id}">
      <div class="product-badge-bar">
        ${p.badge ? `<span class="badge badge-primary">${p.badge}</span>` : ''}
        ${p.prescriptionRequired ? `<span class="badge badge-rx">Rx</span>` : ''}
      </div>
      
      <button class="product-wishlist-btn ${isWishlisted ? 'active' : ''}" 
              onclick="handleWishlistClick('${p.id}', event)" 
              title="Add to Wishlist" aria-label="Add to Wishlist">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
      </button>

      <div class="product-image-wrap">
        <a href="product.html?id=${p.id}">
          <img class="product-img" src="${p.image}" alt="${p.name}" loading="lazy" />
        </a>
        <div class="product-quick-view-overlay">
          <button class="quick-view-btn" onclick="openQuickView('${p.id}', event)">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
            Quick View
          </button>
        </div>
      </div>

      <div class="product-content">
        <div class="product-brand">${p.brand}</div>
        <h4 class="product-title">
          <a href="product.html?id=${p.id}">${p.name}</a>
        </h4>
        <div class="product-desc-short">${p.description}</div>

        <div class="product-rating-row">
          <div class="rating-badge">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="#065f46" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            ${p.rating}
          </div>
          <span class="rating-count">(${p.reviewsCount})</span>
        </div>

        <div class="product-price-row">
          <span class="price-current">₹${p.price}</span>
          <span class="price-mrp">₹${p.mrp}</span>
          <span class="price-discount">${p.discountPercent}% OFF</span>
        </div>

        <div class="product-footer-actions">
          <button class="product-add-cart-btn" onclick="handleAddToCart('${p.id}', 1, event)">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `;
}
