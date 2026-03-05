export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  badge?: 'NEW' | 'SALE' | 'HOT';
  inStock: boolean;
  brand: string;
  description: string;
  specs: Record<string, string>;
}

export const products: Product[] = [
  {
    id: "1", name: "Viper X Pro Wireless Mouse", category: "Mice", price: 279900, originalPrice: 349900,
    rating: 4.8, reviewCount: 342, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop",
    badge: "SALE", inStock: true, brand: "SakaGears",
    description: "Ultra-lightweight wireless gaming mouse with 25K DPI sensor and 70-hour battery life.",
    specs: { "DPI": "25,600", "Weight": "58g", "Battery": "70 hours", "Sensor": "PAW3950", "Switches": "Optical Gen 3", "Connection": "2.4GHz / BT" }
  },
  {
    id: "2", name: "MechStrike TKL Keyboard", category: "Keyboards", price: 524900,
    rating: 4.9, reviewCount: 218, image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&h=400&fit=crop",
    badge: "HOT", inStock: true, brand: "SakaGears",
    description: "Tenkeyless mechanical keyboard with hot-swappable switches and per-key RGB.",
    specs: { "Layout": "TKL (87 keys)", "Switches": "Hot-swappable", "Backlight": "Per-key RGB", "Keycaps": "PBT Doubleshot", "Connection": "USB-C / Wireless", "Anti-ghosting": "Full NKRO" }
  },
  {
    id: "3", name: "SonicBlast 7.1 Headset", category: "Headphones", price: 454900, originalPrice: 559900,
    rating: 4.7, reviewCount: 456, image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop",
    badge: "SALE", inStock: true, brand: "SakaGears",
    description: "Premium 7.1 surround sound gaming headset with noise-cancelling mic.",
    specs: { "Driver": "50mm Neodymium", "Frequency": "20Hz - 20kHz", "Surround": "7.1 Virtual", "Mic": "Detachable Boom", "Weight": "295g", "Cable": "Braided USB-C" }
  },
  {
    id: "4", name: "GlideForce XXL Mousepad", category: "Mousepads", price: 119900,
    rating: 4.6, reviewCount: 189, image: "https://images.unsplash.com/photo-1616588589676-62b3d4320e89?w=400&h=400&fit=crop",
    inStock: true, brand: "SakaGears",
    description: "Extended desk mat with micro-textured surface for precise tracking.",
    specs: { "Size": "900 x 400 x 4mm", "Surface": "Micro-woven cloth", "Base": "Non-slip rubber", "Edge": "Stitched", "Thickness": "4mm" }
  },
  {
    id: "5", name: "ProStream Gaming Earbuds", category: "Earbuds", price: 244900,
    rating: 4.5, reviewCount: 127, image: "https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=400&h=400&fit=crop",
    badge: "NEW", inStock: true, brand: "SakaGears",
    description: "Low-latency gaming earbuds with dual-driver setup and ANC.",
    specs: { "Driver": "Dual 10mm", "Latency": "40ms", "ANC": "Hybrid", "Battery": "8h + 24h case", "Bluetooth": "5.3" }
  },
  {
    id: "6", name: "Titan Ergonomic Gaming Chair", category: "Chairs", price: 1399900, originalPrice: 1749900,
    rating: 4.8, reviewCount: 93, image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400&h=400&fit=crop",
    badge: "SALE", inStock: true, brand: "SakaGears",
    description: "Full-size ergonomic gaming chair with lumbar support and 4D armrests.",
    specs: { "Material": "Premium PU Leather", "Recline": "90° - 165°", "Weight Limit": "150kg", "Armrests": "4D Adjustable", "Base": "Aluminum", "Warranty": "5 years" }
  },
  {
    id: "7", name: "RapidFire Thumb Gloves", category: "Thumb Gloves", price: 45900,
    rating: 4.3, reviewCount: 561, image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=400&h=400&fit=crop",
    badge: "HOT", inStock: true, brand: "SakaGears",
    description: "Anti-sweat gaming thumb sleeves for mobile gaming precision.",
    specs: { "Material": "Silver fiber", "Pack": "6 pairs", "Size": "Universal", "Anti-sweat": "Yes", "Touchscreen": "Compatible" }
  },
  {
    id: "8", name: "ArcticBreeze Phone Cooler", category: "Accessories", price: 104900,
    rating: 4.4, reviewCount: 234, image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=400&fit=crop",
    badge: "NEW", inStock: true, brand: "SakaGears",
    description: "Semiconductor phone cooling fan with real-time temperature display.",
    specs: { "Cooling": "Semiconductor + Fan", "Temp Drop": "Up to 30°C", "Noise": "< 25dB", "Battery": "500mAh", "Display": "LED Temp" }
  },
  {
    id: "9", name: "FlexArm Monitor Mount", category: "Accessories", price: 314900,
    rating: 4.7, reviewCount: 78, image: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=400&h=400&fit=crop",
    inStock: true, brand: "SakaGears",
    description: "Gas spring single monitor arm supporting up to 32\" displays.",
    specs: { "Support": "17\" - 32\"", "Weight": "Up to 9kg", "VESA": "75x75 / 100x100", "Rotation": "360°", "Mount": "C-Clamp / Grommet" }
  },
  {
    id: "10", name: "ComfortZone Wrist Rest", category: "Accessories", price: 87400,
    rating: 4.5, reviewCount: 145, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop",
    inStock: true, brand: "SakaGears",
    description: "Memory foam wrist rest with cooling gel layer for marathon sessions.",
    specs: { "Size": "440 x 85 x 25mm", "Material": "Memory Foam + Gel", "Cover": "Breathable Mesh", "Base": "Anti-slip" }
  },
  {
    id: "11", name: "NexusDesk Pro 160cm", category: "Desks", price: 1924900,
    rating: 4.9, reviewCount: 42, image: "https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=400&h=400&fit=crop",
    badge: "NEW", inStock: true, brand: "SakaGears",
    description: "Electric standing desk with RGB underglow and cable management.",
    specs: { "Size": "160 x 70cm", "Height": "72 - 120cm", "Motor": "Dual Motor", "Load": "120kg", "Features": "RGB underglow, USB-C hub" }
  },
  {
    id: "12", name: "CableVault Pro Kit", category: "Accessories", price: 69900,
    rating: 4.2, reviewCount: 312, image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=400&fit=crop",
    inStock: true, brand: "SakaGears",
    description: "Complete cable management kit with under-desk tray and velcro ties.",
    specs: { "Includes": "Tray + 20 ties + 6 clips", "Tray Size": "40 x 12cm", "Material": "Steel + Silicone", "Mount": "Screw / Adhesive" }
  },
  {
    id: "13", name: "ProGrip Elite Thumb Gloves", category: "Thumb Gloves", price: 59900,
    rating: 4.6, reviewCount: 289, image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=400&h=400&fit=crop",
    badge: "NEW", inStock: true, brand: "SakaGears",
    description: "Premium carbon fiber thumb sleeves with enhanced grip for competitive mobile gaming.",
    specs: { "Material": "Carbon fiber weave", "Pack": "8 pairs", "Size": "Universal", "Anti-sweat": "Yes", "Durability": "3x longer" }
  },
  {
    id: "14", name: "StealthTouch Thumb Gloves", category: "Thumb Gloves", price: 34900,
    rating: 4.4, reviewCount: 412, image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=400&h=400&fit=crop",
    badge: "SALE", inStock: true, brand: "SakaGears",
    description: "Ultra-thin 0.3mm gaming thumb sleeves for maximum screen sensitivity.",
    specs: { "Material": "Nylon + Spandex", "Pack": "10 pairs", "Thickness": "0.3mm", "Anti-sweat": "Yes", "Washable": "Yes" }
  },
  {
    id: "15", name: "IceTouch Cooling Thumb Gloves", category: "Thumb Gloves", price: 52900,
    rating: 4.5, reviewCount: 178, image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=400&h=400&fit=crop",
    inStock: true, brand: "SakaGears",
    description: "Cooling-infused thumb sleeves that reduce finger temperature during intense sessions.",
    specs: { "Material": "Cooling silver fiber", "Pack": "6 pairs", "Cooling": "Active moisture-wicking", "Anti-sweat": "Yes", "Breathable": "Yes" }
  },
  {
    id: "16", name: "TriggerMaster Pro Thumb Gloves", category: "Thumb Gloves", price: 74900,
    rating: 4.7, reviewCount: 156, image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=400&h=400&fit=crop",
    badge: "HOT", inStock: true, brand: "SakaGears",
    description: "Tournament-grade thumb sleeves with textured grip zones for FPS and MOBA games.",
    specs: { "Material": "Nano-silver + Silicone dots", "Pack": "4 pairs", "Grip Zones": "3-zone textured", "Anti-sweat": "Yes", "Pro Endorsed": "Yes" }
  },
  {
    id: "17", name: "NightOwl Thumb Gloves", category: "Thumb Gloves", price: 39900,
    rating: 4.2, reviewCount: 334, image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=400&h=400&fit=crop",
    inStock: true, brand: "SakaGears",
    description: "Glow-in-the-dark gaming thumb sleeves for late-night mobile gaming sessions.",
    specs: { "Material": "Luminous fiber blend", "Pack": "6 pairs", "Glow Duration": "4+ hours", "Anti-sweat": "Yes", "Touchscreen": "Compatible" }
  },
  {
    id: "18", name: "HyperX Precision Mouse", category: "Mice", price: 349900,
    rating: 4.6, reviewCount: 198, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop",
    badge: "NEW", inStock: true, brand: "SakaGears",
    description: "Ergonomic wired gaming mouse with adjustable weight system and RGB lighting.",
    specs: { "DPI": "16,000", "Weight": "85g (adjustable)", "Buttons": "8 programmable", "Sensor": "PMW3389", "Cable": "Paracord", "RGB": "16.8M colors" }
  },
  {
    id: "19", name: "ThunderStrike 60% Keyboard", category: "Keyboards", price: 419900, originalPrice: 489900,
    rating: 4.8, reviewCount: 167, image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&h=400&fit=crop",
    badge: "SALE", inStock: true, brand: "SakaGears",
    description: "Compact 60% mechanical keyboard with Gateron switches and aluminum case.",
    specs: { "Layout": "60% (61 keys)", "Switches": "Gateron Pro", "Case": "CNC Aluminum", "Backlight": "RGB", "Connection": "USB-C", "Profile": "Cherry" }
  },
  {
    id: "20", name: "BassWave Gaming Earbuds Pro", category: "Earbuds", price: 189900, originalPrice: 229900,
    rating: 4.6, reviewCount: 203, image: "https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=400&h=400&fit=crop",
    badge: "SALE", inStock: true, brand: "SakaGears",
    description: "Bass-boosted wireless gaming earbuds with 60ms ultra-low latency mode.",
    specs: { "Driver": "13mm Dynamic", "Latency": "60ms", "ANC": "Active", "Battery": "10h + 30h case", "Bluetooth": "5.3", "Water Resistance": "IPX5" }
  },
];

export const categories = [
  { name: "Mice", icon: "Mouse", count: 24 },
  { name: "Keyboards", icon: "Keyboard", count: 18 },
  { name: "Headphones", icon: "Headphones", count: 15 },
  { name: "Mousepads", icon: "Square", count: 12 },
  { name: "Chairs", icon: "Armchair", count: 8 },
  { name: "Desks", icon: "Monitor", count: 6 },
  { name: "Accessories", icon: "Sparkles", count: 32 },
  { name: "Thumb Gloves", icon: "Hand", count: 12 },
  { name: "Earbuds", icon: "Headphones", count: 10 },
];
