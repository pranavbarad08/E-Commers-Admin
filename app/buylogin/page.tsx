"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, Lock, MapPin, Phone, ShoppingBag, Sparkles, Shield, Zap } from "lucide-react";
import Navbar from "@/components/dashboard/Navbar";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import useAuthStore from "@/store/authStore";

export default function BuyLoginPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [address, setAddress] = useState("");
  const [mobile, setMobile] = useState("");
  const [mobileError, setMobileError] = useState("");

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ""); // Remove non-digits
    
    if (value.length <= 10) {
      setMobile(value);
      
      if (value.length > 0 && value.length < 10) {
        setMobileError("Mobile number must be exactly 10 digits");
      } else {
        setMobileError("");
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate mobile number
    if (mobile.length !== 10) {
      setMobileError("Mobile number must be exactly 10 digits");
      toast.error("Please enter a valid 10-digit mobile number");
      return;
    }
    
    login(name, email, mobile, address);
    toast.success("Login successful! 🎉");
    router.push("/dashboard");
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

        {/* Main Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <Link 
            href="/collections" 
            className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-blue-400 transition-colors mb-8 group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to Shopping
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Side - Login Form */}
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 lg:p-12">
              <div className="mb-8">
                <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-xl border border-blue-500/20 text-blue-400 text-xs font-semibold px-4 py-2 rounded-full mb-4">
                  <ShoppingBag size={14} />
                  Secure Checkout
                </div>
                <h1 className="font-display text-4xl lg:text-5xl font-bold text-white mb-3">
                  Login to Buy
                </h1>
                <p className="text-zinc-400">
                  Enter your details to complete your purchase securely
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
                    <input
                      type="text"
                      placeholder="Pranav Barad"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 text-white placeholder-zinc-500 pl-12 pr-4 py-3.5 rounded-xl focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
                    <input
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 text-white placeholder-zinc-500 pl-12 pr-4 py-3.5 rounded-xl focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 text-white placeholder-zinc-500 pl-12 pr-4 py-3.5 rounded-xl focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Delivery Address
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-4 text-zinc-500" size={18} />
                    <textarea
                      placeholder="Enter your complete delivery address"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 text-white placeholder-zinc-500 pl-12 pr-4 py-3.5 rounded-xl focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
                      rows={3}
                      required
                    />
                  </div>
                </div>

                {/* Mobile */}
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Mobile Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
                    <input
                      type="tel"
                      placeholder="9876543210"
                      value={mobile}
                      onChange={handleMobileChange}
                      className={`w-full bg-white/5 border ${mobileError ? 'border-red-500/50' : 'border-white/10'} text-white placeholder-zinc-500 pl-12 pr-4 py-3.5 rounded-xl focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all`}
                      required
                      maxLength={10}
                      pattern="[0-9]{10}"
                    />
                  </div>
                  {mobileError && (
                    <p className="text-red-400 text-xs mt-1.5 ml-1">{mobileError}</p>
                  )}
                  <p className="text-zinc-500 text-xs mt-1.5 ml-1">Enter 10-digit mobile number</p>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-4 rounded-xl transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={18} />
                  Login & Complete Purchase
                </button>

                {/* Footer Links */}
                <div className="text-center pt-4">
                  <p className="text-sm text-zinc-400">
                    Don't have an account?{" "}
                    <Link href="/signup" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
                      Sign up
                    </Link>
                  </p>
                </div>
              </form>
            </div>

            {/* Right Side - Features */}
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-3xl font-bold text-white mb-4">
                  Why Shop With Us?
                </h2>
                <p className="text-zinc-400 mb-8">
                  Experience premium shopping with exclusive benefits and world-class service
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    icon: Shield,
                    title: "Secure Payments",
                    description: "Your payment information is encrypted and secure",
                    color: "from-blue-500/20 to-blue-600/10",
                    iconColor: "text-blue-400",
                    borderColor: "border-blue-500/20",
                  },
                  {
                    icon: Zap,
                    title: "Fast Delivery",
                    description: "Express delivery within 48 hours to your doorstep",
                    color: "from-emerald-500/20 to-teal-600/10",
                    iconColor: "text-emerald-400",
                    borderColor: "border-emerald-500/20",
                  },
                  {
                    icon: Sparkles,
                    title: "Premium Quality",
                    description: "100% authentic products from authorized dealers",
                    color: "from-purple-500/20 to-pink-600/10",
                    iconColor: "text-purple-400",
                    borderColor: "border-purple-500/20",
                  },
                ].map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div
                      key={feature.title}
                      className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 hover:scale-[1.02] transition-all duration-300 group"
                    >
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} border ${feature.borderColor} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                          <Icon className={feature.iconColor} size={20} strokeWidth={2} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg text-white mb-1">
                            {feature.title}
                          </h3>
                          <p className="text-sm text-zinc-400">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Trust Badge */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 text-center">
                <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Trusted by</p>
                <p className="font-display text-3xl font-bold text-white">50,000+</p>
                <p className="text-sm text-zinc-400 mt-1">Happy Customers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
