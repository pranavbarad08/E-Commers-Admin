"use client";

import { useState } from "react";
import {
  Heart, User, LogOut, ShoppingCart, Package,
  LayoutDashboard, ChevronRight, X, Sparkles, TrendingUp,
  Clock, CheckCircle2, Trash2, ArrowRight, Star, Award,
  Zap, Gift, CreditCard, Truck, Shield, Tag, BarChart3,
  Calendar, Bell, Settings,
} from "lucide-react";
import { useCartStore, type Product } from "@/store/cartStore";
import { useAddressStore } from "@/store/addressStore";
import useAuthStore from "@/store/authStore";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const NAV = [
  { key: "dashboard", label: "Overview", Icon: LayoutDashboard },
  { key: "wishlist", label: "Wishlist", Icon: Heart },
  { key: "cart", label: "Cart", Icon: ShoppingCart },
  { key: "profile", label: "Profile", Icon: User },
];

export default function CustomerDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showPrompt, setShowPrompt] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [selectedCartItems, setSelectedCartItems] = useState<number[]>([]);
  const { cart = [], wishlist = [], orders = [], removeFromCart, removeFromWishlist, moveToCart, clearCart, placeOrder, setCheckoutItems } = useCartStore();
  const { clearAddresses } = useAddressStore();
  
  const { user, name, email, mobile, address, logout } = useAuthStore();

  const handleTabClick = (key: string) => {
    if (key === "profile" && !user) {
      setShowLoginPrompt(true);
      return;
    }
    setActiveTab(key);
  };

  const handleBuyNow = (product?: Product) => {
    if (!user) {
      setShowPrompt(true);
    } else {
      // If a specific product is provided, order only that product
      if (product) {
        placeOrder(product);
        toast.success("Order placed successfully!");
      } 
      // If no product is provided, order all cart items (checkout flow)
      else if (cart.length > 0) {
        cart.forEach(item => placeOrder(item));
        toast.success(`${cart.length} order(s) placed successfully!`);
      } else {
        toast.error("Your cart is empty");
      }
    }
  };

  const handleLogout = () => {
    logout();
    clearCart(); // Clear cart, wishlist, and orders on logout
    clearAddresses(); // Clear saved addresses on logout
    toast.success("Logged out successfully");
    setActiveTab("dashboard"); // Reset to dashboard view
    setShowLogoutConfirm(false); // Close the confirmation dialog
    router.push("/"); // Redirect to home page
  };

  const handleLogoutClick = () => {
    setShowLogoutConfirm(true);
  };

  const handleLoginRedirect = () => {
    setShowLoginPrompt(false);
    router.push("/buylogin");
  };

  // Handle cart item selection
  const toggleCartItemSelection = (itemId: number) => {
    setSelectedCartItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  // Handle select all cart items
  const toggleSelectAllCartItems = () => {
    if (selectedCartItems.length === cart.length) {
      setSelectedCartItems([]);
    } else {
      setSelectedCartItems(cart.map(item => item.id));
    }
  };

  // Handle proceed to checkout with selected items
  const handleProceedToCheckout = () => {
    if (selectedCartItems.length === 0) {
      toast.error("Please select at least one item to checkout");
      return;
    }

    const itemsToCheckout = cart.filter(item => selectedCartItems.includes(item.id));
    setCheckoutItems(itemsToCheckout);
    router.push("/checkout");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap');
        .font-display { font-family: 'Playfair Display', serif !important; }
        body, * { font-family: 'Inter', sans-serif; }
      `}</style>

      <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 flex relative overflow-hidden">
        {/* Luxury Background Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05),transparent_50%)]" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-blue-500/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-blue-600/5 to-transparent rounded-full blur-3xl" />

        {/* ── Sidebar ── */}
        <aside className="w-72 h-screen bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 flex flex-col sticky top-0 shrink-0 shadow-[4px_0_32px_rgba(0,0,0,0.5)] relative z-10 border-r border-white/5 hidden lg:flex">
          <div className="flex flex-col px-6 py-10 h-full overflow-y-auto scrollbar-hide">

          {/* Logo */}
          <div className="mb-10 pb-8 border-b border-white/10 relative">
            <div className="font-display text-[28px] font-bold tracking-wider leading-none relative">
              <span className="bg-gradient-to-r from-blue-400 via-blue-200 to-blue-400 bg-clip-text text-transparent">Electro</span>
              <span className="text-white">Mart</span>
            </div>
            <p className="text-[9px] tracking-[0.2em] text-blue-400/60 uppercase mt-2 font-semibold">
              Luxury Electronics
            </p>
          </div>

          {/* User Strip */}
          <div className="mb-8 bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 relative group hover:border-blue-500/30 transition-all duration-300">
            {/* Decorative Background - Properly Positioned */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/20 to-blue-600/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-blue-400/15 to-transparent rounded-full blur-xl pointer-events-none" />
            
            <div className="flex items-center gap-4 mb-3 relative z-10">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 via-blue-300 to-blue-500 flex items-center justify-center font-display text-xl font-bold text-white shrink-0 relative shadow-lg shadow-blue-500/20">
                {user ? user[0].toUpperCase() : "G"}
              </div>
              <div className="overflow-hidden relative flex-1">
                <p className="text-blue-400/60 text-[9px] tracking-[0.14em] uppercase">{user ? "Elite Member" : "Guest User"}</p>
              </div>
            </div>
            {/* User Name Box */}
            <div className="w-full min-h-[48px] bg-gradient-to-br from-blue-500/10 to-blue-600/5 border border-blue-500/20 rounded-xl flex items-center justify-center p-3 relative z-10">
              <p className="text-white text-[14px] font-semibold text-center leading-tight break-words">{user || "Guest"}</p>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="flex flex-col gap-2 flex-1">
            {NAV.map(({ key, label, Icon }) => {
              const isActive = activeTab === key;
              const count = key === "cart" ? cart.length : key === "wishlist" ? wishlist.length : 0;
              return (
                <button
                  key={key}
                  onClick={() => handleTabClick(key)}
                  className={`relative flex items-center gap-4 px-5 py-4 rounded-xl text-[13px] font-medium transition-all text-left w-full tracking-wide group
                    ${isActive
                      ? "bg-white/5 backdrop-blur-xl text-blue-400 border border-blue-500/20 shadow-lg shadow-blue-500/10"
                      : "text-zinc-400 hover:bg-white/5 hover:backdrop-blur-xl hover:text-blue-300 border border-transparent hover:border-white/5"
                    }`}
                >
                  {isActive && (
                    <>
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 h-[60%] w-[3px] bg-gradient-to-b from-blue-400 to-blue-600 rounded-r-full shadow-lg shadow-blue-500/50" />
                      <span className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-transparent rounded-xl" />
                    </>
                  )}
                  <Icon size={16} strokeWidth={isActive ? 2.5 : 2} className="relative z-10" />
                  <span className="relative z-10">{label}</span>
                  {count > 0 && (
                    <span className="ml-auto bg-gradient-to-r from-blue-400 to-blue-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full leading-none shadow-lg shadow-blue-500/30 relative z-10">
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Sign Out */}
          {user && (
            <button
              onClick={handleLogoutClick}
              className="mt-auto flex items-center gap-4 px-5 py-4 rounded-xl text-[13px] font-medium transition-all text-left w-full tracking-wide group text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20"
            >
              <LogOut size={16} strokeWidth={2} />
              <span>Sign Out</span>
            </button>
          )}
          </div>
        </aside>

        {/* ── Main Content ── */}
        <main className="flex-1 h-screen overflow-y-auto p-12 xl:p-16 relative z-10 scrollbar-hide">

          {/* OVERVIEW */}
          {activeTab === "dashboard" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-8 lg:mb-12 gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-400/70 mb-3 flex items-center gap-2">
                    <span className="w-6 sm:w-8 h-[2px] bg-gradient-to-r from-blue-400 to-blue-600" />
                    Account Overview
                  </p>
                  <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white leading-tight mb-2">
                    Good Morning, <span className="bg-gradient-to-r from-blue-400 via-blue-200 to-blue-400 bg-clip-text text-transparent">{user ? user.split(" ")[0] : "Guest"}</span>
                  </h1>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-3">Here's what's happening with your account today.</p>
                </div>
                <div className="hidden lg:flex items-center gap-2 text-xs text-zinc-500 font-medium">
                  Account <ChevronRight size={12} /> Overview
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 lg:mb-10">
                {[
                  { label: "Wishlist Items", value: wishlist.length, sub: "Saved products", bar: "from-blue-400 to-blue-600", icon: Heart, bg: "from-blue-500/10 to-blue-600/5", iconColor: "text-blue-400", borderColor: "border-blue-500/20" },
                  { label: "Cart Items", value: cart.length, sub: "Ready to buy", bar: "from-emerald-400 to-emerald-600", icon: ShoppingCart, bg: "from-emerald-500/10 to-emerald-600/5", iconColor: "text-emerald-400", borderColor: "border-emerald-500/20" },
                  { label: "Orders Placed", value: orders.length, sub: "Lifetime total", bar: "from-sky-400 to-sky-600", icon: Package, bg: "from-sky-500/10 to-sky-600/5", iconColor: "text-sky-400", borderColor: "border-sky-500/20" },
                ].map(({ label, value, sub, bar, icon: Icon, bg, iconColor, borderColor }) => (
                  <div key={label} className={`bg-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 relative overflow-hidden hover:scale-[1.02] transition-all duration-300 cursor-default group border ${borderColor}`}>
                    <div className={`absolute inset-0 bg-gradient-to-br ${bg} opacity-50 group-hover:opacity-70 transition-opacity`} />
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-2xl" />

                    <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br ${bg} border ${borderColor} flex items-center justify-center mb-4 sm:mb-6 relative z-10 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`${iconColor}`} size={20} strokeWidth={2} />
                    </div>

                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-500 relative z-10 mb-2 sm:mb-3">{label}</p>
                    <p className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-2 leading-none relative z-10 mb-3 sm:mb-4">
                      <AnimatedCounter value={value} />
                    </p>

                    <div className="relative z-10 mb-2 sm:mb-3">
                      <div className={`h-1 rounded-full bg-gradient-to-r ${bar} shadow-lg`} style={{ width: `${Math.min(value * 20, 100)}%` }} />
                    </div>

                    <p className="text-xs text-zinc-400 relative z-10 flex items-center gap-2">
                      <TrendingUp size={12} className={iconColor} />
                      {sub}
                    </p>
                  </div>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8 lg:mb-10">
                {[
                  { label: "Track Order", icon: Truck, color: "from-blue-500/20 to-blue-600/10", iconColor: "text-blue-400", borderColor: "border-blue-500/20" },
                  { label: "Rewards", icon: Gift, color: "from-purple-500/20 to-purple-600/10", iconColor: "text-purple-400", borderColor: "border-purple-500/20" },
                  { label: "Payment", icon: CreditCard, color: "from-green-500/20 to-green-600/10", iconColor: "text-green-400", borderColor: "border-green-500/20" },
                  { label: "Support", icon: Shield, color: "from-orange-500/20 to-orange-600/10", iconColor: "text-orange-400", borderColor: "border-orange-500/20" },
                ].map(({ label, icon: Icon, color, iconColor, borderColor }) => (
                  <button key={label} className={`bg-white/5 backdrop-blur-xl rounded-xl sm:rounded-2xl p-4 sm:p-6 border ${borderColor} hover:scale-105 transition-all duration-300 group text-center`}>
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br ${color} border ${borderColor} flex items-center justify-center mx-auto mb-2 sm:mb-3 group-hover:scale-110 transition-transform`}>
                      <Icon className={iconColor} size={18} strokeWidth={2} />
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-white">{label}</p>
                  </button>
                ))}
              </div>

              {/* Two Column Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-8 lg:mb-10">
                {/* Left Column - Cart & Activity */}
                <div className="lg:col-span-2 space-y-6 lg:space-y-8">
                  {cart.length > 0 && (
                    <div className="bg-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.3)] border border-white/10">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-4 sm:px-8 py-4 sm:py-6 border-b border-white/10 bg-gradient-to-r from-amber-500/10 to-transparent gap-3 sm:gap-0">
                        <div className="flex items-center gap-3 sm:gap-4">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/30">
                            <ShoppingCart size={18} className="text-zinc-900" strokeWidth={2.5} />
                          </div>
                          <div>
                            <h2 className="font-display text-lg sm:text-2xl font-bold text-white">Cart Preview</h2>
                            <p className="text-xs text-zinc-400 mt-1">{cart.length} items ready for checkout</p>
                          </div>
                        </div>
                        <button
                          onClick={() => setActiveTab("cart")}
                          className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-2 transition-colors group self-start sm:self-auto"
                        >
                          View All <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                      <div className="max-h-[400px] overflow-y-auto">
                        {cart.slice(0, 5).map((item, idx) => (
                          <div key={item.id} className="flex items-center gap-3 sm:gap-5 px-4 sm:px-8 py-4 sm:py-5 border-b border-white/5 last:border-0 hover:bg-white/5 transition-all group">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl bg-zinc-800/50 border border-white/10 flex items-center justify-center overflow-hidden shrink-0 group-hover:scale-105 transition-transform">
                              {item.image ? (
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                              ) : (
                                <Package size={20} className="text-zinc-600" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-white mb-1 truncate">{item.name}</p>
                              <p className="text-xs text-zinc-500 uppercase tracking-wider">Premium Electronics</p>
                            </div>
                            <p className="font-display text-lg sm:text-xl font-bold text-amber-400 shrink-0">{item.price}</p>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="opacity-0 group-hover:opacity-100 transition-all p-2 sm:p-3 hover:bg-red-500/10 rounded-xl text-red-400 border border-transparent hover:border-red-500/20 shrink-0"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        ))}
                      </div>
                      {cart.length > 5 && (
                        <div className="px-4 sm:px-8 py-4 sm:py-5 bg-white/5 border-t border-white/10 text-center">
                          <button
                            onClick={() => setActiveTab("cart")}
                            className="text-xs text-zinc-400 hover:text-amber-400 font-medium transition-colors"
                          >
                            +{cart.length - 5} more items in cart
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Recent Activity */}
                  <div className="bg-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.3)] border border-white/10">
                    <div className="flex items-center justify-between px-4 sm:px-8 py-4 sm:py-6 border-b border-white/10 bg-gradient-to-r from-sky-500/10 to-transparent">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-sky-500/20 to-sky-600/10 border border-sky-500/20 flex items-center justify-center">
                          <Clock size={18} className="text-sky-400" strokeWidth={2.5} />
                        </div>
                        <h2 className="font-display text-lg sm:text-2xl font-bold text-white">Recent Activity</h2>
                      </div>
                    </div>
                    <div className="p-4 sm:p-8">
                      {cart.length === 0 && wishlist.length === 0 ? (
                        <div className="text-center py-8 sm:py-12">
                          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-zinc-800/50 border border-white/10 flex items-center justify-center mx-auto mb-4">
                            <Clock size={24} className="text-zinc-600" />
                          </div>
                          <p className="text-sm font-medium text-zinc-400">No recent activity</p>
                          <p className="text-xs text-zinc-600 mt-2">Start shopping to see your activity here</p>
                        </div>
                      ) : (
                        <div className="space-y-4 sm:space-y-5">
                          {cart.slice(0, 3).map((item, idx) => (
                            <div key={`cart-${item.id}`} className="flex items-center gap-3 sm:gap-4 text-sm group hover:bg-white/5 p-3 sm:p-4 rounded-xl transition-all border border-transparent hover:border-white/10">
                              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                                <ShoppingCart size={16} className="text-emerald-400" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-zinc-300 text-xs sm:text-sm">Added <span className="font-semibold text-white truncate inline-block max-w-[150px] sm:max-w-none">{item.name}</span> to cart</p>
                                <p className="text-xs text-zinc-600 mt-1 flex items-center gap-1">
                                  <Clock size={10} /> Just now
                                </p>
                              </div>
                            </div>
                          ))}
                          {wishlist.slice(0, 2).map((item, idx) => (
                            <div key={`wish-${item.id}`} className="flex items-center gap-3 sm:gap-4 text-sm group hover:bg-white/5 p-3 sm:p-4 rounded-xl transition-all border border-transparent hover:border-white/10">
                              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500/20 to-pink-600/10 border border-red-500/20 flex items-center justify-center shrink-0">
                                <Heart size={16} className="text-red-400" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-zinc-300 text-xs sm:text-sm">Saved <span className="font-semibold text-white truncate inline-block max-w-[150px] sm:max-w-none">{item.name}</span> to wishlist</p>
                                <p className="text-xs text-zinc-600 mt-1 flex items-center gap-1">
                                  <Clock size={10} /> Recently
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Orders Section */}
                  {orders.length > 0 && (
                    <div className="bg-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.3)] border border-white/10">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-4 sm:px-8 py-4 sm:py-6 border-b border-white/10 bg-gradient-to-r from-green-500/10 to-transparent gap-3 sm:gap-0">
                        <div className="flex items-center gap-3 sm:gap-4">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg shadow-green-500/30">
                            <Package size={18} className="text-zinc-900" strokeWidth={2.5} />
                          </div>
                          <div>
                            <h2 className="font-display text-lg sm:text-2xl font-bold text-white">Your Orders</h2>
                            <p className="text-xs text-zinc-400 mt-1">{orders.length} order(s) placed</p>
                          </div>
                        </div>
                      </div>
                      <div className="max-h-[400px] overflow-y-auto">
                        {orders.slice().reverse().map((order) => (
                          <div key={order.id} className="flex items-center gap-3 sm:gap-5 px-4 sm:px-8 py-4 sm:py-5 border-b border-white/5 last:border-0 hover:bg-white/5 transition-all group">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl bg-zinc-800/50 border border-white/10 flex items-center justify-center overflow-hidden shrink-0 group-hover:scale-105 transition-transform">
                              {order.product.image ? (
                                <img src={order.product.image} alt={order.product.name} className="w-full h-full object-cover" />
                              ) : (
                                <Package size={20} className="text-zinc-600" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-white mb-1 truncate">{order.product.name}</p>
                              <p className="text-xs text-zinc-500 mb-1">Order ID: {order.id}</p>
                              <p className="text-xs text-zinc-500 flex items-center gap-1">
                                <Clock size={10} />
                                {new Date(order.date).toLocaleDateString('en-IN', { 
                                  day: 'numeric', 
                                  month: 'short', 
                                  year: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })}
                              </p>
                            </div>
                            <div className="text-right shrink-0">
                              <p className="font-display text-lg sm:text-xl font-bold text-green-400 mb-1">{order.product.price}</p>
                              <span className="inline-flex items-center gap-1 bg-green-500/10 border border-green-500/20 text-green-400 text-[10px] font-bold uppercase px-2 py-1 rounded-full">
                                <CheckCircle2 size={10} />
                                {order.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Special Offers & Quick Links - Horizontal Layout */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    {/* Special Offers */}
                    <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/5 backdrop-blur-xl rounded-3xl p-6 border border-purple-500/20">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-600/10 border border-purple-500/20 flex items-center justify-center">
                          <Tag size={20} className="text-purple-400" strokeWidth={2.5} />
                        </div>
                        <h3 className="font-display text-lg font-bold text-white">Special Offer</h3>
                      </div>
                      <p className="text-sm text-zinc-300 mb-4">Get 20% off on your next purchase above ₹5,000</p>
                      <div className="flex items-center gap-2 text-xs text-purple-400 mb-3">
                        <Calendar size={12} />
                        <span>Valid until Dec 31, 2024</span>
                      </div>
                      <button className="w-full bg-gradient-to-r from-purple-500/20 to-pink-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold py-2 rounded-xl hover:bg-purple-500/30 transition-all">
                        Claim Offer
                      </button>
                    </div>

                    {/* Quick Links */}
                    <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/10">
                      <h3 className="font-display text-lg font-bold text-white mb-4">Quick Links</h3>
                      <div className="space-y-2">
                        {[
                          { label: "Notifications", icon: Bell, count: 3 },
                          { label: "Settings", icon: Settings, count: null },
                          { label: "Help Center", icon: Shield, count: null },
                        ].map(({ label, icon: Icon, count }) => (
                          <button key={label} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-all group">
                            <div className="flex items-center gap-3">
                              <Icon size={16} className="text-zinc-400 group-hover:text-amber-400 transition-colors" strokeWidth={2} />
                              <span className="text-sm text-zinc-300 group-hover:text-white transition-colors">{label}</span>
                            </div>
                            {count && (
                              <span className="px-2 py-0.5 bg-gradient-to-r from-amber-400 to-amber-600 text-zinc-900 text-xs font-bold rounded-full">
                                {count}
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Stats & Info */}
                <div className="lg:col-span-1 space-y-4 sm:space-y-6">
                  {/* Member Status */}
                  <div className="bg-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-amber-500/20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-500/10 to-transparent rounded-full blur-2xl" />
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-3 sm:mb-4">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                          <Award size={18} className="text-zinc-900" strokeWidth={2.5} />
                        </div>
                        <div>
                          <p className="text-xs text-zinc-400 uppercase tracking-wider">Membership</p>
                          <p className="text-xs sm:text-sm font-bold text-amber-400">Elite Member</p>
                        </div>
                      </div>
                      <div className="space-y-2 mb-3 sm:mb-4">
                        <div className="flex justify-between text-xs">
                          <span className="text-zinc-400">Points</span>
                          <span className="text-white font-semibold">2,450</span>
                        </div>
                        <div className="h-2 bg-zinc-800/50 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-amber-400 to-amber-600 rounded-full" style={{ width: '65%' }} />
                        </div>
                        <p className="text-xs text-zinc-500">550 points to Gold tier</p>
                      </div>
                      <button className="w-full bg-gradient-to-r from-amber-400/10 to-amber-600/5 border border-amber-500/20 text-amber-400 text-xs font-semibold py-2 rounded-xl hover:bg-amber-500/20 transition-all">
                        View Rewards
                      </button>
                    </div>
                  </div>

                  {/* Spending Stats */}
                  <div className="bg-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-white/10">
                    <div className="flex items-center gap-3 mb-4 sm:mb-6">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 border border-emerald-500/20 flex items-center justify-center">
                        <BarChart3 size={18} className="text-emerald-400" strokeWidth={2.5} />
                      </div>
                      <h3 className="font-display text-base sm:text-lg font-bold text-white">This Month</h3>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-xs text-zinc-400">Total Spent</span>
                          <span className="text-sm font-bold text-white">₹0</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-xs text-zinc-400">Orders</span>
                          <span className="text-sm font-bold text-white">0</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Featured Benefits */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {[
                  { title: "Free Shipping", desc: "On orders above ₹500", icon: Truck, color: "from-blue-500/20 to-blue-600/10", iconColor: "text-blue-400", borderColor: "border-blue-500/20" },
                  { title: "Secure Payment", desc: "100% secure transactions", icon: Shield, color: "from-green-500/20 to-green-600/10", iconColor: "text-green-400", borderColor: "border-green-500/20" },
                  { title: "24/7 Support", desc: "Always here to help", icon: Zap, color: "from-amber-500/20 to-amber-600/10", iconColor: "text-amber-400", borderColor: "border-amber-500/20" },
                ].map(({ title, desc, icon: Icon, color, iconColor, borderColor }) => (
                  <div key={title} className={`bg-white/5 backdrop-blur-xl rounded-xl sm:rounded-2xl p-4 sm:p-6 border ${borderColor} hover:scale-105 transition-all duration-300 group`}>
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br ${color} border ${borderColor} flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className={iconColor} size={20} strokeWidth={2} />
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-white mb-1">{title}</h3>
                    <p className="text-xs text-zinc-400">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* WISHLIST */}
          {activeTab === "wishlist" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="mb-8 lg:mb-12">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400/70 mb-3 flex items-center gap-2">
                  <span className="w-6 sm:w-8 h-[2px] bg-gradient-to-r from-amber-400 to-amber-600" />
                  Your Saves
                </p>
                <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white leading-tight">Wishlist</h1>
                <p className="text-xs sm:text-sm text-zinc-400 mt-3">{wishlist.length} curated items</p>
              </div>
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.3)] border border-white/10">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-4 sm:px-8 py-4 sm:py-6 border-b border-white/10 bg-gradient-to-r from-red-500/10 to-pink-500/5 gap-3 sm:gap-0">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-red-500/20 to-pink-600/10 border border-red-500/20 flex items-center justify-center shadow-lg">
                      <Heart size={18} className="text-red-400" fill="currentColor" strokeWidth={2} />
                    </div>
                    <h2 className="font-display text-lg sm:text-2xl font-bold text-white">Saved Products</h2>
                  </div>
                  <span className="text-xs text-zinc-400 font-medium px-3 sm:px-4 py-2 bg-white/5 backdrop-blur-xl rounded-full border border-white/10 self-start sm:self-auto">{wishlist.length} items</span>
                </div>
                {wishlist.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 sm:py-24">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-red-500/10 to-pink-500/5 border border-red-500/20 flex items-center justify-center mb-4 sm:mb-6">
                      <Heart size={32} className="text-red-400/50" />
                    </div>
                    <p className="text-sm sm:text-base font-semibold text-zinc-300 mb-2">Your wishlist is empty</p>
                    <p className="text-xs sm:text-sm text-zinc-500">Start adding products you love</p>
                  </div>
                ) : (
                  <div className="max-h-[500px] sm:max-h-[700px] overflow-y-auto">
                    {wishlist.map((item, idx) => (
                      <div key={item.id} className="flex items-center gap-4 sm:gap-6 px-4 sm:px-8 py-4 sm:py-6 border-b border-white/5 last:border-0 hover:bg-white/5 transition-all group">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-xl sm:rounded-2xl bg-zinc-800/50 border border-white/10 flex items-center justify-center overflow-hidden shrink-0 group-hover:scale-105 transition-transform">
                          {item.image ? (
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          ) : (
                            <Heart size={24} className="text-red-400/30" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm sm:text-base font-semibold text-white mb-1 sm:mb-2 truncate">{item.name}</p>
                          <p className="text-xs text-zinc-500 uppercase tracking-wider">Saved to wishlist</p>
                        </div>
                        <p className="font-display text-lg sm:text-xl lg:text-2xl font-bold text-amber-400 shrink-0">{item.price}</p>
                        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
                          <button
                            onClick={() => moveToCart(item)}
                            className="bg-gradient-to-r from-amber-400 to-amber-600 text-zinc-900 text-xs font-bold px-4 sm:px-6 py-2 sm:py-3 rounded-xl transition-all shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 hover:scale-105 whitespace-nowrap"
                          >
                            Move to Cart
                          </button>
                          <button
                            onClick={() => removeFromWishlist(item.id)}
                            className="opacity-0 group-hover:opacity-100 transition-all p-2 sm:p-3 hover:bg-red-500/10 rounded-xl text-red-400 border border-transparent hover:border-red-500/20"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* CART */}
          {activeTab === "cart" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="mb-8 lg:mb-12">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400/70 mb-3 flex items-center gap-2">
                  <span className="w-6 sm:w-8 h-[2px] bg-gradient-to-r from-amber-400 to-amber-600" />
                  Shopping
                </p>
                <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white leading-tight">My Cart</h1>
                <p className="text-xs sm:text-sm text-zinc-400 mt-3">{cart.length} items ready to purchase</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2">
                  <div className="bg-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.3)] border border-white/10">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-4 sm:px-8 py-4 sm:py-6 border-b border-white/10 bg-gradient-to-r from-emerald-500/10 to-transparent gap-3 sm:gap-0">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 border border-emerald-500/20 flex items-center justify-center shadow-lg">
                          <ShoppingCart size={18} className="text-emerald-400" strokeWidth={2.5} />
                        </div>
                        <h2 className="font-display text-lg sm:text-2xl font-bold text-white">Cart Items</h2>
                      </div>
                      <span className="text-xs text-zinc-400 font-medium px-3 sm:px-4 py-2 bg-white/5 backdrop-blur-xl rounded-full border border-white/10 self-start sm:self-auto">{cart.length} items</span>
                    </div>
                    {cart.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-16 sm:py-24">
                        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 border border-emerald-500/20 flex items-center justify-center mb-4 sm:mb-6">
                          <ShoppingCart size={32} className="text-emerald-400/50" />
                        </div>
                        <p className="text-sm sm:text-base font-semibold text-zinc-300 mb-2">Your cart is empty</p>
                        <p className="text-xs sm:text-sm text-zinc-500">Add products to get started</p>
                      </div>
                    ) : (
                      <>
                        {/* Select All Header */}
                        <div className="px-4 sm:px-8 py-3 border-b border-white/5 bg-white/5">
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={selectedCartItems.length === cart.length && cart.length > 0}
                              onChange={toggleSelectAllCartItems}
                              className="w-5 h-5 rounded border-2 border-white/20 bg-white/10 checked:bg-emerald-500 checked:border-emerald-500 cursor-pointer"
                            />
                            <span className="text-sm font-semibold text-white">
                              Select All ({selectedCartItems.length} of {cart.length} selected)
                            </span>
                          </label>
                        </div>
                        
                        <div className="max-h-[500px] sm:max-h-[700px] overflow-y-auto">
                          {cart.map((item, idx) => (
                            <div key={item.id} className={`flex items-center gap-4 sm:gap-6 px-4 sm:px-8 py-4 sm:py-6 border-b border-white/5 last:border-0 hover:bg-white/5 transition-all group ${selectedCartItems.includes(item.id) ? 'bg-emerald-500/5' : ''}`}>
                              {/* Checkbox */}
                              <input
                                type="checkbox"
                                checked={selectedCartItems.includes(item.id)}
                                onChange={() => toggleCartItemSelection(item.id)}
                                className="w-5 h-5 rounded border-2 border-white/20 bg-white/10 checked:bg-emerald-500 checked:border-emerald-500 cursor-pointer shrink-0"
                              />
                              
                              <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-xl sm:rounded-2xl bg-zinc-800/50 border border-white/10 flex items-center justify-center overflow-hidden shrink-0 group-hover:scale-105 transition-transform">
                                {item.image ? (
                                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                ) : (
                                  <Package size={24} className="text-zinc-600" />
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm sm:text-base font-semibold text-white mb-1 sm:mb-2 truncate">{item.name}</p>
                                <p className="text-xs text-zinc-500 uppercase tracking-wider">Premium Electronics</p>
                              </div>
                              <p className="font-display text-lg sm:text-xl lg:text-2xl font-bold text-amber-400 shrink-0">{item.price}</p>
                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="opacity-0 group-hover:opacity-100 transition-all p-2 sm:p-3 hover:bg-red-500/10 rounded-xl text-red-400 border border-transparent hover:border-red-500/20"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Order Summary */}
                {cart.length > 0 && (
                  <div className="lg:col-span-1">
                    <div className="bg-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:sticky lg:top-6 shadow-[0_20px_60px_rgba(0,0,0,0.3)] border border-white/10">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-6 sm:mb-8">Order Summary</h3>

                      {selectedCartItems.length > 0 ? (
                        <>
                          <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6 pb-4 sm:pb-6 border-b border-white/10">
                            <div className="flex justify-between text-xs sm:text-sm">
                              <span className="text-zinc-400">Selected Items ({selectedCartItems.length})</span>
                              <span className="font-semibold text-white">
                                ₹{cart
                                  .filter(item => selectedCartItems.includes(item.id))
                                  .reduce((sum, item) => sum + Number(item.price), 0)
                                  .toLocaleString()}
                              </span>
                            </div>
                            <div className="flex justify-between text-xs sm:text-sm">
                              <span className="text-zinc-400">Shipping</span>
                              <span className="font-semibold text-emerald-400">Free</span>
                            </div>
                            <div className="flex justify-between text-xs sm:text-sm">
                              <span className="text-zinc-400">Tax (18%)</span>
                              <span className="font-semibold text-white">
                                ₹{Math.round(cart
                                  .filter(item => selectedCartItems.includes(item.id))
                                  .reduce((sum, item) => sum + Number(item.price), 0) * 0.18)
                                  .toLocaleString()}
                              </span>
                            </div>
                          </div>

                          <div className="flex justify-between items-center mb-6 sm:mb-8 pb-4 sm:pb-6 border-b border-white/10">
                            <span className="font-display text-lg sm:text-xl font-bold text-white">Total</span>
                            <span className="font-display text-2xl sm:text-3xl font-bold bg-gradient-to-r from-amber-400 via-amber-200 to-amber-400 bg-clip-text text-transparent">
                              ₹{Math.round(cart
                                .filter(item => selectedCartItems.includes(item.id))
                                .reduce((sum, item) => sum + Number(item.price), 0) * 1.18)
                                .toLocaleString()}
                            </span>
                          </div>

                          <button
                            onClick={handleProceedToCheckout}
                            className="w-full bg-gradient-to-r from-amber-400 to-amber-600 text-zinc-900 font-bold text-sm py-4 sm:py-5 rounded-xl sm:rounded-2xl transition-all shadow-2xl shadow-amber-500/30 hover:shadow-amber-500/50 hover:scale-105 mb-4 sm:mb-5"
                          >
                            Proceed to Checkout ({selectedCartItems.length} {selectedCartItems.length === 1 ? 'item' : 'items'})
                          </button>
                        </>
                      ) : (
                        <>
                          <div className="text-center py-8 mb-6">
                            <div className="w-16 h-16 rounded-2xl bg-zinc-800/50 border border-white/10 flex items-center justify-center mx-auto mb-4">
                              <ShoppingCart size={24} className="text-zinc-600" />
                            </div>
                            <p className="text-sm font-medium text-zinc-400 mb-2">No items selected</p>
                            <p className="text-xs text-zinc-600">Select items from your cart to checkout</p>
                          </div>
                        </>
                      )}

                      <div className="p-4 sm:p-5 bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 rounded-xl sm:rounded-2xl border border-emerald-500/20">
                        <div className="flex items-start gap-3">
                          <CheckCircle2 size={18} className="text-emerald-400 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-xs font-bold text-emerald-300 mb-1">Free Shipping</p>
                            <p className="text-xs text-zinc-400">On all orders above ₹500</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* PROFILE */}
          {activeTab === "profile" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="mb-8 lg:mb-12">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400/70 mb-3 flex items-center gap-2">
                  <span className="w-6 sm:w-8 h-[2px] bg-gradient-to-r from-amber-400 to-amber-600" />
                  Account
                </p>
                <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white leading-tight">My Profile</h1>
                <p className="text-xs sm:text-sm text-zinc-400 mt-3">Manage your personal information</p>
              </div>
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.3)] border border-white/10">
                <div className="bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 flex flex-col sm:flex-row items-center sm:items-center gap-4 sm:gap-6 px-6 sm:px-10 py-6 sm:py-10 border-b border-white/10 relative overflow-hidden">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl bg-gradient-to-br from-amber-400 via-amber-300 to-amber-500 flex items-center justify-center font-display text-3xl sm:text-4xl font-bold text-zinc-900 shrink-0 shadow-2xl shadow-amber-500/30 relative z-10">
                    {user ? user[0].toUpperCase() : "G"}
                  </div>
                  <div className="relative z-10 text-center sm:text-left">
                    <p className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">{user || "Guest User"}</p>
                    <p className="text-[10px] text-amber-400/60 tracking-[0.2em] uppercase flex items-center justify-center sm:justify-start gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-400 shadow-lg shadow-amber-400/50" />
                      {user ? "Elite Member since 2024" : "Please login to continue"}
                    </p>
                  </div>
                  <div className="sm:ml-auto flex items-center gap-2 sm:gap-3 relative z-10">
                    <span className="w-2 sm:w-3 h-2 sm:h-3 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/50 animate-pulse" />
                    <span className="text-xs text-emerald-400 font-bold tracking-[0.12em] uppercase">Verified</span>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 p-6 sm:p-10">
                  {[
                    { label: "Full Name", value: name || "—", icon: User },
                    { label: "Email Address", value: email || "Not set", icon: User },
                    { label: "Mobile", value: mobile || "Not set", icon: User },
                    { label: "Address", value: address || "Not set", icon: User },
                  ].map(({ label, value, icon: Icon }) => (
                    <div key={label} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl sm:rounded-2xl px-4 sm:px-6 py-4 sm:py-5 hover:border-amber-500/30 transition-all group">
                      <div className="flex items-center gap-2 mb-2 sm:mb-3">
                        <Icon size={14} className="text-amber-400/60 group-hover:text-amber-400 transition-colors" />
                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-500">{label}</p>
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-white truncate">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ── Prompt Modal for Buy Now ── */}
      {showPrompt && (
        <div className="fixed inset-0 bg-zinc-950/80 backdrop-blur-md flex items-center justify-center z-50 px-4 animate-in fade-in duration-300">
          <div className="bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 rounded-3xl shadow-2xl p-10 w-full max-w-sm text-center border border-white/10 animate-in zoom-in-95 duration-300">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400/20 to-amber-600/10 border border-amber-500/20 flex items-center justify-center mx-auto mb-5">
              <Sparkles size={22} className="text-amber-400" />
            </div>
            <h2 className="font-display text-2xl font-semibold text-white mb-2">Sign in to Continue</h2>
            <p className="text-sm text-zinc-400 mb-8 leading-relaxed">You must be signed in to complete your purchase.</p>
            <div className="flex gap-3">
              <button
                onClick={() => { setShowPrompt(false); router.push("/buylogin"); }}
                className="flex-1 bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-500 hover:to-amber-700 active:scale-95 text-zinc-900 text-sm font-semibold py-3 rounded-xl transition-all tracking-wide shadow-lg shadow-amber-500/30"
              >
                Go to Login
              </button>
              <button
                onClick={() => setShowPrompt(false)}
                className="flex-1 border border-white/10 hover:border-white/20 hover:bg-white/5 text-zinc-400 hover:text-zinc-300 text-sm font-medium py-3 rounded-xl transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Login Required Prompt ── */}
      {showLoginPrompt && (
        <div className="fixed inset-0 bg-zinc-950/80 backdrop-blur-md flex items-center justify-center z-50 px-4 animate-in fade-in duration-300">
          <div className="bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 rounded-3xl shadow-2xl p-10 w-full max-w-sm text-center border border-white/10 animate-in zoom-in-95 duration-300">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-400/20 to-red-600/10 border border-red-500/20 flex items-center justify-center mx-auto mb-5">
              <User size={22} className="text-red-400" />
            </div>
            <h2 className="font-display text-2xl font-semibold text-white mb-2">Please Login First</h2>
            <p className="text-sm text-zinc-400 mb-8 leading-relaxed">You need to be logged in to access your profile.</p>
            <div className="flex gap-3">
              <button
                onClick={handleLoginRedirect}
                className="flex-1 bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-500 hover:to-amber-700 active:scale-95 text-zinc-900 text-sm font-semibold py-3 rounded-xl transition-all tracking-wide shadow-lg shadow-amber-500/30"
              >
                Go to Login
              </button>
              <button
                onClick={() => setShowLoginPrompt(false)}
                className="flex-1 border border-white/10 hover:border-white/20 hover:bg-white/5 text-zinc-400 hover:text-zinc-300 text-sm font-medium py-3 rounded-xl transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Logout Confirmation Dialog ── */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-zinc-950/80 backdrop-blur-md flex items-center justify-center z-50 px-4 animate-in fade-in duration-300">
          <div className="bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 rounded-3xl shadow-2xl p-10 w-full max-w-sm text-center border border-white/10 animate-in zoom-in-95 duration-300">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-400/20 to-red-600/10 border border-red-500/20 flex items-center justify-center mx-auto mb-5">
              <LogOut size={22} className="text-red-400" />
            </div>
            <h2 className="font-display text-2xl font-semibold text-white mb-2">Logout Confirmation</h2>
            <p className="text-sm text-zinc-400 mb-8 leading-relaxed">Are you sure you want to logout?</p>
            <div className="flex gap-3">
              <button
                onClick={handleLogout}
                className="flex-1 bg-gradient-to-r from-red-400 to-red-600 hover:from-red-500 hover:to-red-700 active:scale-95 text-white text-sm font-semibold py-3 rounded-xl transition-all tracking-wide shadow-lg shadow-red-500/30"
              >
                Logout
              </button>
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 border border-white/10 hover:border-white/20 hover:bg-white/5 text-zinc-400 hover:text-zinc-300 text-sm font-medium py-3 rounded-xl transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}