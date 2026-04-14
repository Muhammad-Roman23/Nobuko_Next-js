'use client';

import React, { useState } from 'react';
import { ChevronDown, Menu, X, MessageCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [carsOpen, setCarsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <>
      {/* Navbar */}
      <nav className="bg-black text-white sticky top-0 z-50 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border-2 border-red-600 rounded-full flex items-center justify-center">
                <span className="text-red-600 font-black text-3xl tracking-tighter">NJ</span>
              </div>
              <div>
                <div className="font-bold text-xl tracking-tight">NOBUKO JAPAN</div>
                <div className="text-[10px] text-gray-400 -mt-1">AUTOMOTIVE WORLD</div>
              </div>
            </div>


            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-8 text-sm font-medium">
              <Link href="/" className="hover:text-red-500 transition-colors">Home</Link>
              <Link href="/about" className="hover:text-red-500 transition-colors">About Us</Link>

              {/* Cars Dropdown */}
              <div className="relative group">
                <button 
                  onClick={() => setCarsOpen(!carsOpen)}
                  className="flex items-center gap-1 hover:text-red-500 transition-colors"
                >
                  Cars 
                  <ChevronDown className={`w-4 h-4 transition-transform ${carsOpen ? 'rotate-180' : ''}`} />
                </button>

                {carsOpen && (
                  <div className="absolute top-full left-0 mt-3 w-56 bg-zinc-900 rounded-xl border border-gray-800 py-4 shadow-2xl">
                    <Link href="#" className="block px-6 py-3 hover:bg-zinc-800">New Arrivals</Link>
                    <Link href="#" className="block px-6 py-3 hover:bg-zinc-800">Used Japanese Cars</Link>
                    <Link href="#" className="block px-6 py-3 hover:bg-zinc-800">Luxury Cars</Link>
                    <Link href="#" className="block px-6 py-3 hover:bg-zinc-800">Auction Cars</Link>
                  </div>
                )}
              </div>

              <Link href="#" className="hover:text-red-500 transition-colors">Testimonials</Link>

              {/* Services Dropdown */}
              <div className="relative group">
                <button 
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className="flex items-center gap-1 hover:text-red-500 transition-colors"
                >
                  Services 
                  <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                </button>

                {servicesOpen && (
                  <div className="absolute top-full left-0 mt-3 w-56 bg-zinc-900 rounded-xl border border-gray-800 py-4 shadow-2xl">
                    <Link href="#" className="block px-6 py-3 hover:bg-zinc-800">Car Export</Link>
                    <Link href="#" className="block px-6 py-3 hover:bg-zinc-800">Shipping & Logistics</Link>
                    <Link href="#" className="block px-6 py-3 hover:bg-zinc-800">Inspection Service</Link>
                    <Link href="#" className="block px-6 py-3 hover:bg-zinc-800">Registration Assistance</Link>
                  </div>
                )}
              </div>

              <Link href="#" className="hover:text-red-500 transition-colors">Contact Us</Link>
              <Link href="#" className="hover:text-red-500 transition-colors">Blogs</Link>
            </div>

            {/* Right Side Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <button className="px-6 py-2.5 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition">
                Request Link Car
              </button>
              <button className="w-11 h-11 bg-white rounded-lg flex items-center justify-center">
                <Image src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" width={24} height={24} />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden text-white"
            >
              {isMobileOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileOpen && (
          <div className="lg:hidden bg-black border-t border-gray-800">
            <div className="px-6 py-8 space-y-6 text-lg">
              <Link href="#" className="block">Home</Link>
              <Link href="#" className="block">About Us</Link>
              <div>
                <button onClick={() => setCarsOpen(!carsOpen)} className="flex items-center justify-between w-full">
                  Cars <ChevronDown className={`transition ${carsOpen ? 'rotate-180' : ''}`} />
                </button>
                {carsOpen && <div className="pl-6 mt-4 space-y-4 text-base">
                  <Link href="#" className="block">New Arrivals</Link>
                  <Link href="#" className="block">Used Japanese Cars</Link>
                </div>}
              </div>
              <Link href="#" className="block">Testimonials</Link>
              <div>
                <button onClick={() => setServicesOpen(!servicesOpen)} className="flex items-center justify-between w-full">
                  Services <ChevronDown className={`transition ${servicesOpen ? 'rotate-180' : ''}`} />
                </button>
                {servicesOpen && <div className="pl-6 mt-4 space-y-4 text-base">
                  <Link href="#" className="block">Car Export</Link>
                  <Link href="#" className="block">Shipping</Link>
                </div>}
              </div>
              <Link href="#" className="block">Contact Us</Link>
              <Link href="#" className="block">Blogs</Link>

              <button className="w-full bg-white text-black py-4 rounded-xl font-semibold mt-4">
                Request Link Car
              </button>
            </div>
          </div>
        )}
      </nav>

     
    </>
  );
};

