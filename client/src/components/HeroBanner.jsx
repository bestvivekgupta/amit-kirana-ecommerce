import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import HeroBanner1 from "../assets/b1.png";
import HeroBanner2 from "../assets/b2.png";


const HeroBanner = () => {

  const banners = [HeroBanner1, HeroBanner2];


  return (

    <>


      {/* Desktop */}

      <div className="hidden md:block max-w-7xl mx-auto px-4 py-2">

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
                className="w-full h-44 sm:h-56 md:h-44 lg:h-52 xl:h-60 rounded-3xl object-top"
              />

            </SwiperSlide>

          ))}

        </Swiper>

      </div>




      {/* Mobile */}

      <div className="md:hidden max-w-7xl mx-auto px-2 py-2">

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
          className="rounded-xl"
        >

          {banners.map((banner, index) => (

            <SwiperSlide key={index}>

              <img
                src={banner}
                alt={`Hero Banner ${index + 1}`}
                className="w-full h-30 sm:h-56 md:h-64 lg:h-72 xl:h-80 rounded-xl object-top"
              />

            </SwiperSlide>

          ))}

        </Swiper>

      </div>


    </>

  );

};

export default HeroBanner;