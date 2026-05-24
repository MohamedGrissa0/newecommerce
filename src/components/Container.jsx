import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import img1 from "../assets/aaa.webp";

import { Navigation, Pagination, Autoplay } from "swiper/modules";

const Container = () => {
  return (
    <div className="h-[803px] w-full bg-[#eaeaea]">
      <Swiper
        className="h-full mx-auto container"
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
      >
        {/* SLIDE 1 */}
        <SwiperSlide className="h-full">
          <div className="h-full flex items-center px-20">
            
            {/* LEFT TEXT */}
            <div className="flex-1 space-y-6 hidden md:block">
              <p className="text-sm tracking-[0.3em] text-gray-600 uppercase">
                New Arrivals
              </p>

              <h1 className="text-6xl font-light text-black leading-tight">
                Venice Haute <br /> Couture
              </h1>

             <button className="relative mt-6 px-7 py-3 border border-black text-black rounded-full overflow-hidden group transition">
  <span className="relative z-10 group-hover:text-white transition">
    Shop Now
  </span>

  <span className="absolute inset-0 bg-black scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></span>
</button>
            </div>

            {/* RIGHT IMAGE */}
            <div className="flex-1 h-full flex justify-end">
              <img
                src={img1}
                alt="model"
                className="h-full object-cover"
              />
            </div>

          </div>
        </SwiperSlide>

        {/* SLIDE 2 */}
        <SwiperSlide className="h-full">
       <div className="h-full flex items-center px-20">
            
            {/* LEFT TEXT */}
            <div className="flex-1 space-y-6 hidden md:block">
              <p className="text-sm tracking-[0.3em] text-gray-600 uppercase">
                New Arrivals
              </p>

              <h1 className="text-6xl font-light text-black leading-tight">
                Venice Haute <br /> Couture
              </h1>

             <button className="relative mt-6 px-7 py-3 border border-black text-black rounded-full overflow-hidden group transition">
  <span className="relative z-10 group-hover:text-white transition">
    Shop Now
  </span>

  <span className="absolute inset-0 bg-black scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></span>
</button>
            </div>

            {/* RIGHT IMAGE */}
            <div className="flex-1 h-full flex justify-end">
              <img
                src={img1}
                alt="model"
                className="h-full object-cover"
              />
            </div>

          </div>
        </SwiperSlide>

        {/* SLIDE 3 */}
        <SwiperSlide className="h-full">
      <div className="h-full flex items-center px-20">
            
            {/* LEFT TEXT */}
            <div className="flex-1 space-y-6 hidden md:block">
              <p className="text-sm tracking-[0.3em] text-gray-600 uppercase">
                New Arrivals
              </p>

              <h1 className="text-6xl font-light text-black leading-tight">
                Venice Haute <br /> Couture
              </h1>

             <button className="relative mt-6 px-7 py-3 border border-black text-black rounded-full overflow-hidden group transition">
  <span className="relative z-10 group-hover:text-white transition">
    Shop Now
  </span>

  <span className="absolute inset-0 bg-black scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></span>
</button>
            </div>

            {/* RIGHT IMAGE */}
            <div className="flex-1 h-full flex justify-end">
              <img
                src={img1}
                alt="model"
                className="h-full object-cover"
              />
            </div>

          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Container;