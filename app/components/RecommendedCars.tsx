'use client';

import React from 'react';
import Image from 'next/image';
import { MessageCircle } from 'lucide-react';

const recommendedCars = [
  {
    id: 1,
    name: "AUDI A3",
    specs: "87000km 1200CC TSI\nCOMFORT LINE BRU MOTION\nGrade",
    price: "¥4,200,000",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2070", // High quality white Audi A3
    isHighlighted: false,
  },
  {
    id: 2,
    name: "TOYOTA LAND CRUISER",
    specs: "87000km 1200CC TSI\nCOMFORT LINE BRU MOTION\nGrade",
    price: "¥9,500,000",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2070", // White Land Cruiser style
    isHighlighted: false,
  },
  {
    id: 3,
    name: "AUDI Q3",
    specs: "87000km 1200CC TSI\nCOMFORT LINE BRU MOTION\nGrade",
    price: "¥3,500,000",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2070",
    isHighlighted: true,
  },
  {
    id: 4,
    name: "VOLKSWAGEN GOLF",
    specs: "87000km 1200CC TSI\nCOMFORT LINE BRU MOTION\nGrade",
    price: "¥2,500,000",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2070",
    isHighlighted: false,
  },
];

export const RecommendedCars = () => {
  return (
    <section className="bg-[#0f0f0f] py-20 px-6 relative">
      {/* Feedback Button */}
  

      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight">
            Car For your
          </h2>
          <p className="text-4xl md:text-5xl font-light text-white/80 mt-2">
            Recommended
          </p>
        </div>

        {/* Cars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommendedCars.map((car) => (
            <div
              key={car.id}
              className={"group relative bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 transition-all duration-300 hover:-translate-y-2  hover:ring-2 ring-red-600 shadow-red-500/30 hover:bg-gradient to-b from-transparent to-red-600/10 " }
            >
              {/* Car Image */}
              <div className="relative h-56 bg-zinc-950 flex items-center justify-center p-6">
                 <Image
                  src={car.image}
                  alt={car.name}
                  width={400}
                  height={240}
                  className="object-contain transition-transform group-hover:scale-105 duration-500"
                  priority={car.isHighlighted}
                /> 
              </div>

              {/* Content */}
              <div className={`p-6 ${car.isHighlighted ? 'bg-gradient-to-b from-transparent to-red-600/10' : ''}`}>
                <div className="border-b border-dashed border-zinc-700 pb-4 mb-4">
                  <h3 className="text-xl font-semibold text-white tracking-wide">{car.name}</h3>
                </div>

                <div className="text-sm text-zinc-400 whitespace-pre-line leading-relaxed mb-6">
                  {car.specs}
                </div>

                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs text-zinc-500">Price</p>
                    <p className="text-2xl font-bold text-white tracking-tighter">
                      {car.price}
                    </p>
                  </div>

                  {car.isHighlighted && (
                    <div className="text-red-500 text-xs font-medium bg-red-500/10 px-4 py-1 rounded-full">
                      BEST DEAL
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* WhatsApp Floating Button */}
    
    </section>
  );
};

