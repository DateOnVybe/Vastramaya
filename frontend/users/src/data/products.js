
import p1 from "../assets/product-1.jpg";
import p2 from "../assets/product-2.jpg";
import p3 from "../assets/product-3.jpg";
import p4 from "../assets/product-4.jpg";
import p5 from "../assets/product-5.jpg";
import p6 from "../assets/product-6.jpg";
import p7 from "../assets/product-7.jpg";
import p8 from "../assets/product-8.jpg";

const baseSpecs = [
  { label: "Length", value: "5.5m saree + 0.8m blouse piece" },
  { label: "Weave", value: "Handloom" },
  { label: "Origin", value: "India" },
  { label: "Wash care", value: "Dry clean only" },
];

const baseCare = [
  "Dry clean only for the first wash",
  "Store folded in a muslin cloth in a cool, dry place",
  "Iron on low heat, avoid direct contact with zari",
  "Keep away from perfumes and deodorants",
];

export const products =[
  {
    id: "p1", slug: "royal-maroon-banarasi", name: "Royal Maroon Banarasi",
    category: "Banarasi Silk", categorySlug: "banarasi", fabric: "Pure Silk",
    colors: [{ name: "Maroon", hex: "#7B1E3A" }, { name: "Wine", hex: "#5c1830" }],
    occasions: ["Wedding", "Festival"], price: 18990, compareAtPrice: 24990,
    rating: 4.8, reviewCount: 128, images: [p1, p8, p6],
    description: "A masterpiece of Varanasi's ancient looms — deep royal maroon silk illuminated by intricate 24k-inspired zari motifs. Woven by fifth-generation artisans over 21 days.",
    specifications: baseSpecs, care: baseCare, inStock: true, isBestSeller: true, isTrending: true,
  },
  {
    id: "p2", slug: "blush-chiffon-poetry", name: "Blush Chiffon Poetry",
    category: "Chiffon", categorySlug: "chiffon", fabric: "Pure Chiffon",
    colors: [{ name: "Blush", hex: "#f4c7cf" }, { name: "Ivory", hex: "#f5efe6" }],
    occasions: ["Party", "Cocktail"], price: 8490,
    rating: 4.6, reviewCount: 74, images: [p2, p4, p7],
    description: "Weightless blush chiffon adorned with delicate silver thread florals — designed to move like a whisper across the room.",
    specifications: baseSpecs, care: baseCare, inStock: true, isNew: true,
  },
  {
    id: "p3", slug: "sapphire-kanjivaram", name: "Sapphire Kanjivaram",
    category: "Kanjivaram", categorySlug: "kanjivaram", fabric: "Kanjivaram Silk",
    colors: [{ name: "Sapphire", hex: "#1e3a8a" }, { name: "Royal Blue", hex: "#2a4bad" }],
    occasions: ["Wedding", "Reception"], price: 22490, compareAtPrice: 28990,
    rating: 4.9, reviewCount: 96, images: [p3, p5, p1],
    description: "A regal Kanjivaram in deep sapphire, framed by a wide gold peacock border — a timeless bridal statement.",
    specifications: baseSpecs, care: baseCare, inStock: true, isBestSeller: true,
  },
  {
    id: "p4", slug: "ivory-organza-bloom", name: "Ivory Organza Bloom",
    category: "Organza", categorySlug: "organza", fabric: "Silk Organza",
    colors: [{ name: "Ivory", hex: "#f5efe6" }, { name: "Champagne", hex: "#e6d5a8" }],
    occasions: ["Day event", "Brunch"], price: 11290,
    rating: 4.5, reviewCount: 42, images: [p4, p2, p7],
    description: "Sheer ivory organza embroidered with hand-stitched golden florals — spring in a single drape.",
    specifications: baseSpecs, care: baseCare, inStock: true, isNew: true, isTrending: true,
  },
  {
    id: "p5", slug: "emerald-heritage-silk", name: "Emerald Heritage Silk",
    category: "Kanjivaram", categorySlug: "kanjivaram", fabric: "Pure Silk",
    colors: [{ name: "Emerald", hex: "#0f5c3a" }, { name: "Forest", hex: "#0a3e28" }],
    occasions: ["Festival", "Puja"], price: 16590, compareAtPrice: 19990,
    rating: 4.7, reviewCount: 61, images: [p5, p3, p8],
    description: "Deep emerald silk kissed by a bold zari border — heirloom-grade craftsmanship for the modern woman.",
    specifications: baseSpecs, care: baseCare, inStock: true, isBestSeller: true,
  },
  {
    id: "p6", slug: "midnight-chanderi", name: "Midnight Chanderi",
    category: "Chanderi", categorySlug: "chanderi", fabric: "Chanderi Silk",
    colors: [{ name: "Black", hex: "#111111" }, { name: "Onyx", hex: "#1e1e1e" }],
    occasions: ["Cocktail", "Evening"], price: 9990,
    rating: 4.6, reviewCount: 58, images: [p6, p1, p4],
    description: "Midnight black Chanderi silk sprinkled with fine gold butis — quiet luxury for evenings that matter.",
    specifications: baseSpecs, care: baseCare, inStock: true, isTrending: true,
  },
  {
    id: "p7", slug: "peach-sequin-drape", name: "Peach Sequin Drape",
    category: "Georgette", categorySlug: "chiffon", fabric: "Georgette",
    colors: [{ name: "Peach", hex: "#f6c9a8" }, { name: "Rose", hex: "#e8a89a" }],
    occasions: ["Party", "Sangeet"], price: 7490,
    rating: 4.4, reviewCount: 39, images: [p7, p2, p4],
    description: "Soft peach georgette embellished with hand-set sequins — modern glamour with a romantic soul.",
    specifications: baseSpecs, care: baseCare, inStock: true, isNew: true,
  },
  {
    id: "p8", slug: "burgundy-velvet-heirloom", name: "Burgundy Velvet Heirloom",
    category: "Velvet", categorySlug: "velvet", fabric: "Silk Velvet",
    colors: [{ name: "Burgundy", hex: "#5c1830" }, { name: "Crimson", hex: "#7a1c2f" }],
    occasions: ["Wedding", "Reception"], price: 26990, compareAtPrice: 32990,
    rating: 4.9, reviewCount: 71, images: [p8, p1, p6],
    description: "Rich silk velvet in deepest burgundy, hand-embroidered with intricate gold zardozi — an heirloom in the making.",
    specifications: baseSpecs, care: baseCare, inStock: true, isBestSeller: true,
  },
]

export const getProductBySlug = (slug) => {
  return products.find((p) => p.slug === slug);
};

export const getProductsByCategory = (slug) => {
  return products.filter((p) => p.categorySlug === slug);
};

export const getRelatedProducts = (product, limit = 4) => {
  return products
    .filter(
      (p) =>
        p.id !== product.id &&
        p.categorySlug === product.categorySlug
    )
    .slice(0, limit);
};