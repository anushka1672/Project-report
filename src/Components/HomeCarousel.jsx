
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const HomeCarousel = () => {
  return (
    <div className="w-full h-screen">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 2500 }}
        loop={true}
         className="w-full h-full"
      >
        <SwiperSlide className="w-full h-full">
         <img alt="Daily essentials" src="https://images-eu.ssl-images-amazon.com/images/G/31/Img25/Consumables/SVD/May16/PC_Hero_02._CB794081125_.png"  data-a-hires="https://images-eu.ssl-images-amazon.com/images/G/31/Img25/Consumables/SVD/May16/PC_Hero_02._CB794081125_.png"
            className="w-full h-full object-cover"></img>
        </SwiperSlide>
        <SwiperSlide className="w-full h-full">
              <img alt="Unrec - Hero" src="https://images-eu.ssl-images-amazon.com/images/G/31/img23/GW/P42/Boult_3000x1200-PC._CB543542644_.jpg"  data-a-hires="https://images-eu.ssl-images-amazon.com/images/G/31/img23/GW/P42/Boult_3000x1200-PC._CB543542644_.jpg"
                className="w-full h-full object-cover"></img>
        </SwiperSlide>
        <SwiperSlide className="w-full h-full">
               <img alt="Amazon fashion" src="https://images-eu.ssl-images-amazon.com/images/G/31/img24/Beauty/GW/BAU/1577881440._CB794202017_.png"  data-a-hires="https://images-eu.ssl-images-amazon.com/images/G/31/img24/Beauty/GW/BAU/1577881440._CB794202017_.png"
                 className="w-full h-full object-cover"></img>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default HomeCarousel;




{/* <SwiperSlide>
         <img alt="Daily essentials" src="https://images-eu.ssl-images-amazon.com/images/G/31/Img25/Consumables/SVD/May16/PC_Hero_02._CB794081125_.png" height="100%" width="1500px" data-a-hires="https://images-eu.ssl-images-amazon.com/images/G/31/Img25/Consumables/SVD/May16/PC_Hero_02._CB794081125_.png"></img>
        </SwiperSlide>
        <SwiperSlide>
              <img alt="Unrec - Hero" src="https://images-eu.ssl-images-amazon.com/images/G/31/img23/GW/P42/Boult_3000x1200-PC._CB543542644_.jpg" height="100%" width="1500px" data-a-hires="https://images-eu.ssl-images-amazon.com/images/G/31/img23/GW/P42/Boult_3000x1200-PC._CB543542644_.jpg"></img>
        </SwiperSlide>
        <SwiperSlide>
               <img alt="Amazon fashion" src="https://images-eu.ssl-images-amazon.com/images/G/31/img24/Beauty/GW/BAU/1577881440._CB794202017_.png" height="100%" width="1500px" data-a-hires="https://images-eu.ssl-images-amazon.com/images/G/31/img24/Beauty/GW/BAU/1577881440._CB794202017_.png"></img>
        </SwiperSlide>
      </Swiper> */}