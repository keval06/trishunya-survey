'use client';
import React from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-blue-900 text-white overflow-hidden relative">
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-800 rounded-full -mr-48 -mt-48 opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-600 rounded-full -ml-32 -mb-32 opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-bold text-orange-400 uppercase tracking-widest">Contact Us</h2>
            <p className="mt-2 text-4xl font-extrabold sm:text-5xl">
              Ready to Start Your <br />
              <span className="text-orange-400">Next Project?</span>
            </p>
            <p className="mt-6 text-xl text-blue-100 max-w-lg">
              Get in touch with our team for a free consultation and estimate. We're here to help you build with precision.
            </p>

            <div className="mt-12 space-y-8">
              <div className="flex items-center gap-6">
                <div className="bg-blue-800 p-4 rounded-full">
                  <Phone className="text-orange-400" />
                </div>
                <div>
                  <p className="text-sm text-blue-300">Call Us</p>
                  <p className="text-xl font-bold">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="bg-blue-800 p-4 rounded-full">
                  <Mail className="text-orange-400" />
                </div>
                <div>
                  <p className="text-sm text-blue-300">Email Us</p>
                  <p className="text-xl font-bold">info@trishunya.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="bg-blue-800 p-4 rounded-full">
                  <MapPin className="text-orange-400" />
                </div>
                <div>
                  <p className="text-sm text-blue-300">Visit Us</p>
                  <p className="text-xl font-bold">123 Survey Tower, Civil Lines, India</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-blue-900 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-blue-900 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition-all"
                    placeholder="+91 ..."
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-blue-900 mb-2">Service Required</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition-all">
                  <option>Land Survey</option>
                  <option>Topographic Survey</option>
                  <option>Construction Layout</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-blue-900 mb-2">Message</label>
                <textarea 
                  rows="4" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition-all"
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>
              <button className="w-full bg-orange-600 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-orange-700 transition-all shadow-lg shadow-orange-600/20">
                Send Inquiry <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
