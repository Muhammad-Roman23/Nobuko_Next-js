'use client';

import React from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';



const auctionCars = [
  {
    id: 1,
    name: "Nissan Skyline GT-R R34",
    image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24", // Blue R34 style
    price: "¥12,500,000",
    year: "1999",
  },
  {
    id: 2,
    name: "Toyota Supra MK4",
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888",
    price: "¥9,800,000",
    year: "1998",
  },
  {
    id: 3,
    name: "Mazda RX-7 FD",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d",
    price: "¥7,200,000",
    year: "1995",
  },
  {
    id: 4,
    name: "Honda NSX",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6",
    price: "¥11,900,000",
    year: "2005",
  },
];

export const AuctionCars = () => {
  return (
    <section className="bg-[#0a0a0a] py-20 px-6 relative overflow-hidden">
      {/* Background Pagoda Images (Left & Right) */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/3 h-full">
          <Image
            src="https://images.unsplash.com/photo-1542051841857-5f90071e7989"
            alt="Pagoda"
            fill
            className="object-cover"
          />
        </div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-full">
          <Image
            src="https://images.unsplash.com/photo-1542051841857-5f90071e7989"
            alt="Pagoda"
            fill
            className="object-cover scale-x-[-1]"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight">
            Auction Cars
          </h2>
        </div>

        {/* Swiper Slider */}
        <div className="relative">
          <Swiper
            modules={[Autoplay, Navigation]}
            spaceBetween={40}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            loop={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            navigation={{
              prevEl: '.auction-prev',
              nextEl: '.auction-next',
            }}
            className="auction-swiper"
          >
            {auctionCars.map((car) => (
              <SwiperSlide key={car.id}>
                <div className="group relative bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-red-600 transition-all duration-300">
                  <div className="relative h-80 flex items-center justify-center bg-black">
                    <Image
                      src={car.image}
                      alt={car.name}
                      width={600}
                      height={400}
                      className="object-contain group-hover:scale-105 transition-transform duration-700"
                    />
                    
                    {/* Year Badge */}
                    <div className="absolute top-6 right-6 bg-black/80 text-white text-sm px-4 py-1 rounded-full">
                      {car.year}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-white text-xl font-semibold mb-2 line-clamp-2">
                      {car.name}
                    </h3>
                    <p className="text-red-500 text-2xl font-bold tracking-tight">
                      {car.price}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <button className="auction-prev absolute -left-6 top-1/2 -translate-y-1/2 z-20 bg-zinc-900 hover:bg-red-600 border border-zinc-700 hover:border-red-600 w-12 h-12 rounded-full flex items-center justify-center text-white transition-all">
            <ChevronLeft size={28} />
          </button>

          <button className="auction-next absolute -right-6 top-1/2 -translate-y-1/2 z-20 bg-zinc-900 hover:bg-red-600 border border-zinc-700 hover:border-red-600 w-12 h-12 rounded-full flex items-center justify-center text-white transition-all">
            <ChevronRight size={28} />
          </button>
        </div>

        {/* View All Button */}
        <div className="flex justify-center mt-12">
          <button className="border border-white hover:bg-white hover:text-black text-white px-10 py-3.5 rounded-xl font-medium transition-all duration-300">
            View All
          </button>
        </div>
      </div>


    </section>
  );
};

