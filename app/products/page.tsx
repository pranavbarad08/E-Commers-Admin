"use client";

import Navbar from "@/components/dashboard/Navbar";
import Image from "next/image";
import { Heart, ShoppingCart, Star, Grid3x3, List, Search, ChevronDown, TrendingUp, Zap, Award, Package, Truck, Shield, Headphones, Smartphone, Laptop, Camera, Gamepad2, Monitor, X, CheckCircle2 } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import toast from "react-hot-toast";
import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";

// Sample products - replace with your actual data source
const allProducts = [
  {
    id: 1,
    name: "iPhone 15",
    price: 79999,
    category: "Smartphones",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800",
    rating: 4.8,
    reviews: 2450,
    tag: "Popular",
    brand: "Apple",
    featured: true,
    trending: true,
  },
  {
    id: 2,
    name: "MacBook Pro 14",
    price: 189999,
    category: "Laptops",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800",
    rating: 4.9,
    reviews: 1820,
    tag: "Premium",
    brand: "Apple",
    featured: true,
  },
  {
    id: 3,
    name: "Sony WH-1000XM5",
    price: 29999,
    category: "Audio",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800",
    rating: 4.7,
    reviews: 3200,
    tag: "Bestseller",
    brand: "Sony",
    trending: true,
  },
  {
    id: 4,
    name: "Apple Watch Series 9",
    price: 41999,
    category: "Smartwatches",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800",
    rating: 4.8,
    reviews: 2100,
    tag: "New",
    brand: "Apple",
    featured: true,
  },
  {
    id: 5,
    name: "PlayStation 5",
    price: 49999,
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800",
    rating: 4.9,
    reviews: 5600,
    tag: "Hot",
    brand: "Sony",
    trending: true,
  },
  {
    id: 6,
    name: "Canon EOS R6",
    price: 219999,
    category: "Cameras",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800",
    rating: 4.8,
    reviews: 890,
    tag: "Professional",
    brand: "Canon",
  },
  {
    id: 7,
    name: "Samsung Galaxy S24 Ultra",
    price: 119999,
    category: "Smartphones",
    image: "https://images.unsplash.com/photo-1610792516307-ea5acd9c3b00?w=800",
    rating: 4.9,
    reviews: 2650,
    tag: "Premium",
    brand: "Samsung",
    featured: true,
  },
  {
    id: 8,
    name: "Dell XPS 15",
    price: 159999,
    category: "Laptops",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800",
    rating: 4.7,
    reviews: 1450,
    tag: "Popular",
    brand: "Dell",
  },
  {
    id: 9,
    name: "AirPods Pro 2",
    price: 24999,
    category: "Audio",
    image: "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=800",
    rating: 4.8,
    reviews: 4200,
    tag: "Bestseller",
    brand: "Apple",
    trending: true,
  },
  {
    id: 10,
    name: "Samsung Galaxy Watch 6",
    price: 29999,
    category: "Smartwatches",
    image: "https://images.unsplash.com/photo-1617625802912-cde586faf331?w=800",
    rating: 4.6,
    reviews: 1680,
    tag: "New",
    brand: "Samsung",
  },
  {
    id: 11,
    name: "Xbox Series X",
    price: 52999,
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=800",
    rating: 4.8,
    reviews: 3890,
    tag: "Hot",
    brand: "Microsoft",
  },
  {
    id: 12,
    name: "Sony A7 IV",
    price: 249999,
    category: "Cameras",
image: "/sony-a7-iv.jpg",
    rating: 4.9,
    reviews: 1120,
    tag: "Professional",
    brand: "Sony",
  },
];

const brands = [
  { name: "Apple", icon: Smartphone, products: 5, color: "text-blue-400" },
  { name: "Samsung", icon: Smartphone, products: 2, color: "text-cyan-400" },
  { name: "Sony", icon: Gamepad2, products: 3, color: "text-violet-400" },
  { name: "Canon", icon: Camera, products: 1, color: "text-red-400" },
  { name: "Dell", icon: Laptop, products: 1, color: "text-green-400" },
  { name: "Microsoft", icon: Monitor, products: 1, color: "text-amber-400" },
];

export default function ProductsPage() {
  const router = useRouter();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState("all");
  const [showFeatured, setShowFeatured] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<typeof allProducts[0] | null>(null);
  const [subscribeEmail, setSubscribeEmail] = useState("");
  
  const { addToCart, addToWishlist, removeFromCart, cart, setCheckoutItems } = useCartStore();

  // Check if product is in cart
  const isInCart = (productId: number) => {
    return cart.some(item => item.id === productId);
  };

  // Handle Buy Now
  const handleBuyNow = (product: typeof allProducts[0]) => {
    const checkoutProduct = {
      id: product.id,
      name: product.name,
      price: product.price.toString(),
      image: product.image,
      quantity: 1,
    };
    setCheckoutItems([checkoutProduct]);
    router.push("/checkout");
  };

  // Handle Subscribe
  const handleSubscribe = () => {
    if (subscribeEmail.trim()) {
      toast.success("You have successfully subscribed!");
      setSubscribeEmail("");
    }
  };

  // Get featured and trending products
  const featuredProducts = allProducts.filter(p => p.featured);
  const trendingProducts = allProducts.filter(p => p.trending);

  // Get unique categories
  const categories = ["All", ...Array.from(new Set(allProducts.map(p => p.category)))];

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = allProducts;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== "All") {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Price range filter
    if (priceRange !== "all") {
      filtered = filtered.filter(p => {
        if (priceRange === "under25k") return p.price < 25000;
        if (priceRange === "25k-50k") return p.price >= 25000 && p.price < 50000;
        if (priceRange === "50k-100k") return p.price >= 50000 && p.price < 100000;
        if (priceRange === "above100k") return p.price >= 100000;
        return true;
      });
    }

    // Sort
    if (sortBy === "price-low") {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      filtered = [...filtered].sort((a, b) => b.rating - a.rating);
    }

    return filtered;
  }, [searchQuery, selectedCategory, sortBy, priceRange]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap');
        .font-display { font-family: 'Playfair Display', serif !important; }
      `}</style>

      <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05),transparent_50%)]" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-blue-500/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-violet-500/5 to-transparent rounded-full blur-3xl" />

        <Navbar />

        {/* Promotional Banner */}
        <div className="relative z-10 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
            <div className="bg-gradient-to-r from-violet-500/20 via-blue-500/20 to-violet-500/20 backdrop-blur-xl rounded-2xl border border-violet-500/30 p-6 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 to-blue-500/10 animate-pulse" />
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-4">
                <Zap className="text-yellow-400" size={24} />
                <p className="text-white font-semibold text-lg">
                  Limited Time Offer: Get up to 30% OFF on selected products!
                </p>
                <button className="bg-white text-zinc-900 font-bold px-6 py-2 rounded-lg hover:bg-zinc-100 transition-all">
                  Shop Now
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="relative z-10 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
              <div>
                <h1 className="font-display text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
                  All Products
                </h1>
                <p className="text-lg text-zinc-400 max-w-2xl">
                  Explore our complete collection of premium tech products
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 px-6 py-4">
                  <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Total Products</p>
                  <p className="font-display text-3xl font-bold text-white">{filteredProducts.length}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Bar */}
        <div className="relative z-10 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center">
                  <Truck className="text-blue-400" size={24} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Free Shipping</p>
                  <p className="text-zinc-500 text-xs">On orders over ₹999</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center">
                  <Shield className="text-green-400" size={24} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Secure Payment</p>
                  <p className="text-zinc-500 text-xs">100% Protected</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-violet-500/10 rounded-xl flex items-center justify-center">
                  <Award className="text-violet-400" size={24} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Warranty</p>
                  <p className="text-zinc-500 text-xs">1 Year Coverage</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center">
                  <Headphones className="text-amber-400" size={24} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">24/7 Support</p>
                  <p className="text-zinc-500 text-xs">Always Here</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Products Section */}
        {showFeatured && (
          <div className="relative z-10 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="text-amber-400 fill-amber-400" size={24} />
                    <h2 className="font-display text-3xl font-bold text-white">Featured Products</h2>
                  </div>
                  <p className="text-zinc-400">Hand-picked premium products just for you</p>
                </div>
                <button 
                  onClick={() => setShowFeatured(false)}
                  className="text-zinc-500 hover:text-white text-sm"
                >
                  Hide
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredProducts.slice(0, 4).map((product) => (
                  <div
                    key={product.id}
                    className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden hover:border-blue-500/50 hover:scale-[1.02] transition-all duration-300 relative cursor-pointer"
                    onClick={() => setSelectedProduct(product)}
                  >
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-orange-600" />
                    
                    <div className="relative w-full h-48 bg-white/5 overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-contain p-4 group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>

                    <div className="p-4">
                      <h3 className="font-semibold text-white mb-2">{product.name}</h3>
                      <div className="flex items-center justify-between">
                        <p className="font-display text-xl font-bold text-blue-400">
                          ₹{product.price.toLocaleString('en-IN')}
                        </p>
                        <div className="flex items-center gap-1">
                          <Star size={14} className="text-amber-400 fill-amber-400" />
                          <span className="text-sm text-white">{product.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Trending Products */}
        <div className="relative z-10 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
            <div className="flex items-center gap-2 mb-8">
              <TrendingUp className="text-green-400" size={24} />
              <h2 className="font-display text-3xl font-bold text-white">Trending Now</h2>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {trendingProducts.map((product) => (
                <div
                  key={product.id}
                  className="min-w-[280px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden hover:border-green-500/30 transition-all cursor-pointer"
                  onClick={() => setSelectedProduct(product)}
                >
                  <div className="relative w-full h-40 bg-white/5">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain p-4"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-white text-sm mb-2">{product.name}</h3>
                    <p className="font-display text-lg font-bold text-green-400">
                      ₹{product.price.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Shop by Brand */}
        <div className="relative z-10 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
            <div className="flex items-center gap-2 mb-8">
              <Package className="text-violet-400" size={24} />
              <h2 className="font-display text-3xl font-bold text-white">Shop by Brand</h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {brands.map((brand) => {
                const IconComponent = brand.icon;
                return (
                  <button
                    key={brand.name}
                    className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-violet-500/30 hover:bg-white/10 transition-all group"
                  >
                    <div className="mb-3 group-hover:scale-110 transition-transform">
                      <IconComponent className={`${brand.color} w-10 h-10 mx-auto`} />
                    </div>
                    <p className="text-white font-semibold mb-1">{brand.name}</p>
                    <p className="text-zinc-500 text-xs">{brand.products} Products</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="relative z-10 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
            {/* Search Bar */}
            <div className="mb-6">
              <div className="relative max-w-2xl">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
                <input
                  type="text"
                  placeholder="Search products by name or brand..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder:text-zinc-500 focus:outline-none focus:border-blue-500/50"
                />
              </div>
            </div>

            {/* Filters Row */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-wrap">
                {/* Category Filter */}
                <div className="relative">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="bg-white/5 backdrop-blur-xl border border-white/10 hover:border-blue-500/30 text-white px-4 py-2 pr-10 rounded-xl text-sm font-medium transition-all appearance-none cursor-pointer"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat} className="bg-zinc-900">{cat}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" size={16} />
                </div>

                {/* Price Range Filter */}
                <div className="relative">
                  <select
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="bg-white/5 backdrop-blur-xl border border-white/10 hover:border-blue-500/30 text-white px-4 py-2 pr-10 rounded-xl text-sm font-medium transition-all appearance-none cursor-pointer"
                  >
                    <option value="all" className="bg-zinc-900">All Prices</option>
                    <option value="under25k" className="bg-zinc-900">Under ₹25,000</option>
                    <option value="25k-50k" className="bg-zinc-900">₹25,000 - ₹50,000</option>
                    <option value="50k-100k" className="bg-zinc-900">₹50,000 - ₹1,00,000</option>
                    <option value="above100k" className="bg-zinc-900">Above ₹1,00,000</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" size={16} />
                </div>

                {/* Sort */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-white/5 backdrop-blur-xl border border-white/10 hover:border-blue-500/30 text-white px-4 py-2 pr-10 rounded-xl text-sm font-medium transition-all appearance-none cursor-pointer"
                  >
                    <option value="featured" className="bg-zinc-900">Featured</option>
                    <option value="price-low" className="bg-zinc-900">Price: Low to High</option>
                    <option value="price-high" className="bg-zinc-900">Price: High to Low</option>
                    <option value="rating" className="bg-zinc-900">Highest Rated</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" size={16} />
                </div>
              </div>

              {/* View Toggle */}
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
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-zinc-400 text-lg">No products found matching your criteria</p>
            </div>
          ) : (
            <div className={viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "flex flex-col gap-4"}>
              {filteredProducts.map((product, idx) => (
                <div
                  key={product.id}
                  className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 hover:scale-[1.02] transition-all duration-300 relative"
                  style={{ animationDelay: `${idx * 0.05}s` }}
                >
                  {/* Tag */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-gradient-to-r from-violet-500/20 to-blue-500/10 border border-violet-500/20 text-violet-400 text-[10px] font-bold uppercase px-3 py-1 rounded-full backdrop-blur-xl">
                      {product.tag}
                    </span>
                  </div>

                  {/* Wishlist Button */}
                  <button
                    onClick={() => {
                      addToWishlist({
                        id: product.id,
                        name: product.name,
                        price: product.price.toString(),
                        image: product.image,
                      });
                      toast.success("Added to wishlist ❤️");
                    }}
                    className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all"
                  >
                    <Heart size={18} className="text-white" />
                  </button>

                  {/* Image */}
                  <div 
                    className="relative w-full h-64 bg-white/5 overflow-hidden cursor-pointer"
                    onClick={() => setSelectedProduct(product)}
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain p-6 group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">{product.category}</div>
                    <h2 
                      className="font-semibold text-lg text-white mb-2 group-hover:text-blue-400 transition-colors cursor-pointer"
                      onClick={() => setSelectedProduct(product)}
                    >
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
                      ₹{product.price.toLocaleString('en-IN')}
                    </p>

                    {/* Actions */}
                    <div className="flex gap-3">
                      {isInCart(product.id) ? (
                        <button
                          onClick={() => {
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
                          onClick={() => {
                            addToCart({
                              id: product.id,
                              name: product.name,
                              price: product.price.toString(),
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
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Newsletter Section */}
        <div className="relative z-10 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
            <div className="bg-gradient-to-r from-blue-500/10 via-violet-500/10 to-blue-500/10 backdrop-blur-xl rounded-3xl border border-white/10 p-12 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_70%)]" />
              <div className="relative z-10">
                <h3 className="font-display text-3xl font-bold text-white mb-4">
                  Stay Updated with Latest Deals
                </h3>
                <p className="text-zinc-400 mb-8 max-w-2xl mx-auto">
                  Subscribe to our newsletter and get exclusive offers, new product launches, and tech news delivered to your inbox.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={subscribeEmail}
                    onChange={(e) => setSubscribeEmail(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
                    className="flex-1 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl px-6 py-4 text-white placeholder:text-zinc-500 focus:outline-none focus:border-blue-500/50"
                  />
                  <button 
                    onClick={handleSubscribe}
                    className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold px-8 py-4 rounded-xl transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50"
                  >
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="relative z-10 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <p className="font-display text-4xl font-bold text-white mb-2">50K+</p>
                <p className="text-zinc-400">Happy Customers</p>
              </div>
              <div className="text-center">
                <p className="font-display text-4xl font-bold text-white mb-2">1000+</p>
                <p className="text-zinc-400">Products</p>
              </div>
              <div className="text-center">
                <p className="font-display text-4xl font-bold text-white mb-2">4.8★</p>
                <p className="text-zinc-400">Average Rating</p>
              </div>
              <div className="text-center">
                <p className="font-display text-4xl font-bold text-white mb-2">24/7</p>
                <p className="text-zinc-400">Support Available</p>
              </div>
            </div>
          </div>
        </div>

        {/* Product Detail Modal */}
        {selectedProduct && (
          <div 
            className="fixed inset-0 bg-zinc-950/90 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-in fade-in duration-300"
            onClick={() => setSelectedProduct(null)}
          >
            <div 
              className="bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 rounded-3xl border border-white/10 max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-300"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all z-10"
              >
                <X size={20} className="text-white" />
              </button>

              <div className="grid md:grid-cols-2 gap-8 p-6 md:p-8">
                {/* Left - Image */}
                <div className="relative">
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-gradient-to-r from-violet-500/20 to-blue-500/10 border border-violet-500/20 text-violet-400 text-xs font-bold uppercase px-4 py-2 rounded-full backdrop-blur-xl">
                      {selectedProduct.tag}
                    </span>
                  </div>
                  <div className="relative w-full h-96 bg-white/5 rounded-2xl overflow-hidden border border-white/10">
                    <Image
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      fill
                      className="object-contain p-8"
                    />
                  </div>
                </div>

                {/* Right - Details */}
                <div className="flex flex-col">
                  <div className="text-xs text-zinc-500 uppercase tracking-wider mb-3">{selectedProduct.category}</div>
                  
                  <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
                    {selectedProduct.name}
                  </h1>

                  {/* Rating */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex items-center gap-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl px-4 py-2">
                      <Star size={18} className="text-amber-400 fill-amber-400" />
                      <span className="text-lg font-semibold text-white">{selectedProduct.rating}</span>
                    </div>
                    <span className="text-sm text-zinc-400">({selectedProduct.reviews.toLocaleString()} reviews)</span>
                  </div>

                  {/* Price */}
                  <div className="mb-6">
                    <p className="font-display text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-blue-200 to-blue-400 bg-clip-text text-transparent mb-2">
                      ₹{selectedProduct.price.toLocaleString('en-IN')}
                    </p>
                    <p className="text-sm text-green-400 flex items-center gap-2">
                      <CheckCircle2 size={16} />
                      In Stock - Free Shipping
                    </p>
                  </div>

                  {/* Description */}
                  <div className="mb-6 pb-6 border-b border-white/10">
                    <h3 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">Description</h3>
                    <p className="text-zinc-400 leading-relaxed">
                      Experience cutting-edge technology with the {selectedProduct.name}. Featuring premium build quality, 
                      advanced features, and exceptional performance. Perfect for professionals and enthusiasts alike.
                    </p>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">Key Features</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex items-center gap-2 text-sm text-zinc-400">
                        <CheckCircle2 size={16} className="text-green-400" />
                        Premium Quality
                      </div>
                      <div className="flex items-center gap-2 text-sm text-zinc-400">
                        <CheckCircle2 size={16} className="text-green-400" />
                        1 Year Warranty
                      </div>
                      <div className="flex items-center gap-2 text-sm text-zinc-400">
                        <CheckCircle2 size={16} className="text-green-400" />
                        Fast Delivery
                      </div>
                      <div className="flex items-center gap-2 text-sm text-zinc-400">
                        <CheckCircle2 size={16} className="text-green-400" />
                        24/7 Support
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-3 mt-auto">
                    <div className="flex gap-3">
                      {isInCart(selectedProduct.id) ? (
                        <button
                          onClick={() => {
                            removeFromCart(selectedProduct.id);
                            toast.success("Product removed from cart 🗑️");
                          }}
                          className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold px-6 py-4 rounded-xl text-sm transition-all shadow-lg shadow-red-500/30 hover:shadow-red-500/50 hover:scale-105 flex items-center justify-center gap-2"
                        >
                          <ShoppingCart size={18} />
                          Remove from Cart
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            addToCart({
                              id: selectedProduct.id,
                              name: selectedProduct.name,
                              price: selectedProduct.price.toString(),
                              image: selectedProduct.image,
                            });
                            toast.success("Added to cart! 🛒");
                          }}
                          className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold px-6 py-4 rounded-xl text-sm transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105 flex items-center justify-center gap-2"
                        >
                          <ShoppingCart size={18} />
                          Add to Cart
                        </button>
                      )}
                      <button
                        onClick={() => {
                          addToWishlist({
                            id: selectedProduct.id,
                            name: selectedProduct.name,
                            price: selectedProduct.price.toString(),
                            image: selectedProduct.image,
                          });
                          toast.success("Added to wishlist! ❤️");
                        }}
                        className="px-6 py-4 bg-white/5 backdrop-blur-xl border border-white/10 hover:border-red-500/30 hover:bg-red-500/10 text-white rounded-xl transition-all hover:scale-105"
                      >
                        <Heart size={18} />
                      </button>
                    </div>
                    <button
                      onClick={() => {
                        handleBuyNow(selectedProduct);
                        setSelectedProduct(null);
                      }}
                      className="w-full font-semibold px-6 py-4 rounded-xl text-sm transition-all shadow-lg flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-green-500/30 hover:shadow-green-500/50 hover:scale-105"
                    >
                      <Package size={18} />
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
