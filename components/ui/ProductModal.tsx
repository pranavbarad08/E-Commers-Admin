"use client";

import { X, Star, ShoppingCart } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  rating: number;
  reviews: number;
  tag: string;
  description?: string;
}

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onBuyNow?: (product: Product) => void;
  isInCart?: boolean;
}

export default function ProductModal({
  product,
  isOpen,
  onClose,
  onAddToCart,
  onBuyNow,
  isInCart = false,
}: ProductModalProps) {
  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const defaultDescription = `Experience the ultimate in mobile technology with the ${product.name}. Featuring cutting-edge performance, stunning display, and advanced camera capabilities that capture every moment in exceptional detail.`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      {/* Backdrop with blur */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />

      {/* Modal */}
      <div
        className="relative bg-zinc-900/95 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center transition-all hover:scale-110 group"
        >
          <X size={20} className="text-white group-hover:rotate-90 transition-transform" />
        </button>

        <div className="grid md:grid-cols-2 gap-8 p-8">
          {/* Left: Image */}
          <div className="relative">
            {/* Tag */}
            {product.tag && (
              <div className="absolute top-0 left-0 z-10">
                <span className="bg-gradient-to-r from-violet-500/30 to-blue-500/20 border border-violet-500/30 text-violet-300 text-xs font-bold uppercase px-4 py-2 rounded-full backdrop-blur-xl">
                  {product.tag}
                </span>
              </div>
            )}

            {/* Image Container */}
            <div className="relative w-full h-96 bg-white/5 rounded-2xl overflow-hidden border border-white/10">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain p-8"
                priority
              />
            </div>
          </div>

          {/* Right: Details */}
          <div className="flex flex-col">
            <div className="flex-1">
              <h2 className="font-display text-3xl font-bold text-white mb-3">
                {product.name}
              </h2>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={
                        i < Math.floor(product.rating)
                          ? "text-amber-400 fill-amber-400"
                          : "text-zinc-600"
                      }
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-white">
                  {product.rating}
                </span>
                <span className="text-sm text-zinc-400">
                  ({product.reviews.toLocaleString()} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <p className="font-display text-4xl font-bold bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                  {product.price}
                </p>
                <p className="text-xs text-zinc-500 mt-1">Inclusive of all taxes</p>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                  Description
                </h3>
                <p className="text-zinc-300 text-sm leading-relaxed">
                  {product.description || defaultDescription}
                </p>
              </div>

              {/* Key Features */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-6">
                <h3 className="text-sm font-semibold text-white mb-3">Key Features</h3>
                <ul className="space-y-2 text-sm text-zinc-300">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                    Premium build quality
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                    Advanced camera system
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                    Long-lasting battery life
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                    Fast charging support
                  </li>
                </ul>
              </div>
            </div>

            {/* Action Button */}
            <div className="pt-4 border-t border-white/10">
              <button
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                disabled={isInCart}
                className={`w-full font-semibold px-6 py-4 rounded-xl text-sm transition-all shadow-lg flex items-center justify-center gap-2 ${
                  isInCart
                    ? "bg-zinc-700 text-zinc-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-[1.02]"
                }`}
              >
                <ShoppingCart size={18} />
                {isInCart ? "Already in Cart" : "Add to Cart"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
