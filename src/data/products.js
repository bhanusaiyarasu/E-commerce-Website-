const categoryDefaults = {
  Timepieces: {
    variants: ['38mm · Obsidian Dial', '40mm · Brushed Slate'],
    highlights: [
      'Scratch-resistant sapphire crystal glass face',
      'Precision quartz & sweeping-hand architecture',
      '316L surgical-grade brushed stainless case',
      '5 ATM water resistance with quick-release strap'
    ],
    specs: [
      { label: 'Case Material', value: '316L Brushed Stainless Steel' },
      { label: 'Crystal', value: 'Domed Sapphire with Anti-Reflective Coat' },
      { label: 'Water Resistance', value: '50 Meters (5 ATM)' },
      { label: 'Warranty', value: '2-Year Atelier Mechanical Coverage' }
    ],
    care: 'Wipe with a dry microfiber cloth after wear; avoid prolonged exposure to magnetic fields.'
  },
  Leather: {
    variants: ['Obsidian Black', 'Harbour Espresso', 'Cognac Tan'],
    highlights: [
      'Full-grain vegetable-tanned Tuscan leather',
      'Hand-waxed edges with reinforced saddle stitching',
      'Custom solid brass hardware with satin finish',
      'Develops a rich bespoke patina over years of use'
    ],
    specs: [
      { label: 'Material', value: '100% Full-Grain Vegetable-Tanned Hide' },
      { label: 'Lining', value: 'Heavyweight Organic Cotton Twill' },
      { label: 'Hardware', value: 'Solid Cast Brass (Nickel-Free)' },
      { label: 'Origin', value: 'Small-Batch Atelier Crafted' }
    ],
    care: 'Condition seasonally with natural beeswax balm and store inside the included dust bag.'
  },
  Scents: {
    variants: ['220g · Single Vessel', '420g · Atelier Duo'],
    highlights: [
      'Hand-poured 100% botanical soy and coconut wax',
      'Lead-free braided organic cotton wick',
      'Cold-infused with coastal cedar, sea salt & vetiver oils',
      '45–55 hours of clean, even aromatic burn'
    ],
    specs: [
      { label: 'Wax Blend', value: 'Botanical Soy & Virgin Coconut Wax' },
      { label: 'Fragrance Notes', value: 'Driftwood, Sea Salt, Smoked Cedar' },
      { label: 'Burn Time', value: 'Approx. 50 Hours' },
      { label: 'Vessel', value: 'Reusable Hand-Finished Mineral Glass' }
    ],
    care: 'Trim wick to 5mm prior to each lighting and allow the wax pool to reach edges on first burn.'
  },
  Apparel: {
    variants: ['S', 'M', 'L', 'XL'],
    highlights: [
      'Tailored architectural silhouette for effortless layering',
      'Breathable natural fibers with weather-resilient weave',
      'Double-needle reinforced seams at stress points',
      'Finished with horn or matte anodized hardware'
    ],
    specs: [
      { label: 'Construction', value: 'Tailored Atelier Cut' },
      { label: 'Finish', value: 'Pre-Washed Natural Grain / Weave' },
      { label: 'Hardware', value: 'Matte Gunmetal & Natural Horn' },
      { label: 'Fit Profile', value: 'True to Size · Modern Classic' }
    ],
    care: 'Professional dry clean or specialist care recommended; store on shaped cedar hangers.'
  },
  Tech: {
    variants: ['Matte Obsidian', 'Warm Titanium'],
    highlights: [
      'Minimalist acoustic & tactile industrial engineering',
      'USB-C fast charging with extended multi-day battery',
      'Anodized aluminum chassis with soft-touch accents',
      'Universal compatibility across iOS, Android & macOS'
    ],
    specs: [
      { label: 'Chassis', value: 'Bead-Blasted Anodized Aluminum' },
      { label: 'Connectivity', value: 'Bluetooth 5.3 & USB-C Lossless' },
      { label: 'Battery Life', value: 'Up to 32 Hours Continuous Use' },
      { label: 'Warranty', value: '2-Year Limited Hardware Coverage' }
    ],
    care: 'Clean exterior surfaces with a lightly dampened lint-free cloth; store in carry pouch.'
  },
  Accessories: {
    variants: ['Obsidian', 'Warm Gold', 'Slate'],
    highlights: [
      'Balanced everyday carry proportions with zero bulk',
      'Precision-machined and hand-finished details',
      'Presented in signature Husk & Harbour keepsake packaging',
      'Designed for seamless transition from travel to studio'
    ],
    specs: [
      { label: 'Craft Standard', value: 'Small-Batch Atelier Edition' },
      { label: 'Packaging', value: 'Rigid Presentation Box & Dust Cloth' },
      { label: 'Finish', value: 'Hand-Buffed Matte & Satin Accents' },
      { label: 'Guarantee', value: '14-Day Unworn Atelier Return' }
    ],
    care: 'Keep dry and wipe gently after use; store individually to preserve surface finish.'
  },
  Home: {
    variants: ['Natural Slate', 'Warm Chalk'],
    highlights: [
      'Tactile organic surfaces crafted for daily ritual',
      'Kiln-fired or density-pressed for multi-year durability',
      'Muted coastal tones that anchor modern interiors',
      'Subtle underside finish protects fine timber desks'
    ],
    specs: [
      { label: 'Material', value: 'Natural Mineral / Merino Felt Blend' },
      { label: 'Finish', value: 'Tactile Raw Matte Glaze' },
      { label: 'Collection', value: 'Harbour Living Series' },
      { label: 'Care', value: 'Spot Clean / Gentle Hand Wash' }
    ],
    care: 'Avoid abrasive cleaners; handle raw mineral surfaces gently during cleaning.'
  }
};

const categoryReviews = {
  Timepieces: [
    { author: 'Julian V.', location: 'London', rating: 5, date: 'Nov 2026', title: 'Quietly extraordinary dial', comment: 'The proportions sit effortlessly under a cuff and the brushed steel catches morning light without ever feeling flashy.' },
    { author: 'Elena M.', location: 'Zurich', rating: 5, date: 'Oct 2026', title: 'Exceptional weight and clarity', comment: 'Feels far above its price point. Packaging and strap finishing are genuinely boutique grade.' }
  ],
  Leather: [
    { author: 'Marcus T.', location: 'New York', rating: 5, date: 'Nov 2026', title: 'Rich hide, zero shortcuts', comment: 'You notice the leather aroma the second you unbox it. Stitching is dead straight and the brass clasps are solid.' },
    { author: 'Sienna K.', location: 'Toronto', rating: 5, date: 'Sep 2026', title: 'Ages beautifully', comment: 'Carried daily for two months and the patina is already deepening nicely.' }
  ],
  Scents: [
    { author: 'Claire D.', location: 'Paris', rating: 5, date: 'Nov 2026', title: 'Fills the room subtly', comment: 'Clean, grounded coastal warmth without synthetic sweetness. Even unlit it scents the study gently.' },
    { author: 'Arjun R.', location: 'Mumbai', rating: 4, date: 'Oct 2026', title: 'Even burn and great vessel', comment: 'Zero soot when trimmed properly and the glass vessel looks timeless on a shelf.' }
  ],
  Apparel: [
    { author: 'Henrik L.', location: 'Copenhagen', rating: 5, date: 'Nov 2026', title: 'Impeccable drape and weight', comment: 'True to size with generous room for knitwear underneath. Hardware feels sturdy and quiet.' },
    { author: 'Nadia P.', location: 'Chicago', rating: 5, date: 'Oct 2026', title: 'Built to last seasons', comment: 'Constructed with real attention to shoulder structure and pocket lining.' }
  ],
  Tech: [
    { author: 'Devon S.', location: 'San Francisco', rating: 5, date: 'Nov 2026', title: 'Warm soundstage, refined build', comment: 'Finally audio gear that looks like an architectural object rather than plastic.' },
    { author: 'Kieran W.', location: 'Dublin', rating: 5, date: 'Oct 2026', title: 'Effortless travel companion', comment: 'Battery genuinely lasts a full week of commuting and pairs instantaneously.' }
  ],
  Accessories: [
    { author: 'Tessa H.', location: 'Melbourne', rating: 5, date: 'Nov 2026', title: 'Thoughtful everyday luxury', comment: 'Every touchpoint feels deliberate—the weight, finish, and presentation box make it a joy to use.' },
    { author: 'Oliver B.', location: 'Edinburgh', rating: 5, date: 'Sep 2026', title: 'My go-to gift piece', comment: 'Ordered for an anniversary and the receiver immediately asked about the atelier.' }
  ],
  Home: [
    { author: 'Maya G.', location: 'Seattle', rating: 5, date: 'Nov 2026', title: 'Anchors my workspace', comment: 'The raw matte texture instantly calms the desk setup and feels wonderful in hand.' },
    { author: 'Lucas N.', location: 'Amsterdam', rating: 4, date: 'Oct 2026', title: 'Solid tactile presence', comment: 'Great proportions and understated finish—exactly what Husk & Harbour promises.' }
  ]
};

const rawProducts = [
  {
    id: 1,
    name: "Minimalist Watch",
    price: 120,
    originalPrice: 155,
    category: "Timepieces",
    badge: "Signature Icon",
    rating: 4.9,
    reviewCount: 64,
    tagline: "Pared-back coastal horology with sapphire clarity.",
    description: "Engineered with a clean architectural dial and ultra-slim brushed steel profile, the Minimalist Watch strips away visual noise to celebrate pure proportion and reliable daily precision.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=80"
  },
  {
    id: 2,
    name: "Premium Leather Bag",
    price: 250,
    originalPrice: 310,
    category: "Leather",
    badge: "Atelier Favorite",
    rating: 4.9,
    reviewCount: 52,
    tagline: "Full-grain travel carryall structured for effortless transit.",
    description: "Cut from thick vegetable-tanned Tuscan hides and fitted with solid brass hardware, this structured carryall accommodates a 15-inch laptop, weekend garments, and travel essentials with quiet poise.",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700&q=80"
  },
  {
    id: 3,
    name: "Scented Candle",
    price: 45,
    originalPrice: 58,
    category: "Scents",
    badge: "Small Batch",
    rating: 4.8,
    reviewCount: 89,
    tagline: "Sea salt, smoked cedar, and warm coastal amber.",
    description: "Hand-poured in small batches using botanical soy-coconut wax, our signature candle evokes weathered coastal timber and crisp harbour mist across 50 hours of clean burn.",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=700&q=80"
  },
  {
    id: 4,
    name: "Wireless Headphones",
    price: 180,
    originalPrice: 220,
    category: "Tech",
    badge: "Studio Edition",
    rating: 4.9,
    reviewCount: 41,
    tagline: "Balanced studio acoustics wrapped in anodized aluminum.",
    description: "Designed for focused work and unhurried travel, combining sculpted memory-leather ear cushions, adaptive noise isolation, and rich lossless-capable wireless audio.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&q=80"
  },
  {
    id: 5,
    name: "Leather Wallet",
    price: 80,
    category: "Leather",
    rating: 4.8,
    reviewCount: 37,
    tagline: "Slim six-slot bifold with hand-burnished edges.",
    description: "Crafted from supple drum-dyed calfskin that molds to your pocket over time while keeping cards and folded notes organized without unnecessary bulk.",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=700&q=80"
  },
  {
    id: 6,
    name: "Designer Sunglasses",
    price: 150,
    originalPrice: 185,
    category: "Accessories",
    badge: "Limited Run",
    rating: 4.8,
    reviewCount: 29,
    tagline: "Hand-polished cellulose acetate with UV400 mineral lenses.",
    description: "Sculpted for balanced bridge comfort and crisp coastal glare protection, featuring five-barrel riveted hinges and anti-reflective polarized optics.",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=700&q=80"
  },
  {
    id: 7,
    name: "Artisan Leather Belt",
    price: 70,
    category: "Leather",
    rating: 4.7,
    reviewCount: 31,
    tagline: "Single-piece bridle strap paired with cast brass buckle.",
    description: "Skived from a single continuous cut of heavy bridle leather for lifelong tensile strength, finished with bevelled waxed edges and a softly brushed roller buckle.",
    image: "https://i.etsystatic.com/8035982/r/il/58827e/4226751495/il_570xN.4226751495_8wg7.jpg"
  },
  {
    id: 8,
    name: "Handcrafted Shoes",
    price: 200,
    originalPrice: 245,
    category: "Apparel",
    rating: 4.9,
    reviewCount: 44,
    variants: ['UK 7 / US 8', 'UK 8 / US 9', 'UK 9 / US 10', 'UK 10 / US 11'],
    tagline: "Goodyear-welted low profile crafted for all-day stride.",
    description: "Built on an anatomical last with breathable calfskin lining and stacked leather-rubber soles that resole cleanly for years of dedicated wear.",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=700&q=80"
  },
  {
    id: 9,
    name: "Winter Leather Gloves",
    price: 60,
    category: "Leather",
    rating: 4.7,
    reviewCount: 24,
    variants: ['S', 'M', 'L'],
    tagline: "Cashmere-lined lambskin engineered for brisk harbour winds.",
    description: "Supple hand-sewn lambskin exteriors insulate cleanly with a brushed inner cashmere knit for dexterous warmth from morning commute to evening walk.",
    image: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=700&q=80"
  },
  {
    id: 10,
    name: "Classic Leather Jacket",
    price: 300,
    originalPrice: 360,
    category: "Apparel",
    badge: "Signature Icon",
    rating: 5.0,
    reviewCount: 38,
    tagline: "Aniline full-grain moto silhouette with matte hardware.",
    description: "Tailored from rich supple cowhide with cupro satin lining, articulated shoulders, and custom YKK Excella hardware that glides effortlessly.",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700&q=80"
  },
  {
    id: 11,
    name: "Oxford Leather Boots",
    price: 220,
    category: "Apparel",
    variants: ['UK 7 / US 8', 'UK 8 / US 9', 'UK 9 / US 10', 'UK 10 / US 11'],
    rating: 4.8,
    reviewCount: 27,
    tagline: "Storm-welted leather boot built for wet cobblestones.",
    description: "Waxed full-grain leather uppers meet high-traction lugged outsoles and cushioned cork footbeds that conform personally to your gait.",
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=700&q=80"
  },
  {
    id: 12,
    name: "Pure Silk Scarf",
    price: 85,
    category: "Accessories",
    rating: 4.9,
    reviewCount: 19,
    tagline: "Hand-rolled mulberry silk twill with architectural drape.",
    description: "Woven from 16-momme pure mulberry silk in coastal neutrals, offering weightless warmth and luminous texture year-round.",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700&q=80"
  },
  {
    id: 13,
    name: "Ceramic Coffee Mug",
    price: 25,
    category: "Home",
    rating: 4.8,
    reviewCount: 73,
    tagline: "Wheel-thrown stoneware glazed in coastal chalk and basalt.",
    description: "High-fired speckled stoneware retains heat longer while offering an unglazed raw foot ring that honors tactile earthen craft.",
    image: "https://images.unsplash.com/photo-1517142089942-ba376ce32a2e?w=700&q=80"
  },
  {
    id: 14,
    name: "Matte Black Fountain Pen",
    price: 45,
    category: "Accessories",
    rating: 4.9,
    reviewCount: 46,
    tagline: "Weighted anodized brass barrel with precision iridium nib.",
    description: "Balanced for effortless long-form correspondence and daily journaling, delivered with refillable converter and archival black ink cartridge.",
    image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=700&q=80"
  },
  {
    id: 15,
    name: "Leather Bound Journal",
    price: 55,
    category: "Accessories",
    rating: 4.8,
    reviewCount: 54,
    tagline: "Refillable A5 hide cover with 120gsm archival cream pages.",
    description: "Stitched lay-flat signatures enclosed in soft pebbled leather with integrated pen loop and ribbon marker for studio notes and sketches.",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=700&q=80"
  },
  {
    id: 16,
    name: "Felt Desk Mat",
    price: 35,
    category: "Home",
    rating: 4.7,
    reviewCount: 33,
    tagline: "Acoustic merino wool felt pad that anchors your workspace.",
    description: "Dense 4mm natural wool-blend felt dampens desk acoustics, warms cold worktops, and creates a calm visual boundary for keyboard and stationery.",
    image: "https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=700&q=80"
  },
  {
    id: 17,
    name: "Bluetooth Speaker",
    price: 110,
    category: "Tech",
    rating: 4.8,
    reviewCount: 35,
    tagline: "360-degree ambient sound framed in woven acoustic fabric.",
    description: "Compact room-filling acoustics with deep natural bass response, tactile aluminum dial controls, and 18-hour battery life.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700&q=80"
  },
  {
    id: 18,
    name: "Charcoal Wool Coat",
    price: 275,
    originalPrice: 340,
    category: "Apparel",
    badge: "Winter Atelier",
    rating: 4.9,
    reviewCount: 28,
    tagline: "Double-faced virgin wool overcoat with clean notch lapels.",
    description: "Woven from heavy Italian-milled virgin wool for wind-blocking warmth without stiffness, finished with concealed horn buttons and deep welt pockets.",
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=700&q=80"
  },
  {
    id: 19,
    name: "Suede Chelsea Boots",
    price: 190,
    category: "Apparel",
    variants: ['UK 7 / US 8', 'UK 8 / US 9', 'UK 9 / US 10', 'UK 10 / US 11'],
    rating: 4.8,
    reviewCount: 32,
    tagline: "Water-repellent split suede with crepe-textured sole.",
    description: "Slip-on tailored profile crafted from velvety treated suede and durable elastic side gussets for effortless all-season elegance.",
    image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=700&q=80"
  },
  {
    id: 20,
    name: "Slim Card Holder",
    price: 40,
    category: "Leather",
    rating: 4.8,
    reviewCount: 61,
    tagline: "Four-pocket minimalist sleeve in full-grain leather.",
    description: "Featherlight front-pocket silhouette holding up to six cards and folded bills with thumb-cut quick access and waxed edges.",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=700&q=80"
  },
  {
    id: 21,
    name: "Tech Travel Organizer",
    price: 75,
    category: "Tech",
    rating: 4.7,
    reviewCount: 26,
    tagline: "Weatherproof waxed canvas folio for cables, power, and drives.",
    description: "Keeps chargers, adapters, SSDs, and pens separated in elastic loops and padded felt dividers for frictionless airport security.",
    image: "https://images.unsplash.com/photo-1521405924368-64c5b84bec60?w=700&q=80"
  },
  {
    id: 22,
    name: "Premium Umbrella",
    price: 60,
    category: "Accessories",
    rating: 4.8,
    reviewCount: 22,
    tagline: "Wind-vented canopy paired with carved maple handle.",
    description: "Built on a fiberglass flex-rib frame to withstand coastal squalls while rolling neatly into a slim waterproof travel sleeve.",
    image: "https://images.unsplash.com/photo-1501925873391-c3cd73416c5b?w=700&q=80"
  },
  {
    id: 23,
    name: "Luxury Grooming Kit",
    price: 125,
    category: "Accessories",
    rating: 4.9,
    reviewCount: 34,
    tagline: "Seven-piece stainless manicure & travel care roll.",
    description: "Precision-honed Solingen-grade steel instruments tucked inside a supple pebbled leather zip case for discerning travel routines.",
    image: "https://images.unsplash.com/photo-1621607512214-68297480165e?w=700&q=80"
  },
  {
    id: 24,
    name: "Pink Bubble Candle",
    price: 205,
    originalPrice: 240,
    category: "Scents",
    badge: "Sculptural Edition",
    rating: 4.9,
    reviewCount: 18,
    tagline: "Architectural sculptural wax form scented with wild fig & rose.",
    description: "Cast in an artisan gallery edition silhouette using cold-pressed mineral pigments and natural beeswax-soy blend for both display and slow burn.",
    image: "https://plus.unsplash.com/premium_photo-1681412205205-5422a084e717?q=80&w=700&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 25,
    name: "Luxury Dial Watch",
    price: 195,
    originalPrice: 245,
    category: "Timepieces",
    badge: "Signature Icon",
    rating: 5.0,
    reviewCount: 49,
    tagline: "Sunray-finished chronograph dial with vegetable-tanned strap.",
    description: "Combining stepped dial depth, luminous baton indices, and a supple stitched leather strap for understated evening and studio wear.",
    image: "https://images.unsplash.com/photo-1620625515032-6ed0c1790c75?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
];

export const products = rawProducts.map((product) => {
  const defaults = categoryDefaults[product.category] || categoryDefaults.Accessories;
  const code = product.category.slice(0, 2).toUpperCase();
  const paddedId = String(product.id).padStart(3, '0');

  return {
    ...product,
    sku: `HH-${code}-${paddedId}`,
    inStock: true,
    variants: product.variants || defaults.variants,
    highlights: product.highlights || defaults.highlights,
    specs: product.specs || defaults.specs,
    care: product.care || defaults.care,
    reviews: product.reviews || categoryReviews[product.category] || categoryReviews.Accessories
  };
});

export const categories = ["All", "Apparel", "Leather", "Timepieces", "Scents", "Tech", "Accessories", "Home"];

export const featuredProducts = products.slice(0, 4);

export const spotlightProducts = [
  products[0],  // Minimalist Watch
  products[1],  // Premium Leather Bag
  products[9],  // Classic Leather Jacket
  products[24]  // Luxury Dial Watch
];

export const collections = [
  { id: 1, name: "Luxury Timepieces", category: "Timepieces", description: "Timeless elegance", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&auto=format&fit=crop&q=60" },
  { id: 2, name: "Fine Leather", category: "Leather", description: "Craftsmanship at its best", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&auto=format&fit=crop&q=60" },
  { id: 3, name: "Signature Scents", category: "Scents", description: "Find your path", image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=500&auto=format&fit=crop&q=60" }
];

export const getProductById = (id) => {
  const numericId = Number(id);
  return products.find((item) => item.id === numericId) || null;
};

export const getRelatedProducts = (product, limit = 4) => {
  if (!product) return products.slice(0, limit);
  const sameCategory = products.filter(
    (item) => item.category === product.category && item.id !== product.id
  );
  const complementary = products.filter(
    (item) => item.category !== product.category && item.id !== product.id
  );
  return [...sameCategory, ...complementary].slice(0, limit);
};
