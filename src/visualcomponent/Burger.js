import React, { useContext, useState, useEffect } from 'react'
import { Context } from '../Context'
import { bgcolor } from '../alllists';
import { SwiperSlide, Swiper } from 'swiper/react';
import { Navigation, EffectCoverflow } from 'swiper/modules'
import 'swiper/css/navigation';
import 'swiper/css'
import { IoSettings } from "react-icons/io5";
import VanillaTilt from 'vanilla-tilt';
import { TiArrowBack } from "react-icons/ti";
export default function Burger() {
    const $ = useContext(Context)
    const [background, setBackground] = useState(false)
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
    const [cliced, setCliced] = useState([]);
    const [key, setKey] = useState([]);





   




 
 useEffect(() => {
      const handleResize = () => {
        const isSmallScreen = window.innerWidth <= 768;
  
        if (!isSmallScreen) {
         const elements = document.querySelectorAll('.setings_item');
  
          if (elements.length > 0) {
            VanillaTilt.init(elements, {
              max: 25,
              speed: 100,
            });
  
            return () => {
              elements.forEach((el) => {
                if (el.vanillaTilt) {
                  el.vanillaTilt.destroy();
                }
              });
            };
          }
        }
      };
  
      handleResize(); // Initial check
      window.addEventListener('resize', handleResize);
  
      return () => {
        window.removeEventListener('resize', handleResize);
      };
    }, [$.clickbul]);



    function backgrounds() {
        return  <div className='burger_infocont' style={{ background: !background ? `url(${bgcolor}) no-repeat center center / cover` : '' }}>
               <div className='back'>
               <TiArrowBack  onClick={() => {
               $.setClickbul(!$.clickbul)
               }}/>
               <div className='menu' style={{ '--i': 1 }}  onClick={() => {
                        $.setPosition(!$.position);
                        $.setBul(!$.bul);
                        $.setW(!$.w);
                        $.setClickbul(!$.setClickbul);
                        setTimeout(() => {
                            $.setBlur(!$.blur);
                        }, 100);
                        setTimeout(() => {
                            $.setBurgerposition(!$.burgerposition);
                        }, 300);
                    }}>
                        <div className='menu_cont'>
                            <div className='menu_item1 item' style={{ opacity: $.position ? '0' : '1' }}></div>
                            <div className='menu_item2 item' style={{ position: $.position ? 'absolute' : '', transform: $.position ? 'rotate(45deg)' : 'rotate(0deg)', width: $.position ? '40px' : '' }}></div>
                            <div className='menu_item3 item' style={{ position: $.position ? 'absolute' : '', transform: $.position ? 'rotate(-46deg)' : 'rotate(0deg)', width: $.position ? '40px' : '' }}></div>
                        </div>
                    </div>
                   
               </div>
            <div className='test_bgcolor'  style={{ background: `url(${$.bgcolor}) no-repeat center center / cover`,'--i' : 2 }}></div>
            <div className='backgrounds'>
                {bgcolor.map((color, index) => (
                    <div className="burger_inf" key={index} style={{'--i' : index}} onClick={() => { $.setBgcolor(color); }}>
                        <div className='border'></div>
                        <img src={color} />
                    </div>
                ))}
            </div> 
        </div>
        
        
       
    }



    return (
        <div className='burger_container' style={{ display: !$.bul ? 'none' : 'flex',backdropFilter: $.blur ? 'blur(5px)' : 'blur(0px)'  }} >
            <div className='click' style={{ background: $.blur ? ' rgba(0, 0, 0, 0.600)' : ' transparent' }} onClick={() => {
                $.setPosition(!$.position);
                $.setBul(!$.bul);
                $.setBlur(!$.blur)
                $.setClickbul(!$.clickbul)
                
            }}>
                
            </div>





            {$.clickbul ?
                isMobile ? backgrounds() :
                    <div className='burger_item' >
                        
                        <div className='burger_infocont' style={{ background: !background ? `url(${bgcolor})no-repeat center center / cover` : '' }}>
                            <Swiper slidesPerView={3} spaceBetween={94} loop={true} modules={[Navigation, EffectCoverflow]} navigation grabCursor={true} effect={'coverflow'}

                                coverflowEffect={{
                                    rotate: 20,
                                    stretch: 0,
                                    depth: 100,
                                    modifier: 1,
                                    slideShadows: true,
                                }} >
                                {bgcolor.map((color) => (

                                    <SwiperSlide key={color}>
                                        <div className="burger_info" onClick={() => { $.setBgcolor(color); }} style={{ background: `url(${color}) no-repeat center center / cover` }}>
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>



                        </div>
                    </div>

                :

                <div className='setings' >
                   <div className='setings_click'  onClick={() => {
                    $.setPosition(!$.position);
                    $.setBul(!$.bul);
                    $.setBlur(!$.blur)
                    $.setClickbul(!$.clickbul)
                }}></div>
                  
                    <div className='setings_item an'  onClick={() => {
                        setCliced(backgrounds())
                        $.setClickbul(!$.clickbul)
                    }} style={{ '--i': 2 }}>
                        <h1>BACKGROUND</h1>
                    </div>
                    <div className='setings_item an'   style={{ '--i': 3 }}>
                        <h1>?</h1>
                    </div>
                    <div className='setings_it ' data-aos="flip-up" style={{ '--i': 1 }}>
                        <div className='animation_setings'>
                            <div className='animation_item1 '></div>
                            <div className='animation_item3 '><IoSettings /></div>
                        </div>
                        {/* <h1>Select Settings</h1> */}
                        
                    </div>
                    
                    <div className='setings_item an'   style={{ '--i': 4 }}>
                        <h1>?</h1>
                    </div>
                    <div className='setings_item an'  style={{ '--i': 5 }}>
                        <h1>?</h1>
                    </div>
                    <div className='menu' style={{ '--i': 1 }}  onClick={() => {
                        $.setPosition(!$.position);
                        $.setBul(!$.bul);
                        $.setW(!$.w);
                        $.setClickbul(!$.setClickbul);
                        setTimeout(() => {
                            $.setBlur(!$.blur);
                        }, 100);
                        setTimeout(() => {
                            $.setBurgerposition(!$.burgerposition);
                        }, 300);
                    }}>
                        <div className='menu_cont'>
                            <div className='menu_item1 item' style={{ opacity: $.position ? '0' : '1' }}></div>
                            <div className='menu_item2 item' style={{ position: $.position ? 'absolute' : '', transform: $.position ? 'rotate(45deg)' : 'rotate(0deg)', width: $.position ? '40px' : '' }}></div>
                            <div className='menu_item3 item' style={{ position: $.position ? 'absolute' : '', transform: $.position ? 'rotate(-46deg)' : 'rotate(0deg)', width: $.position ? '40px' : '' }}></div>
                        </div>
                    </div>
                </div>}



         






        </div>


    )

}

