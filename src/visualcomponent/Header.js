import React, { useRef, useState, useContext, useEffect } from 'react';
import { BsFillBasket3Fill } from "react-icons/bs";
import { IoHeartCircleOutline } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { Link, NavLink } from 'react-router-dom';
import { Context } from '../Context';
import { audio } from '../alllists';
import { GiHalfHeart,GiGlassHeart  } from "react-icons/gi";
import { GiValley } from "react-icons/gi";
import { GiMonumentValley } from "react-icons/gi";

export default function Header() {
    const $ = useContext(Context);
    const [music, setMusic] = useState(false)
    const audioRefs = useRef([]);





    return (
        <>
            <header  translate="no">
            <h1 className='bac'>
                    <Link onClick={() => {
                        $.setBul(false);
                        $.setPosition(false);
                        $.setBlur(false);
                    }} to='/'> <img src='/logo/5.png' alt="Description" /></Link>
                 
                </h1>

                <ul>
                    <li><NavLink onClick={() => {
                        $.setBul(false);
                        $.setPosition(false);
                        $.setBlur(false);
                    }} to='/'>HOME</NavLink></li>
                    <li><NavLink onClick={() => {
                        $.setBul(false);
                        $.setPosition(false);
                        $.setBlur(false);
                    }} to='/Products'>PRODUCTS</NavLink></li>
                </ul>

                <div className='icons'>
                    <ul>
                        <li onClick={() => {
                            $.setBul(false);
                            $.setPosition(false);
                            $.setBlur(false);
                        }}><NavLink to='/ShopCart'><BsFillBasket3Fill  /></NavLink></li>
                        <li onClick={() => {
                            $.setBul(false);
                            $.setPosition(false);
                            $.setBlur(false);
                        }}><NavLink><GiGlassHeart /></NavLink></li>
                        <li onClick={() => {
                            $.setBul(false);
                            $.setPosition(false);
                            $.setBlur(false);
                        }}><NavLink to='/Signin'><CgProfile /></NavLink></li>
                    </ul>
                    <div className='menu' onClick={() => {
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
            </header>
       

        </>
    );
}