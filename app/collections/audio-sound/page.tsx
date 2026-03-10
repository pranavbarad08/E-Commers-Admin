"use client";

import Navbar from "@/components/dashboard/Navbar";
import Image from "next/image";
import { Heart, ShoppingCart, Music, Star, TrendingUp, Filter, Grid3x3, List, ArrowLeft } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import toast from "react-hot-toast";
import Link from "next/link";
import { useState } from "react";
import ProductModal from "@/components/ui/ProductModal";

const audioProducts = [
  {
    id: 201,
    name: "Sony WH-1000XM5",
    price: "₹29,999",
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800",
    rating: 4.8,
    reviews: 1250,
    tag: "Bestseller",
  },
  {
    id: 202,
    name: "Apple AirPods Pro",
    price: "₹24,999",
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800",
    rating: 4.9,
    reviews: 2100,
    tag: "Premium",
  },
  {
    id: 203,
    name: "JBL Flip 6 Speaker",
    price: "₹9,999",
    image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=800",
    rating: 4.6,
    reviews: 890,
    tag: "Popular",
  },
  {
    id: 204,
    name: "Sony WF-1000XM5 Earbuds",
    price: "₹22,999",
    image: "https://images.unsplash.com/photo-1605464315542-bda3e2f4e605?w=800",
    rating: 4.7,
    reviews: 1450,
    tag: "New",
  },
  {
    id: 205,
    name: "Boat Rockerz 450",
    price: "₹1,999",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    rating: 4.3,
    reviews: 3200,
    tag: "Budget",
  },
  {
    id: 206,
    name: "Bose QuietComfort 45",
    price: "₹26,999",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800",
    rating: 4.8,
    reviews: 980,
    tag: "Premium",
  },
  {
    id: 207,
    name: "JBL Tune 760NC",
    price: "₹7,999",
    image: "/wireless-speakers-black-red.jpg",
    rating: 4.5,
    reviews: 670,
    tag: "Popular",
  },
  {
    id: 208,
    name: "Marshall Major IV",
    price: "₹11,999",
    image: "https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?w=800",
    rating: 4.6,
    reviews: 540,
    tag: "Trending",
  },
  {
    id: 209,
    name: "Sony SRS-XB23 Speaker",
    price: "₹8,999",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800",
    rating: 4.4,
    reviews: 720,
    tag: "Popular",
  },
  {
    id: 210,
    name: "Beats Studio 3",
    price: "₹27,999",
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800",
    rating: 4.7,
    reviews: 1100,
    tag: "Premium",
  },
  {
    id: 211,
    name: "Samsung Galaxy Buds 2 Pro",
    price: "₹17,999",
    image: "/SamsungBuds-2.jpg",
    rating: 4.6,
    reviews: 890,
    tag: "New",
  },
  {
    id: 212,
    name: "Anker Soundcore Motion+",
    price: "₹10,999",
    image: "/anker.jpg",
    rating: 4.5,
    reviews: 650,
    tag: "Value",
  },
];

export default function AudioPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedProduct, setSelectedProduct] = useState<typeof audioProducts[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const addToCart = useCartStore((state) => state.addToCart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const cart = useCartStore((state) => state.cart);
  const addToWishlist = useCartStore((state) => state.addToWishlist);

  const isInCart = (productId: number) => {
    return cart.some((item) => item.id === productId);
  };

  const handleProductClick = (product: typeof audioProducts[0]) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleAddToCart = (product: typeof audioProducts[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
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
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-rose-500/5 to-transparent rounded-full blur-3xl" />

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
                <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-xl border border-rose-500/20 text-rose-400 text-xs font-semibold px-4 py-2 rounded-full mb-4">
                  <Music size={14} />
                  Premium Audio Collection
                </div>
                <h1 className="font-display text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
                  Audio & Sound
                </h1>
                <p className="text-lg text-zinc-400 max-w-2xl">
                  Discover premium headphones, earbuds & speakers from world-class brands
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 px-6 py-4">
                  <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Total Products</p>
                  <p className="font-display text-3xl font-bold text-white">{audioProducts.length}</p>
                </div>
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 px-6 py-4">
                  <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Avg Rating</p>
                  <p className="font-display text-3xl font-bold text-white flex items-center gap-1">
                    4.6 <Star size={20} className="text-amber-400 fill-amber-400" />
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
            {audioProducts.map((product, idx) => (
              <div
                key={product.id}
                className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 hover:scale-[1.02] transition-all duration-300 relative cursor-pointer"
                style={{ animationDelay: `${idx * 0.05}s` }}
                onClick={() => handleProductClick(product)}
              >
                {/* Tag */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-gradient-to-r from-rose-500/20 to-pink-500/10 border border-rose-500/20 text-rose-400 text-[10px] font-bold uppercase px-3 py-1 rounded-full backdrop-blur-xl">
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
                      <Star size={14} className="text-amber-400 fill-amber-400" />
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
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-500 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity" />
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
              <div className="absolute inset-0 bg-gradient-to-r from-rose-500/10 to-pink-500/10" />
              <div className="relative z-10">
                <Music size={48} className="text-rose-400 mx-auto mb-4" />
                <h3 className="font-display text-3xl font-bold text-white mb-4">
                  Need Help Choosing?
                </h3>
                <p className="text-zinc-400 mb-8 max-w-2xl mx-auto">
                  Our audio experts are here to help you find the perfect sound experience for your needs.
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