/**
 * Mock JSON Database for State Management
 * Simulates backend persistence with in-memory store.
 * In production, replace with Supabase/Firebase/API.
 */

export interface Seller {
  id: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  logoUrl: string;
  description: string;
  joinedAt: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  techSpecs: string;
  wholesalePrice: number;
  tiers?: { minQty: number; price: number }[];
  imageUrl: string;
  sellerId: string;
  sellerName: string;
  createdAt: string;
}

export interface BulkQuoteItem {
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
}

// In-memory stores (persisted during session only)
let sellersStore: Seller[] = [];
let productsStore: Product[] = [];
let bulkQuoteStore: BulkQuoteItem[] = [];

// Seed sellers
const seedSellers: Seller[] = [
  {
    id: "seller-001",
    companyName: "NeuroTail Labs",
    contactName: "Ava Chen",
    email: "ava@neurotail.com",
    phone: "+1 (555) 100-2001",
    logoUrl: "https://images.unsplash.com/photo-1560807707-8cc77767d783?w=100&h=100&fit=crop",
    description:
      "Pioneers in edge-AI wearable technology for pets. Our smart collars and feeders use on-device neural networks for real-time health monitoring.",
    joinedAt: "2025-03-15T00:00:00.000Z",
  },
  {
    id: "seller-002",
    companyName: "PawBotics Inc.",
    contactName: "Marco Rivera",
    email: "marco@pawbotics.io",
    phone: "+1 (555) 200-3002",
    logoUrl: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=100&h=100&fit=crop",
    description:
      "Building the next generation of interactive robotic toys for dogs and cats. Voice-controlled, self-charging, and powered by computer vision.",
    joinedAt: "2025-06-01T00:00:00.000Z",
  },
  {
    id: "seller-003",
    companyName: "AquaPet Systems",
    contactName: "Lina Park",
    email: "lina@aquapet.co",
    phone: "+1 (555) 300-4003",
    logoUrl: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=100&h=100&fit=crop",
    description:
      "Smart hydration and nutrition systems for pets. AI-driven water fountains and feeders that adapt to your pet's consumption patterns.",
    joinedAt: "2025-08-20T00:00:00.000Z",
  },
];

// Seed initial product data
const seedProducts: Product[] = [
  {
    id: "prod-001",
    name: "NeuroSync Smart Feeder Pro",
    sku: "NSF-PRO-2024",
    category: "Smart Feeders",
    techSpecs: "Edge AI, 6L capacity, Bluetooth 5.2, <0.05s response",
    wholesalePrice: 89.99,
    tiers: [
      { minQty: 10, price: 84.99 },
      { minQty: 50, price: 79.99 },
      { minQty: 100, price: 74.99 },
    ],
    imageUrl: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop",
    sellerId: "seller-001",
    sellerName: "NeuroTail Labs",
    createdAt: new Date().toISOString(),
  },
  {
    id: "prod-002",
    name: "VitalPulse AI Health Tracker",
    sku: "VPH-TRK-X1",
    category: "AI Health Trackers",
    techSpecs: "Continuous monitoring, AES-256 encryption, 30-day battery",
    wholesalePrice: 129.99,
    tiers: [
      { minQty: 10, price: 119.99 },
      { minQty: 25, price: 109.99 },
    ],
    imageUrl: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop",
    sellerId: "seller-001",
    sellerName: "NeuroTail Labs",
    createdAt: new Date().toISOString(),
  },
  {
    id: "prod-003",
    name: "PlayFetch Interactive Ball",
    sku: "PFB-INT-001",
    category: "Interactive Play",
    techSpecs: "Voice commands, auto-return, waterproof IP67",
    wholesalePrice: 49.99,
    tiers: [
      { minQty: 20, price: 44.99 },
      { minQty: 100, price: 39.99 },
    ],
    imageUrl: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop",
    sellerId: "seller-002",
    sellerName: "PawBotics Inc.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "prod-004",
    name: "AquaSmart Fountain XL",
    sku: "ASF-XL-500",
    category: "Smart Feeders",
    techSpecs: "5L capacity, UV filter, quiet pump <20dB",
    wholesalePrice: 69.99,
    tiers: [{ minQty: 15, price: 64.99 }],
    imageUrl: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=400&fit=crop",
    sellerId: "seller-003",
    sellerName: "AquaPet Systems",
    createdAt: new Date().toISOString(),
  },
  {
    id: "prod-005",
    name: "BehaviorSense Collar",
    sku: "BSC-ADV-2024",
    category: "AI Health Trackers",
    techSpecs: "Activity analysis, GPS tracking, 14-day battery",
    wholesalePrice: 159.99,
    tiers: [
      { minQty: 5, price: 149.99 },
      { minQty: 20, price: 139.99 },
    ],
    imageUrl: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop",
    sellerId: "seller-001",
    sellerName: "NeuroTail Labs",
    createdAt: new Date().toISOString(),
  },
  {
    id: "prod-006",
    name: "TreatDispenser Pro",
    sku: "TDP-REMOTE",
    category: "Interactive Play",
    techSpecs: "App-controlled, 200g capacity, treat training mode",
    wholesalePrice: 59.99,
    tiers: [{ minQty: 25, price: 54.99 }],
    imageUrl: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop",
    sellerId: "seller-002",
    sellerName: "PawBotics Inc.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "prod-007",
    name: "SmartBowl NutriScan",
    sku: "SBN-AI-100",
    category: "Smart Feeders",
    techSpecs: "AI calorie tracking, portion control, app alerts, BPA-free",
    wholesalePrice: 74.99,
    tiers: [
      { minQty: 10, price: 69.99 },
      { minQty: 50, price: 64.99 },
    ],
    imageUrl: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=400&fit=crop",
    sellerId: "seller-003",
    sellerName: "AquaPet Systems",
    createdAt: new Date().toISOString(),
  },
  {
    id: "prod-008",
    name: "PawGuard GPS Harness",
    sku: "PGH-GPS-X2",
    category: "Smart Wearables",
    techSpecs: "Real-time GPS, geofencing, LED safety lights, 21-day battery",
    wholesalePrice: 109.99,
    tiers: [
      { minQty: 10, price: 99.99 },
      { minQty: 30, price: 89.99 },
    ],
    imageUrl: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop",
    sellerId: "seller-002",
    sellerName: "PawBotics Inc.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "prod-009",
    name: "ClimaPet Smart Bed",
    sku: "CPB-THERM-01",
    category: "Automated Care",
    techSpecs: "Temperature-regulating, sleep tracking, washable cover, app-controlled",
    wholesalePrice: 199.99,
    tiers: [
      { minQty: 5, price: 184.99 },
      { minQty: 15, price: 174.99 },
    ],
    imageUrl: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop",
    sellerId: "seller-001",
    sellerName: "NeuroTail Labs",
    createdAt: new Date().toISOString(),
  },
];

// Initialize with seed data on first load
let initialized = false;
function ensureInitialized() {
  if (!initialized) {
    sellersStore = [...seedSellers];
    productsStore = [...seedProducts];
    initialized = true;
  }
}

/** Sellers CRUD */
export function getSellers(): Seller[] {
  ensureInitialized();
  return [...sellersStore];
}

export function getSellerById(id: string): Seller | undefined {
  ensureInitialized();
  return sellersStore.find((s) => s.id === id);
}

export function getSellerByEmail(email: string): Seller | undefined {
  ensureInitialized();
  return sellersStore.find((s) => s.email.toLowerCase() === email.toLowerCase());
}

export function addSeller(seller: Omit<Seller, "id" | "joinedAt">): Seller {
  ensureInitialized();
  const newSeller: Seller = {
    ...seller,
    id: `seller-${Date.now()}`,
    joinedAt: new Date().toISOString(),
  };
  sellersStore.push(newSeller);
  return newSeller;
}

export function updateSeller(id: string, updates: Partial<Seller>): Seller | null {
  ensureInitialized();
  const idx = sellersStore.findIndex((s) => s.id === id);
  if (idx === -1) return null;
  sellersStore[idx] = { ...sellersStore[idx], ...updates };
  return sellersStore[idx];
}

/** Products CRUD */
export function getProducts(): Product[] {
  ensureInitialized();
  return [...productsStore];
}

export function getProductById(id: string): Product | undefined {
  ensureInitialized();
  return productsStore.find((p) => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  ensureInitialized();
  if (!category || category === "All") return getProducts();
  return productsStore.filter((p) => p.category === category);
}

export function getProductsBySeller(sellerId: string): Product[] {
  ensureInitialized();
  return productsStore.filter((p) => p.sellerId === sellerId);
}

export function addProduct(product: Omit<Product, "id" | "createdAt">): Product {
  ensureInitialized();
  const newProduct: Product = {
    ...product,
    id: `prod-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  productsStore.push(newProduct);
  return newProduct;
}

export function updateProduct(id: string, updates: Partial<Product>): Product | null {
  ensureInitialized();
  const idx = productsStore.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  productsStore[idx] = { ...productsStore[idx], ...updates };
  return productsStore[idx];
}

export function deleteProduct(id: string): boolean {
  ensureInitialized();
  const idx = productsStore.findIndex((p) => p.id === id);
  if (idx === -1) return false;
  productsStore.splice(idx, 1);
  return true;
}

/** Bulk Quote (cart-like) */
export function getBulkQuote(): BulkQuoteItem[] {
  return [...bulkQuoteStore];
}

export function addToBulkQuote(item: Omit<BulkQuoteItem, "unitPrice">, unitPrice: number): void {
  const existing = bulkQuoteStore.find((i) => i.productId === item.productId);
  if (existing) {
    existing.quantity += item.quantity;
    return;
  }
  bulkQuoteStore.push({ ...item, unitPrice });
}

export function removeFromBulkQuote(productId: string): void {
  bulkQuoteStore = bulkQuoteStore.filter((i) => i.productId !== productId);
}

export function clearBulkQuote(): void {
  bulkQuoteStore = [];
}
