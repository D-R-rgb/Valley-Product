import React, { useEffect, useState } from 'react';
import VanillaTilt from 'vanilla-tilt';
export default function FootherTime() {
    const [time, setTime] = useState({ hours: '00', minutes: '00', seconds: '00' });

    useEffect(() => {
        const timer = setInterval(() => {
            const date = new Date();
            let hours = date.getHours();
            let minutes = date.getMinutes();
            let seconds = date.getSeconds();

            if (hours > 12) {
                hours -= 12;
                
            }

            setTime({
                hours: hours < 10 ? '0' + hours : hours,
                minutes: minutes < 10 ? '0' + minutes : minutes,
                seconds: seconds < 10 ? '0' + seconds : seconds,
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);


    useEffect(() => {
       
        const elements = document.querySelector('.time_container');
        VanillaTilt.init(elements, {
            max: 25,
            speed: 3000,
        });

       
        return () => {
            elements.forEach((el) => el.vanillaTilt?.destroy());
        };
    }, []);

    return (
        <div className='time_container' data-aos="zoom-in"  data-tilt data-tilt-reverse="true">
           <div className='timer'>
           <div className='time_item2'>
                <div className='time1'>{time.hours}</div>
                <div className='time1'>{time.minutes}</div>
                <div className='time1'>{time.seconds}</div>
            </div>
            <div className='time_item1'>
                <div className='time2'></div>
                <p>:</p>
                <div className='time2'></div>
                <p>:</p>
                <div className='time2'></div>
            </div>
           </div>
        </div>
    );
}