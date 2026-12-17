"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Check,
  Edit3,
  LayoutDashboard,
  Menu,
  Package,
  Plus,
  RotateCcw,
  Search,
  Settings,
  ShoppingBag,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { formatINR, type Product } from "@/data/products";
import {
  getInitialAdminProducts,
  INITIAL_CLIENTS,
  INITIAL_ORDERS,
  INITIAL_SETTINGS,
  loadAdminClients,
  loadAdminOrders,
  loadAdminProducts,
  loadStoreSettings,
  saveAdminClients,
  saveAdminOrders,
  saveAdminProducts,
  saveStoreSettings,
  type AdminClient,
  type AdminOrder,
  type AdminProduct,
  type OrderStatus,
  type StoreSettings,
} from "@/data/adminStore";

type AdminTab = "overview" | "products" | "orders" | "clients" | "settings";

const STATUS_BADGE: Record<OrderStatus, string> = {
  PENDING: "bg-[#F7F6F3] text-[#8A6D35] border-[#9E7B34]/40",
  PROCESSING: "bg-[#111111] text-[#FFFFFF] border-[#111111]",
  SHIPPED: "bg-[#9E7B34] text-[#FFFFFF] border-[#9E7B34]",
  DELIVERED: "bg-[#1B261E] text-[#FFFFFF] border-[#1B261E]",
  CANCELLED: "bg-[#F7F6F3] text-[#991B1B] border-[#991B1B]/30",
};

const AVAILABLE_IMAGES = Array.from({ length: 33 }, (_, i) => {
  const num = String(i + 1).padStart(2, "0");
  return `/products/shoe-${num}.jpg`;
});

export default function AdminDashboardPage() {
  const [tab, setTab] = useState<AdminTab>("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [clients, setClients] = useState<AdminClient[]>([]);
  const [settings, setSettings] = useState<StoreSettings>(INITIAL_SETTINGS);
  const [hydrated, setHydrated] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");

  // Filters
  const [productQuery, setProductQuery] = useState("");
  const [productCat, setProductCat] = useState("all");
  const [orderFilter, setOrderFilter] = useState<OrderStatus | "ALL">("ALL");
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);
  const [clientQuery, setClientQuery] = useState("");
  const [clientTier, setClientTier] = useState<string>("ALL");

  // Modals
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);
  const [isNewProduct, setIsNewProduct] = useState(false);
  const [settingsSaved, setSettingsSaved] = useState(false);

  useEffect(() => {
    setProducts(loadAdminProducts());
    setOrders(loadAdminOrders());
    setClients(loadAdminClients());
    setSettings(loadStoreSettings());
    try {
      if (sessionStorage.getItem("footoption_admin_unlocked") === "1") {
        setUnlocked(true);
      }
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  const updateProducts = (next: AdminProduct[]) => {
    setProducts(next);
    saveAdminProducts(next);
  };

  const updateOrders = (next: AdminOrder[]) => {
    setOrders(next);
    saveAdminOrders(next);
  };

  const updateClients = (next: AdminClient[]) => {
    setClients(next);
    saveAdminClients(next);
  };

  // KPIs
  const totalRevenue = useMemo(
    () =>
      orders
        .filter((o) => o.status !== "CANCELLED")
        .reduce((sum, o) => sum + o.total, 0),
    [orders]
  );

  const pendingOrdersCount = useMemo(
    () =>
      orders.filter(
        (o) => o.status === "PENDING" || o.status === "PROCESSING"
      ).length,
    [orders]
  );

  const lowStockProducts = useMemo(
    () => products.filter((p) => p.stock <= 6),
    [products]
  );

  const categoryBreakdown = useMemo(() => {
    const counts: Record<string, number> = {};
    products.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = productQuery.trim().toLowerCase();
    return products.filter((p) => {
      const catOk = productCat === "all" || p.category === productCat;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.notes.some((n) => n.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [products, productQuery, productCat]);

  const filteredOrders = useMemo(() => {
    return orderFilter === "ALL"
      ? orders
      : orders.filter((o) => o.status === orderFilter);
  }, [orders, orderFilter]);

  const filteredClients = useMemo(() => {
    const q = clientQuery.trim().toLowerCase();
    return clients.filter((c) => {
      const tierOk = clientTier === "ALL" || c.tier === clientTier;
      const qOk =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q);
      return tierOk && qOk;
    });
  }, [clients, clientQuery, clientTier]);

  const openNewProductModal = () => {
    setIsNewProduct(true);
    setEditingProduct({
      id: `fo-custom-${Date.now()}`,
      slug: "",
      name: "",
      tagline: "SILENT. SHARP. DISCIPLINED.",
      notes: ["LEATHER", "MINIMAL", "CARBON"],
      price: 4499,
      compareAtPrice: 5499,
      category: "flagship",
      collections: ["shop-all"],
      primaryImage: "/products/shoe-01.jpg",
      secondaryImage: "/products/shoe-01.jpg",
      gallery: ["/products/shoe-01.jpg"],
      sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
      description: "Architectural unisex silhouette crafted by House of FootOption.",
      craftsmanship: ["Full-grain upper", "Sculpted EVA outsole"],
      stock: 15,
    });
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct || !editingProduct.name.trim()) return;
    const cleanSlug =
      editingProduct.slug.trim() ||
      editingProduct.name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-");

    const finalProduct: AdminProduct = {
      ...editingProduct,
      name: editingProduct.name.trim().toUpperCase(),
      slug: cleanSlug,
      secondaryImage: editingProduct.primaryImage,
      gallery: [editingProduct.primaryImage],
    };

    if (isNewProduct) {
      updateProducts([finalProduct, ...products]);
    } else {
      updateProducts(
        products.map((p) => (p.id === finalProduct.id ? finalProduct : p))
      );
    }
    setEditingProduct(null);
    setIsNewProduct(false);
  };

  const handleDeleteProduct = (id: string) => {
    updateProducts(products.filter((p) => p.id !== id));
  };

  const handleRestock = (id: string, delta: number) => {
    updateProducts(
      products.map((p) =>
        p.id === id ? { ...p, stock: Math.max(0, p.stock + delta) } : p
      )
    );
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    const next = orders.map((o) => (o.id === orderId ? { ...o, status } : o));
    updateOrders(next);
    if (selectedOrder?.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status });
    }
  };

  const handleUpdateClientTier = (
    clientId: string,
    tier: AdminClient["tier"]
  ) => {
    updateClients(
      clients.map((c) => (c.id === clientId ? { ...c, tier } : c))
    );
  };

  const handleResetDemo = () => {
    updateProducts(getInitialAdminProducts());
    updateOrders(INITIAL_ORDERS);
    updateClients(INITIAL_CLIENTS);
    setSettings(INITIAL_SETTINGS);
    saveStoreSettings(INITIAL_SETTINGS);
  };

  const NAV_ITEMS: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    {
      id: "overview",
      label: "Overview",
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      id: "products",
      label: `Products (${products.length})`,
      icon: <Package className="w-4 h-4" />,
    },
    {
      id: "orders",
      label: `Orders (${orders.length})`,
      icon: <ShoppingBag className="w-4 h-4" />,
    },
    {
      id: "clients",
      label: `Clients (${clients.length})`,
      icon: <Users className="w-4 h-4" />,
    },
    {
      id: "settings",
      label: "Storefront & Promos",
      icon: <Settings className="w-4 h-4" />,
    },
  ];

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center text-xs tracking-[0.2em] uppercase text-[#666666]">
        Loading Command Console...
      </div>
    );
  }

  if (!unlocked) {
    return (
      <div className="min-h-screen bg-[#FFFFFF] text-[#111111] flex items-center justify-center p-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (pinInput.trim().toUpperCase() === "FOOT2026") {
              try {
                sessionStorage.setItem("footoption_admin_unlocked", "1");
              } catch {
                // ignore
              }
              setPinError("");
              setUnlocked(true);
            } else {
              setPinError("Invalid passcode. Use FOOT2026");
            }
          }}
          className="w-full max-w-sm border border-[var(--border)] bg-[#F7F6F3] p-8 sm:p-10 space-y-6"
        >
          <div>
            <p className="text-[10px] tracking-[0.24em] uppercase text-[var(--accent-gold)] font-semibold mb-2">
              ADMIN COMMAND CONSOLE
            </p>
            <h1 className="font-display text-3xl tracking-[0.14em] uppercase">
              FOOTOPTION
            </h1>
            <p className="text-xs text-[#666666] mt-2">
              Enter executive passcode (default: <strong>FOOT2026</strong>)
            </p>
          </div>

          <div>
            <input
              type="password"
              autoFocus
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="ENTER PASSCODE"
              className="w-full px-4 py-3 bg-[#FFFFFF] border border-[var(--border)] text-xs tracking-[0.18em] uppercase focus:outline-none focus:border-[#111111]"
            />
            {pinError && (
              <p className="text-[11px] text-red-600 mt-2">{pinError}</p>
            )}
          </div>

          <button type="submit" className="btn btn--solid w-full">
            Unlock Console
          </button>

          <div className="text-center pt-2">
            <Link
              href="/"
              className="text-[10px] tracking-[0.16em] uppercase text-[#666666] hover:text-[#111111]"
            >
              ← Return to Storefront
            </Link>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111111] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col justify-between bg-[#F7F6F3] border-r border-[var(--border)] p-6 sticky top-0 h-screen">
        <div>
          <button
            type="button"
            onClick={() => setTab("overview")}
            className="block mb-2 text-left cursor-pointer"
          >
            <span className="font-display text-2xl tracking-[0.18em] uppercase">
              FOOTOPTION
            </span>
          </button>
          <p className="text-[9px] tracking-[0.24em] uppercase text-[var(--accent-gold)] font-semibold mb-10">
            ADMIN COMMAND CONSOLE
          </p>

          <nav className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-[11px] tracking-[0.14em] uppercase transition-colors cursor-pointer text-left ${
                    active
                      ? "bg-[#111111] text-[#FFFFFF] font-medium"
                      : "text-[#555555] hover:text-[#111111] hover:bg-black/[0.04]"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-[var(--border)] space-y-3">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-4 py-2.5 border border-[var(--border)] text-[10px] tracking-[0.16em] uppercase hover:border-[#111111] transition-colors"
          >
            <span>View Live Store</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleResetDemo}
            className="w-full flex items-center justify-center gap-2 py-2 text-[10px] tracking-[0.14em] uppercase text-[#666666] hover:text-[#111111] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Demo Data</span>
          </button>
          <button
            type="button"
            onClick={() => {
              try {
                sessionStorage.removeItem("footoption_admin_unlocked");
              } catch {
                // ignore
              }
              setUnlocked(false);
              setPinInput("");
            }}
            className="w-full py-2 text-[10px] tracking-[0.14em] uppercase text-[#991B1B] hover:underline cursor-pointer"
          >
            Lock Console
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="relative w-64 bg-[#F7F6F3] h-full p-6 flex flex-col justify-between z-10">
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="font-display text-xl tracking-[0.18em] uppercase">
                  FOOTOPTION
                </span>
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(false)}
                  aria-label="Close nav"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="space-y-1.5">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setTab(item.id);
                      setMobileNavOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-[11px] tracking-[0.14em] uppercase text-left ${
                      tab === item.id
                        ? "bg-[#111111] text-[#FFFFFF]"
                        : "text-[#555555]"
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                ))}
              </nav>
            </div>
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost w-full"
            >
              View Live Store
            </Link>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="h-16 border-b border-[var(--border)] px-4 sm:px-8 flex items-center justify-between bg-[#FFFFFF] sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-2 -ml-2"
              aria-label="Open admin menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-display text-xl sm:text-2xl tracking-[0.12em] uppercase">
              {tab === "overview" && "Executive Overview"}
              {tab === "products" && "Catalog & Inventory"}
              {tab === "orders" && "Orders & Fulfillment"}
              {tab === "clients" && "Clients & Inner Circle"}
              {tab === "settings" && "Storefront & Promos"}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {tab === "products" && (
              <button
                type="button"
                onClick={openNewProductModal}
                className="h-9 px-4 bg-[#111111] text-[#FFFFFF] text-[10px] tracking-[0.16em] uppercase flex items-center gap-2 hover:bg-[#333333] transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Silhouette</span>
              </button>
            )}
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-[10px] tracking-[0.16em] uppercase text-[#666666] hover:text-[#111111]"
            >
              <span>Storefront</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        <main className="p-4 sm:p-8 max-w-[1400px] w-full mx-auto space-y-8">
          {/* ================= OVERVIEW TAB ================= */}
          {tab === "overview" && (
            <>
              {/* KPI Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                <div className="border border-[var(--border)] bg-[#F7F6F3] p-6">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#666666] mb-2">
                    GROSS REVENUE
                  </p>
                  <p className="font-display text-3xl sm:text-4xl tracking-[0.06em]">
                    {formatINR(totalRevenue)}
                  </p>
                  <p className="text-[10px] tracking-[0.14em] uppercase text-[var(--accent-gold)] mt-2">
                    {orders.filter((o) => o.status !== "CANCELLED").length} ACTIVE ORDERS
                  </p>
                </div>

                <div className="border border-[var(--border)] bg-[#F7F6F3] p-6">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#666666] mb-2">
                    PENDING FULFILLMENT
                  </p>
                  <p className="font-display text-3xl sm:text-4xl tracking-[0.06em]">
                    {pendingOrdersCount}
                  </p>
                  <p className="text-[10px] tracking-[0.14em] uppercase text-[#666666] mt-2">
                    AWAITING DISPATCH
                  </p>
                </div>

                <div className="border border-[var(--border)] bg-[#F7F6F3] p-6">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#666666] mb-2">
                    CATALOG SILHOUETTES
                  </p>
                  <p className="font-display text-3xl sm:text-4xl tracking-[0.06em]">
                    {products.length}
                  </p>
                  <p className="text-[10px] tracking-[0.14em] uppercase text-[#991B1B] mt-2">
                    {lowStockProducts.length} LOW STOCK ALERTS
                  </p>
                </div>

                <div className="border border-[var(--border)] bg-[#F7F6F3] p-6">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#666666] mb-2">
                    CLIENT DIRECTORY
                  </p>
                  <p className="font-display text-3xl sm:text-4xl tracking-[0.06em]">
                    {clients.length}
                  </p>
                  <p className="text-[10px] tracking-[0.14em] uppercase text-[var(--accent-gold)] mt-2">
                    {
                      clients.filter(
                        (c) =>
                          c.tier === "INNER CIRCLE" || c.tier === "GOLD VAULT"
                      ).length
                    }{" "}
                    VIP MEMBERS
                  </p>
                </div>
              </div>

              {/* Analytics + Low Stock */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 border border-[var(--border)] p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--accent-gold)]">
                        INVENTORY DISTRIBUTION
                      </p>
                      <h2 className="font-display text-xl tracking-[0.1em] uppercase mt-1">
                        Silhouettes by Category
                      </h2>
                    </div>
                    <BarChart3 className="w-5 h-5 text-[#666666]" />
                  </div>

                  <div className="space-y-4">
                    {categoryBreakdown.map(([cat, count]) => {
                      const pct = Math.round((count / products.length) * 100);
                      return (
                        <div key={cat}>
                          <div className="flex items-center justify-between text-[11px] tracking-[0.14em] uppercase mb-1.5">
                            <span>{cat}</span>
                            <span className="text-[#666666]">
                              {count} MODELS ({pct}%)
                            </span>
                          </div>
                          <div className="w-full h-2 bg-[#F2F0EB]">
                            <div
                              className="h-full bg-[#111111]"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-5 border border-[var(--border)] p-6">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#991B1B]">
                        STOCK ALERTS
                      </p>
                      <h2 className="font-display text-xl tracking-[0.1em] uppercase mt-1">
                        Low Inventory ({lowStockProducts.length})
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTab("products")}
                      className="text-[10px] tracking-[0.16em] uppercase underline underline-offset-4 cursor-pointer"
                    >
                      Manage
                    </button>
                  </div>

                  {lowStockProducts.length === 0 ? (
                    <p className="text-xs text-[#666666] py-8 text-center">
                      All silhouettes are well stocked.
                    </p>
                  ) : (
                    <ul className="divide-y divide-[var(--border)]">
                      {lowStockProducts.slice(0, 5).map((p) => (
                        <li
                          key={p.id}
                          className="py-3 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="relative w-10 h-10 bg-[#F4F3EF] border border-[var(--border)] shrink-0">
                              <Image
                                src={p.primaryImage}
                                alt={p.name}
                                fill
                                className="object-contain"
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-medium tracking-[0.1em] uppercase truncate">
                                {p.name}
                              </p>
                              <p className="text-[10px] text-[#991B1B] tracking-[0.12em] uppercase">
                                ONLY {p.stock} LEFT
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRestock(p.id, 10)}
                            className="px-3 py-1.5 border border-[#111111] text-[10px] tracking-[0.14em] uppercase hover:bg-[#111111] hover:text-[#FFFFFF] transition-colors cursor-pointer shrink-0"
                          >
                            +10 Restock
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Recent Orders */}
              <div className="border border-[var(--border)]">
                <div className="px-6 py-4 border-b border-[var(--border)] flex items-center justify-between bg-[#F7F6F3]">
                  <h2 className="font-display text-lg tracking-[0.12em] uppercase">
                    Recent Orders
                  </h2>
                  <button
                    type="button"
                    onClick={() => setTab("orders")}
                    className="text-[10px] tracking-[0.16em] uppercase underline underline-offset-4 cursor-pointer"
                  >
                    View All Orders
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[var(--border)] text-[10px] tracking-[0.16em] uppercase text-[#666666]">
                        <th className="py-3.5 px-6">Order ID</th>
                        <th className="py-3.5 px-6">Client</th>
                        <th className="py-3.5 px-6">Items</th>
                        <th className="py-3.5 px-6">Total</th>
                        <th className="py-3.5 px-6">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)] text-xs">
                      {orders.slice(0, 5).map((order) => (
                        <tr
                          key={order.id}
                          onClick={() => {
                            setSelectedOrder(order);
                            setTab("orders");
                          }}
                          className="hover:bg-[#F7F6F3]/70 cursor-pointer transition-colors"
                        >
                          <td className="py-4 px-6 font-medium tracking-[0.08em]">
                            {order.id}
                          </td>
                          <td className="py-4 px-6">
                            <p className="font-medium">{order.customerName}</p>
                            <p className="text-[10px] text-[#666666]">
                              {order.city}
                            </p>
                          </td>
                          <td className="py-4 px-6 text-[#555555]">
                            {order.items.map((i) => `${i.name} (${i.size})`).join(", ")}
                          </td>
                          <td className="py-4 px-6 font-medium">
                            {formatINR(order.total)}
                          </td>
                          <td className="py-4 px-6">
                            <span
                              className={`inline-block px-2.5 py-1 text-[9px] tracking-[0.16em] uppercase border ${
                                STATUS_BADGE[order.status]
                              }`}
                            >
                              {order.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* ================= PRODUCTS TAB ================= */}
          {tab === "products" && (
            <div className="space-y-6">
              {/* Filter Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={productQuery}
                    onChange={(e) => setProductQuery(e.target.value)}
                    placeholder="SEARCH SILHOUETTES OR NOTES..."
                    className="w-full pl-10 pr-4 py-2.5 border border-[var(--border)] bg-[#F7F6F3] text-xs tracking-[0.12em] uppercase focus:outline-none focus:border-[#111111]"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    "all",
                    "flagship",
                    "runner",
                    "court",
                    "skate",
                    "gift-set",
                    "combo",
                  ].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setProductCat(cat)}
                      className={`px-3.5 py-2 text-[10px] tracking-[0.14em] uppercase border cursor-pointer transition-colors ${
                        productCat === cat
                          ? "bg-[#111111] text-[#FFFFFF] border-[#111111]"
                          : "bg-[#FFFFFF] text-[#555555] border-[var(--border)] hover:border-[#111111]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Products Table */}
              <div className="border border-[var(--border)] overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--border)] bg-[#F7F6F3] text-[10px] tracking-[0.16em] uppercase text-[#666666]">
                      <th className="py-3.5 px-5">Silhouette</th>
                      <th className="py-3.5 px-5">Category</th>
                      <th className="py-3.5 px-5">Price</th>
                      <th className="py-3.5 px-5">Stock</th>
                      <th className="py-3.5 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)] text-xs">
                    {filteredProducts.map((product) => (
                      <tr
                        key={product.id}
                        className="hover:bg-[#F7F6F3]/60 transition-colors"
                      >
                        <td className="py-3.5 px-5">
                          <div className="flex items-center gap-4">
                            <div className="relative w-12 h-12 bg-[#F4F3EF] border border-[var(--border)] shrink-0">
                              <Image
                                src={product.primaryImage}
                                alt={product.name}
                                fill
                                className="object-contain"
                              />
                            </div>
                            <div>
                              <p className="font-medium tracking-[0.1em] uppercase">
                                {product.name}
                              </p>
                              <p className="text-[10px] tracking-[0.14em] uppercase text-[#666666] mt-0.5">
                                {product.notes.join(" · ")}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-5 uppercase text-[10px] tracking-[0.14em] text-[#555555]">
                          {product.category}
                        </td>
                        <td className="py-3.5 px-5 font-medium">
                          {formatINR(product.price)}
                        </td>
                        <td className="py-3.5 px-5">
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2 py-0.5 text-[10px] tracking-[0.12em] uppercase border ${
                                product.stock <= 6
                                  ? "border-[#991B1B]/40 text-[#991B1B]"
                                  : "border-[var(--border)] text-[#111111]"
                              }`}
                            >
                              {product.stock} UNITS
                            </span>
                            <button
                              type="button"
                              onClick={() => handleRestock(product.id, 5)}
                              className="text-[10px] px-2 py-0.5 border border-[var(--border)] hover:border-[#111111] cursor-pointer"
                            >
                              +5
                            </button>
                          </div>
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setIsNewProduct(false);
                                setEditingProduct(product);
                              }}
                              className="p-2 border border-[var(--border)] hover:border-[#111111] cursor-pointer"
                              aria-label={`Edit ${product.name}`}
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteProduct(product.id)}
                              className="p-2 border border-[var(--border)] text-[#991B1B] hover:border-[#991B1B] cursor-pointer"
                              aria-label={`Delete ${product.name}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================= ORDERS TAB ================= */}
          {tab === "orders" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      "ALL",
                      "PENDING",
                      "PROCESSING",
                      "SHIPPED",
                      "DELIVERED",
                      "CANCELLED",
                    ] as const
                  ).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setOrderFilter(st)}
                      className={`px-3.5 py-2 text-[10px] tracking-[0.14em] uppercase border cursor-pointer ${
                        orderFilter === st
                          ? "bg-[#111111] text-[#FFFFFF] border-[#111111]"
                          : "bg-[#FFFFFF] text-[#555555] border-[var(--border)] hover:border-[#111111]"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                <div className="border border-[var(--border)] overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[var(--border)] bg-[#F7F6F3] text-[10px] tracking-[0.16em] uppercase text-[#666666]">
                        <th className="py-3.5 px-5">Order</th>
                        <th className="py-3.5 px-5">Customer</th>
                        <th className="py-3.5 px-5">Total</th>
                        <th className="py-3.5 px-5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)] text-xs">
                      {filteredOrders.map((order) => (
                        <tr
                          key={order.id}
                          onClick={() => setSelectedOrder(order)}
                          className={`cursor-pointer transition-colors ${
                            selectedOrder?.id === order.id
                              ? "bg-[#F7F6F3]"
                              : "hover:bg-[#F7F6F3]/60"
                          }`}
                        >
                          <td className="py-4 px-5">
                            <p className="font-medium tracking-[0.08em]">
                              {order.id}
                            </p>
                            <p className="text-[10px] text-[#666666]">
                              {order.createdAt}
                            </p>
                          </td>
                          <td className="py-4 px-5">
                            <p className="font-medium">{order.customerName}</p>
                            <p className="text-[10px] text-[#666666]">
                              {order.phone} · {order.city}
                            </p>
                          </td>
                          <td className="py-4 px-5 font-medium">
                            {formatINR(order.total)}
                          </td>
                          <td className="py-4 px-5">
                            <span
                              className={`inline-block px-2.5 py-1 text-[9px] tracking-[0.16em] uppercase border ${
                                STATUS_BADGE[order.status]
                              }`}
                            >
                              {order.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Order Inspector */}
              <div className="lg:col-span-4 border border-[var(--border)] bg-[#F7F6F3] p-6 h-fit sticky top-24">
                {selectedOrder ? (
                  <div className="space-y-6">
                    <div className="flex items-start justify-between border-b border-[var(--border)] pb-4">
                      <div>
                        <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--accent-gold)]">
                          ORDER INSPECTOR
                        </p>
                        <h3 className="font-display text-2xl tracking-[0.1em] uppercase mt-1">
                          {selectedOrder.id}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(null)}
                        className="p-1 text-[#666666] hover:text-[#111111]"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="text-xs space-y-1.5">
                      <p className="font-medium">{selectedOrder.customerName}</p>
                      <p className="text-[#666666]">{selectedOrder.email}</p>
                      <p className="text-[#666666]">{selectedOrder.phone}</p>
                      <p className="text-[#666666] pt-1">
                        {selectedOrder.address}
                      </p>
                      <p className="text-[#666666]">
                        {selectedOrder.city}, {selectedOrder.state} —{" "}
                        {selectedOrder.pincode}
                      </p>
                      <p className="text-[10px] tracking-[0.14em] uppercase text-[#555555] pt-2">
                        PAYMENT: {selectedOrder.paymentMethod}
                        {selectedOrder.promoCode
                          ? ` · PROMO: ${selectedOrder.promoCode}`
                          : ""}
                      </p>
                    </div>

                    <div className="border-t border-[var(--border)] pt-4 space-y-3">
                      <p className="text-[10px] tracking-[0.18em] uppercase text-[#666666]">
                        ITEMS
                      </p>
                      {selectedOrder.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between gap-3 text-xs"
                        >
                          <div className="flex items-center gap-3">
                            <div className="relative w-10 h-10 bg-[#FFFFFF] border border-[var(--border)] shrink-0">
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-contain"
                              />
                            </div>
                            <div>
                              <p className="font-medium uppercase">
                                {item.name}
                              </p>
                              <p className="text-[10px] text-[#666666]">
                                {item.size} × {item.quantity}
                              </p>
                            </div>
                          </div>
                          <span>{formatINR(item.price * item.quantity)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-[var(--border)] pt-4">
                      <label className="block text-[10px] tracking-[0.18em] uppercase text-[#666666] mb-2">
                        UPDATE FULFILLMENT STATUS
                      </label>
                      <select
                        value={selectedOrder.status}
                        onChange={(e) =>
                          handleUpdateOrderStatus(
                            selectedOrder.id,
                            e.target.value as OrderStatus
                          )
                        }
                        className="w-full px-3 py-2.5 bg-[#FFFFFF] border border-[var(--border)] text-xs tracking-[0.12em] uppercase focus:outline-none focus:border-[#111111]"
                      >
                        <option value="PENDING">PENDING</option>
                        <option value="PROCESSING">PROCESSING</option>
                        <option value="SHIPPED">SHIPPED</option>
                        <option value="DELIVERED">DELIVERED</option>
                        <option value="CANCELLED">CANCELLED</option>
                      </select>
                    </div>
                  </div>
                ) : (
                  <div className="py-14 text-center">
                    <p className="font-display text-xl tracking-[0.1em] uppercase mb-2">
                      Select An Order
                    </p>
                    <p className="text-xs text-[#666666]">
                      Click any order row to inspect line items and update
                      fulfillment status.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ================= CLIENTS TAB ================= */}
          {tab === "clients" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={clientQuery}
                    onChange={(e) => setClientQuery(e.target.value)}
                    placeholder="SEARCH BY NAME, PHONE OR CITY..."
                    className="w-full pl-10 pr-4 py-2.5 border border-[var(--border)] bg-[#F7F6F3] text-xs tracking-[0.12em] uppercase focus:outline-none focus:border-[#111111]"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {["ALL", "GOLD VAULT", "INNER CIRCLE", "STANDARD"].map(
                    (tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setClientTier(tier)}
                        className={`px-3.5 py-2 text-[10px] tracking-[0.14em] uppercase border cursor-pointer ${
                          clientTier === tier
                            ? "bg-[#111111] text-[#FFFFFF] border-[#111111]"
                            : "bg-[#FFFFFF] text-[#555555] border-[var(--border)] hover:border-[#111111]"
                        }`}
                      >
                        {tier}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="border border-[var(--border)] overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--border)] bg-[#F7F6F3] text-[10px] tracking-[0.16em] uppercase text-[#666666]">
                      <th className="py-3.5 px-5">Client</th>
                      <th className="py-3.5 px-5">Contact</th>
                      <th className="py-3.5 px-5">Orders</th>
                      <th className="py-3.5 px-5">Lifetime Spend</th>
                      <th className="py-3.5 px-5">Membership Tier</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)] text-xs">
                    {filteredClients.map((client) => (
                      <tr
                        key={client.id}
                        className="hover:bg-[#F7F6F3]/60 transition-colors"
                      >
                        <td className="py-4 px-5">
                          <p className="font-medium">{client.name}</p>
                          <p className="text-[10px] text-[#666666]">
                            {client.city} · Joined {client.joinedAt}
                          </p>
                        </td>
                        <td className="py-4 px-5">
                          <p>{client.phone}</p>
                          <p className="text-[10px] text-[#666666]">
                            {client.email}
                          </p>
                        </td>
                        <td className="py-4 px-5">{client.ordersCount}</td>
                        <td className="py-4 px-5 font-medium">
                          {formatINR(client.totalSpent)}
                        </td>
                        <td className="py-4 px-5">
                          <select
                            value={client.tier}
                            onChange={(e) =>
                              handleUpdateClientTier(
                                client.id,
                                e.target.value as AdminClient["tier"]
                              )
                            }
                            className="px-2.5 py-1.5 bg-[#FFFFFF] border border-[var(--border)] text-[10px] tracking-[0.14em] uppercase focus:outline-none focus:border-[#111111]"
                          >
                            <option value="GOLD VAULT">GOLD VAULT</option>
                            <option value="INNER CIRCLE">INNER CIRCLE</option>
                            <option value="STANDARD">STANDARD</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================= SETTINGS TAB ================= */}
          {tab === "settings" && (
            <div className="max-w-2xl border border-[var(--border)] bg-[#F7F6F3] p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--accent-gold)]">
                  STOREFRONT CONFIGURATION
                </p>
                <h2 className="font-display text-2xl tracking-[0.1em] uppercase mt-1">
                  Promotions &amp; Shipping Rules
                </h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] tracking-[0.16em] uppercase text-[#555555] mb-2">
                    Announcement Bar Copy
                  </label>
                  <input
                    type="text"
                    value={settings.announcementText}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        announcementText: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 bg-[#FFFFFF] border border-[var(--border)] text-xs focus:outline-none focus:border-[#111111]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] tracking-[0.16em] uppercase text-[#555555] mb-2">
                      Free Shipping Threshold (₹)
                    </label>
                    <input
                      type="number"
                      value={settings.freeShippingThreshold}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          freeShippingThreshold: Number(e.target.value) || 0,
                        })
                      }
                      className="w-full px-4 py-3 bg-[#FFFFFF] border border-[var(--border)] text-xs focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.16em] uppercase text-[#555555] mb-2">
                      Active Promo Code
                    </label>
                    <input
                      type="text"
                      value={settings.promoCode}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          promoCode: e.target.value.toUpperCase(),
                        })
                      }
                      className="w-full px-4 py-3 bg-[#FFFFFF] border border-[var(--border)] text-xs uppercase tracking-[0.12em] focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                </div>

                <label className="flex items-center gap-3 pt-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.announcementEnabled}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        announcementEnabled: e.target.checked,
                      })
                    }
                    className="accent-[#111111]"
                  />
                  <span className="text-xs tracking-[0.08em] uppercase">
                    Display Gold Announcement Bar on Storefront
                  </span>
                </label>
              </div>

              <div className="pt-4 border-t border-[var(--border)] flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    saveStoreSettings(settings);
                    setSettingsSaved(true);
                    setTimeout(() => setSettingsSaved(false), 2000);
                  }}
                  className="btn btn--solid"
                >
                  {settingsSaved ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Saved</span>
                    </>
                  ) : (
                    "Save Configuration"
                  )}
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Add / Edit Product Modal */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setEditingProduct(null)}
          />
          <form
            onSubmit={handleSaveProduct}
            className="relative w-full max-w-lg bg-[#FFFFFF] border border-[var(--border)] p-6 sm:p-8 z-10 max-h-[90vh] overflow-y-auto space-y-5"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
              <h2 className="font-display text-2xl tracking-[0.12em] uppercase">
                {isNewProduct ? "New Silhouette" : `Edit ${editingProduct.name}`}
              </h2>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] tracking-[0.16em] uppercase text-[#555555] mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={editingProduct.name}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      name: e.target.value,
                    })
                  }
                  placeholder="E.G. MONARCH"
                  className="w-full px-3.5 py-2.5 border border-[var(--border)] text-xs uppercase focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.16em] uppercase text-[#555555] mb-1.5">
                  Category
                </label>
                <select
                  value={editingProduct.category}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      category: e.target.value as Product["category"],
                    })
                  }
                  className="w-full px-3.5 py-2.5 border border-[var(--border)] text-xs uppercase focus:outline-none focus:border-[#111111]"
                >
                  <option value="flagship">flagship</option>
                  <option value="runner">runner</option>
                  <option value="court">court</option>
                  <option value="skate">skate</option>
                  <option value="gift-set">gift-set</option>
                  <option value="combo">combo</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.16em] uppercase text-[#555555] mb-1.5">
                  Price (₹)
                </label>
                <input
                  type="number"
                  required
                  value={editingProduct.price}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      price: Number(e.target.value) || 0,
                    })
                  }
                  className="w-full px-3.5 py-2.5 border border-[var(--border)] text-xs focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.16em] uppercase text-[#555555] mb-1.5">
                  Stock Units
                </label>
                <input
                  type="number"
                  required
                  value={editingProduct.stock}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      stock: Number(e.target.value) || 0,
                    })
                  }
                  className="w-full px-3.5 py-2.5 border border-[var(--border)] text-xs focus:outline-none focus:border-[#111111]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-[#555555] mb-1.5">
                Notes (comma separated)
              </label>
              <input
                type="text"
                value={editingProduct.notes.join(", ")}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    notes: e.target.value
                      .split(",")
                      .map((s) => s.trim().toUpperCase())
                      .filter(Boolean),
                  })
                }
                className="w-full px-3.5 py-2.5 border border-[var(--border)] text-xs uppercase focus:outline-none focus:border-[#111111]"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-[#555555] mb-2">
                Select Product Image
              </label>
              <div className="grid grid-cols-6 gap-2 max-h-36 overflow-y-auto p-2 border border-[var(--border)] bg-[#F7F6F3]">
                {AVAILABLE_IMAGES.map((img) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() =>
                      setEditingProduct({
                        ...editingProduct,
                        primaryImage: img,
                      })
                    }
                    className={`relative aspect-square border bg-[#FFFFFF] cursor-pointer ${
                      editingProduct.primaryImage === img
                        ? "border-[#111111] ring-2 ring-[#9E7B34]"
                        : "border-[var(--border)] opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={img}
                      fill
                      className="object-contain"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="btn btn--ghost"
              >
                Cancel
              </button>
              <button type="submit" className="btn btn--solid">
                {isNewProduct ? "Create Silhouette" : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

