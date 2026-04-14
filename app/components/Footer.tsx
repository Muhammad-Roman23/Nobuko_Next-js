import React from 'react';
import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-10 relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Left Column - Logo & Description */}
        <div className="md:col-span-5">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 border-2 border-red-600 rounded-full flex items-center justify-center">
              <span className="text-red-600 font-black text-4xl tracking-tighter">NJ</span>
            </div>
            <div>
              <div className="font-bold text-2xl tracking-tight">NOBUKO JAPAN</div>
              <div className="text-xs text-gray-400 -mt-1">AUTOMOTIVE WORLD</div>
            </div>
          </div>

          <h3 className="text-2xl font-semibold leading-tight mb-4">
            NOBUKO JAPAN High Quality<br />Used Car Supplier
          </h3>

          <p className="text-gray-400 text-[15px] leading-relaxed mb-6">
            Import Japanese Vehicles, Auction Cars, Japanese Used Cars for sale
          </p>

          <div className="text-gray-300 text-sm leading-relaxed max-w-md">
            This company has become Link leading Japanese MPV specialist and Link top choice for those looking to import Japanese cars. Renowned for offering high quality Used Japanese cars for sale, we specialise in JDM Imports and cater to clients interested in German cars from Japan. Our expertise in the industry ensures Link Quality selection of Japanese used cars for United Kingdom, Cyprus and Ireland. 
            <span className="text-red-500 hover:underline cursor-pointer ml-1">Read more</span>
          </div>
        </div>

        {/* By Maker */}
        <div className="md:col-span-2">
          <h4 className="text-red-500 font-medium mb-5 text-lg">By Maker</h4>
          <ul className="space-y-3 text-gray-300 text-[15px]">
            {['AUDI', 'BMW', 'HONDA', 'MAZDA', 'MERCEDES', 'NISSAN', 'TOYOTA', 'VOLKSWAGEN', 'VOLVO'].map((maker) => (
              <li key={maker}>
                <Link href="#" className="hover:text-white transition">{maker}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* By Type */}
        <div className="md:col-span-2">
          <h4 className="text-red-500 font-medium mb-5 text-lg">By Type</h4>
          <ul className="space-y-3 text-gray-300 text-[15px]">
            {['COUPE', 'HATCHBACK', 'MPV', 'SEDAN', 'STATION WAGON', 'SUV'].map((type) => (
              <li key={type}>
                <Link href="#" className="hover:text-white transition">{type}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* By Country */}
        <div className="md:col-span-2">
          <h4 className="text-red-500 font-medium mb-5 text-lg">By Country</h4>
          <ul className="space-y-3 text-gray-300 text-[15px]">
            {['Cyprus', 'Ireland', 'Japan', 'United Kingdom', 'Pakistan'].map((country) => (
              <li key={country}>
                <Link href="#" className="hover:text-white transition">{country}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Details */}
        <div className="md:col-span-3">
          <h4 className="text-red-500 font-medium mb-5 text-lg">CONTACT DETAILS</h4>
          
          <div className="space-y-6 text-sm">
            <div>
              <p className="text-gray-400 mb-1">Address:</p>
              <p className="text-gray-300 leading-tight">
                3rd floor, Stanford Annex<br />
                Building, 1-4-1-4 Tomigaya<br />
                1-chome, Shibuya-ku,<br />
                Tokyo, Tokyo 151-0063
              </p>
            </div>

            <div>
              <p className="text-gray-400 mb-1">Phone:</p>
              <p className="text-gray-300">+81 50-5050-8435</p>
            </div>

            <div>
              <p className="text-gray-400 mb-1">Email:</p>
              <p className="text-gray-300">info@nobukojapan.com</p>
            </div>
          </div>
          <div>


          {/* Follow Us */}
          <div className="mt-10">
            <p className="text-gray-400 mb-4">Follow Us</p>
            <div className="flex gap-5">
              {/* Facebook */}
              <Link href="#" className="text-gray-400 hover:text-white transition" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </Link>

              {/* YouTube */}
              <Link href="#" className="text-gray-400 hover:text-white transition" aria-label="YouTube">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 7a2 2 0 0 0-1.41-1.41C19.5 5 12 5 12 5s-7.5 0-9.59.59A2 2 0 0 0 1 7a20 20 0 0 0 0 10 2 2 0 0 0 1.41 1.41C4.5 19 12 19 12 19s7.5 0 9.59-.59A2 2 0 0 0 23 17a20 20 0 0 0 0-10zM10 15V9l6 3z"/>
                </svg>
              </Link>

              {/* Instagram */}
              <Link href="#" className="text-gray-400 hover:text-white transition" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.849.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z"/>
                </svg>
              </Link>

              {/* LinkedIn */}
              <Link href="#" className="text-gray-400 hover:text-white transition" aria-label="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </Link>
            </div>
          </div>

          {/* Trustpilot */}
          <div className="mt-10">
            <div className="bg-zinc-900 rounded-xl p-4 inline-flex items-center gap-3">
              <div className="w-9 h-9 bg-green-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-2xl">★</span>
              </div>
              <div>
                <p className="font-semibold text-white">Trustpilot</p>
                <p className="text-xs text-gray-400">Excellent Service</p>
              </div>
            </div>
          </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-zinc-800 mt-16 pt-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Nobuko Japan - All Rights Reserved | Privacy Policy | Terms & Conditions
        </div>
      </div>
    </footer>
  );
};