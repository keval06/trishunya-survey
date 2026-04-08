"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [formState, setFormState] = useState("idle"); // idle, submitting, success

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState("submitting");
    
    // Simulate API call delay
    setTimeout(() => {
      setFormState("success");
      // Reset form after a few seconds
      setTimeout(() => setFormState("idle"), 5000);
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-slate-50 pt-24 pb-20">
      
      {/* 1. HEADER */}
      <section className="px-6 py-16 max-w-7xl mx-auto text-center">
        <motion.span 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="text-orange-600 font-bold uppercase tracking-widest text-sm mb-4 block"
        >
          Get in Touch
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-black text-[#0f172a] tracking-tight leading-tight"
        >
          Let's Plan Your <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
            Next Execution.
          </span>
        </motion.h1>
      </section>

      {/* 2. MAIN SPLIT LAYOUT */}
      <section className="px-6 max-w-7xl mx-auto">
        <div className="bg-white rounded-[2rem] shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden flex flex-col lg:flex-row">
          
          {/* LEFT SIDE: Contact Info */}
          <div className="lg:w-2/5 bg-[#0f172a] p-12 text-white relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-[-20%] right-[-20%] w-[300px] h-[300px] bg-orange-500 rounded-full blur-[120px] opacity-20" />
            
            <h3 className="text-3xl font-black mb-8 relative z-10">Direct Connect</h3>
            <p className="text-slate-300 mb-12 relative z-10">
              Need immediate assistance for an ongoing project? Call our field dispatch team directly.
            </p>

            <div className="space-y-8 relative z-10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="text-orange-500" />
                </div>
                <div>
                  <p className="text-sm text-slate-400 font-bold mb-1">Field Dispatch</p>
                  <p className="text-lg font-semibold">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="text-orange-500" />
                </div>
                <div>
                  <p className="text-sm text-slate-400 font-bold mb-1">Project Inquiries</p>
                  <p className="text-lg font-semibold">tenders@trishunyasurvey.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="text-orange-500" />
                </div>
                <div>
                  <p className="text-sm text-slate-400 font-bold mb-1">Headquarters</p>
                  <p className="text-lg font-semibold leading-relaxed">
                    Sarkhej-Gandhinagar Hwy,<br />
                    Ahmedabad, Gujarat 380054
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-8 border-t border-white/10">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                  <Clock className="text-orange-500" />
                </div>
                <div>
                  <p className="text-sm text-slate-400 font-bold mb-1">Operating Hours</p>
                  <p className="text-lg font-semibold">Mon - Sat: 8:00 AM - 7:00 PM</p>
                  <p className="text-sm text-orange-400 mt-1">24/7 support for active contracts</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: The Form */}
          <div className="lg:w-3/5 p-12 lg:p-16 relative">
            {formState === "success" ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-20"
              >
                <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 size={48} className="text-green-500" />
                </div>
                <h3 className="text-3xl font-black text-[#0f172a] mb-4">Inquiry Received!</h3>
                <p className="text-slate-600 text-lg">
                  Thank you for reaching out. Our engineering team is reviewing your requirements and will contact you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <motion.form 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                onSubmit={handleSubmit} className="space-y-6"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">First Name *</label>
                    <input required type="text" className="w-full bg-slate-50 p-4 rounded-xl border border-slate-200 outline-none focus:border-orange-500 focus:bg-white transition-colors" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Last Name *</label>
                    <input required type="text" className="w-full bg-slate-50 p-4 rounded-xl border border-slate-200 outline-none focus:border-orange-500 focus:bg-white transition-colors" placeholder="Doe" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number *</label>
                    <input required type="tel" className="w-full bg-slate-50 p-4 rounded-xl border border-slate-200 outline-none focus:border-orange-500 focus:bg-white transition-colors" placeholder="+91 00000 00000" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                    <input type="email" className="w-full bg-slate-50 p-4 rounded-xl border border-slate-200 outline-none focus:border-orange-500 focus:bg-white transition-colors" placeholder="john@company.com" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Primary Service Required *</label>
                  <select required className="w-full bg-slate-50 p-4 rounded-xl border border-slate-200 outline-none focus:border-orange-500 focus:bg-white transition-colors text-slate-700">
                    <option value="">Select a service...</option>
                    <option value="topo">Topographic & Contour Mapping</option>
                    <option value="land">Land & Boundary Survey</option>
                    <option value="drone">Drone / UAV Mapping</option>
                    <option value="construction">Construction Layout Staking</option>
                    <option value="other">Other / Consultation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Project Details & Location *</label>
                  <textarea required rows="5" className="w-full bg-slate-50 p-4 rounded-xl border border-slate-200 outline-none focus:border-orange-500 focus:bg-white transition-colors resize-none" placeholder="Please provide the site location, approximate area size, and your timeline..."></textarea>
                </div>

                <button 
                  disabled={formState === "submitting"}
                  className={`w-full py-5 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all ${
                    formState === "submitting" 
                      ? "bg-slate-200 text-slate-500 cursor-not-allowed" 
                      : "bg-orange-500 text-white hover:bg-[#0f172a] shadow-lg shadow-orange-500/20 hover:shadow-xl"
                  }`}
                >
                  {formState === "submitting" ? "Sending Details..." : "Request Quotation"}
                  {formState !== "submitting" && <Send size={20} />}
                </button>
              </motion.form>
            )}
          </div>
        </div>
      </section>

    </main>
  );
}