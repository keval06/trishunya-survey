'use client';
import React, { useState } from 'react';
import { Menu, X, HardHat } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2">
            <HardHat className="text-orange-600 w-8 h-8" />
            <span className="text-2xl font-bold tracking-tighter text-blue-900">
              TRISHUNYA <span className="text-orange-600">SURVEY</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">Home</Link>
            <Link href="#services" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">Services</Link>
            <Link href="#projects" className="text-gray-700 hover:text-orange-600 font-medium transition-colors">Projects</Link>
            <Link href="#contact" className="bg-blue-900 text-white px-6 py-2 rounded-full hover:bg-blue-800 transition-all">
              Get Quote
            </Link>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 p-4 space-y-4">
          <Link href="/" className="block text-gray-700 font-medium">Home</Link>
          <Link href="#services" className="block text-gray-700 font-medium">Services</Link>
          <Link href="#projects" className="block text-gray-700 font-medium">Projects</Link>
          <Link href="#contact" className="block bg-blue-900 text-white px-6 py-2 rounded-full text-center">
            Get Quote
          </Link>
        </div>
      )}
    </nav>
  );
}
