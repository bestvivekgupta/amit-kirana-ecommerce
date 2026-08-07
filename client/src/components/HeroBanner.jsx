

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import HeroBanner1 from "../assets/b1.png";
import HeroBanner2 from "../assets/b2.png";

const HeroBanner = () => {
  const banners = [HeroBanner1, HeroBanner2];

  return (
    <section className="max-w-7xl mx-auto px-4 py-6">
      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        className="rounded-3xl"
      >
        {banners.map((banner, index) => (
          <SwiperSlide key={index}>
            <img
              src={banner}
              alt={`Hero Banner ${index + 1}`}
              className="w-full h-44 sm:h-56 md:h-64 lg:h-72 xl:h-80 rounded-3xl object-top"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default HeroBanner;