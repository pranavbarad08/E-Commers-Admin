"use client";

import Link from "next/link";
import { ShoppingBag, Laptop, Music, Watch, Camera, Gamepad, ArrowRight, Sparkles, TrendingUp, Star, Zap } from "lucide-react";
import Navbar from "@/components/dashboard/Navbar";

const collections = [
  {
    id: 1,
    title: "Smartphones",
    subtitle: "Latest flagships & mid-range picks",
    count: 124,
    tag: "Trending",
    gradient: "from-blue-500 to-blue-600",
    lightBg: "from-blue-500/10 to-blue-600/5",
    textColor: "text-blue-400",
    borderColor: "border-blue-500/20",
    icon: ShoppingBag,
    href: "/collections/smartphones",
  },
  {
    id: 2,
    title: "Laptops & PCs",
    subtitle: "Powerhouse machines for work & play",
    count: 89,
    tag: "Bestseller",
    gradient: "from-violet-500 to-purple-600",
    lightBg: "from-violet-500/10 to-purple-600/5",
    textColor: "text-violet-400",
    borderColor: "border-violet-500/20",
    icon: Laptop,
    href: "/collections/laptops-pcs",
  },
  {
    id: 3,
    title: "Audio & Sound",
    subtitle: "Headphones, earbuds & speakers",
    count: 76,
    tag: "New Arrivals",
    gradient: "from-rose-500 to-pink-600",
    lightBg: "from-rose-500/10 to-pink-600/5",
    textColor: "text-rose-400",
    borderColor: "border-rose-500/20",
    icon: Music,
    href: "/collections/audio-sound",
  },
  {
    id: 4,
    title: "Smart Watches",
    subtitle: "Fitness trackers & smartwatches",
    count: 42,
    tag: "Popular",
    gradient: "from-emerald-500 to-teal-600",
    lightBg: "from-emerald-500/10 to-teal-600/5",
    textColor: "text-emerald-400",
    borderColor: "border-emerald-500/20",
    icon: Watch,
    href: "/collections/smartwatches",
  },
  {
    id: 5,
    title: "Cameras",
    subtitle: "DSLRs, mirrorless & action cams",
    count: 55,
    tag: "Featured",
    gradient: "from-amber-500 to-yellow-600",
    lightBg: "from-amber-500/10 to-yellow-600/5",
    textColor: "text-amber-400",
    borderColor: "border-amber-500/20",
    icon: Camera,
    href: "/collections/cameras",
  },
  {
    id: 6,
    title: "Gaming",
    subtitle: "Consoles, controllers & accessories",
    count: 98,
    tag: "Hot",
    gradient: "from-fuchsia-500 to-pink-600",
    lightBg: "from-fuchsia-500/10 to-pink-600/5",
    textColor: "text-fuchsia-400",
    borderColor: "border-fuchsia-500/20",
    icon: Gamepad,
    href: "/collections/gaming",
  },
];

export default function CollectionsPage() {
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
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-blue-600/5 to-transparent rounded-full blur-3xl" />

        <Navbar />

        {/* ── Hero Section ── */}
        <section className="relative z-10 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              
              {/* Left Content */}
              <div>
                <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-xl border border-blue-500/20 text-blue-400 text-xs font-semibold px-4 py-2 rounded-full mb-6">
                  <Sparkles size={14} className="animate-pulse" />
                  Premium Collections
                </div>

                <h1 className="font-display text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
                  Discover Our
                  <br />
                  <span className="bg-gradient-to-r from-blue-400 via-blue-200 to-blue-400 bg-clip-text text-transparent">
                    Luxury Collections
                  </span>
                </h1>

                <p className="text-lg text-zinc-400 leading-relaxed max-w-xl mb-8">
                  Explore curated premium electronics across 6 exclusive categories — from flagship smartphones to professional cameras.
                </p>

                <div className="flex flex-wrap gap-4">
                  <button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold px-8 py-4 rounded-xl transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105">
                    Explore Now
                  </button>
                  <button className="bg-white/5 backdrop-blur-xl border border-white/10 hover:border-blue-500/30 text-white font-semibold px-8 py-4 rounded-xl transition-all hover:bg-white/10">
                    View Deals
                  </button>
                </div>
              </div>

              {/* Right Stats */}
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: "6", label: "Premium Categories", icon: Star, color: "from-blue-500/20 to-blue-600/10", iconColor: "text-blue-400", borderColor: "border-blue-500/20" },
                  { value: "794", label: "Luxury Products", icon: Sparkles, color: "from-violet-500/20 to-purple-600/10", iconColor: "text-violet-400", borderColor: "border-violet-500/20" },
                  { value: "48h", label: "Express Delivery", icon: Zap, color: "from-emerald-500/20 to-teal-600/10", iconColor: "text-emerald-400", borderColor: "border-emerald-500/20" },
                  { value: "24/7", label: "Elite Support", icon: TrendingUp, color: "from-amber-500/20 to-yellow-600/10", iconColor: "text-amber-400", borderColor: "border-amber-500/20" },
                ].map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.label} className={`bg-white/5 backdrop-blur-xl rounded-2xl p-6 border ${stat.borderColor} hover:scale-105 transition-all duration-300 group`}>
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} border ${stat.borderColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <Icon className={stat.iconColor} size={20} strokeWidth={2} />
                      </div>
                      <p className="font-display text-4xl font-bold text-white mb-1">{stat.value}</p>
                      <p className="text-xs text-zinc-400 uppercase tracking-wider">{stat.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ── Collections Grid ── */}
        <main className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
          
          <div className="flex items-center justify-between mb-12">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-400/70 mb-2 flex items-center gap-2">
                <span className="w-8 h-[2px] bg-gradient-to-r from-blue-400 to-blue-600" />
                Browse
              </p>
              <h2 className="font-display text-4xl font-bold text-white">All Categories</h2>
            </div>
            <div className="text-right">
              <p className="text-sm text-zinc-500">Total Products</p>
              <p className="font-display text-3xl font-bold text-white">794</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className="group relative bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 flex flex-col gap-6 hover:scale-[1.02] hover:border-white/20 transition-all duration-300 overflow-hidden"
                >
                  {/* Gradient Background Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.lightBg} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-2xl" />

                  {/* Icon + Tag */}
                  <div className="flex items-start justify-between relative z-10">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.lightBg} border ${item.borderColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={item.textColor} size={24} strokeWidth={2} />
                    </div>
                    <span className={`text-[10px] font-bold tracking-wider uppercase px-3 py-1.5 rounded-full bg-gradient-to-br ${item.lightBg} ${item.textColor} border ${item.borderColor}`}>
                      {item.tag}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <div className="flex-1 relative z-10">
                    <h3 className="font-display text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-200">
                      {item.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{item.subtitle}</p>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between relative z-10">
                    <div>
                      <span className="font-display text-3xl font-bold text-white">{item.count}</span>
                      <span className="text-sm text-zinc-500 ml-2">products</span>
                    </div>
                    <div className={`w-10 h-10 flex items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} text-white shadow-lg group-hover:scale-110 transition-transform duration-200`}>
                      <ArrowRight size={18} strokeWidth={2.5} />
                    </div>
                  </div>

                  {/* Bottom Accent Bar */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 overflow-hidden rounded-b-3xl">
                    <div className={`h-full w-0 group-hover:w-full bg-gradient-to-r ${item.gradient} transition-all duration-500`} />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10" />
            <div className="relative z-10">
              <h3 className="font-display text-3xl font-bold text-white mb-4">
                Can't find what you're looking for?
              </h3>
              <p className="text-zinc-400 mb-8 max-w-2xl mx-auto">
                Our expert team is here to help you find the perfect product for your needs.
              </p>
              <button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold px-8 py-4 rounded-xl transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105">
                Contact Support
              </button>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}