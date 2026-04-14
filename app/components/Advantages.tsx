'use client';

import React from 'react';
import { Truck, Users, Zap, Building2, Percent, Handshake } from 'lucide-react';

const advantages = [
  {
    icon: Truck,
    title: "Nationwide Car Sourcing",
    description: "We source cars from throughout the country, including auction cars, tenders, leasing companies, and rental agents. This gives you a wide range of used cars for sale, making it easier to find exactly what you're looking for at competitive rates.",
  },
  {
    icon: Users,
    title: "Experienced Buyers",
    description: "Our team of experienced buyers knows how to find the best Japanese cars. With years of experience, we understand the market, ensuring you get quality vehicles at the best used car price every time.",
  },
  {
    icon: Zap,
    title: "Advanced Auction Systems",
    description: "We use advanced auction systems to access auction cars from trusted cars. This gives us an edge in finding high-quality used cars quickly, helping us to secure the best deals for our customers.",
  },
  {
    icon: Building2,
    title: "Auction Terminal Advantage",
    description: "Our auction terminal advantage allows us to bid in real-time, ensuring we can secure the best prices. With direct access to top auctions, we find reliable vehicles like used Toyota and VW used cars efficiently.",
  },
  {
    icon: Percent,
    title: "Lowest Freight Rates",
    description: "We offer the lowest freight rates, so you get your vehicle without paying extra. Our shipping solutions are cost-effective, saving you money while providing a smooth and fast delivery process.",
  },
  {
    icon: Handshake,
    title: "Seamless Service Delivery",
    description: "From car sourcing to delivery, we provide a smooth service. We take care of everything, making the process simple for you. Our goal is to ensure you receive your car quickly and in excellent condition.",
  },
];

export const Advantages = () => {
  return (
    <section className="bg-[#0a0a0a] py-20 px-6 relative">
      {/* Feedback Button */}
      
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight">
            Advantages
          </h2>
        </div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group bg-zinc-900 border border-zinc-800 hover:border-red-600 rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-zinc-800 rounded-2xl flex items-center justify-center group-hover:bg-red-600/10 transition-colors">
                    <Icon className="w-8 h-8 text-white group-hover:text-red-500 transition-colors" />
                  </div>
                  <h3 className="text-xl font-semibold text-white leading-tight">
                    {item.title}
                  </h3>
                </div>

                <p className="text-zinc-400 leading-relaxed text-[15px]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* WhatsApp Button */}
    
    </section>
  );
};
