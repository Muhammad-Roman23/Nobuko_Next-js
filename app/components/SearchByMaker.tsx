'use client';

import React from 'react';
import Image from 'next/image';
import logo1 from "@/app/images/logo1.png"
import logo2 from "@/app/images/logo2.png"
import logo3 from "@/app/images/logo3.png"
import logo4 from "@/app/images/logo4.png"
import logo5 from "@/app/images/logo5.png"
import logo6 from "@/app/images/logo6.png"
import logo7 from "@/app/images/logo7.png"
import logo8 from "@/app/images/logo8.png"
import logo9 from "@/app/images/logo9.png"

const carMakers = [
  { name: "Toyota", logo: logo1 },
  { name: "Nissan", logo: logo2},
  { name: "Honda", logo: logo3},
  { name: "Audi", logo: logo4 },
  { name: "BMW", logo: logo5 },
  { name: "Mercedes-Benz", logo: logo6 },
  { name: "Mercedes-Benz", logo: logo7 },
  { name: "Mercedes-Benz", logo: logo8 },
  { name: "Mercedes-Benz", logo: logo9 },
];

export const SearchByMaker = () => {
  return (
    <section className="bg-[#0a0a0a] py-20 px-6 relative">
      {/* Feedback Button */}
     
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight">
            Search by maker
          </h2>
        </div>

        {/* Makers Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {carMakers.map((maker, index) => (
            <div
              key={index}
              className="group bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-red-600 rounded-3xl p-10 flex items-center justify-center aspect-square transition-all duration-300 cursor-pointer"
            >
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src={maker.logo}
                  alt={maker.name}
                  width={180}
                  height={100}
                  className="object-contain transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

   
    </section>
  );
};

