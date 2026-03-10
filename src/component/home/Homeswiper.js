
import React from 'react';
import { list1 } from '../../alllists';
import { SwiperSlide, Swiper } from 'swiper/react';
import { Pagination, Navigation ,EffectCube,Autoplay} from 'swiper/modules';  
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css';
import 'swiper/css/effect-cube';

export default function Homeswiper() {
  return (
    <div className='swiper_container' data-aos="zoom-in" >
      <Swiper
        grabCursor={true}
        loop={true}
        modules={[Pagination, Navigation,Autoplay,EffectCube]} 
        pagination={{ clickable: true }}
        navigation
        effect={'cube'}
        autoplay={{
          delay: 3000, 
          disableOnInteraction: false, 
        }}
        speed={500}
        cubeEffect={{
          shadow: true,      
          slideShadows: true, 
          shadowOffset: 200,   
          shadowScale: 1.2,  
        }}
      >
        {list1.map(home => (
          <SwiperSlide key={home}>
            <div className="swiper_picture" style={{ background: `linear-gradient(to left, rgba(0, 0, 0, 0.904), rgba(255, 255, 255, 0), rgba(0, 0, 0, 0.877)), url(${home}) no-repeat center  / cover` }}>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

   
    </div>
  );
}