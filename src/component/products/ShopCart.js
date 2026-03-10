import React, { useContext, useRef } from 'react';
import { Context } from '../../Context';
import { FaTrash, FaCheck } from "react-icons/fa";
import { GiGlassHeart } from "react-icons/gi";
import { NavLink } from 'react-router-dom';
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react';
import { FaCartShopping } from "react-icons/fa6";

export default function ShopCart() {
  const $ = useContext(Context);
  const spanRefs = useRef(new Map());


  const unselectedCount = $.cart.filter(cartItem => !$.selectedIds.has(cartItem.id)).length;

  return (
    <div className='shopcart_container'>
      <div className='shopcart_cont' >
        <div className='shopcart_background' style={{ background: `url(logo/shop${$.cart == 0 ? '1' : '2'}.png) no-repeat center / cover` }}></div>
        <div className='shopcart_item'>
          <div className='items'>
            <div className="custom-checkbox"
              style={{ background: $.check ? 'white' : $.cart == 0 ? 'white' : '' }}
              onClick={() => {
                $.setCheck(!$.check);
                $.selectAll();
              }}>
              <FaCheck style={{ display: $.check ? 'flex' : '' }} />

            </div>
            <h1> Items in the cart: {$.itemsCount}</h1>
          </div>

          {$.cart.map((cartItem, index) => (
            <div className='ShopCart' key={index} >
              <div className="custom-checkbox"
                style={{
                  background: $.selectedIds.has(cartItem.id) ? 'white' : '#333'
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  $.handleItemSelect(cartItem.id);
                }}>
                <FaCheck style={{ display: $.selectedIds.has(cartItem.id) ? 'none' : 'flex' }} />
              </div>
              <div className='pictures'>
                <img src={cartItem.picture} alt={cartItem.name} onClick={() => {
                  console.log($.details)
                }} />
              </div>
              <div className="cart_price">
                <div className='cartItemPrice'>
                  <h1>{cartItem.name}</h1>
                  <h2>{cartItem.price * cartItem.quantity}.$</h2>
                </div>
                <div className='price'>
                  <div className='quantity-btns'>
                    <button
                      style={{ boxShadow: cartItem.quantity == 1 ? 'inset .15vw .15vw .2vw rgba(0, 0, 0, 0.671), inset -2px -2px 5px rgb(255, 255, 255)' : '', fontSize: cartItem.quantity == 1 ? '1vw' : '' }}
                      disabled={cartItem.quantity == 1}
                      onClick={() => {
                        $.updateCart(cartItem.id, 'remove')
                        console.log($.productdetails.quantity)

                      }}
                    >-</button>
                    <h3 style={{ fontSize: cartItem.quantity == 10 ? '.9vw' : '' }}>{cartItem.quantity}</h3>
                    <button
                      style={{ boxShadow: cartItem.quantity == 10 ? 'inset .15vw .15vw .2vw rgba(0, 0, 0, 0.671), inset -2px -2px 5px rgb(255, 255, 255)' : '', fontSize: cartItem.quantity == 10 ? '1vw' : '' }}
                      disabled={cartItem.quantity == 10}
                      onClick={() => $.updateCart(cartItem.id, 'add')}
                    >+</button>
                  </div>
                  <div className='cart_buttons'>
                    <GiGlassHeart onClick={() => $.Removeing(cartItem.id)} />
                    <FaTrash onClick={() => $.Removeing(cartItem.id)} />
                  </div>
                </div>
              </div>
              <div className='cart_button'>
                <NavLink>Buy</NavLink>
                <NavLink to='/Details' onClick={() => {
                  $.setProductdetails(cartItem)
                }}>more details</NavLink>
              </div>
            </div>
          ))}
        </div>
        <div className='cart-summary'>
          <div className='p'>
            <p style={{ color: 'green' }}>Free Delivery</p>
            <p>Items in the cart: {$.itemsCount} - {$.total}</p>
            <p>Items selected in the cart: {unselectedCount} - {$.cartPrice}.$</p></div>
          <div className='total'><span>Total </span> <h1>{$.cartPrice}.$</h1></div>
          <button>Buy</button>
          <div className='terms'>  <div className="checkbox"
            style={{ background: '#333' }}>
            <FaCheck style={{ display: 'flex' }} />
          </div> I agree to the terms of use of the VALLEY PRODUCTS marketplace and the return policy.</div>

        </div>

      </div>
    </div>
  );
} 