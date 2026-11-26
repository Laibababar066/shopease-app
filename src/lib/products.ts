export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock: number;
  rating: number;
  badge?: string;
  isNew?: boolean;
};

export const products: Product[] = [
  { id: "SE-1001", slug: "arc-table-lamp", name: "Arc Table Lamp", description: "A sculptural ceramic base and softly pleated shade bring an easy warmth to bedside tables and quiet corners.", price: 89, category: "Lighting", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=82", stock: 18, rating: 4.8, badge: "Bestseller" },
  { id: "SE-1002", slug: "stoneware-vase", name: "Stoneware Vase", description: "Hand-finished stoneware with a gently irregular glaze. Made to hold a few stems or stand beautifully on its own.", price: 42, category: "Home Decor", image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=82", stock: 24, rating: 4.7 },
  { id: "SE-1003", slug: "washed-linen-throw", name: "Washed Linen Throw", description: "Lightweight European flax linen, stonewashed for a relaxed hand and finished with a subtle fringe.", price: 118, category: "Textiles", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=82", stock: 3, rating: 4.9, badge: "Low stock", isNew: true },
  { id: "SE-1004", slug: "oak-side-table", name: "Oak Side Table", description: "Solid white oak, softened edges, and a compact footprint make this a versatile companion for any room.", price: 245, category: "Furniture", image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=900&q=82", stock: 9, rating: 4.8 },
  { id: "SE-1005", slug: "everyday-glass-carafe", name: "Everyday Glass Carafe", description: "A clear, balanced carafe in durable borosilicate glass, shaped for an easy pour and daily use.", price: 36, category: "Kitchen", image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=82", stock: 32, rating: 4.6, isNew: true },
  { id: "SE-1006", slug: "boucle-lounge-chair", name: "Boucle Lounge Chair", description: "A generous curved seat in tactile boucle, set on a quiet ash frame for a comfortable reading nook.", price: 620, category: "Furniture", image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=82", stock: 5, rating: 4.9, badge: "Bestseller" },
  { id: "SE-1007", slug: "wool-blend-rug", name: "Wool Blend Rug", description: "A low-pile, handwoven blend with a soft geometric texture that brings a grounded layer to living spaces.", price: 310, category: "Textiles", image: "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=900&q=82", stock: 7, rating: 4.7 },
  { id: "SE-1008", slug: "ribbed-ceramic-bowl", name: "Ribbed Ceramic Bowl", description: "A versatile serving bowl with a tactile ribbed exterior, glazed by hand in a soft chalk finish.", price: 54, category: "Kitchen", image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=82", stock: 21, rating: 4.5 },
  { id: "SE-1009", slug: "linen-cushion-cover", name: "Linen Cushion Cover", description: "A breathable linen cover with a hidden zip and softly washed color, designed to mix and match.", price: 48, category: "Textiles", image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=900&q=82", stock: 16, rating: 4.6, isNew: true },
  { id: "SE-1010", slug: "morrow-pendant-light", name: "Morrow Pendant Light", description: "An understated spun-metal pendant with a warm interior finish that casts a calm, focused glow.", price: 195, category: "Lighting", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=82", stock: 11, rating: 4.8, isNew: true },
  { id: "SE-1011", slug: "arched-wall-mirror", name: "Arched Wall Mirror", description: "A slim framed mirror with a softly arched top, made to open up entryways and smaller rooms.", price: 175, category: "Home Decor", image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=82", stock: 6, rating: 4.7 },
  { id: "SE-1012", slug: "sculpted-candle-holder", name: "Sculpted Candle Holder", description: "A small cast-metal candle holder with a simple sculptural profile and a brushed, living finish.", price: 29, category: "Home Decor", image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=82", stock: 0, rating: 4.4, badge: "Sold out" },
];

export const categories = ["Home Decor", "Lighting", "Furniture", "Textiles", "Kitchen"];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(price);
}