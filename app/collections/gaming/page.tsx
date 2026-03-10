"use client";

import Navbar from "@/components/dashboard/Navbar";
import Image from "next/image";
import { Heart, ShoppingCart, Gamepad2, Star, Filter, Grid3x3, List, ArrowLeft } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import toast from "react-hot-toast";
import Link from "next/link";
import { useState } from "react";
import ProductModal from "@/components/ui/ProductModal";

const gamingProducts = [
  {
    id: 1,
    name: "PlayStation 5",
    price: "₹54,999",
    image: "https://images.unsplash.com/photo-1606813909187-2b6f14fc0a1d?w=800",
    rating: 4.9,
    reviews: 3200,
    tag: "Bestseller",
  },
  {
    id: 2,
    name: "Xbox Series X",
    price: "₹52,999",
    image: "https://images.unsplash.com/photo-1606813909100-63ec8d89ec41?w=800",
    rating: 4.8,
    reviews: 2800,
    tag: "Popular",
  },
  {
    id: 3,
    name: "Gaming Keyboard RGB",
    price: "₹5,999",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800",
    rating: 4.7,
    reviews: 1500,
    tag: "RGB",
  },
  {
    id: 4,
    name: "Gaming Mouse",
    price: "₹2,499",
    image: "https://images.unsplash.com/photo-1618331504912-c44a5a31d5c1?w=800",
    rating: 4.6,
    reviews: 1200,
    tag: "Pro",
  },
  {
    id: 5,
    name: "Gaming Headset",
    price: "₹3,999",
    image: "https://images.unsplash.com/photo-1602526213681-1f0bb59198a3?w=800",
    rating: 4.8,
    reviews: 1800,
    tag: "7.1 Surround",
  },
  {
    id: 6,
    name: "Racing Wheel Controller",
    price: "₹9,499",
    image: "https://images.unsplash.com/photo-1593642532973-7b8b9e9d65c0?w=800",
    rating: 4.7,
    reviews: 650,
    tag: "Racing",
  },
  {
    id: 7,
    name: "VR Headset",
    price: "₹34,999",
    image: "https://images.unsplash.com/photo-1602526213680-45b6e4fa1283?w=800",
    rating: 4.9,
    reviews: 980,
    tag: "VR",
  },
];

export default function GamingPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedProduct, setSelectedProduct] = useState<typeof gamingProducts[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const addToCart = useCartStore((state) => state.addToCart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const cart = useCartStore((state) => state.cart);
  const addToWishlist = useCartStore((state) => state.addToWishlist);

  const isInCart = (productId: number) => {
    return cart.some((item) => item.id === productId);
  };

  const handleProductClick = (product: typeof gamingProducts[0]) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleAddToCart = (product: typeof gamingProducts[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    toast.success("Product added to cart 🛒");
  };

  const handleBuyNow = (product: typeof gamingProducts[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    toast.success("Redirecting to checkout...");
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
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-purple-500/5 to-transparent rounded-full blur-3xl" />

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
                <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-xl border border-purple-500/20 text-purple-400 text-xs font-semibold px-4 py-2 rounded-full mb-4">
                  <Gamepad2 size={14} />
                  Ultimate Gaming Experience
                </div>
                <h1 className="font-display text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
                  Gaming
                </h1>
                <p className="text-lg text-zinc-400 max-w-2xl">
                  Level up your gaming with consoles, peripherals & accessories
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 px-6 py-4">
                  <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Total Products</p>
                  <p className="font-display text-3xl font-bold text-white">{gamingProducts.length}</p>
                </div>
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 px-6 py-4">
                  <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Avg Rating</p>
                  <p className="font-display text-3xl font-bold text-white flex items-center gap-1">
                    4.8 <Star size={20} className="text-purple-400 fill-purple-400" />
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
            {gamingProducts.map((product, idx) => (
              <div
                key={product.id}
                className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 hover:scale-[1.02] transition-all duration-300 relative cursor-pointer"
                style={{ animationDelay: `${idx * 0.05}s` }}
                onClick={() => handleProductClick(product)}
              >
                {/* Tag */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-gradient-to-r from-purple-500/20 to-pink-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-bold uppercase px-3 py-1 rounded-full backdrop-blur-xl">
                    {product.tag}
                  </span>
                </div>

                {/* Wishlist Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToWishlist({
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      image: product.image,
                    });
                    toast.success("Added to wishlist ❤️");
                  }}
                  className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all"
                >
                  <Heart size={18} className="text-white" />
                </button>

                {/* Image */}
                <div className="relative w-full h-64 bg-white/5 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain p-6 group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h2 className="font-semibold text-lg text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {product.name}
                  </h2>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="text-purple-400 fill-purple-400" />
                      <span className="text-sm font-semibold text-white">{product.rating}</span>
                    </div>
                    <span className="text-xs text-zinc-500">({product.reviews} reviews)</span>
                  </div>

                  <p className="font-display text-2xl font-bold text-blue-400 mb-4">
                    {product.price}
                  </p>

                  {/* Actions */}
                  <div className="flex gap-3">
                    {isInCart(product.id) ? (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFromCart(product.id);
                          toast.success("Product removed from cart 🗑️");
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
                          addToCart({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            image: product.image,
                          });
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
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity" />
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
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10" />
              <div className="relative z-10">
                <Gamepad2 size={48} className="text-purple-400 mx-auto mb-4" />
                <h3 className="font-display text-3xl font-bold text-white mb-4">
                  Need Gaming Advice?
                </h3>
                <p className="text-zinc-400 mb-8 max-w-2xl mx-auto">
                  Our gaming experts are here to help you build the ultimate gaming setup.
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
          onBuyNow={handleBuyNow}
          isInCart={selectedProduct ? isInCart(selectedProduct.id) : false}
        />
      </div>
    </>
  );
}
