'use client';
// Import Swiper styles


import React from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, Pagination } from 'swiper/modules';
import Link from 'next/link';



const featuredCars = [
  {
    id: 1,
    name: "2023 Toyota Land Cruiser",
    price: "¥12,800,000",
    image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24",
    year: "2023",
    mileage: "12,000 km",
  },
  {
    id: 2,
    name: "2024 Audi Q8 e-tron",
    price: "¥9,450,000",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d",
    year: "2024",
    mileage: "8,500 km",
  },
  {
    id: 3,
    name: "2022 Mercedes GLE 450",
    price: "¥7,200,000",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6",
    year: "2022",
    mileage: "28,000 km",
  },
  {
    id: 4,
    name: "2025 BMW X5 M60i",
    price: "¥11,900,000",
    image: "https://images.unsplash.com/photo-1556189250-9a0f1c4b8c4e",
    year: "2025",
    mileage: "2,300 km",
  },
  {
    id: 5,
    name: "2023 Porsche Cayenne",
    price: "¥13,500,000",
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888",
    year: "2023",
    mileage: "15,000 km",
  },
];

export const FeaturedCarsSlider = () => {
  return (
    <section className="bg-[#0a0a0a] py-20 px-6 relative overflow-hidden">
      {/* Feedback Button */}
     
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight">
            Latest Arrivals
          </h2>
          <p className="text-3xl text-white/70 mt-3">Handpicked Japanese Imports</p>
        </div>

        {/* Swiper Slider */}
        <div className="relative">
          <Swiper
            modules={[Navigation, Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
            loop={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            navigation={{
              prevEl: '.swiper-button-prev',
              nextEl: '.swiper-button-next',
            }}
            pagination={{
              clickable: true,
              el: '.swiper-pagination',
              bulletClass: 'swiper-bullet',
              bulletActiveClass: 'swiper-bullet-active',
            }}
            className="featured-swiper"
          >
            {featuredCars.map((car) => (
              <SwiperSlide key={car.id}>
                <div className="group bg-zinc-900 rounded-3xl  overflow-hidden border border-zinc-800 hover:border-red-600 transition-all duration-300">
                  {/* Image Container */}
                  <div className="relative h-64 bg-zinc-950 flex items-center justify-center overflow-hidden">
                    <Image
                      src={car.image}
                      alt={car.name}
                      width={500}
                      height={300}
                      className="object-contain group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 right-4 bg-black/70 text-white text-xs px-3 py-1 rounded-full">
                      {car.year}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-white mb-1 line-clamp-2">
                      {car.name}
                    </h3>
                    <p className="text-zinc-400 text-sm mb-4">{car.mileage}</p>

                    <div className="flex items-end justify-between">
                      <div>
                        <span className="text-xs text-zinc-500">Starting at</span>
                        <p className="text-2xl font-bold text-white tracking-tighter">
                          {car.price}
                        </p>
                      </div>
                    </div>
                      <button className="w-full bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-xl text-sm font-medium transition">
                        View Details
                      </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          
          {/* Pagination */}
          {/* <div className="swiper-pagination mt-8 flex justify-center gap-2"></div> */}
        </div>
      </div>

      {/* WhatsApp Button */}
      <Link
        href="#"
        className="fixed bottom-8 right-8 z-50 bg-green-500 hover:bg-green-600 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="white" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.485-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.52-.075-.149-.669-1.612-.917-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
        </svg>
      </Link>
    </section>
  );
};

