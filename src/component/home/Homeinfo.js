
import React, { useEffect } from 'react';
import VanillaTilt from 'vanilla-tilt';

export default function Homeinfo() {
    useEffect(() => {
       
        const elements = document.querySelectorAll('.info');
        VanillaTilt.init(elements, {
            max: 25,
            speed: 100,
        });

       
        return () => {
            elements.forEach((el) => el.vanillaTilt?.destroy());
        };
    }, []);

  
    return (
        <div className="Home_info_container">
            <div className="info_cont">
                <div className="info1 info" data-aos="zoom-in" data-tilt data-tilt-reverse="true">
                    <h1>Best Products</h1>
                </div>
                <div className="info2 info" data-aos="zoom-in" data-tilt data-tilt-reverse="true">
                <h1>1 Year Warranty</h1>
                </div>
                <div className="info3 info" data-aos="zoom-in" data-tilt data-tilt-reverse="true">
                <h1>50% <span>---</span>90%</h1>
                </div>
                <div className="info4 info" data-aos="zoom-in" data-tilt data-tilt-reverse="true">
                <h1>Free Delivery</h1>
                </div>
            </div>
        </div>
    );
}