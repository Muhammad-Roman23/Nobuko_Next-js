'use client';

import React from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Quote } from 'lucide-react';


const testimonials = [
  {
    id: 1,
    name: "Saad Ahmed",
    role: "Car and Vans Support",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    rating: 5,
    text: "A very good service. Excellent communication. Everything was made clear and Saad Ahmed assisted me all the way till the vehicle and documents where in my possession. I would highly recommend nobuko.",
  },
  {
    id: 2,
    name: "Ahmed Khan",
    role: "Luxury Car Buyer",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
    rating: 5,
    text: "The entire process was seamless. From sourcing to delivery, Nobuko Japan handled everything professionally. Highly recommended for anyone looking for quality Japanese used cars.",
  },
  {
    id: 3,
    name: "Fatima Ali",
    role: "First-time Importer",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face",
    rating: 5,
    text: "I was nervous about importing a car from Japan, but the team made it so easy. Great communication and the car arrived in perfect condition. Thank you Nobuko!",
  },
];

export const Testimonials = () => {
  return (
    <section className="bg-[#0a0a0a] py-24 px-6 relative overflow-hidden">
      {/* Feedback Button */}
    
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight">
            What <span className="text-red-500">?</span>
          </h2>
          <p className="text-3xl text-white/80 mt-3">Our Clients says ?</p>
          <p className="text-zinc-400 mt-4 max-w-md mx-auto">
            Our clients send us bunch of smiles with our services and love
          </p>
        </div>

        {/* Main Testimonial Slider */}
        <div className="relative">
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              el: '.custom-pagination',
              bulletClass: 'custom-bullet',
              bulletActiveClass: 'custom-bullet-active',
            }}
            className="testimonial-swiper"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="flex flex-col items-center text-center px-4">
                  
                  {/* Large Central Image */}
                  <div className="relative mb-10">
                    <div className="w-40 h-40 rounded-full border-4 border-red-600 overflow-hidden ring-8 ring-zinc-800">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        width={160}
                        height={160}
                        className="object-cover"
                      />
                    </div>
                    {/* Decorative Ring */}
                    <div className="absolute -inset-4 border border-red-600/30 rounded-full animate-pulse"></div>
                  </div>

                  {/* Quote */}
                  <div className="flex justify-center mb-6">
                    <Quote className="w-16 h-16 text-red-600" />
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-lg md:text-xl text-zinc-300 max-w-3xl leading-relaxed mb-8">
                    "{testimonial.text}"
                  </p>

                  {/* Client Info */}
                  <div className="mb-6">
                    <h4 className="text-white text-xl font-semibold">{testimonial.name}</h4>
                    <p className="text-red-500 text-sm font-medium">{testimonial.role}</p>
                  </div>

                  {/* Star Rating */}
                  <div className="flex gap-1 mb-10">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-2xl text-yellow-400">★</span>
                    ))}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Pagination */}
          <div className="custom-pagination flex justify-center gap-3 mt-12"></div>
        </div>

     
      </div>

      
    </section>
  );
};
;