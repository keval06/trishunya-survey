"use client";
import Link from "next/link";
import { HardHat, MapPin, Phone, Mail, ArrowRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f172a] text-slate-300 pt-20 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 pb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* 1. BRAND & ABOUT */}
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-2 font-black text-white text-2xl tracking-tighter">
            <HardHat className="text-orange-500" fill="currentColor" />
            TRISHUNYA
          </Link>
          <p className="text-slate-400 text-sm leading-relaxed pr-4">
            Delivering sub-centimeter accuracy for India's most ambitious infrastructure projects through modern surveying technology.
          </p>
          <div className="flex gap-4 pt-2">
            {/* Social Icons Placeholders */}
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-colors">
              <span className="font-bold text-xs">IN</span>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-colors">
              <span className="font-bold text-xs">FB</span>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-colors">
              <span className="font-bold text-xs">X</span>
            </a>
          </div>
        </div>

        {/* 2. QUICK LINKS */}
        <div>
          <h4 className="text-white font-bold text-lg mb-6">Company</h4>
          <ul className="space-y-3">
            <li><Link href="/about" className="hover:text-orange-500 transition-colors text-sm">About Us</Link></li>
            <li><Link href="/projects" className="hover:text-orange-500 transition-colors text-sm">Portfolio & Case Studies</Link></li>
            <li><Link href="/services" className="hover:text-orange-500 transition-colors text-sm">Technology & Equipment</Link></li>
            <li><Link href="/careers" className="hover:text-orange-500 transition-colors text-sm">Careers / Join the Crew</Link></li>
          </ul>
        </div>

        {/* 3. CORE SERVICES */}
        <div>
          <h4 className="text-white font-bold text-lg mb-6">Expertise</h4>
          <ul className="space-y-3">
            <li><Link href="/services" className="hover:text-orange-500 transition-colors text-sm">Topographic Mapping</Link></li>
            <li><Link href="/services" className="hover:text-orange-500 transition-colors text-sm">Land & Boundary Survey</Link></li>
            <li><Link href="/services" className="hover:text-orange-500 transition-colors text-sm">Drone & LiDAR Survey</Link></li>
            <li><Link href="/services" className="hover:text-orange-500 transition-colors text-sm">Construction Staking</Link></li>
          </ul>
        </div>

        {/* 4. CONTACT WIDGET */}
        <div>
          <h4 className="text-white font-bold text-lg mb-6">Dispatch & Contact</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-sm">
              <MapPin className="text-orange-500 shrink-0" size={18} />
              <span>Sarkhej-Gandhinagar Hwy,<br />Ahmedabad, Gujarat 380054</span>
            </li>
            <li className="flex items-center gap-3 text-sm">
              <Phone className="text-orange-500 shrink-0" size={18} />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-3 text-sm">
              <Mail className="text-orange-500 shrink-0" size={18} />
              <span>tenders@trishunyasurvey.com</span>
            </li>
          </ul>
          <Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-orange-500 hover:text-white transition-colors group">
            Request an Estimate <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </div>

      {/* COPYRIGHT BAR */}
      <div className="border-t border-slate-800 bg-[#0a101d]">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {currentYear} Trishunya Survey. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}