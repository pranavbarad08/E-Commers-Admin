"use client";

import Navbar from "@/components/dashboard/Navbar";
import Image from "next/image";
import { Heart, ShoppingCart, Watch, Star, Filter, Grid3x3, List, ArrowLeft } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import toast from "react-hot-toast";
import Link from "next/link";
import { useState } from "react";
import ProductModal from "@/components/ui/ProductModal";

const smartwatches = [
  {
    id: 1,
    name: "Apple Watch Series 9",
    price: "₹41,999",
    image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=800",
    rating: 4.9,
    reviews: 5200,
    tag: "Premium",
  },
  {
    id: 2,
    name: "Samsung Galaxy Watch 6",
    price: "₹29,999",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800",
    rating: 4.7,
    reviews: 3800,
    tag: "Bestseller",
  },
  {
    id: 3,
    name: "Noise ColorFit Pro",
    price: "₹4,999",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
    rating: 4.4,
    reviews: 6200,
    tag: "Budget",
  },
  {
    id: 4,
    name: "Fire-Boltt Ninja Call",
    price: "₹2,999",
    image: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?w=800",
    rating: 4.3,
    reviews: 4800,
    tag: "Value",
  },
  {
    id: 5,
    name: "Boat Wave Call",
    price: "₹1,999",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800",
    rating: 4.2,
    reviews: 5600,
    tag: "Popular",
  },
  {
    id: 6,
    name: "Amazfit GTR 4",
    price: "₹14,999",
    image: "https://images.unsplash.com/photo-1551818255-e6e10975cd17?w=800",
    rating: 4.6,
    reviews: 2900,
    tag: "Fitness",
  },
  {
    id: 7,
    name: "Garmin Venu Sq",
    price: "₹22,999",
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800",
    rating: 4.7,
    reviews: 2100,
    tag: "Sports",
  },
  {
    id: 8,
    name: "Fitbit Versa 4",
    price: "₹18,999",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800",
    rating: 4.5,
    reviews: 3200,
    tag: "Health",
  },
  {
    id: 9,
    name: "Realme Watch 3",
    price: "₹3,499",
    image: "https://images.unsplash.com/photo-1511732351661-1b94d9f1e2e6?w=800",
    rating: 4.3,
    reviews: 4100,
    tag: "Affordable",
  },
];

export default function SmartWatchesPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedProduct, setSelectedProduct] = useState<typeof smartwatches[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const addToCart = useCartStore((state) => state.addToCart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const cart = useCartStore((state) => state.cart);
  const addToWishlist = useCartStore((state) => state.addToWishlist);

  const isInCart = (productId: number) => {
    return cart.some((item) => item.id === productId);
  };

  const handleProductClick = (watch: typeof smartwatches[0]) => {
    setSelectedProduct(watch);
    setIsModalOpen(true);
  };

  const handleAddToCart = (product: typeof smartwatches[0]) => {
    addToCart(product);
    toast.success("Product added to cart 🛒");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap');
        .font-display { font-family: 'Playfair Display', serif !important; }
      `}</style>

      <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 relative overflow-hidden">
        {/* Luxury Background Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05),transparent_50%)]" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-blue-500/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-emerald-500/5 to-transparent rounded-full blur-3xl" />

        <Navbar />

        {/* Hero Section */}
        <div className="relative z-10 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
            <Link 
              href="/collections" 
              className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-blue-400 transition-colors mb-6 group"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Back to Collections
            </Link>

            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
              <div>
                <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-xl border border-emerald-500/20 text-emerald-400 text-xs font-semibold px-4 py-2 rounded-full mb-4">
                  <Watch size={14} />
                  Health & Fitness Tracking
                </div>
                <h1 className="font-display text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
                  Smart Watches
                </h1>
                <p className="text-lg text-zinc-400 max-w-2xl">
                  Track your fitness, health & stay connected on the go
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 px-6 py-4">
                  <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Total Products</p>
                  <p className="font-display text-3xl font-bold text-white">{smartwatches.length}</p>
                </div>
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 px-6 py-4">
                  <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Avg Rating</p>
                  <p className="font-display text-3xl font-bold text-white flex items-center gap-1">
                    4.5 <Star size={20} className="text-emerald-400 fill-emerald-400" />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters & View Toggle */}
        <div className="relative z-10 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button className="bg-white/5 backdrop-blur-xl border border-white/10 hover:border-blue-500/30 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2">
                  <Filter size={16} />
                  Filters
                </button>
               
              </div>

              <div className="flex items-center gap-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-all ${viewMode === "grid" ? "bg-blue-500 text-white" : "text-zinc-400 hover:text-white"}`}
                >
                  <Grid3x3 size={18} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-all ${viewMode === "list" ? "bg-blue-500 text-white" : "text-zinc-400 hover:text-white"}`}
                >
                  <List size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className={viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "flex flex-col gap-4"}>
            {smartwatches.map((watch, idx) => (
              <div
                key={watch.id}
                className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 hover:scale-[1.02] transition-all duration-300 relative cursor-pointer"
                style={{ animationDelay: `${idx * 0.05}s` }}
                onClick={() => handleProductClick(watch)}
              >
                {/* Tag */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-gradient-to-r from-emerald-500/20 to-green-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase px-3 py-1 rounded-full backdrop-blur-xl">
                    {watch.tag}
                  </span>
                </div>

                {/* Wishlist Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToWishlist(watch);
                    toast.success("Added to wishlist ❤️");
                  }}
                  className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all"
                >
                  <Heart size={18} className="text-white" />
                </button>

                {/* Image */}
                <div className="relative w-full h-64 bg-white/5 overflow-hidden">
                  <Image
                    src={watch.image}
                    alt={watch.name}
                    fill
                    className="object-contain p-6 group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h2 className="font-semibold text-lg text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {watch.name}
                  </h2>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="text-emerald-400 fill-emerald-400" />
                      <span className="text-sm font-semibold text-white">{watch.rating}</span>
                    </div>
                    <span className="text-xs text-zinc-500">({watch.reviews} reviews)</span>
                  </div>

                  <p className="font-display text-2xl font-bold text-blue-400 mb-4">
                    {watch.price}
                  </p>

                  {/* Actions */}
                  <div className="flex gap-3">
                    {isInCart(watch.id) ? (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFromCart(watch.id);
                          toast.success("Product removed from cart 🛒️");
                        }}
                        className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold px-4 py-3 rounded-xl text-sm transition-all shadow-lg shadow-red-500/30 hover:shadow-red-500/50 flex items-center justify-center gap-2"
                      >
                        <ShoppingCart size={16} />
                        Remove from Cart
                      </button>
                    ) : (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(watch);
                          toast.success("Product added to cart 🛒");
                        }}
                        className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold px-4 py-3 rounded-xl text-sm transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 flex items-center justify-center gap-2"
                      >
                        <ShoppingCart size={16} />
                        Add to Cart
                      </button>
                    )}
                  </div>
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-green-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="mt-12 text-center">
            <button className="bg-white/5 backdrop-blur-xl border border-white/10 hover:border-blue-500/30 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-xl transition-all">
              Load More Products
            </button>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="relative z-10 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-12 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-green-500/10" />
              <div className="relative z-10">
                <Watch size={48} className="text-emerald-400 mx-auto mb-4" />
                <h3 className="font-display text-3xl font-bold text-white mb-4">
                  Need Fitness Advice?
                </h3>
                <p className="text-zinc-400 mb-8 max-w-2xl mx-auto">
                  Our fitness experts are here to help you choose the perfect smartwatch for your health goals.
                </p>
                <button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold px-8 py-4 rounded-xl transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105">
                  Contact Expert
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Product Modal */}
        <ProductModal
          product={selectedProduct}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onAddToCart={handleAddToCart}
          isInCart={selectedProduct ? isInCart(selectedProduct.id) : false}
        />
      </div>
    </>
  );
}
