export interface Category {
  id: string;
  name: string;
  slug: string;
  iconName: string;
  count: string;
  tag?: string;
  image: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo: string;
  tagline: string;
  models: string[];
}

export type ProductTag = "Sale" | "New" | "Latest" | "Trending" | "Bestseller";

export interface Product {
  id: string;
  title: string;
  category: string;
  brand: string;
  compatibleModels: string[];
  mrp: number;
  price: number;
  discountPercent: number;
  rating: number;
  reviewsCount: number;
  tag?: ProductTag;
  section?: "bestseller" | "latest" | "deal" | "flash";
  inStock: boolean;
  stockQty: number;
  image: string;
  features: string[];
}

export const CATEGORIES: Category[] = [
  {
    id: "cases-covers",
    name: "Cases & Covers",
    slug: "cases-covers",
    iconName: "Shield",
    count: "450+ styles",
    tag: "Trending",
    image: "/images/products/magsafe-case.jpg",
  },
  {
    id: "magsafe-cases",
    name: "MagSafe Cases",
    slug: "magsafe",
    iconName: "Disc",
    count: "N52 Magnetic",
    tag: "Sale",
    image: "/images/products/magsafe-case.jpg",
  },
  {
    id: "anti-yellowing",
    name: "Anti-Yellowing",
    slug: "cases-covers",
    iconName: "Sparkles",
    count: "Crystal Clear",
    tag: "Latest",
    image: "/images/products/custom-cases.jpg",
  },
  {
    id: "tempered-glass",
    name: "Tempered Glass",
    slug: "tempered-glass",
    iconName: "Maximize2",
    count: "9H Edge-to-Edge",
    tag: "New",
    image: "/images/products/tempered-glass.jpg",
  },
  {
    id: "privacy-glass",
    name: "Privacy Glass",
    slug: "tempered-glass",
    iconName: "EyeOff",
    count: "28° Anti-Spy",
    image: "/images/products/tempered-glass.jpg",
  },
  {
    id: "camera-protectors",
    name: "Lens Protectors",
    slug: "tempered-glass",
    iconName: "Camera",
    count: "Sapphire Ring",
    image: "/images/products/magsafe-case.jpg",
  },
  {
    id: "fast-chargers",
    name: "Fast Chargers",
    slug: "fast-chargers",
    iconName: "Zap",
    count: "Up to 120W GaN",
    tag: "Sale",
    image: "/images/products/fast-charger.jpg",
  },
  {
    id: "cables",
    name: "Braided Cables",
    slug: "cables",
    iconName: "Cable",
    count: "100W Type-C",
    image: "/images/products/braided-cable.jpg",
  },
  {
    id: "wireless-audio",
    name: "Wireless Audio",
    slug: "wireless-audio",
    iconName: "Headphones",
    count: "Up to 40% OFF",
    tag: "Sale",
    image: "/images/products/car-mount.jpg",
  },
  {
    id: "watch-accessories",
    name: "Watch Accessories",
    slug: "watch-accessories",
    iconName: "Watch",
    count: "Up to 50% OFF",
    tag: "New",
    image: "/images/products/custom-cases.jpg",
  },
  {
    id: "car-accessories",
    name: "Car Mounts",
    slug: "car-accessories",
    iconName: "Compass",
    count: "Heavy Duty Grip",
    image: "/images/products/car-mount.jpg",
  },
  {
    id: "custom-covers",
    name: "Custom Covers",
    slug: "custom-covers",
    iconName: "Palette",
    count: "Photo & Text",
    tag: "Latest",
    image: "/images/products/custom-cases.jpg",
  },
];

export const BRANDS: Brand[] = [
  {
    id: "apple",
    name: "Apple",
    slug: "apple",
    logo: "🍎",
    tagline: "iPhone 17 / 16 / 15 / 14",
    models: ["iPhone 17 Pro Max", "iPhone 17 Pro", "iPhone 16 Pro Max", "iPhone 16 Pro", "iPhone 16", "iPhone 15 Pro Max", "iPhone 15", "iPhone 14", "iPhone 13"],
  },
  {
    id: "samsung",
    name: "Samsung",
    slug: "samsung",
    logo: "🪐",
    tagline: "Galaxy S25 / S24 / Z Fold",
    models: ["Galaxy S25 Ultra", "Galaxy S24 Ultra", "Galaxy S24", "Galaxy S23 FE", "Galaxy A55 5G", "Galaxy Z Fold 6"],
  },
  {
    id: "oneplus",
    name: "OnePlus",
    slug: "oneplus",
    logo: "➕",
    tagline: "OnePlus 13 / 12 / Nord",
    models: ["OnePlus 13", "OnePlus 12", "OnePlus 12R", "OnePlus Nord 4", "OnePlus Nord CE 4"],
  },
  {
    id: "xiaomi",
    name: "Xiaomi / Redmi",
    slug: "xiaomi",
    logo: "🟠",
    tagline: "Xiaomi 14 / Note 13 / POCO",
    models: ["Xiaomi 14 Ultra", "Redmi Note 13 Pro+", "Redmi Note 13", "POCO X6 Pro 5G", "POCO F6"],
  },
  {
    id: "vivo-iqoo",
    name: "Vivo & iQOO",
    slug: "vivo-iqoo",
    logo: "⚡",
    tagline: "iQOO 12 / Vivo X100 / V40",
    models: ["iQOO 12 5G", "iQOO Neo 9 Pro", "Vivo X100 Pro", "Vivo V40 Pro 5G", "Vivo T3 5G"],
  },
  {
    id: "realme",
    name: "Realme",
    slug: "realme",
    logo: "🟡",
    tagline: "GT 6 / 13 Pro+ / Narzo",
    models: ["Realme GT 6", "Realme 13 Pro+ 5G", "Realme 12x 5G", "Realme P1 5G"],
  },
  {
    id: "nothing",
    name: "Nothing",
    slug: "nothing",
    logo: "⚪",
    tagline: "Phone (2a) / Phone (2)",
    models: ["Nothing Phone (2a)", "Nothing Phone (2)", "CMF Phone 1"],
  },
  {
    id: "pixel",
    name: "Google Pixel",
    slug: "pixel",
    logo: "🔷",
    tagline: "Pixel 9 Pro / 8a",
    models: ["Pixel 9 Pro XL", "Pixel 9", "Pixel 8a", "Pixel 8 Pro"],
  },
];

export const FEATURED_PRODUCTS: Product[] = [
  {
    id: "magsafe-anti-yellowing-iphone-17-pro",
    title: "MagSafe Anti-Yellowing Case with Black Borders for iPhone 17 Pro",
    category: "cases-covers",
    brand: "Apple",
    compatibleModels: ["iPhone 17 Pro", "iPhone 17 Pro Max", "iPhone 16 Pro", "iPhone 16 Pro Max", "iPhone 15 Pro"],
    mrp: 410,
    price: 180,
    discountPercent: 56,
    rating: 4.9,
    reviewsCount: 1280,
    tag: "Trending",
    section: "bestseller",
    inStock: true,
    stockQty: 10,
    image: "/images/products/magsafe-case.jpg",
    features: [
      "MagSafe Case Anti-Yellow Black Border",
      "Strong N52 Magnetic Ring",
      "Shockproof TPU Bumper + Crystal Clear PC Back",
    ],
  },
  {
    id: "prod-1",
    title: "AeroShield Frosted MagSafe Anti-Yellowing Case (Matte Black)",
    category: "cases-covers",
    brand: "Apple",
    compatibleModels: ["iPhone 16 Pro Max", "iPhone 16 Pro", "iPhone 15 Pro Max"],
    mrp: 799,
    price: 299,
    discountPercent: 63,
    rating: 4.8,
    reviewsCount: 1240,
    tag: "Sale",
    section: "bestseller",
    inStock: true,
    stockQty: 18,
    image: "/images/products/magsafe-case.jpg",
    features: ["Strong N52 MagSafe Ring", "Anti-Fingerprint Matte", "10ft Drop Certified"],
  },
  {
    id: "prod-2",
    title: "TrueEdge 9H UV Liquid Privacy Tempered Glass (Pack of 2)",
    category: "tempered-glass",
    brand: "Samsung",
    compatibleModels: ["Galaxy S25 Ultra", "Galaxy S24 Ultra", "OnePlus 12"],
    mrp: 699,
    price: 249,
    discountPercent: 64,
    rating: 4.7,
    reviewsCount: 890,
    tag: "Sale",
    section: "deal",
    inStock: true,
    stockQty: 8,
    image: "/images/products/tempered-glass.jpg",
    features: ["Curved Edge Fit", "28° Privacy Shield", "Ultrasonic Fingerprint Support"],
  },
  {
    id: "prod-3",
    title: "VoltPro 65W GaN Dual Type-C + USB-A Super Fast Charger",
    category: "fast-chargers",
    brand: "Universal",
    compatibleModels: ["All Type-C Phones", "MacBook / Laptops"],
    mrp: 2499,
    price: 999,
    discountPercent: 60,
    rating: 4.9,
    reviewsCount: 2150,
    tag: "Trending",
    section: "flash",
    inStock: true,
    stockQty: 34,
    image: "/images/products/fast-charger.jpg",
    features: ["PD 3.0 & PPS 45W Samsung support", "Over-heat Protection", "Compact Foldable Pin"],
  },
  {
    id: "prod-4",
    title: "ArmourWeave 100W Zinc-Alloy Braided Fast Charge Cable (1.5m)",
    category: "cables",
    brand: "Universal",
    compatibleModels: ["All Type-C Phones"],
    mrp: 599,
    price: 199,
    discountPercent: 67,
    rating: 4.6,
    reviewsCount: 640,
    tag: "Sale",
    section: "flash",
    inStock: true,
    stockQty: 52,
    image: "/images/products/braided-cable.jpg",
    features: ["Real-time Wattage Display", "E-Marker Chip", "30,000+ Bend Tested"],
  },
  {
    id: "prod-5",
    title: "MagDrive 15W Qi2 Fast Wireless Car Charger Mount",
    category: "car-accessories",
    brand: "Apple",
    compatibleModels: ["iPhone 17 Pro", "iPhone 16/15/14/13", "Qi2 Compatible Phones"],
    mrp: 1999,
    price: 899,
    discountPercent: 55,
    rating: 4.8,
    reviewsCount: 432,
    tag: "Latest",
    section: "latest",
    inStock: true,
    stockQty: 12,
    image: "/images/products/car-mount.jpg",
    features: ["Automatic Clamping / MagSafe", "360° Ball Joint", "Vent & Dashboard Mount"],
  },
  {
    id: "prod-6",
    title: "CrystalClear Dual-Layer Anti-Yellowing Case with Camera Stand",
    category: "cases-covers",
    brand: "OnePlus",
    compatibleModels: ["OnePlus 13", "OnePlus 12", "OnePlus 12R", "OnePlus Nord 4"],
    mrp: 699,
    price: 279,
    discountPercent: 60,
    rating: 4.6,
    reviewsCount: 310,
    tag: "New",
    section: "latest",
    inStock: true,
    stockQty: 15,
    image: "/images/products/custom-cases.jpg",
    features: ["Integrated Camera Lens Kickstand", "Anti-Yellowing Coating", "Raised 1.5mm Screen Lip"],
  },
  {
    id: "magsafe-qi2-wireless-charger",
    title: "MagSafe 15W Qi2 Magnetic Wireless Charger Pad for iPhone & Android",
    category: "magsafe",
    brand: "Apple",
    compatibleModels: ["iPhone 17 Pro", "iPhone 16 Pro Max", "iPhone 15", "Galaxy S25 Ultra"],
    mrp: 1299,
    price: 499,
    discountPercent: 62,
    rating: 4.8,
    reviewsCount: 215,
    tag: "Trending",
    section: "bestseller",
    inStock: true,
    stockQty: 18,
    image: "/images/products/custom-cases.jpg",
    features: [
      "15W Qi2 Fast Magnetic Wireless Charging",
      "Braided 1.5m USB-C Cable Included",
      "Slim Aluminum Alloy Body",
    ],
  },
  {
    id: "wireless-audio-anc-buds",
    title: "SonicPod Pro ANC Wireless Earbuds with 40hr Battery & Low Latency",
    category: "wireless-audio",
    brand: "Universal",
    compatibleModels: ["iPhone 17/16/15", "Samsung Galaxy", "OnePlus", "All Bluetooth Devices"],
    mrp: 2499,
    price: 1499,
    discountPercent: 40,
    rating: 4.7,
    reviewsCount: 512,
    tag: "Sale",
    section: "deal",
    inStock: true,
    stockQty: 22,
    image: "/images/products/car-mount.jpg",
    features: ["35dB Active Noise Cancellation", "40Hr Playtime", "IPX5 Sweat Resistant"],
  },
  {
    id: "watch-magnetic-loop-kit",
    title: "Alpine Trail Loop + Tempered Bumper Case for Apple & Galaxy Watch",
    category: "watch-accessories",
    brand: "Apple",
    compatibleModels: ["Watch Ultra 2 / Series 10 (44/45/49mm)", "Galaxy Watch 7"],
    mrp: 999,
    price: 499,
    discountPercent: 50,
    rating: 4.8,
    reviewsCount: 340,
    tag: "New",
    section: "flash",
    inStock: true,
    stockQty: 29,
    image: "/images/products/custom-cases.jpg",
    features: ["Breathable Nylon Weave", "Titanium G-Hook Clasp", "360° Scratch Bumper"],
  },
  {
    id: "nothing-glyph-clear-magsafe",
    title: "GlyphGuard Anti-Yellowing MagSafe Case for Nothing Phone (2a) / (2)",
    category: "cases-covers",
    brand: "Nothing",
    compatibleModels: ["Nothing Phone (2a)", "Nothing Phone (2)", "CMF Phone 1"],
    mrp: 599,
    price: 229,
    discountPercent: 62,
    rating: 4.8,
    reviewsCount: 195,
    tag: "Latest",
    section: "latest",
    inStock: true,
    stockQty: 14,
    image: "/images/products/magsafe-case.jpg",
    features: ["Precision Glyph Cutouts", "Anti-Yellowing PC Back", "MagSafe Compatible"],
  },
  {
    id: "pixel-matte-armor-case",
    title: "PixelShield Matte MagSafe Case with Camera Bar Guard",
    category: "cases-covers",
    brand: "Google Pixel",
    compatibleModels: ["Pixel 9 Pro XL", "Pixel 9", "Pixel 8a"],
    mrp: 699,
    price: 259,
    discountPercent: 63,
    rating: 4.7,
    reviewsCount: 164,
    tag: "New",
    section: "deal",
    inStock: true,
    stockQty: 16,
    image: "/images/products/magsafe-case.jpg",
    features: ["Full Camera Bar Lip", "Silky Matte Finish", "N52 Magnetic Array"],
  },
];

export const PRODUCTS = FEATURED_PRODUCTS;

export const PROMO_TICKER_ITEMS = [
  { text: "Wireless Audio Deals – Up to 40% OFF", href: "/shop?category=wireless-audio" },
  { text: "Watch Accessories – Up to 50% OFF", href: "/shop?category=watch-accessories" },
  { text: "MagSafe Anti-Yellowing Cases – Starting ₹180 (56% OFF)", href: "/product/magsafe-anti-yellowing-iphone-17-pro" },
  { text: "USE CODE INDIAFIRST FOR EXTRA 10% OFF", href: "/shop" },
  { text: "FREE SHIPPING ON ₹500+ · PREPAID ORDERS ONLY", href: "/shop" },
];

export const HERO_SLIDES = [
  {
    id: "slide-1",
    badge: "BESTSELLER · 56% OFF",
    title: "MagSafe Anti-Yellowing",
    subtitle: "iPhone 17 Pro Black Border · ₹180",
    mrp: "₹410",
    href: "/product/magsafe-anti-yellowing-iphone-17-pro",
    image: "/images/homepage-banner.jpg",
  },
  {
    id: "slide-2",
    badge: "UP TO 40% OFF",
    title: "Wireless Audio Deals",
    subtitle: "ANC Earbuds & Neckbands · From ₹1,499",
    mrp: "₹2,499",
    href: "/shop?category=wireless-audio",
    image: "/images/products/car-mount.jpg",
  },
  {
    id: "slide-3",
    badge: "UP TO 50% OFF",
    title: "Watch Accessories",
    subtitle: "Alpine Loops & Bumper Guards · ₹499",
    mrp: "₹999",
    href: "/shop?category=watch-accessories",
    image: "/images/products/custom-cases.jpg",
  },
  {
    id: "slide-4",
    badge: "9H EDGE-TO-EDGE",
    title: "Privacy Screenguards",
    subtitle: "Zero-Bubble Pack of 2 · ₹249",
    mrp: "₹699",
    href: "/shop?category=tempered-glass",
    image: "/images/products/tempered-glass.jpg",
  },
  {
    id: "slide-5",
    badge: "FLASH DEAL",
    title: "65W GaN Fast Chargers",
    subtitle: "Dual Type-C PD 3.0 · ₹999",
    mrp: "₹2,499",
    href: "/shop?category=fast-chargers",
    image: "/images/products/fast-charger.jpg",
  },
  {
    id: "slide-6",
    badge: "TRENDING",
    title: "Qi2 MagSafe Car Mounts",
    subtitle: "15W Magnetic Dashboard Grip · ₹899",
    mrp: "₹1,999",
    href: "/shop?category=car-accessories",
    image: "/images/products/car-mount.jpg",
  },
  {
    id: "slide-7",
    badge: "NEW ARRIVAL",
    title: "100W Braided Cables",
    subtitle: "Zinc-Alloy LED Display · ₹199",
    mrp: "₹599",
    href: "/shop?category=cables",
    image: "/images/products/braided-cable.jpg",
  },
  {
    id: "slide-8",
    badge: "CUSTOM STUDIO",
    title: "Custom Photo Cases",
    subtitle: "Upload Photo & Drag Text · ₹299",
    mrp: "₹599",
    href: "/design-your-case",
    image: "/images/products/custom-cases.jpg",
  },
  {
    id: "slide-9",
    badge: "BUNDLE OFFER",
    title: "Buy 3+ Get 15% OFF",
    subtitle: "Mix Cases, Glass & Cables · Auto Applied",
    mrp: "INDIAFIRST",
    href: "/shop",
    image: "/images/products/magsafe-case.jpg",
  },
];

export interface CustomerReview {
  id: string;
  name: string;
  city: string;
  rating: number;
  text: string;
  photo: string;
  productName: string;
}

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: "rev-1",
    name: "Aarav Sharma",
    city: "Delhi",
    rating: 5,
    text: "Superb anti-yellowing case! Fits my iPhone like a glove and MagSafe magnet is super strong.",
    photo: "/images/products/car-mount.jpg",
    productName: "MagSafe Anti-Yellowing Case",
  },
  {
    id: "rev-2",
    name: "Priya Nair",
    city: "Bengaluru",
    rating: 5,
    text: "Got 3 cases with the bundle discount. Packaging was neat and delivery took just 2 days.",
    photo: "/images/products/magsafe-case.jpg",
    productName: "Customised Matte Case",
  },
  {
    id: "rev-3",
    name: "Rohan Verma",
    city: "Mumbai",
    rating: 5,
    text: "Best price-to-quality ratio in India. ₹180 for this MagSafe case is unbelievable.",
    photo: "/images/products/tempered-glass.jpg",
    productName: "9H Edge Screenguard",
  },
  {
    id: "rev-4",
    name: "Sneha Patel",
    city: "Ahmedabad",
    rating: 4,
    text: "Loved the custom case designer! Uploaded my pet's photo and print quality is crisp.",
    photo: "/images/products/custom-cases.jpg",
    productName: "Design Your Case",
  },
  {
    id: "rev-5",
    name: "Karan Malhotra",
    city: "Chandigarh",
    rating: 5,
    text: "Picked up from the nearby store within 1 hour. Very helpful staff and genuine gear.",
    photo: "/images/products/fast-charger.jpg",
    productName: "65W GaN Fast Charger",
  },
];

export const INSTAGRAM_POSTS = [
  {
    id: "ig-1",
    image: "/images/products/magsafe-case.jpg",
    caption: "iPhone 17 Pro Anti-Yellowing MagSafe Drop Test 🔥",
    url: "https://instagram.com",
  },
  {
    id: "ig-2",
    image: "/images/products/tempered-glass.jpg",
    caption: "Zero-bubble 9H Tempered Glass installation in 10 sec",
    url: "https://instagram.com",
  },
  {
    id: "ig-3",
    image: "/images/products/custom-cases.jpg",
    caption: "Customise your cover with your own artwork 🎨",
    url: "https://instagram.com",
  },
  {
    id: "ig-4",
    image: "/images/products/car-mount.jpg",
    caption: "New Black & Yellow Edition Drops Live Now ⚡",
    url: "https://instagram.com",
  },
];

export const BLOG_POSTS = [
  {
    id: "blog-1",
    title: "Why Anti-Yellowing Cases Matter for iPhone 17 Pro",
    excerpt: "Learn how German Bayer TPU + PC hybrids keep your clear case crystal clear for months.",
    date: "Dec 12, 2026",
    readTime: "3 min read",
  },
  {
    id: "blog-2",
    title: "Matte vs Clear Tempered Glass: Which Screenguard is Best?",
    excerpt: "A quick guide for gamers, outdoor users, and creators choosing their next screen protector.",
    date: "Dec 08, 2026",
    readTime: "4 min read",
  },
];

export interface StoreLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  lat: number;
  lng: number;
  hours: string;
}

export const STORE_LOCATIONS: StoreLocation[] = [
  {
    id: "store-delhi",
    name: "SastaCover Flagship - Connaught Place",
    address: "Shop 14, Block B, Inner Circle, Connaught Place, New Delhi 110001",
    city: "New Delhi",
    phone: "+91 98765 43210",
    lat: 28.6315,
    lng: 77.2167,
    hours: "10:30 AM – 9:00 PM",
  },
  {
    id: "store-mumbai",
    name: "SastaCover Hub - Bandra West",
    address: "22, Linking Road, Bandra West, Mumbai 400050",
    city: "Mumbai",
    phone: "+91 98765 43211",
    lat: 19.0607,
    lng: 72.8362,
    hours: "11:00 AM – 9:30 PM",
  },
  {
    id: "store-blr",
    name: "SastaCover Studio - Indiranagar",
    address: "100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038",
    city: "Bengaluru",
    phone: "+91 98765 43212",
    lat: 12.9784,
    lng: 77.6408,
    hours: "10:30 AM – 9:00 PM",
  },
  {
    id: "store-chd",
    name: "SastaCover Express - Sector 17",
    address: "SCO 45, Sector 17E, Chandigarh 160017",
    city: "Chandigarh",
    phone: "+91 98765 43213",
    lat: 30.7415,
    lng: 76.7830,
    hours: "10:00 AM – 8:30 PM",
  },
];
