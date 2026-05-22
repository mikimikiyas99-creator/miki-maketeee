import { useState, useEffect } from "react";
import {
  Plus,
  Search,
  BookOpen,
  Send,
  Sparkles,
  RefreshCw,
  BadgeAlert,
  HelpCircle,
  Layout,
  User,
  ExternalLink,
  Smartphone,
  ChevronRight,
  Monitor,
  Phone
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Product, CartItem } from "./types";
import { CATEGORIES, INITIAL_PRODUCTS } from "./data";
import ProductCard from "./components/ProductCard";
import AddProductModal from "./components/AddProductModal";
import SellerDashboard from "./components/SellerDashboard";

export default function App() {
  // State initialization with localStorage capabilities for high fidelity persistence
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem("miki_products");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_PRODUCTS;
      }
    }
    return INITIAL_PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("miki_cart");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [activeTab, setActiveTab] = useState<"market" | "dashboard" | "docs">("market");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [openDetailId, setOpenDetailId] = useState<string | number | null>(null);
  
  // Modals state
  const [showAddModal, setShowAddModal] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: "success" | "info" } | null>(null);

  // Telegram Mock state
  const [isTelegramWebview, setIsTelegramWebview] = useState(false);
  const [telegramUser, setTelegramUser] = useState<any>(null);

  // Sync state to local storage to make client app extremely robust
  useEffect(() => {
    localStorage.setItem("miki_products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("miki_cart", JSON.stringify(cart));
  }, [cart]);

  // Read Telegram WebApp SDK if available in iframe
  useEffect(() => {
    // Detect whether Telegram WebApp exists
    const tg = (window as any)?.Telegram?.WebApp;
    if (tg) {
      setIsTelegramWebview(true);
      tg.ready?.();
      tg.expand?.();
      
      // Attempt to load telegram user info
      if (tg.initDataUnsafe?.user) {
        setTelegramUser(tg.initDataUnsafe.user);
      }
      
      // Listen to theme changes or configure header
      if (tg.setHeaderColor) {
        tg.setHeaderColor("#0f172a"); // slate-900 color
      }
    }
  }, []);

  // Show a quick, satisfying transient notification
  const showNotification = (message: string, type: "success" | "info" = "success") => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 3500);
  };

  // Add a product to the cart
  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex((item) => item.product.id === product.id);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      } else {
        return [...prev, { product, quantity: 1 }];
      }
    });

    showNotification(`Added "${product.title}" to cart!`);
  };

  // Update quantities or remove from cart
  const handleUpdateCart = (productId: string | number, quantity: number) => {
    setCart((prev) => {
      if (quantity <= 0) {
        return prev.filter((item) => item.product.id !== productId);
      }
      return prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      );
    });
  };

  // Clear Cart after ordering completed
  const handleClearCart = () => {
    setCart([]);
  };

  // Add custom seller product
  const handleAddProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
    showNotification(`Successfully added listing "${newProduct.title}"!`);
  };

  // Toggle status condition from controller/card directly
  const handleToggleStatus = (id: string | number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: p.status === "New" ? "Used" : "New" } : p))
    );
    showNotification("Listing condition state updated!");
  };

  // Delete custom user added product
  const handleDeleteProduct = (id: string | number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    // Clear out of cart if deleted
    setCart((prev) => prev.filter((item) => item.product.id !== id));
    showNotification("Listing removed permanently!");
  };

  // Restore baseline default list to allow testers to explore original catalog
  const handleResetDefaults = () => {
    if (confirm("Are you sure you want to revert to baseline catalog? This clears custom listings.")) {
      setProducts(INITIAL_PRODUCTS);
      setCart([]);
      localStorage.removeItem("miki_products");
      localStorage.removeItem("miki_cart");
      showNotification("Database reset to defaults!", "info");
    }
  };

  // Simulated live Telegram contact message
  const handleCheckAvailability = (product: Product) => {
    const textMsg = `Hi! I'm interested in buying your "${product.title}" (${product.price}) listed on Miki Market. Is it available?`;
    showNotification(`Contacting seller about "${product.title}"...`, "info");
    
    setTimeout(() => {
      // Simulate real interaction by taking user to custom telegram chat mock or share
      const tgUrl = `https://t.me/share/url?url=${encodeURIComponent(textMsg)}`;
      window.open(tgUrl, "_blank");
    }, 800);
  };

  // Filter products matching category and queries
  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartTotalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans select-none antialiased md:py-6 relative">
      {/* Background Graphic Accents with beautiful emerald / teal tints */}
      <div className="absolute top-10 left-[10%] w-[350px] h-[350px] bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-20 right-[10%] w-[400px] h-[400px] bg-teal-500/5 rounded-full blur-[90px] pointer-events-none" />

      {/* Main Responsive Grid Layout Container */}
      <div className="w-full max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 items-start">
        
        {/* LEFT COLUMN: Sidebar Presentation Panel (Only visible on wide desktop viewports) */}
        <div className="hidden lg:flex lg:col-span-4 flex-col gap-5 sticky top-6 bg-white border border-slate-200 p-6 rounded-3xl shrink-0 text-slate-700 shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-2xl shadow-md">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">Miki Market</h1>
              <p className="text-[11px] text-emerald-600 font-semibold">Anywhere, Perfect & Unified</p>
            </div>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed mt-2">
            Welcome to a pristine shopping experience built with strict design details. This sandbox fully optimizes to fit **any screen size dynamically**.
          </p>

          <div className="border-t border-slate-100 pt-4 space-y-3">
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
              <Smartphone className="w-3.5 h-3.5 text-emerald-500" /> Environment Details
            </h3>
            
            <div className="space-y-2 bg-slate-50 p-3.5 rounded-2xl text-[11px] font-medium border border-slate-200/60">
              <div className="flex justify-between">
                <span className="text-slate-500">Device Mode:</span>
                <span className="text-slate-700 flex items-center gap-1">
                  <Monitor className="w-3 h-3 text-slate-400" /> Fully Responsive
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Telegram SDK:</span>
                <span className={`flex items-center gap-1 ${isTelegramWebview ? "text-emerald-600 font-bold" : "text-slate-500"}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${isTelegramWebview ? "bg-emerald-500" : "bg-slate-400"}`} />
                  {isTelegramWebview ? "Ready (Active)" : "Simulated Hub"}
                </span>
              </div>
              {telegramUser && (
                <div className="flex justify-between border-t border-slate-200/60 pt-2 mt-2">
                  <span className="text-slate-500">TG User:</span>
                  <span className="text-emerald-600 font-bold">@{telegramUser.username || telegramUser.first_name}</span>
                </div>
              )}
            </div>
          </div>

          {/* Quick interactive shortcut specs */}
          <div className="space-y-2.5">
            <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Quick Sandbox Features</h4>
            <div className="space-y-2">
              <div className="flex items-start gap-2.5 text-xs text-slate-500">
                <div className="w-5 h-5 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-[10px] text-emerald-600 font-bold shrink-0 mt-0.5">1</div>
                <div>
                  <p className="font-semibold text-slate-800 text-[11px]">Add New Listings</p>
                  <p className="text-[10px] text-slate-400">Click "+" to publish custom mock listings with physical specs instantly.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-400">
                <div className="w-5 h-5 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-[10px] text-emerald-600 font-bold shrink-0 mt-0.5">2</div>
                <div>
                  <p className="font-semibold text-slate-800 text-[11px]">Dynamic Shop Console</p>
                  <p className="text-[10px] text-slate-400">Switch to the console tab to review catalog values, toggle availability, or delete custom items.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-2 text-[10px] text-slate-400 text-center border-t border-slate-100 pt-4 flex justify-between items-center bg-transparent">
            <span>Local Time: 2026-05-20</span>
            <span className="text-emerald-600 font-semibold flex items-center gap-0.5">Active <BadgeAlert className="w-2.5 h-2.5 text-emerald-500" /></span>
          </div>
        </div>

        {/* RIGHT COLUMN: The Digital Marketplace Container (Fits anywhere on any layout!) */}
        <div className="lg:col-span-8 w-full max-w-2xl mx-auto flex flex-col bg-white border-0 md:border border-slate-200 rounded-3xl overflow-hidden min-h-[90vh] md:min-h-[85vh] relative shadow-lg">
          
          {/* Top Sticky Hub Header */}
          <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 px-5 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black bg-gradient-to-r from-emerald-600 via-teal-600 to-green-600 bg-clip-text text-transparent flex items-center gap-1.5">
                🛒 Miki Market
              </h2>
              {isTelegramWebview && (
                <span className="bg-emerald-50 text-emerald-600 text-[9px] font-bold px-1.5 py-0.5 rounded border border-emerald-200">
                  WebApp
                </span>
              )}
            </div>

            {/* Float additions buttons (Cart is muted) */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowAddModal(true)}
                className="p-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs active:scale-95 hover:shadow-lg hover:shadow-emerald-600/10 transition-all duration-200 flex items-center justify-center shadow-md cursor-pointer"
                title="Publish product"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Navigation Tab selection panel */}
          <div className="bg-slate-50 px-5 py-2.5 border-b border-slate-200/60 flex items-center gap-2 overflow-x-auto">
            <button
              onClick={() => setActiveTab("market")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeTab === "market"
                  ? "bg-white text-emerald-600 shadow-sm border border-slate-200/80"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <Layout className="w-3.5 h-3.5 text-emerald-500" /> Marketplace
            </button>

            <button
              onClick={() => setActiveTab("dashboard")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeTab === "dashboard"
                  ? "bg-white text-emerald-600 shadow-sm border border-slate-200/80"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-500" /> Shop Console
            </button>

            <button
              onClick={() => setActiveTab("docs")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeTab === "docs"
                  ? "bg-white text-emerald-600 shadow-sm border border-slate-200/80"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-emerald-500" /> Platform Docs
            </button>
          </div>

          {/* Main Visual Panels Content Area */}
          <div className="flex-1 p-5 overflow-y-auto pb-24">
            
            {/* TAB: Marketplace */}
            {activeTab === "market" && (
              <div className="space-y-4">
                
                {/* Search Bar Interface */}
                <div className="relative group">
                  <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400 group-focus-within:text-emerald-500 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search phones, laptops, sneakers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 rounded-2xl pl-10 pr-12 py-3 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white transition-all duration-300 shadow-xs"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3.5 top-3.5 text-[10px] font-bold text-slate-400 hover:text-slate-800 transition"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {/* Categories Slider Bar */}
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`flex-shrink-0 px-4 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer border ${
                        selectedCategory === cat
                          ? "bg-emerald-600 text-white border-emerald-600 shadow-xs scale-95"
                          : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Subtitle / Product numbers count */}
                <div className="flex justify-between items-center text-[11px] text-slate-500 font-semibold px-0.5">
                  <span>Filtered items: {filteredProducts.length} listings</span>
                  <span>Category: {selectedCategory}</span>
                </div>

                {/* PRODUCTS ADAPTIVE PERFECT GRID (Addresses "fit anywhere and perfect" request) */}
                <motion.div
                  layout
                  className="grid grid-cols-2 md:grid-cols-2 gap-4"
                >
                  <AnimatePresence mode="popLayout">
                    {filteredProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        isOpen={openDetailId === product.id}
                        onToggle={() => setOpenDetailId((prev) => (prev === product.id ? null : product.id))}
                        onAddToCart={handleAddToCart}
                        onDeleteProduct={handleDeleteProduct}
                        onCheckAvailability={handleCheckAvailability}
                      />
                    ))}
                  </AnimatePresence>
                </motion.div>

                {/* EMPTY/NO-PRODUCTS INTERFACE STATE */}
                {filteredProducts.length === 0 && (
                  <div className="py-20 text-center flex flex-col items-center">
                    <div className="w-12 h-12 bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 rounded-full mb-3 shadow-xs">
                      <Search className="w-5 h-5" />
                    </div>
                    <p className="font-semibold text-slate-700 text-xs">No matching listings found</p>
                    <p className="text-[10px] text-slate-400 mt-1 max-w-[220px]">
                      Try typing a different keyword or check other categories.
                    </p>
                    {(searchQuery || selectedCategory !== "All") && (
                      <button
                        onClick={() => {
                          setSearchQuery("");
                          setSelectedCategory("All");
                        }}
                        className="mt-4 text-xs font-bold text-emerald-600 bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 px-3.5 py-1.5 rounded-xl transition"
                      >
                        Reset Filters
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* TAB: Seller Administration Dashboard */}
            {activeTab === "dashboard" && (
              <SellerDashboard
                products={products}
                onToggleStatus={handleToggleStatus}
                onDeleteProduct={handleDeleteProduct}
                onResetDefaults={handleResetDefaults}
                onOpenAddModal={() => setShowAddModal(true)}
              />
            )}

            {/* TAB: Telegram/Platform Tutorial Docs */}
            {activeTab === "docs" && (
              <div className="space-y-5">
                <div className="bg-emerald-500/5 border border-emerald-500/10 p-4.5 rounded-2xl flex items-start gap-3">
                  <BookOpen className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs font-bold text-slate-900">How Miki Market Operates</h3>
                    <p className="text-[11px] text-slate-505 leading-relaxed mt-1">
                      Miki Market acts as a fully functioning Telegram Mini App. When deployed within a Telegram channel focus, it natively initializes via standard javascript scopes, expanding views seamlessly.
                    </p>
                  </div>
                </div>

                <div className="space-y-3.5">
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Integration Payload Scopes
                  </h4>

                  {/* Fact Block 1 */}
                  <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 font-mono text-[10px]">
                    <div className="flex justify-between text-emerald-600 font-bold mb-1">
                      <span>Telegram.WebApp.expand()</span>
                      <span className="text-[9px] text-slate-400 font-normal">SDK Method</span>
                    </div>
                    <p className="text-[10px] text-slate-500 leading-relaxed">
                      Called inside the startup useEffect cycle. Commands the active client-side viewport container inside Telegram's frame to toggle maximum available vertical height immediately, avoiding frame stuttering.
                    </p>
                  </div>

                  {/* Fact Block 2 */}
                  <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 font-mono text-[10px]">
                    <div className="flex justify-between text-emerald-600 font-bold mb-1">
                      <span>Order Dispatch Payload</span>
                      <span className="text-[9px] text-slate-400 font-normal">Data Flow</span>
                    </div>
                    <p className="text-[10px] text-slate-500 leading-relaxed">
                      During checkout checkout-step, Miki Market compiles a dense physical structured billing block contains lists, specifications, and buyer shipping addresses. Clicking "Share" fires a targeted Telegram Share redirection so buyers can direct-message shopkeepers instantly.
                    </p>
                  </div>

                  {/* Tech Stack List */}
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2 text-xs">
                    <h5 className="font-bold text-slate-800">Technical Assets Configured:</h5>
                    <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-500 font-semibold">
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        React 19 + TypeScript
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Vite Bundler Engine
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Tailwind CSS v4
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Motion/React Animation Library
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Lucide SVG Vector Icons
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        LocalStorage Engine Data Sync
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Persistent Dynamic Bottom status bar simulating Telegram interface layout */}
          <div className="absolute bottom-0 inset-x-0 bg-slate-50 px-5 py-3 border-t border-slate-200 text-[10px] text-slate-400 flex justify-between items-center whitespace-nowrap">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Miki Market Engine Active</span>
            </div>
            <span>Developer Sandbox Version 2.0</span>
          </div>
        </div>
      </div>

      {/* Floating Global Micro-Notification Banner */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-3 rounded-2xl shadow-xl border text-xs font-semibold flex items-center gap-2 max-w-sm bg-white border-slate-200 text-slate-800 shadow-slate-100`}
          >
            <Sparkles className="w-4 h-4 text-emerald-500 fill-emerald-500 shrink-0" />
            <span>{notification.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODALS & PORTALS DRAWER RENDER (Cart is muted) */}

      <AnimatePresence>
        {showAddModal && (
          <AddProductModal onClose={() => setShowAddModal(false)} onAdd={handleAddProduct} />
        )}
      </AnimatePresence>
    </div>
  );
}
