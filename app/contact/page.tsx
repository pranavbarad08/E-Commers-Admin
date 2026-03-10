"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, Clock, MessageSquare, CheckCircle2, Sparkles } from "lucide-react";
import Navbar from "@/components/dashboard/Navbar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast.success("Message sent successfully! We'll get back to you soon.");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    setIsSubmitting(false);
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
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-blue-600/5 to-transparent rounded-full blur-3xl" />

        <Navbar />

        {/* Hero Section */}
        <section className="relative z-10 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-xl border border-blue-500/20 text-blue-400 text-xs font-semibold px-4 py-2 rounded-full mb-6">
                <Sparkles size={14} className="animate-pulse" />
                Get In Touch
              </div>

              <h1 className="font-display text-5xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
                We'd Love to
                <br />
                <span className="bg-gradient-to-r from-blue-400 via-blue-200 to-blue-400 bg-clip-text text-transparent">
                  Hear From You
                </span>
              </h1>

              <p className="text-lg text-zinc-400 leading-relaxed">
                Have questions about our products or services? Our dedicated team is here to help you find the perfect solution.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <main className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Contact Info Cards */}
            <div className="lg:col-span-1 space-y-6">
              {[
                {
                  icon: Phone,
                  title: "Call Us",
                  info: "+91 (800) 123-4567",
                  subInfo: "Mon-Fri 9am-6pm IST",
                  gradient: "from-blue-500/20 to-blue-600/10",
                  iconColor: "text-blue-400",
                  borderColor: "border-blue-500/20",
                },
                {
                  icon: Mail,
                  title: "Email Us",
                  info: "support@electromart.com",
                  subInfo: "24/7 support available",
                  gradient: "from-violet-500/20 to-purple-600/10",
                  iconColor: "text-violet-400",
                  borderColor: "border-violet-500/20",
                },
                {
                  icon: MapPin,
                  title: "Visit Us",
                  info: "45 Innovation Road, Tarabai Park, Kolhapur, ",
                  subInfo: "Maharashtra, India 400001",
                  gradient: "from-emerald-500/20 to-teal-600/10",
                  iconColor: "text-emerald-400",
                  borderColor: "border-emerald-500/20",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`bg-white/5 backdrop-blur-xl rounded-2xl p-6 border ${item.borderColor} hover:scale-105 transition-all duration-300 group relative overflow-hidden`}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity`} />
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-2xl" />

                    <div className="relative z-10">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} border ${item.borderColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <Icon className={item.iconColor} size={20} strokeWidth={2} />
                      </div>
                      <h3 className="text-sm font-bold text-white mb-2 uppercase tracking-wider">{item.title}</h3>
                      <p className="text-base font-semibold text-white mb-1">{item.info}</p>
                      <p className="text-xs text-zinc-500">{item.subInfo}</p>
                    </div>
                  </div>
                );
              })}

              {/* Business Hours */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 border border-amber-500/20 flex items-center justify-center">
                    <Clock className="text-amber-400" size={20} strokeWidth={2} />
                  </div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Business Hours</h3>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Monday - Friday</span>
                    <span className="text-white font-semibold">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Saturday</span>
                    <span className="text-white font-semibold">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Sunday</span>
                    <span className="text-zinc-500">Closed</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 lg:p-10 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5" />
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-3xl" />

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 border border-blue-500/20 flex items-center justify-center">
                      <MessageSquare className="text-blue-400" size={20} strokeWidth={2} />
                    </div>
                    <div>
                      <h2 className="font-display text-2xl font-bold text-white">Send us a Message</h2>
                      <p className="text-sm text-zinc-400">We'll respond within 24 hours</p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-white mb-2">
                          Full Name <span className="text-red-400">*</span>
                        </label>
                        <Input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          required
                          className="bg-white/5 border-white/10 text-white placeholder:text-zinc-500 focus:border-blue-500/50"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-white mb-2">
                          Email Address <span className="text-red-400">*</span>
                        </label>
                        <Input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          required
                          className="bg-white/5 border-white/10 text-white placeholder:text-zinc-500 focus:border-blue-500/50"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-white mb-2">
                          Phone Number
                        </label>
                        <Input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className="bg-white/5 border-white/10 text-white placeholder:text-zinc-500 focus:border-blue-500/50"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-white mb-2">
                          Subject <span className="text-red-400">*</span>
                        </label>
                        <Input
                          type="text"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          placeholder="How can we help?"
                          required
                          className="bg-white/5 border-white/10 text-white placeholder:text-zinc-500 focus:border-blue-500/50"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">
                        Message <span className="text-red-400">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us more about your inquiry..."
                        required
                        rows={6}
                        className="w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-white placeholder:text-zinc-500 focus:border-blue-500/50 focus:ring-[3px] focus:ring-blue-500/20 outline-none transition-all resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-6 rounded-xl transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </div>
              </div>

              {/* Features */}
              <div className="grid sm:grid-cols-3 gap-4 mt-8">
                {[
                  { icon: CheckCircle2, text: "Quick Response", color: "text-emerald-400" },
                  { icon: CheckCircle2, text: "Expert Support", color: "text-blue-400" },
                  { icon: CheckCircle2, text: "24/7 Available", color: "text-violet-400" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.text} className="flex items-center gap-3 bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
                      <Icon className={item.color} size={18} strokeWidth={2} />
                      <span className="text-sm font-medium text-white">{item.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
