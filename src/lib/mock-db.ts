/**
 * Mock JSON Database for State Management
 * Simulates backend persistence with in-memory store.
 * In production, replace with Supabase/Firebase/API.
 */

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  techSpecs: string;
  wholesalePrice: number;
  tiers?: { minQty: number; price: number }[];
  imageUrl: string;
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
let productsStore: Product[] = [];
let bulkQuoteStore: BulkQuoteItem[] = [];

// Seed initial product data for demo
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
    createdAt: new Date().toISOString(),
  },
];

// Initialize with seed data on first load
let initialized = false;
function ensureInitialized() {
  if (!initialized) {
    productsStore = [...seedProducts];
    initialized = true;
  }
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
