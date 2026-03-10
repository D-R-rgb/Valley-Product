import React, { useContext, useEffect, useState } from 'react'
import FootherTime from './FootherTime'
import { BsFillBasket3Fill } from "react-icons/bs";
import { FaHeart } from "react-icons/fa";
import { Context } from '../Context';

import { useLocation } from 'react-router-dom';
export default function Foother() {
    const $ = useContext(Context)
    const [footer, setFooter] = useState(false)
    const location = useLocation(); 
 

    useEffect(() => {
        if (location.pathname === '/Signin') {
          setFooter(false);
        } else {
          setFooter(true);
        }
      }, [location.pathname]); 
    

    return (
        <footer data-aos-anchor-placement="bottom-bottom"  style={{display: !footer ? 'none' : 'flex'}} >
            <ul>
                <div className='fotter_item' data-aos="flip-left" > <li>ABOUT US</li></div>
                <div className='fotter_item' data-aos="flip-left" ><li>HOME</li></div>
                <div className='fotter_item' data-aos="flip-left" ><li>PRODUCTS</li></div>
                <div className='fotter_item' data-aos="flip-left" ><li>PARTNERS</li></div>
                <div className='fotter_item' data-aos="flip-left" ><li>NEW </li></div>
                <div className='fotter_item' data-aos="flip-left" ><li> Companies</li></div>
                <div className='fotter_item' data-aos="flip-left" ><li><a> < BsFillBasket3Fill /></a></li></div>
                <div className='fotter_item' data-aos="flip-left" ><li><a>< FaHeart /></a></li></div>


            </ul>
            <FootherTime />
        </footer>
    )
}
