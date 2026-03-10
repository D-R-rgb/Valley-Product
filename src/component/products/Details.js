import React, { useContext, useState, useEffect } from 'react';
import { Context } from '../../Context';
import { Product } from '../../alllists';
import { FaCaretRight, FaChevronRight, FaChevronLeft, FaCartShopping, FaCheck, FaSleigh } from "react-icons/fa6";

import { fill } from 'three/src/extras/TextureUtils.js';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css'
import { Navigation } from 'swiper/modules'
import { GiGlassHeart } from "react-icons/gi";
import { BsFillInfoCircleFill } from "react-icons/bs";
import { GiBottomRight3dArrow } from "react-icons/gi";
import { FaAngleRight } from "react-icons/fa";
import { LuCopy, LuRefreshCw } from "react-icons/lu";
import { IoIosPricetags } from "react-icons/io";
import { IoLayers } from "react-icons/io5";
import { FaComments, FaChevronUp, FaChevronDown } from "react-icons/fa";
import { TiStarFullOutline } from "react-icons/ti";
import { FaCaretLeft } from "react-icons/fa6";

export default function Details() {
    const $ = useContext(Context);
    const [imgFilter, setImgFilter] = useState(0);
    const [scrollToY, setScrollToY] = useState(0);
    const [imgplus, setImgplus] = useState(0);
    const [isBouncing, setIsBouncing] = useState(false);
    const [isBouncin, setIsBouncin] = useState(false);






    function myFunction(imgindex) {
        const imgs = document.querySelectorAll('.picture > img');
        const pictures = document.querySelectorAll('.img_cont');



        if (!imgs.length || !pictures.length) return;

        imgs.forEach((img, i) => {
            if (i === imgindex) {

                img.style.transform = 'rotateY(0deg)';
                pictures[i].style.transform = 'scale(1.1)';
                pictures[i].style.border = '4px solid white';
                pictures[i].style.zIndex = '99';
                pictures[i].style.boxShadow = '0vw .4vw .4vw rgb(54, 54, 54)';
                pictures[i].style.transform = 'translateY(-.6vw)';
                if (i === 0) {
                    pictures[i].style.transform = 'scale(1) translateY(-.6vw)';
                }
            } else {
                pictures[i].style.boxShadow = '0vw .4vw .4vw rgba(54, 54, 54, 0)';
                pictures[i].style.zIndex = '1';
                pictures[i].style.transform = 'scale(1)';
                img.style.transform = 'rotateY(90deg)';
                pictures[i].style.border = '4px solid rgb(223, 223, 223)';
            }
        });
    }
    useEffect(() => {
        if ($.productdetails.allPictures.length > 0) {
            myFunction(imgFilter);
        }
    }, [imgFilter, $.productdetails.allPictures]);






    const second = (item, event) => {
        const secon = document.querySelector('.second_background');
        if (!secon || !item || !item.allPictures.length) return;

        if (secon.dataset.intervalId) {
            clearInterval(Number(secon.dataset.intervalId));
            delete secon.dataset.intervalId;
        }

        let imgFil = 0;

        const rect = event.target.getBoundingClientRect();
        secon.style.position = 'absolute';
        secon.style.left = `${rect.left}px`;
        secon.style.top = `28vw`;
        secon.style.scale = '1';
        secon.style.backgroundImage = `url(${item.allPictures[imgFil]})`;

        const intervalId = setInterval(() => {
            imgFil = (imgFil + 1) % item.allPictures.length;
            secon.style.backgroundImage = `url(${item.allPictures[imgFil]})`;
        }, 1400);

        secon.dataset.intervalId = intervalId;
    };













    const scrollnext = () => {
        $.setScrollTo(prev => {
            const newScroll = prev + 100;
            const Pictures_scroll = document.querySelector('.Pictures_scroll');
            if (Pictures_scroll) {
                Pictures_scroll.style.transform = `translateX(${newScroll}%)`;
            }
            return newScroll;
        });
    };
    const scrollprev = () => {
        $.setScrollTo(prev => {
            const newScroll = prev - 100;
            const Pictures_scroll = document.querySelector('.Pictures_scroll');
            if (Pictures_scroll) {
                Pictures_scroll.style.transform = `translateX(${newScroll}%)`;
            }
            return newScroll;
        });
    };







    const scrolldown = () => {
        const svg = document.querySelector('.allpictures > svg:nth-last-of-type(1)');
        setScrollToY(prev => {

            const total = $.productdetails.allPictures.length;
            const visible = (total - 4.5) * (0.8 + 7);
            const step = 7.8;
            let newScroll;

            if (Math.abs(prev - step) >= visible) {


                setIsBouncing(true)
                newScroll = prev - step / 2;
                if (svg) svg.style.display = 'none';
            } else {
                newScroll = prev - step;
            }
            const Pictures_scroll = document.querySelector('.allpictures_item');
            if (Pictures_scroll) {
                Pictures_scroll.style.transform = `translateY(${newScroll}vw)`;
            }

            return newScroll;
        });
    };

    const scrollup = () => {
        const svg = document.querySelector('.allpictures > svg:nth-last-of-type(1)');
        setScrollToY(prev => {
            const step = 7.8;
            let newScroll;
            if (isBouncing) {
                newScroll = prev + (step / 2);
                setIsBouncing(false);
            } else {
                newScroll = prev + step;
            }
            if (svg) svg.style.display = 'flex';
            const Pictures_scroll = document.querySelector('.allpictures_item');
            if (Pictures_scroll) {
                Pictures_scroll.style.transform = `translateY(${newScroll}vw)`;
            }
            return newScroll;
        });
    };




    useEffect(() => {
        const Pictures_scroll = document.querySelectorAll('.Pictures_scroll .img_hover');
        const Pictures_svg = document.querySelector('.Pictures svg:nth-last-of-type(1)');
        const stop = Math.ceil(Pictures_scroll.length / 6);

        if (!Pictures_svg) return;

        if ($.newStop === stop) {
            Pictures_svg.style.display = 'none';
        } else if ($.newStop < stop) {
            Pictures_svg.style.display = 'flex';
        }
    }, [$.newStop]);


     const filteredCompanies = Product.filter(company =>
        company.products.some(p =>
       p.id === $.productdetails.id
        )
      );
    
    return (
        <div className='details_container' >


            <div className='details_cont'>
                <div className='imgs' style={{ zIndex: !$.detailsall ? '99' : '' }}>
                    <div className='company_details'>{filteredCompanies[0].CompanyName}</div>

                    <div className='allpictures'>

                        <FaChevronUp style={{ display: scrollToY < 0 ? 'flex' : 'none' }} onClick={() => {
                            scrollup()
                        }} />
                        <FaChevronDown style={{ display: $.productdetails.allPictures.length <= 4 ? 'none' : '' }} onClick={() => {
                            scrolldown()
                        }} />

                        <div className='allpictures_item'>
                            {$.productdetails.allPictures.map((img, i) => (
                                <div key={i} className='img_cont'
                                    style={{ border: i === imgFilter ? '4px solid white' : '4px solid rgb(223, 223, 223)' }}>
                                    <img src={img}
                                        onMouseEnter={() => {
                                            setImgFilter(i);
                                            myFunction(i);

                                        }}
                                        alt='product preview'
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className='picture'>
                        {$.productdetails.allPictures.map((img, i) => (
                            <img key={i} src={img}
                                style={{ zIndex: i === imgFilter ? '99' : '1', transform: i === imgFilter ? 'rotateY(0deg)' : '' }}
                                alt='product'
                            />
                        ))}
                        <FaChevronRight onClick={() => {
                          

                            const step = 7.8;
                            const length = $.productdetails.allPictures.length;
                            const next = (imgFilter + 1) % length;
                            const scrollElem = document.querySelector('.allpictures_item');
                            const svg1 = document.querySelector('.allpictures svg:nth-last-of-type(2)');
                            const svg2 = document.querySelector('.allpictures svg:nth-last-of-type(1)');

                            setImgFilter(next);

                            setScrollToY(prev => {
                                let newScroll = prev;

                                if (next > 3) {
                                    svg1.style.display = 'flex';
                                    svg2.style.display = (next === length - 1) ? 'none' : 'flex';
                                    newScroll = prev - (next === length - 1 ? step / 2 : step);
                                    scrollElem.style.transform = `translateY(${newScroll}vw)`;
                                } else {
                                    svg1.style.display = 'none';
                                    svg2.style.display = 'flex';
                                    newScroll = 0;
                                    scrollElem.style.transform = 'translateY(0vw)';
                                }

                                setImgplus(newScroll);
                                return newScroll;
                            });
                        }} />


                        <FaChevronLeft onClick={() => {
                        

                            const step = 7.8;
                            const length = $.productdetails.allPictures.length;
                            const next = (imgFilter - 1 + length) % length;
                            const scrollElem = document.querySelector('.allpictures_item');
                            const svg = document.querySelector('.allpictures svg:nth-last-of-type(1)');

                            setImgFilter(next);

                            setScrollToY(prev => {
                                let newScroll = prev;
                                if (next > 3) {
                                    if (next === length - 1) {
                                        svg.style.display = 'none';
                                        newScroll = prev - ((length - 5) * step + step / 2);
                                     

                                    } else {
                                        svg.style.display = 'flex';
                                        newScroll = prev + (next === length - 2 ? step / 2 : step);

                                    }
                                    scrollElem.style.transform = `translateY(${newScroll}vw)`;
                                } else {
                                    newScroll = 0;
                                    scrollElem.style.transform = 'translateY(0vw)';
                                    svg.style.display = 'flex';
                                }

                                setImgplus(newScroll);

                                return newScroll;
                            });
                        }} />
                    </div>
                </div>
                <div className='Details'>

                    <div className='second_background'></div>




                    <h1>{$.productdetails.name}</h1>
                    <div className='grades'>
                        <p> <TiStarFullOutline /> : <b> 0.0 - 0 Review</b> <FaAngleRight /></p>
                        <p> <FaComments /> : <b> 0 - Questions</b> <FaAngleRight /></p>


                    </div>
                    <div className='Pictures'>





                        <FaCaretLeft style={{ display: $.scrollTo === 0 ? 'none' : 'flex' }} onClick={() => {
                            $.setNewStop(prev => prev - 1);

                            scrollnext()
                        }} />
                        <FaCaretRight onClick={() => {
                            $.setNewStop(prev => prev + 1);
                            scrollprev()
                        }} />



                        <div className='Picture_scroll_cont'>
                            <div className='Pictures_scroll' onMouseLeave={() => {
                                const secon = document.querySelector('.second_background');
                                if (secon) {
                                    secon.style.top = '10vw';
                                    secon.style.scale = '0';
                                    setTimeout(() => {
                                        secon.style.backgroundImage = '';
                                    }, 300);
                                }
                            }}>

                                {filteredCompanies[0].products.map((item, i) => (
                                    item.ProductName === $.productdetails.ProductName && (
                                        <div
                                            className='img_hover'
                                            key={i}
                                        >
                                            <img  onMouseEnter={(event) => second(item, event)}

                                                onClick={() => {
                                                    $.setProductdetails(prev => prev = item);
                                                    if($.productdetails){
                                                        setScrollToY(prev => prev = 0)
                                                         setImgFilter(prev => prev = 0)
                                                    }
                                                    setTimeout(() => myFunction(0), 0);
                                                    const Pictures_scroll = document.querySelector('.allpictures_item');
                                                    const svg = document.querySelector('.allpictures > svg:nth-last-of-type(1)');

                                                    if (Pictures_scroll) {
                                                        Pictures_scroll.style.transform = `translateY(0)`;
                                                        setScrollToY(0)
                                                        svg.style.display = ' flex'
                                                    }
                                                }}
                                                style={{ border: $.productdetails.picture === item.picture ? '3px solid #777' : '4px solid white' }}
                                                src={item.picture}
                                                alt='product variant'
                                            />
                                        </div>
                                    )
                                ))}
                            </div>
                        </div>

                        <span>Color-<span>{$.productdetails.color}</span></span>

                    </div>

                    <div className="specifications">
                        <h2>SKU ----- <b>{$.productdetails.SKU}</b> <LuCopy /> </h2>
                        {Object.entries($.productdetails.specifications).map(([key, value], i) => (
                            <p key={key} style={{ '--specs': i }}>
                                {key} -------- <b>{value}</b>
                            </p>
                        ))}
                        <div className='detailsall'>
                            <h5 onClick={() => {
                                $.openSpecs()
                                $.setDetailsall(!$.detailsall)
                            }} >     View more about the product </h5>  <BsFillInfoCircleFill onClick={() => {
                               
                                $.openSpecs()
                                $.setDetailsall(!$.detailsall)
                            }} />
                        </div>
                    </div>

                    <div className='detailsplus'>
                        <div className='detailsplus_item'> <LuRefreshCw /> 14 days for return</div>
                        <div className='detailsplus_item'>
                            <div className='detailsplus_items'><IoIosPricetags /><div className='text_plus'><b>{$.productdetails.ProductName}</b><b>To the brand catalog <FaAngleRight /></b></div></div>
                            <div className='detailsplus_items'><IoLayers /> <div className='text_plus'><b>{$.productdetails.ProductName}</b><b>All category products <FaAngleRight /></b></div></div>
                        </div>
                    </div>



                </div>

                <div className='details_total'>
                    <p style={{ color: 'green' }}>Free Delivery</p>
                    <p>Arrives on {$.getDeliveryDate($.productdetails.Date)}</p>
                    
                    <div className='total_item'><span>Total </span> <h1>{$.productdetails.price}.$</h1></div>
                    <div className='Buttons'>
                        <button>Buy</button>
                        <div className='add_details_button' onClick={() => { $.Adding($.productdetails); }} style={{}}>
                            <FaCartShopping style={{ top: $.cart.some(item => item.id === $.productdetails.id) ? '-100%' : '' }} />
                            <div className='details_quantity' style={{ opacity: !$.cart.some(item => item.id === $.productdetails.id) ? '0' : '' }}>
                                <button style={{ left: !$.cart.some(item => item.id === $.productdetails.id) ? '-2vw' : '' }} onClick={() => {
                                    $.updateCart($.productdetails.id, 'remove');

                                }}>-</button>
                                <h3 style={{ top: $.cart.some(item => item.id === $.productdetails.id) ? '.4vw' : '' }}>{$.productdetails.quantity}</h3>
                                <button style={{ right: !$.cart.some(item => item.id === $.productdetails.id) ? '-2vw' : '' }} onClick={() => {
                                    $.updateCart($.productdetails.id, 'add');
                                }} disabled={$.productdetails.quantity === 10}>+</button>
                            </div>
                        </div>
                    </div>
                    <div className='terms'>
                        <div className='checkbox' style={{ background: '#333' }}>
                            <FaCheck />
                        </div>
                        I agree to the terms of use of the VALLEY PRODUCTS marketplace and the return policy.
                    </div>


                </div>
            </div>




            <div className='viewed_products'>

                <h1>Similar products</h1>
                <Swiper
                    modules={[Navigation]}
                    navigation
                    slidesPerView={3}
                    spaceBetween={10}
                    loop={true}
                    grabCursor={true}
                >
                    {Product.flatMap(company => company.products).sort(() => Math.random() - 0.5).map((item, i) => {
                        return item.ProductName === $.productdetails.ProductName && (
                            <SwiperSlide key={i}>
                                <div className='product'>
                                    <img src={item.picture} alt={item.ProductName} />
                                    <div className='product_price'>
                                        <h1>{item.name}</h1>
                                        <p>{item.description}</p>
                                        <h3>{item.price}.$</h3>

                                    </div>
                                    <div className='buy_details'>
                                        <button>Buy</button>
                                        <GiGlassHeart />
                                        <div className='viewed_quantity' style={{ background: $.cart.some(prev => prev.id === item.id) ? '#cecece' : '', boxShadow: $.cart.some(prev => prev.id === item.id) ? 'inset .2vw .2vw .1vw rgba(61, 61, 61, 0.77), inset -.15vw -.15vw .2vw rgb(255, 255, 255)' : '' }} onClick={() => {
                                            $.Adding(item)
                                        }}>
                                            <FaCartShopping style={{ top: $.cart.some(prev => prev.id === item.id) ? '-100% ' : '' }} />
                                            <button style={{ left: $.cart.some(prev => prev.id === item.id) ? '.4vw' : '' }} onClick={() => {
                                                $.updateCart(item.id, 'remove')
                                                if (item.quantity === 1) {
                                                    $.Removeing(item.id)
                                                }
                                            }}>-</button>
                                            <h3 style={{ top: $.cart.some(prev => prev.id === item.id) ? '.2vw' : '', boxShadow: $.cart.some(prev => prev.id === item.id) ? 'inset .1vw .1vw .1vw rgba(0, 0, 0, 0.77), inset -.15vw -.15vw .2vw rgb(255, 255, 255)' : '' }}>{item.quantity}</h3>
                                            <button disabled={item.quantity == 10} style={{ right: $.cart.some(prev => prev.id === item.id) ? '.4vw' : '' }} onClick={() => {
                                                $.updateCart(item.id, 'add')
                                            }}>+</button>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        );
                    })}

                </Swiper>
                <h1> Recommendations</h1>

                <Swiper
                    modules={[Navigation]}
                    navigation
                    slidesPerView={3}
                    spaceBetween={10}
                    loop={true}
                    grabCursor={true}
                >
                    {Product.flatMap(company => company.products).sort(() => Math.random() - 0.5).map((item, i) => (
                        <SwiperSlide key={i}>
                            <div className='product'>
                                <img src={item.picture} alt={item.ProductName} />
                                <div className='product_price'>
                                    <h1>{item.name}</h1>
                                    <p>{item.description}</p>
                                    <h3>{item.price}.$</h3>

                                </div>
                                <div className='buy_details'>
                                    <button>Buy</button>
                                    <GiGlassHeart />
                                    <div className='viewed_quantity' style={{ background: $.cart.some(prev => prev.id === item.id) ? '#cecece' : '', boxShadow: $.cart.some(prev => prev.id === item.id) ? 'inset .2vw .2vw .1vw rgba(114, 114, 114, 0.77), inset -.15vw -.15vw .2vw rgb(255, 255, 255)' : '' }} onClick={() => {
                                        $.Adding(item)
                                    }}>
                                        <FaCartShopping style={{ top: $.cart.some(prev => prev.id === item.id) ? '-100% ' : '' }} />
                                        <button style={{ left: $.cart.some(prev => prev.id === item.id) ? '.4vw' : '' }} onClick={() => {
                                            $.updateCart(item.id, 'remove')
                                            if (item.quantity === 1) {
                                                $.Removeing(item.id)
                                            }
                                        }}>-</button>
                                        <h3 style={{ top: $.cart.some(prev => prev.id === item.id) ? '.2vw' : '', boxShadow: $.cart.some(prev => prev.id === item.id) ? 'inset .1vw .1vw .1vw rgba(0, 0, 0, 0.77), inset -.15vw -.15vw .2vw rgb(255, 255, 255)' : '' }}>{item.quantity}</h3>
                                        <button disabled={item.quantity == 10} style={{ right: $.cart.some(prev => prev.id === item.id) ? '.4vw' : '' }} onClick={() => {
                                            $.updateCart(item.id, 'add')
                                        }}>+</button>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
                <h1 style={{ display: $.viewed.length === 0 ? 'none' : 'flex' }}>Viewed Products</h1>

                <Swiper
                    style={{ display: $.viewed.length === 0 ? 'none' : 'flex' }}
                    navigation
                    slidesPerView={3}
                    spaceBetween={10}
                    grabCursor={true}
                    modules={[Navigation]}
                    loop={$.viewed.length > 3}
                >
                    {$.viewed.map((item, i) => (
                        <SwiperSlide key={i}>
                            <div className='product'>
                                <img src={item.picture} alt={item.ProductName} />
                                <div className='product_price'>
                                    <h1>{item.name}</h1>
                                    <p>{item.description}</p>
                                    <h3>{item.price}.$</h3>

                                </div>
                                <div className='buy_details'>
                                    <button>Buy</button>
                                    <GiGlassHeart />
                                    <div className='viewed_quantity' style={{ background: $.cart.some(prev => prev.id === item.id) ? '#cecece' : '', boxShadow: $.cart.some(prev => prev.id === item.id) ? 'inset .2vw .2vw .1vw rgba(112, 112, 112, 0.77), inset -.15vw -.15vw .2vw rgb(255, 255, 255)' : '' }} onClick={() => {
                                        $.Adding(item)
                                    }}>
                                        <FaCartShopping style={{ top: $.cart.some(prev => prev.id === item.id) ? '-100% ' : '' }} />
                                        <button style={{ left: $.cart.some(prev => prev.id === item.id) ? '.4vw' : '' }} onClick={() => {
                                            $.updateCart(item.id, 'remove')
                                            if (item.quantity === 1) {
                                                $.Removeing(item.id)
                                            }
                                        }}>-</button>
                                        <h3 style={{ top: $.cart.some(prev => prev.id === item.id) ? '.2vw' : '', boxShadow: $.cart.some(prev => prev.id === item.id) ? 'inset .1vw .1vw .1vw rgba(0, 0, 0, 0.77), inset -.15vw -.15vw .2vw rgb(255, 255, 255)' : '' }}>{item.quantity}</h3>
                                        <button disabled={item.quantity == 10} style={{ right: $.cart.some(prev => prev.id === item.id) ? '.4vw' : '' }} onClick={() => {
                                            $.updateCart(item.id, 'add')
                                        }}>+</button>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

        </div>
    );
}