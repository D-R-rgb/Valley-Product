import React, { useState, useEffect, useContext } from 'react';
import { Product, productImg } from '../../alllists';
import { FaHeartCirclePlus, FaHeartCircleCheck, FaCartShopping, FaCartPlus } from "react-icons/fa6";
import { FaChevronCircleLeft } from "react-icons/fa";
import { IoSearchCircle } from "react-icons/io5";
import { GrNext, GrPrevious } from "react-icons/gr";
import { Context } from '../../Context';
import { GiHalfHeart, GiGlassHeart } from "react-icons/gi";
import { useNavigate } from "react-router-dom";
import { SwiperSlide, Swiper } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { EffectCoverflow } from 'swiper/modules'
import { IoClose, IoFilter } from "react-icons/io5";
import { IoMdArrowRoundBack } from "react-icons/io";
import { FaAngleUp } from "react-icons/fa6";
import { BsCalendarDateFill } from "react-icons/bs";
import { BiSolidColor } from "react-icons/bi";
import { BsPatchCheck } from "react-icons/bs";
import { FaCheck, FaFilter } from "react-icons/fa";
import { MdFileDownloadDone, MdOutlinePriceChange } from "react-icons/md";
import { GrPowerReset } from "react-icons/gr";
import { RiBarChartHorizontalLine } from "react-icons/ri"
export default function Products() {
  const $ = useContext(Context)
  const [bul1, setBul1] = useState(false)
  const [currentPage, setCurrentPage] = useState(1);
  // const [isMobile, setIsMobile] = useState(window.innerWidth < 440);
  const [isMobile, setIsMobile] = useState($.Productsd);
  const [filterbul, setFilterbul] = useState(false);

  const [active, setActive] = useState(false);
  const navigate = useNavigate();

  const [checkproduct, setCheckproduct] = useState([]);




















  localStorage.setItem('productIds', JSON.stringify(checkproduct));
  useEffect(() => {
    const savedProductIds = JSON.parse(localStorage.getItem('productIds'));
    $.setCurrentProducts(savedProductIds)

  }, []);







  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, [currentPage]);



  const matches = (obj, val) => {

    if (obj === val) return true;
    if (obj && typeof obj === 'object') {
      return Object.values(obj).some(v => matches(v, val));
    }
    if (obj && val) {
      console.log(obj, val)
    }
    return false;
  };









  const filterAnimation = () => {
    const searchFilterCategory = document.querySelector('.searchFilterCategory')
    const searchFilterProduct = document.querySelector('.searchFilterProduct')
    if (!searchFilterCategory && !searchFilterProduct) return;
    setActive(!active)

    if (active === true) {
      searchFilterProduct.style.scale = '0';
      searchFilterCategory.style.scale = '0';
    }

    if (active === false) {
      setTimeout(() => {
        searchFilterProduct.style.scale = '1';
      }, 200);
      setTimeout(() => {
        searchFilterCategory.style.scale = '1';
      }, 400);
    }

  }




  document.querySelectorAll('.searchFilter > div').forEach((el, i) => {
    el.addEventListener('mouseenter', () => {
      const details = el.querySelector('.filterdetails');
      if (!details) {
        return;
      }
      details.style.scale = '1';
    });
    el.addEventListener('mouseleave', () => {
      const details = el.querySelector('.filterdetails');
      if (details) {
        details.style.scale = '';
      }
    });
  });




  const matchesDate = (arr, date) => arr.some(item => item.Date === date);






  const inputs = document.querySelectorAll('.input_from_to > input');
  inputs.forEach(input => {
    input.addEventListener('input', e => {
      e.target.value = e.target.value.replace(/\D/g, '');
    });
  });


  return (
    <div className="products_container">
      <div className='filter_cont'>
        {/* <div className='filter_all'></div> */}
      </div>


      <div className='filter'>
        <div className='filter_item'></div>
      </div>

      <div className='swiper_product'  >
        <div className='item12 product_item1'>



          <Swiper grabCursor={true} loop={true} modules={[Autoplay, EffectCoverflow]} autoplay={{
            delay: 1000,
            disableOnInteraction: false,

          }} speed={2000} effect={'coverflow'} coverflowEffect={{
            rotate: 20,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}>
            {productImg.map((img, index) => (
              <SwiperSlide key={index}>
                <img
                  src={img}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className='logo_product' style={{ background: 'url(/logo/4.png) no-repeat center / cover' }}></div>
        <div className=' item12 product_item2'>
          <Swiper speed={2000} grabCursor={true} loop={true} modules={[Autoplay, EffectCoverflow]} autoplay={{
            delay: 1000,
            disableOnInteraction: false,

          }} effect={'coverflow'} coverflowEffect={{
            rotate: 20,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}>
            {productImg.map((img, index) => (
              <SwiperSlide key={index}>
                <img
                  src={img}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>



        <div className="search" style={{ height: active ? '14vw' : '', bottom: active ? '-4vw' : '' }}>

          <div className='search_container'>
            <IoMdArrowRoundBack />
            <div className='search_item'>
              <input
                type="text"
                placeholder="Search..."
                value={$.inputValue}
                onChange={(e) => $.setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    $.filteredProducts()
                    $.setAllfilters([])
                    $.fulfilters()
                    // setFilterbul(true)
                  }

                }}
              />
              <IoSearchCircle onClick={() => {

                $.filteredProducts()
                $.setAllfilters([])
                $.fulfilters()

                // setFilterbul(true)
              }} />
            </div>

            <IoFilter onClick={() => {
              filterAnimation()
            }} />
          </div>


        </div>




      </div>


      <div className='searchFilter'>
        <button onClick={() => {
          $.fulfilters('ready')
        }}>klik</button>

        <div className='filtercolor'>
          <BiSolidColor />color<FaAngleUp />
          <div className='filterdetails'>

            {$.inputValue === ''
              ? ''
              : Object.entries(
                $.result.reduce((acc, item) => {
                  const color = item.mainInfo?.Color; // берём цвет
                  if (!color) return acc; // пропускаем, если цвета нет
                  acc[color] = (acc[color] || 0) + 1;
                  return acc;
                }, {})
              ).map(([color, count]) => (
            <div className='color_cont' key={color}>
              <div className='color_item' >
                <button style={{

                  background: $.allfilters.Color?.includes(color) ?
                    '#444' : 'white'
                }} className='addcolor' onClick={() => {
              console.log(color)

                  $.setAllfilters(prev => ({
                    ...prev,
                    Color: !prev.Color?.includes(color)
                      ? [...(prev.Color || []), color] : prev.Color.filter(c => c !== color)


                  }));

                }}><FaCheck style={{ color: $.allfilters.Color?.includes(color) ? 'white' : '', display: !$.allfilters.Color?.includes(color) ? 'none' : '' }} /></button>
                <div className='color' style={{ background: color }}></div>
                {color}
              </div>
              ({count})
            </div>
            ))
            }
            <div className='filter_buttons'>
              <button><GrPowerReset />Reset</button>
              <button onClick={() => {
                $.fulfilters('ready', null)

              }}>Apply</button>

            </div>
          </div>
        </div>

        <div className='filteroriginal'><BsPatchCheck />original</div>
        <div className='filtercompany'> <FaFilter />company<FaAngleUp /><div className='filterdetails company'>{$.inputValue === '' ? '' : $.companyNames.map((item, index) => {
          return <span key={index}><button className='addcolor' style={{
            border: $.Productsd?.some(p => $.matches(p, item))
              ? '0.15vw solid green'
              : '0.15vw solid red'
          }} onClick={() => {

            $.setAllfilters(prev => ({
              ...prev,
              Company: prev.Company?.includes(item)
                ? prev.Company
                : [...(prev.Company || []), item]
            }));


          }}><FaCheck style={{ color: $.allfilters.Company?.includes(item) ? 'white' : '', display: !$.allfilters.Company?.includes(item) ? 'none' : '' }} /></button> {item}</span>
        })}
          <div className='filter_buttons'>
            <button><GrPowerReset />Reset</button>
            <button>Apply</button>
          </div>
        </div></div>
        <div className='filterdelivery'> <BsCalendarDateFill />delivery date<FaAngleUp /><div className='filterdetails ' >

          {$.inputValue === '' ? '' : [...new Set($.result.map(item => item.Date))].map(date => (
            <span key={date}>   <button className='addcolor' style={{
              border: $.inputValue === ''
                ? ''
                : $.Productsd?.some(p => p.Date === date)
                  ? '0.15vw solid green'
                  : '0.15vw solid red'
            }} onClick={() => {
              $.setAllfilters(prev => ({
                ...prev,
                Date: prev.Date?.includes(date)
                  ? prev.Date
                  : [...(prev.Date || []), date]
              }));


            }}><FaCheck style={{ color: $.allfilters.Date?.includes(date) ? 'white' : '', display: !$.allfilters.Date?.includes(date) ? 'none' : '' }} /></button> {$.getDeliveryDate(date)}</span>
          ))}
          <div className='filter_buttons'>
            <button><GrPowerReset />Reset</button>
            <button>Apply</button>
          </div>
        </div></div>


        <div className='filterPrice '><MdOutlinePriceChange />Price<FaAngleUp />
          <div className='filterdetails pricefilter'>
            <div className="from_to" >
              <span>from</span>
              <span>to</span>
            </div>


            <div className='input_from_to'>

              <input
                type="number"
                value={$.Pricefilter.number1}
                onInput={(e) =>
                  $.setPricefilter(prev => ({
                    ...prev,
                    number1: Number(e.target.value)
                  }))
                }
              />


              <input
                type="number"
                value={$.Pricefilter.number2}
                onInput={(e) =>
                  $.setPricefilter(prev => ({
                    ...prev,
                    number2: Number(e.target.value)
                  }))
                }
              />



            </div>



            <div className='reset_done'>
              <button><GrPowerReset />Reset</button>
              <button><MdFileDownloadDone />Done</button>
            </div>
          </div>
        </div>

        <div className='filterall' onClick={() => {
          $.setAllFiltersbul(!$.allFiltersbul)
        }}>
          <RiBarChartHorizontalLine /> All Filters
          <div className='all_filters_item'>

          </div>
        </div>

        <div className='filtersale'>Sale</div>

      </div>




      <div className="products_items" >


        {$.Productfilter.map((product, index) => {
          if (!product) return null;

          return (
            <div className="products_item"
              style={{ '--i': index }} key={index} onClick={() => {


                $.setProductdetails(product)
                console.log($.productdetails)
              }}>
              <div className="img">
                <img onClick={() => {
                  $.favoriteAdding(product)
                  navigate(`/Details`);
                }} src={product.picture} alt={product.name} />

              </div>
              <div className="item">
                <div className="border"></div>
                <div className='add_button'>
                  <div className="name_price">
                    <h2>{product.price}.$</h2>
                    <h1>{product.name} </h1>
                  </div>
                  <div className='column'>



                    <div className='quantity_effect' onClick={() => { $.Adding(product); }} style={{ background: $.cart.some(item => item.id === product.id) ? 'white' : '', boxShadow: $.cart.some(item => item.id === product.id) ? '  inset 5px 5px 10px rgba(0, 0, 0, 0.767), inset -5px -5px 10px rgba(255, 255, 255, 0.815)' : '', border: $.cart.some(item => item.id === product.id) ? '2px solid white' : '' }}>

                      <FaCartShopping style={{ top: $.cart.some(item => item.id === product.id) ? '-100%' : '' }} />
                      <div className='quantity-btns2'>

                        <button style={{ left: $.cart.some(item => item.id === product.id) ? '-4%' : '' }} onClick={() => {
                          $.updateCart(product.id, 'remove');
                          if (product.quantity === 1) {
                            $.Removeing(product.id)
                          }
                        }} >-</button>
                        <h3 style={{ scale: $.cart.some(item => item.id === product.id) ? '1' : '', position: $.cart.some(item => item.id === product.id) ? 'relative' : '' }}>{product.quantity}</h3>
                        <button style={{ right: $.cart.some(item => item.id === product.id) ? '-4%' : '', color: product.quantity == 10 ? 'black' : '', background: product.quantity == 10 ? 'white' : '' }} onClick={() => {
                          $.updateCart(product.id, 'add')

                        }} disabled={product.quantity == 10}>+</button>
                      </div>
                    </div>


                    <GiGlassHeart />
                  </div>
                  <button>Buy</button>
                </div>
              </div>
            </div>
          );
        })}
        {/* <div className="pagi">
          <button style={{ boxShadow: currentPage !== totalPages ? '  inset 5px 5px 10px rgba(0, 0, 0, 0.767), inset -5px -5px 10px rgba(255, 255, 255, 0)' : ' inset 5px 5px 10px rgba(255, 255, 255, 0.77), inset -5px -5px 10px rgba(0, 0, 0, 0.77)', background: currentPage !== totalPages ? 'grey' : '' }} onClick={handlePrevPage} disabled={currentPage === 1}>
            <GrPrevious style={{ fontSize: currentPage === 1 ? '1vw ' : '', color: currentPage === 1 ? 'white' : '' }} />
          </button>
          <span> {currentPage}  </span>
          <button style={{ boxShadow: currentPage === totalPages ? '  inset 5px 5px 10px rgba(0, 0, 0, 0.767), inset -5px -5px 10px rgba(255, 255, 255, 0.72)' : ' inset 5px 5px 10px rgba(255, 255, 255, 0.77), inset -5px -5px 10px rgba(0, 0, 0, 0.77)', background: currentPage === totalPages ? 'grey' : '' }} onClick={handleNextPage} disabled={currentPage === totalPages}>
            <GrNext style={{ fontSize: currentPage === totalPages ? '1vw ' : '' }} />
          </button>
        </div> */}
      </div>
    </div>
  );
}