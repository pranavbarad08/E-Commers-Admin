"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ShoppingCart,
  User,
  Search,
  Menu,
  X,
  Heart,
  Package,
  Sparkles,
  LogIn,
  LogOut,
} from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useAddressStore } from "@/store/addressStore";
import useAuthStore from "@/store/authStore";
import toast from "react-hot-toast";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();
  const { cart = [], wishlist = [], clearCart } = useCartStore();
  const { clearAddresses } = useAddressStore();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    clearCart(); // Clear cart, wishlist, and orders on logout
    clearAddresses(); // Clear saved addresses on logout
    toast.success("Logged out successfully");
    // Stay on current page, just update the UI
  };

  const handleSearch = () => {
    if (query.trim() !== "") {
      router.push(`/search?query=${encodeURIComponent(query)}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap');
        .font-display { font-family: 'Playfair Display', serif !important; }
      `}</style>

      <nav className="bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border-b border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.4)] sticky top-0 z-50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="font-display text-2xl font-bold tracking-wider flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/30 group-hover:shadow-amber-500/50 transition-all">
              <Sparkles size={16} className="text-zinc-900" />
            </div>
            <span className="bg-gradient-to-r from-amber-400 via-amber-200 to-amber-400 bg-clip-text text-transparent">Electro</span>
            <span className="text-white">Mart</span>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex gap-8 text-zinc-300 font-medium text-sm">
            <li>
              <Link href="/dashboard" className="hover:text-amber-400 transition-colors relative group">
                Home
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-600 group-hover:w-full transition-all duration-300" />
              </Link>
            </li>

            <li>
              <Link href="/collections" className="hover:text-amber-400 transition-colors relative group">
                Collections
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-600 group-hover:w-full transition-all duration-300" />
              </Link>
            </li>

            <li>
              <Link href="/products" className="hover:text-amber-400 transition-colors relative group">
                Products
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-600 group-hover:w-full transition-all duration-300" />
              </Link>
            </li>

            <li>
              <Link href="/contact" className="hover:text-amber-400 transition-colors relative group">
                Contact
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-600 group-hover:w-full transition-all duration-300" />
              </Link>
            </li>
          </ul>

          {/* Search Bar */}
          <div className="hidden md:flex items-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden hover:border-amber-500/30 transition-all group">
            <input
              type="text"
              placeholder="Search luxury electronics..."
              className="px-4 py-2.5 bg-transparent text-white text-sm outline-none placeholder:text-zinc-500 w-64"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button
              className="bg-gradient-to-r from-amber-400 to-amber-600 px-4 py-2.5 text-zinc-900 hover:from-amber-500 hover:to-amber-700 transition-all"
              onClick={handleSearch}
            >
              <Search size={18} strokeWidth={2.5} />
            </button>
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/dashboard"
              className="relative p-2.5 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-amber-500/30 hover:bg-white/10 transition-all group"
            >
              <Heart size={20} className="text-zinc-400 group-hover:text-amber-400 transition-colors" strokeWidth={2} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-red-500 to-pink-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-lg shadow-red-500/30">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              href="/dashboard"
              className="relative p-2.5 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-amber-500/30 hover:bg-white/10 transition-all group"
            >
              <ShoppingCart size={20} className="text-zinc-400 group-hover:text-amber-400 transition-colors" strokeWidth={2} />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-amber-400 to-amber-600 text-zinc-900 text-[10px] font-bold rounded-full flex items-center justify-center shadow-lg shadow-amber-500/30">
                  {cart.length}
                </span>
              )}
            </Link>

            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-amber-500/30 hover:bg-white/10 transition-all group"
                >
                  <User size={20} className="text-zinc-400 group-hover:text-amber-400 transition-colors" strokeWidth={2} />
                  <span className="text-sm text-zinc-300 group-hover:text-amber-400 transition-colors">{user}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-red-500/30 hover:bg-red-500/10 transition-all group"
                >
                  <LogOut size={18} className="text-zinc-400 group-hover:text-red-400 transition-colors" strokeWidth={2} />
                  <span className="text-sm text-zinc-300 group-hover:text-red-400 transition-colors">Logout</span>
                </button>
              </>
            ) : (
              <Link
                href="/buylogin"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-500 hover:to-amber-700 transition-all shadow-lg shadow-amber-500/30 group"
              >
                <LogIn size={18} className="text-zinc-900" strokeWidth={2.5} />
                <span className="text-sm font-semibold text-zinc-900">Login</span>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-amber-500/30 transition-all"
            >
              {menuOpen ? (
                <X size={24} className="text-zinc-300" />
              ) : (
                <Menu size={24} className="text-zinc-300" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden px-6 pb-6 border-t border-white/10 bg-gradient-to-b from-zinc-900 to-zinc-950 animate-in slide-in-from-top duration-300">
            {/* Mobile Search */}
            <div className="mt-4 mb-6">
              <div className="flex items-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden">
                <input
                  type="text"
                  placeholder="Search..."
                  className="px-4 py-3 bg-transparent text-white text-sm outline-none placeholder:text-zinc-500 flex-1"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                />
                <button
                  className="bg-gradient-to-r from-amber-400 to-amber-600 px-4 py-3 text-zinc-900"
                  onClick={handleSearch}
                >
                  <Search size={18} strokeWidth={2.5} />
                </button>
              </div>
            </div>

            {/* Mobile Links */}
            <ul className="flex flex-col gap-2 mb-6">
              {[
                { href: "/dashboard", label: "Home" },
                { href: "/collections", label: "Collections" },
                { href: "/products", label: "Products" },
                { href: "/contact", label: "Contact" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="block px-4 py-3 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-amber-500/30 hover:bg-white/10 text-zinc-300 hover:text-amber-400 font-medium text-sm transition-all"
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Mobile Icons */}
            <div className="flex flex-col gap-3 mb-4">
              <div className="flex items-center gap-3">
                <Link
                  href="/dashboard"
                  className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-amber-500/30 text-zinc-300 hover:text-amber-400 transition-all"
                  onClick={() => setMenuOpen(false)}
                >
                  <Heart size={18} strokeWidth={2} />
                  <span className="text-sm font-medium">Wishlist</span>
                  {wishlist.length > 0 && (
                    <span className="px-2 py-0.5 bg-gradient-to-r from-red-500 to-pink-600 text-white text-xs font-bold rounded-full">
                      {wishlist.length}
                    </span>
                  )}
                </Link>

                <Link
                  href="/dashboard"
                  className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-amber-500/30 text-zinc-300 hover:text-amber-400 transition-all"
                  onClick={() => setMenuOpen(false)}
                >
                  <ShoppingCart size={18} strokeWidth={2} />
                  <span className="text-sm font-medium">Cart</span>
                  {cart.length > 0 && (
                    <span className="px-2 py-0.5 bg-gradient-to-r from-amber-400 to-amber-600 text-zinc-900 text-xs font-bold rounded-full">
                      {cart.length}
                    </span>
                  )}
                </Link>
              </div>

              {/* Mobile Login/Logout */}
              {user ? (
                <div className="flex flex-col gap-2">
                  <Link
                    href="/dashboard"
                    className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-amber-500/30 text-zinc-300 hover:text-amber-400 transition-all"
                    onClick={() => setMenuOpen(false)}
                  >
                    <User size={18} strokeWidth={2} />
                    <span className="text-sm font-medium">{user}</span>
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setMenuOpen(false);
                    }}
                    className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-red-500/30 hover:bg-red-500/10 text-zinc-300 hover:text-red-400 transition-all"
                  >
                    <LogOut size={18} strokeWidth={2} />
                    <span className="text-sm font-medium">Logout</span>
                  </button>
                </div>
              ) : (
                <Link
                  href="/buylogin"
                  className="flex items-center justify-center gap-2 p-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-500 hover:to-amber-700 transition-all shadow-lg shadow-amber-500/30"
                  onClick={() => setMenuOpen(false)}
                >
                  <LogIn size={18} className="text-zinc-900" strokeWidth={2.5} />
                  <span className="text-sm font-semibold text-zinc-900">Login</span>
                </Link>
              )}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}