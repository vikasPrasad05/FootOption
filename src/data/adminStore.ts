import { PRODUCTS, type Product } from "./products";

export type OrderStatus =
  | "PENDING"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED";

export type PaymentMethod = "UPI" | "CARD" | "COD";

export interface AdminOrderItem {
  productId: string;
  name: string;
  image: string;
  size: string;
  quantity: number;
  price: number;
}

export interface AdminOrder {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  items: AdminOrderItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  promoCode?: string;
  total: number;
  status: OrderStatus;
  createdAt: string;
  paymentMethod: PaymentMethod;
  cancelReason?: string;
}

export interface AdminClient {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  tier: "INNER CIRCLE" | "GOLD VAULT" | "STANDARD";
  ordersCount: number;
  totalSpent: number;
  joinedAt: string;
}

export interface StoreSettings {
  announcementText: string;
  announcementEnabled: boolean;
  freeShippingThreshold: number;
  promoCode: string;
  promoDiscountPercent: number;
}

export type AdminProduct = Product & {
  stock: number;
};

const KEYS = {
  PRODUCTS: "footoption_admin_products_v1",
  ORDERS: "footoption_orders_v1",
  CLIENTS: "footoption_clients_v1",
  SETTINGS: "footoption_settings_v1",
};

export const INITIAL_SETTINGS: StoreSettings = {
  announcementText:
    "Festive Drop | Free Shoe Care Kit With Every Order at Checkout",
  announcementEnabled: true,
  freeShippingThreshold: 4999,
  promoCode: "LEGACY10",
  promoDiscountPercent: 10,
};

export const INITIAL_ORDERS: AdminOrder[] = [
  {
    id: "FO-9042",
    customerName: "Aarav Mehta",
    email: "aarav.mehta@example.com",
    phone: "+91 98201 44120",
    address: "402, Pali Hill Residences, Bandra West",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400050",
    items: [
      {
        productId: "fo-throne",
        name: "THRONE",
        image: "/products/shoe-32.jpg",
        size: "UK 9",
        quantity: 1,
        price: 5499,
      },
    ],
    subtotal: 5499,
    discount: 0,
    shippingFee: 0,
    total: 5499,
    status: "SHIPPED",
    createdAt: "2026-12-17 11:20",
    paymentMethod: "UPI",
  },
  {
    id: "FO-9041",
    customerName: "Riya Kapoor",
    email: "riya.k@example.com",
    phone: "+91 98114 77290",
    address: "B-14, Greater Kailash Part II",
    city: "New Delhi",
    state: "Delhi",
    pincode: "110048",
    items: [
      {
        productId: "fo-crest",
        name: "CREST",
        image: "/products/shoe-02.jpg",
        size: "UK 7",
        quantity: 1,
        price: 3999,
      },
      {
        productId: "fo-gambit",
        name: "GAMBIT",
        image: "/products/shoe-19.jpg",
        size: "UK 8",
        quantity: 1,
        price: 4499,
      },
    ],
    subtotal: 8498,
    discount: 0,
    shippingFee: 0,
    total: 8498,
    status: "PROCESSING",
    createdAt: "2026-12-17 09:45",
    paymentMethod: "CARD",
  },
  {
    id: "FO-9040",
    customerName: "Kabir Malhotra",
    email: "kabir.m@example.com",
    phone: "+91 99002 18345",
    address: "19, Indiranagar 100 Feet Road",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560038",
    items: [
      {
        productId: "fo-regal",
        name: "REGAL",
        image: "/products/shoe-11.jpg",
        size: "UK 10",
        quantity: 1,
        price: 5199,
      },
    ],
    subtotal: 5199,
    discount: 0,
    shippingFee: 0,
    total: 5199,
    status: "DELIVERED",
    createdAt: "2026-12-16 18:10",
    paymentMethod: "UPI",
  },
  {
    id: "FO-9039",
    customerName: "Zoya Khan",
    email: "zoya.khan@example.com",
    phone: "+91 97650 32198",
    address: "701, Koregaon Park Annexe",
    city: "Pune",
    state: "Maharashtra",
    pincode: "411001",
    items: [
      {
        productId: "fo-orion",
        name: "ORION",
        image: "/products/shoe-06.jpg",
        size: "UK 6",
        quantity: 1,
        price: 4299,
      },
    ],
    subtotal: 4299,
    discount: 0,
    shippingFee: 199,
    total: 4498,
    status: "PENDING",
    createdAt: "2026-12-16 15:30",
    paymentMethod: "COD",
  },
];

export const INITIAL_CLIENTS: AdminClient[] = [
  {
    id: "cl-1",
    name: "Aarav Mehta",
    email: "aarav.mehta@example.com",
    phone: "+91 98201 44120",
    city: "Mumbai",
    tier: "GOLD VAULT",
    ordersCount: 4,
    totalSpent: 21490,
    joinedAt: "2026-10-12",
  },
  {
    id: "cl-2",
    name: "Riya Kapoor",
    email: "riya.k@example.com",
    phone: "+91 98114 77290",
    city: "New Delhi",
    tier: "INNER CIRCLE",
    ordersCount: 2,
    totalSpent: 12497,
    joinedAt: "2026-11-04",
  },
  {
    id: "cl-3",
    name: "Kabir Malhotra",
    email: "kabir.m@example.com",
    phone: "+91 99002 18345",
    city: "Bengaluru",
    tier: "GOLD VAULT",
    ordersCount: 3,
    totalSpent: 16897,
    joinedAt: "2026-09-28",
  },
  {
    id: "cl-4",
    name: "Zoya Khan",
    email: "zoya.khan@example.com",
    phone: "+91 97650 32198",
    city: "Pune",
    tier: "STANDARD",
    ordersCount: 1,
    totalSpent: 4498,
    joinedAt: "2026-12-16",
  },
];

function safeRead<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, data: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(data));
    window.dispatchEvent(new Event("footoption:store-updated"));
  } catch {
    // ignore
  }
}

export function getInitialAdminProducts(): AdminProduct[] {
  return PRODUCTS.map((p, i) => ({
    ...p,
    stock: i % 7 === 0 ? 4 : 18 + (i % 15),
  }));
}

export function loadAdminProducts(): AdminProduct[] {
  return safeRead<AdminProduct[]>(KEYS.PRODUCTS, getInitialAdminProducts());
}
export function saveAdminProducts(items: AdminProduct[]): void {
  safeWrite(KEYS.PRODUCTS, items);
}

export function loadAdminOrders(): AdminOrder[] {
  return safeRead<AdminOrder[]>(KEYS.ORDERS, INITIAL_ORDERS);
}
export function saveAdminOrders(orders: AdminOrder[]): void {
  safeWrite(KEYS.ORDERS, orders);
}

export function loadAdminClients(): AdminClient[] {
  return safeRead<AdminClient[]>(KEYS.CLIENTS, INITIAL_CLIENTS);
}
export function saveAdminClients(clients: AdminClient[]): void {
  safeWrite(KEYS.CLIENTS, clients);
}

export function loadStoreSettings(): StoreSettings {
  return safeRead<StoreSettings>(KEYS.SETTINGS, INITIAL_SETTINGS);
}
export function saveStoreSettings(settings: StoreSettings): void {
  safeWrite(KEYS.SETTINGS, settings);
}

/**
 * Full E-Commerce Order Placement:
 * 1. Saves order to footoption_orders_v1
 * 2. Decrements product stock in footoption_admin_products_v1
 * 3. Creates or updates client in footoption_clients_v1
 */
export function recordStorefrontOrder(order: AdminOrder): void {
  const existingOrders = loadAdminOrders();
  saveAdminOrders([order, ...existingOrders]);

  // Decrement inventory stock
  const products = loadAdminProducts();
  const updatedProducts = products.map((p) => {
    const orderedQty = order.items
      .filter((item) => item.productId === p.id)
      .reduce((sum, item) => sum + item.quantity, 0);
    return orderedQty > 0
      ? { ...p, stock: Math.max(0, p.stock - orderedQty) }
      : p;
  });
  saveAdminProducts(updatedProducts);

  // Upsert client directory
  const clients = loadAdminClients();
  const cleanPhone = order.phone.replace(/\s+/g, "");
  const idx = clients.findIndex(
    (c) =>
      c.phone.replace(/\s+/g, "") === cleanPhone ||
      (order.email && c.email.toLowerCase() === order.email.toLowerCase())
  );

  if (idx > -1) {
    const nextClients = [...clients];
    const current = nextClients[idx];
    const newSpent = current.totalSpent + order.total;
    nextClients[idx] = {
      ...current,
      name: order.customerName || current.name,
      email: order.email || current.email,
      city: order.city || current.city,
      ordersCount: current.ordersCount + 1,
      totalSpent: newSpent,
      tier:
        newSpent >= 15000
          ? "GOLD VAULT"
          : current.tier === "INNER CIRCLE"
            ? "INNER CIRCLE"
            : "STANDARD",
    };
    saveAdminClients(nextClients);
  } else {
    const newClient: AdminClient = {
      id: `cl-${Date.now()}`,
      name: order.customerName,
      email: order.email,
      phone: order.phone,
      city: order.city,
      tier: order.total >= 15000 ? "GOLD VAULT" : "STANDARD",
      ordersCount: 1,
      totalSpent: order.total,
      joinedAt: new Date().toISOString().slice(0, 10),
    };
    saveAdminClients([newClient, ...clients]);
  }
}

export function getOrderById(orderId: string): AdminOrder | undefined {
  return loadAdminOrders().find(
    (o) => o.id.toLowerCase() === orderId.trim().toLowerCase()
  );
}

export function getOrdersByCustomer(identifier: string): AdminOrder[] {
  const clean = identifier.trim().toLowerCase().replace(/\s+/g, "");
  if (!clean) return [];
  return loadAdminOrders().filter((o) => {
    const phone = o.phone.replace(/\s+/g, "").toLowerCase();
    const email = o.email.toLowerCase();
    return phone.endsWith(clean) || phone === clean || email === clean;
  });
}

export function cancelCustomerOrder(orderId: string, reason: string): AdminOrder | null {
  const orders = loadAdminOrders();
  const target = orders.find((o) => o.id === orderId);
  if (!target) return null;
  if (target.status !== "PENDING" && target.status !== "PROCESSING") {
    return target;
  }

  const updatedOrder: AdminOrder = {
    ...target,
    status: "CANCELLED",
    cancelReason: reason,
  };

  saveAdminOrders(
    orders.map((o) => (o.id === orderId ? updatedOrder : o))
  );

  // Restore inventory stock
  const products = loadAdminProducts();
  const restored = products.map((p) => {
    const qty = target.items
      .filter((i) => i.productId === p.id)
      .reduce((s, i) => s + i.quantity, 0);
    return qty > 0 ? { ...p, stock: p.stock + qty } : p;
  });
  saveAdminProducts(restored);

  return updatedOrder;
}

const CUSTOMER_SESSION_KEY = "footoption_customer_session_v1";

export function loadCustomerSession(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(CUSTOMER_SESSION_KEY);
  } catch {
    return null;
  }
}

export function saveCustomerSession(identifier: string): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CUSTOMER_SESSION_KEY, identifier.trim());
  } catch {
    // ignore
  }
}

export function clearCustomerSession(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(CUSTOMER_SESSION_KEY);
  } catch {
    // ignore
  }
}

export function recordInnerCircleMember(phone: string): void {
  const existing = loadAdminClients();
  const formatted = `+91 ${phone}`;
  if (
    existing.some(
      (c) => c.phone.replace(/\s+/g, "") === formatted.replace(/\s+/g, "")
    )
  ) {
    return;
  }
  const next: AdminClient = {
    id: `cl-${Date.now()}`,
    name: "Inner Circle Member",
    email: "member@footoption.store",
    phone: formatted,
    city: "India",
    tier: "INNER CIRCLE",
    ordersCount: 0,
    totalSpent: 0,
    joinedAt: new Date().toISOString().slice(0, 10),
  };
  saveAdminClients([next, ...existing]);
}
