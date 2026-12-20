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
  logo: string;
  models: string[];
}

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
  tag?: "Bestseller" | "Deal of the Day" | "New" | "Trending";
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
    tag: "Most Popular",
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&auto=format&fit=crop&q=80",
  },
  {
    id: "tempered-glass",
    name: "Tempered Glass",
    slug: "tempered-glass",
    iconName: "Maximize2",
    count: "9H Edge-to-Edge",
    tag: "High Demand",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80",
  },
  {
    id: "fast-chargers",
    name: "Fast Chargers & GAN",
    slug: "fast-chargers",
    iconName: "Zap",
    count: "Up to 120W",
    tag: "Fast Charging",
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&auto=format&fit=crop&q=80",
  },
  {
    id: "cables",
    name: "Braided Cables",
    slug: "cables",
    iconName: "Cable",
    count: "Type-C & Lightning",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80",
  },
  {
    id: "magsafe",
    name: "MagSafe & Wireless",
    slug: "magsafe",
    iconName: "Disc",
    count: "Qi2 Compatible",
    tag: "Trending",
    image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=600&auto=format&fit=crop&q=80",
  },
  {
    id: "car-accessories",
    name: "Car Mounts & Audio",
    slug: "car-accessories",
    iconName: "Compass",
    count: "Heavy Duty Grip",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80",
  },
];

export const BRANDS: Brand[] = [
  {
    id: "apple",
    name: "Apple",
    logo: "🍎",
    models: ["iPhone 16 Pro Max", "iPhone 16 Pro", "iPhone 16", "iPhone 15 Pro Max", "iPhone 15", "iPhone 14", "iPhone 13"],
  },
  {
    id: "samsung",
    name: "Samsung",
    logo: "🪐",
    models: ["Galaxy S25 Ultra", "Galaxy S24 Ultra", "Galaxy S24", "Galaxy S23 FE", "Galaxy A55 5G", "Galaxy Z Fold 6"],
  },
  {
    id: "oneplus",
    name: "OnePlus",
    logo: "➕",
    models: ["OnePlus 13", "OnePlus 12", "OnePlus 12R", "OnePlus Nord 4", "OnePlus Nord CE 4"],
  },
  {
    id: "xiaomi",
    name: "Xiaomi / Redmi",
    logo: "🟠",
    models: ["Xiaomi 14 Ultra", "Redmi Note 13 Pro+", "Redmi Note 13", "POCO X6 Pro 5G", "POCO F6"],
  },
  {
    id: "vivo-iqoo",
    name: "Vivo & iQOO",
    logo: "⚡",
    models: ["iQOO 12 5G", "iQOO Neo 9 Pro", "Vivo X100 Pro", "Vivo V40 Pro 5G", "Vivo T3 5G"],
  },
  {
    id: "realme",
    name: "Realme",
    logo: "🟡",
    models: ["Realme GT 6", "Realme 13 Pro+ 5G", "Realme 12x 5G", "Realme P1 5G"],
  },
];

export const FEATURED_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    title: "AeroShield Frosted MagSafe Case with Metallic Buttons",
    category: "cases-covers",
    brand: "Apple",
    compatibleModels: ["iPhone 16 Pro Max", "iPhone 16 Pro", "iPhone 15 Pro Max"],
    mrp: 1499,
    price: 699,
    discountPercent: 53,
    rating: 4.8,
    reviewsCount: 1240,
    tag: "Bestseller",
    inStock: true,
    stockQty: 18,
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&auto=format&fit=crop&q=80",
    features: ["Strong N52 MagSafe Ring", "Anti-Fingerprint Matte", "10ft Drop Certified"],
  },
  {
    id: "prod-2",
    title: "TrueEdge 9H UV Liquid Privacy Tempered Glass (Pack of 2)",
    category: "tempered-glass",
    brand: "Samsung",
    compatibleModels: ["Galaxy S24 Ultra", "Galaxy S23 Ultra", "OnePlus 12"],
    mrp: 1299,
    price: 499,
    discountPercent: 61,
    rating: 4.7,
    reviewsCount: 890,
    tag: "Deal of the Day",
    inStock: true,
    stockQty: 8,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80",
    features: ["Curved Edge Fit", "28° Privacy Shield", "Ultrasonic Fingerprint Support"],
  },
  {
    id: "prod-3",
    title: "VoltPro 65W GaN Dual Type-C + USB-A Super Fast Charger",
    category: "fast-chargers",
    brand: "Universal",
    compatibleModels: ["All Type-C Phones", "MacBook / Laptops"],
    mrp: 2999,
    price: 1399,
    discountPercent: 53,
    rating: 4.9,
    reviewsCount: 2150,
    tag: "Trending",
    inStock: true,
    stockQty: 34,
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&auto=format&fit=crop&q=80",
    features: ["PD 3.0 & PPS 45W Samsung support", "Over-heat Protection", "Compact Foldable Pin"],
  },
  {
    id: "prod-4",
    title: "ArmourWeave 100W Zinc-Alloy Braided Fast Charge Cable (1.5m)",
    category: "cables",
    brand: "Universal",
    compatibleModels: ["All Type-C Phones"],
    mrp: 899,
    price: 349,
    discountPercent: 61,
    rating: 4.6,
    reviewsCount: 640,
    inStock: true,
    stockQty: 52,
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80",
    features: ["Real-time Wattage Display", "E-Marker Chip", "30,000+ Bend Tested"],
  },
  {
    id: "prod-5",
    title: "MagDrive 15W Qi2 Fast Wireless Car Charger Mount",
    category: "car-accessories",
    brand: "Apple / Samsung",
    compatibleModels: ["iPhone 16/15/14/13/12", "Qi2 Compatible Phones"],
    mrp: 2499,
    price: 1199,
    discountPercent: 52,
    rating: 4.8,
    reviewsCount: 432,
    tag: "Trending",
    inStock: true,
    stockQty: 12,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80",
    features: ["Automatic Clamping / MagSafe", "360° Ball Joint", "Vent & Dashboard Mount"],
  },
  {
    id: "prod-6",
    title: "CrystalClear Dual-Layer Shockproof Case with Camera Stand Ring",
    category: "cases-covers",
    brand: "OnePlus",
    compatibleModels: ["OnePlus 12", "OnePlus 12R", "OnePlus Nord 4"],
    mrp: 1199,
    price: 549,
    discountPercent: 54,
    rating: 4.6,
    reviewsCount: 310,
    tag: "New",
    inStock: false,
    stockQty: 0,
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&auto=format&fit=crop&q=80",
    features: ["Integrated Camera Lens Kickstand", "Anti-Yellowing Coating", "Raised 1.5mm Screen Lip"],
  },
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
    reviewsCount: 128,
    tag: "Bestseller",
    inStock: true,
    stockQty: 10,
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&auto=format&fit=crop&q=80",
    features: [
      "MagSafe Case Anti-Yellow Black Border",
      "Strong N52 Magnetic Ring",
      "Shockproof TPU Bumper + Crystal Clear PC Back",
    ],
  },
  {
    id: "magsafe-qi2-wireless-charger",
    title: "MagSafe 15W Qi2 Magnetic Wireless Charger Pad for iPhone & Android",
    category: "magsafe",
    brand: "Apple / Samsung",
    compatibleModels: ["iPhone 17 Pro", "iPhone 16 Pro Max", "iPhone 15", "Galaxy S25 Ultra"],
    mrp: 1499,
    price: 699,
    discountPercent: 53,
    rating: 4.8,
    reviewsCount: 215,
    tag: "Trending",
    inStock: true,
    stockQty: 18,
    image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=600&auto=format&fit=crop&q=80",
    features: [
      "15W Qi2 Fast Magnetic Wireless Charging",
      "Braided 1.5m USB-C Cable Included",
      "Slim Aluminum Alloy Body",
    ],
  },
];

export const PRODUCTS = FEATURED_PRODUCTS;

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
    photo: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&auto=format&fit=crop&q=80",
    productName: "MagSafe Anti-Yellowing Case",
  },
  {
    id: "rev-2",
    name: "Priya Nair",
    city: "Bengaluru",
    rating: 5,
    text: "Got 3 cases with the bundle discount. Packaging was neat and delivery took just 2 days.",
    photo: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=300&auto=format&fit=crop&q=80",
    productName: "Customised Matte Case",
  },
  {
    id: "rev-3",
    name: "Rohan Verma",
    city: "Mumbai",
    rating: 5,
    text: "Best price-to-quality ratio in India. ₹180 for this MagSafe case is unbelievable.",
    photo: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=300&auto=format&fit=crop&q=80",
    productName: "9H Edge Screenguard",
  },
  {
    id: "rev-4",
    name: "Sneha Patel",
    city: "Ahmedabad",
    rating: 4,
    text: "Loved the custom case designer! Uploaded my pet's photo and print quality is crisp.",
    photo: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=300&auto=format&fit=crop&q=80",
    productName: "Design Your Case",
  },
  {
    id: "rev-5",
    name: "Karan Malhotra",
    city: "Chandigarh",
    rating: 5,
    text: "Picked up from the nearby store within 1 hour. Very helpful staff and genuine gear.",
    photo: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=300&auto=format&fit=crop&q=80",
    productName: "65W GaN Fast Charger",
  },
];

export const INSTAGRAM_POSTS = [
  {
    id: "ig-1",
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&auto=format&fit=crop&q=80",
    caption: "iPhone 17 Pro Anti-Yellowing MagSafe Drop Test 🔥",
    url: "https://instagram.com",
  },
  {
    id: "ig-2",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&auto=format&fit=crop&q=80",
    caption: "Zero-bubble 9H Tempered Glass installation in 10 sec",
    url: "https://instagram.com",
  },
  {
    id: "ig-3",
    image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=400&auto=format&fit=crop&q=80",
    caption: "Customise your cover with your own artwork 🎨",
    url: "https://instagram.com",
  },
  {
    id: "ig-4",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&auto=format&fit=crop&q=80",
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
