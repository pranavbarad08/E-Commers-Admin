"use client";

import Navbar from "@/components/dashboard/Navbar";
import Image from "next/image";
import { Heart, ShoppingCart, Camera, Star, Filter, Grid3x3, List, ArrowLeft } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import toast from "react-hot-toast";
import Link from "next/link";
import { useState } from "react";
import ProductModal from "@/components/ui/ProductModal";

const cameras = [
  {
    id: 1,
    name: "Canon EOS R6",
    price: "₹1,95,000",
    image: "https://images.unsplash.com/photo-1593642532973-d31b6557fa68?w=800",
    rating: 4.9,
    reviews: 850,
    tag: "Professional",
  },
  {
    id: 2,
    name: "Sony A7 IV",
    price: "₹2,10,000",
    image: "https://images.unsplash.com/photo-1581091870621-1a1d5683f4b8?w=800",
    rating: 4.8,
    reviews: 1200,
    tag: "Bestseller",
  },
  {
    id: 3,
    name: "GoPro Hero 12",
    price: "₹49,999",
    image: "https://images.unsplash.com/photo-1569936319145-d1f6b3be1f11?w=800",
    rating: 4.7,
    reviews: 2100,
    tag: "Action",
  },
  {
    id: 4,
    name: "Nikon Z9",
    price: "₹4,50,000",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800",
    rating: 4.9,
    reviews: 650,
    tag: "Premium",
  },
  {
    id: 5,
    name: "Fujifilm X-T5",
    price: "₹1,35,000",
    image: "https://images.unsplash.com/photo-1593642532973-2a5b3c8b7e2c?w=800",
    rating: 4.8,
    reviews: 920,
    tag: "Popular",
  },
  {
    id: 6,
    name: "Panasonic Lumix GH6",
    price: "₹2,25,000",
    image: "https://images.unsplash.com/photo-1610465298861-7c5de3a0aa8c?w=800",
    rating: 4.7,
    reviews: 540,
    tag: "Video Pro",
  },
  {
    id: 7,
    name: "Olympus OM-D E-M1 Mark III",
    price: "₹1,85,000",
    image: "https://images.unsplash.com/photo-1618835508191-2f5fc1e5d7c5?w=800",
    rating: 4.6,
    reviews: 430,
    tag: "Compact",
  },
  {
    id: 8,
    name: "DJI Osmo Action 4",
    price: "₹35,999",
    image: "https://images.unsplash.com/photo-1598966748492-0575d96c5a01?w=800",
    rating: 4.7,
    reviews: 1800,
    tag: "Action",
  },
  {
    id: 9,
    name: "Leica Q2",
    price: "₹4,80,000",
    image: "https://images.unsplash.com/photo-1600786406932-1c9b7f6cdb4c?w=800",
    rating: 4.9,
    reviews: 320,
    tag: "Luxury",
  },
  {
    id: 10,
    name: "Sigma fp L",
    price: "₹2,75,000",
    image: "https://images.unsplash.com/photo-1622739899731-c3a1cbbf624d?w=800",
    rating: 4.6,
    reviews: 280,
    tag: "Mirrorless",
  },
  {
    id: 11,
    name: "Ricoh GR III",
    price: "₹85,000",
    image: "https://images.unsplash.com/photo-1600185363395-378e5457f1d3?w=800",
    rating: 4.5,
    reviews: 510,
    tag: "Street",
  },
  {
    id: 12,
    name: "Kodak PixPro SP360",
    price: "₹22,999",
    image: "https://images.unsplash.com/photo-1558981403-9e904d4b59ff?w=800",
    rating: 4.3,
    reviews: 670,
    tag: "360°",
  },
];

export default function CamerasPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedProduct, setSelectedProduct] = useState<typeof cameras[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const addToCart = useCartStore((state) => state.addToCart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const cart = useCartStore((state) => state.cart);
  const addToWishlist = useCartStore((state) => state.addToWishlist);

  const isInCart = (productId: number) => {
    return cart.some((item) => item.id === productId);
  };

  const handleProductClick = (camera: typeof cameras[0]) => {
    setSelectedProduct(camera);
    setIsModalOpen(true);
  };

  const handleAddToCart = (product: typeof cameras[0]) => {
    addToCart(product);
    toast.success("Product added to cart 🛒");
  };

  const handleBuyNow = (product: typeof cameras[0]) => {
    addToCart(product);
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
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-amber-500/5 to-transparent rounded-full blur-3xl" />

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
                <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-xl border border-amber-500/20 text-amber-400 text-xs font-semibold px-4 py-2 rounded-full mb-4">
                  <Camera size={14} />
                  Professional Photography
                </div>
                <h1 className="font-display text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
                  Cameras
                </h1>
                <p className="text-lg text-zinc-400 max-w-2xl">
                  Capture every moment with professional DSLRs, mirrorless cameras & action cams
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 px-6 py-4">
                  <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Total Products</p>
                  <p className="font-display text-3xl font-bold text-white">{cameras.length}</p>
                </div>
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 px-6 py-4">
                  <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Avg Rating</p>
                  <p className="font-display text-3xl font-bold text-white flex items-center gap-1">
                    4.7 <Star size={20} className="text-amber-400 fill-amber-400" />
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
            {cameras.map((camera, idx) => (
              <div
                key={camera.id}
                className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 hover:scale-[1.02] transition-all duration-300 relative cursor-pointer"
                style={{ animationDelay: `${idx * 0.05}s` }}
                onClick={() => handleProductClick(camera)}
              >
                {/* Tag */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-gradient-to-r from-amber-500/20 to-yellow-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-bold uppercase px-3 py-1 rounded-full backdrop-blur-xl">
                    {camera.tag}
                  </span>
                </div>

                {/* Wishlist Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToWishlist(camera);
                    toast.success("Added to wishlist ❤️");
                  }}
                  className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all"
                >
                  <Heart size={18} className="text-white" />
                </button>

                {/* Image */}
                <div className="relative w-full h-64 bg-white/5 overflow-hidden">
                  <Image
                    src={camera.image}
                    alt={camera.name}
                    fill
                    className="object-contain p-6 group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h2 className="font-semibold text-lg text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {camera.name}
                  </h2>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="text-amber-400 fill-amber-400" />
                      <span className="text-sm font-semibold text-white">{camera.rating}</span>
                    </div>
                    <span className="text-xs text-zinc-500">({camera.reviews} reviews)</span>
                  </div>

                  <p className="font-display text-2xl font-bold text-blue-400 mb-4">
                    {camera.price}
                  </p>

                  {/* Actions */}
                  <div className="flex gap-3">
                    {isInCart(camera.id) ? (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFromCart(camera.id);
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
                          addToCart(camera);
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
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity" />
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
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-yellow-500/10" />
              <div className="relative z-10">
                <Camera size={48} className="text-amber-400 mx-auto mb-4" />
                <h3 className="font-display text-3xl font-bold text-white mb-4">
                  Need Photography Advice?
                </h3>
                <p className="text-zinc-400 mb-8 max-w-2xl mx-auto">
                  Our camera experts are here to help you choose the perfect gear for your photography journey.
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