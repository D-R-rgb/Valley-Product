import React, { useContext, useRef, useState } from 'react';
import { FaUserLarge, FaUserCheck, FaUserMinus } from "react-icons/fa6";
import { FaUserTie } from "react-icons/fa";
import { FaUserPlus } from "react-icons/fa6";
import { HiEye, HiEyeOff } from "react-icons/hi";
import { MdEmail } from "react-icons/md";
import { SiGnuprivacyguard } from "react-icons/si";
import { Context } from '../Context';
import { CgProfile } from "react-icons/cg";
import { FcPlus } from "react-icons/fc";
import { FaGooglePlus, FaFacebook, FaGithub } from "react-icons/fa6";
import { AiFillTwitterCircle } from "react-icons/ai";
import { IoLogoAppleAppstore } from "react-icons/io5";
export default function Singin() {
  const [eye, setEye] = useState(false)
  const [possword, setPossword] = useState(false)
  const [value, setValue] = useState('')
  const [signbul, setSignbul] = useState(false)
  const [color, setColor] = useState(false)
  const $ = useContext(Context)
  const signContRef = useRef(null);
  const [inup, setInup] = useState(false)
  const [inupBul, setInupBul] = useState(false)
  const [icon,setIcon] = useState(false)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  const handleMouseMove = (e) => {
    if (signContRef.current) {
      const x = e.pageX - signContRef.current.offsetLeft;
      const y = e.pageY - signContRef.current.offsetTop;

      signContRef.current.style.setProperty('--x', x + 'px');
      signContRef.current.style.setProperty('--y', y + 'px');
    }
  };
  const remove = () => {
    if (signContRef.current) {
      signContRef.current.classList.remove('sig');
    }
  };

  const add = () => {
    if (signContRef.current) {
      signContRef.current.classList.add('sig');
    }
  };


  return (
    <div className='register_container' style={{ background: eye ? 'black' : 'rgb(189, 189, 189)' }}>


<FaUserPlus 
  style={{ 
    opacity: icon ? '0' : '1', 
    color: !eye ? 'rgb(255, 255, 255)' : 'transparent',
    transition: eye ? '0s ': '.4s',
    display: eye ? 'none ': 'flex'
  }} 
/>  

<CgProfile 
  style={{ 
    opacity: icon ? '1' : '0', 
    color: !eye ? 'rgb(255, 255, 255)' : 'transparent' ,
    transition: eye ? '0s ': '.4s',
      display: eye ? 'none ': 'flex'
  }} 
/>
      


      <div className='sign_cont ' style={{ '--hover': 'white' }} ref={signContRef} onMouseMove={handleMouseMove}>
        <form className='signup_item' style={{ paddingTop: !inup ? '0px' : '' }}>
          <h1 style={{ scale: inupBul ? '0' : '1' }}>{inup ? 'Sign in' : 'Sign up '}</h1>

          {inup ? <>
            <div className='name1 name' style={{ scale: inupBul ? '0' : '1' }}><FaUserLarge style={{ background: !eye ? '' : 'rgba(59, 59, 59, 0.74)' }} /> <input type='text' autoComplete="username" placeholder='Type your username' style={{ background: !eye ? '' : 'rgba(59, 59, 59, 0.74)' }} /> </div>
            <div className=' pasword  name' style={{ scale: inupBul ? '0' : '1' }}><SiGnuprivacyguard style={{ background: !eye ? '' : 'rgba(59, 59, 59, 0.74)' }} /> <div className='pasword_item' style={{ background: !eye ? '' : 'rgba(59, 59, 59, 0)' }} ><input className='inp' autoComplete="current-password" maxLength={10} onChange={(e) => { setValue(e.target.value) }} style={{ background: !eye ? '' : 'rgba(59, 59, 59, 0)', color: eye ? 'black' : 'white',  transition: possword ? '' : '0s' }} type={!possword ? 'password' : 'text'} placeholder='Type your password' />{eye ? <HiEye onClick={() => {
              remove()
              setPossword(!possword)
              setTimeout(() => {
                setEye(!eye)
              }, 200);
            }} />
              :
              <HiEyeOff onClick={() => {
                if (value === '') {
                  remove()
                  setSignbul(true)
                  
                }
                else {
                
                  add()
                  setEye(!eye)
                  setTimeout(() => {
                    setPossword(!possword)
                  }, 100);
                  setColor(!color)
                  // window.location = '/';
                }
              }} />}</div> </div>
          </> :
            <>
              <div className='name' style={{ scale: inupBul ? '0' : '1' }}><MdEmail style={{ background: !eye ? '' : 'rgba(59, 59, 59, 0.74)' }} /><input style={{ background: !eye ? '' : 'rgba(59, 59, 59, 0.74)', pointerevents: !eye ? 'none' : '' }} type='email' placeholder='Type your email' /></div>
              <div className='name' style={{ scale: inupBul ? '0' : '1' }}><FaUserLarge style={{ background: !eye ? '' : 'rgba(59, 59, 59, 0.74)' }} /> <input style={{ background: !eye ? '' : 'rgba(59, 59, 59, 0.74)' }} type='text' placeholder="Type your username" autoComplete="username" /></div>
              <div className='name3 name' style={{ scale: inupBul ? '0' : '1' }}><SiGnuprivacyguard style={{ background: !eye ? '' : 'rgba(59, 59, 59, 0.74)' }} /><div className='pasword_item' style={{ background: !eye ? '' : 'transparent' }} > <input onChange={(e) => { setValue(e.target.value) }} autoComplete="password" maxLength={10} style={{ background: !eye ? '' : 'rgba(59, 59, 59, 0)', color: eye ? 'black' : 'white', boxShadow: eye ? '0px 0px 0px ' : '', transition: possword ? '' : '0s' }} type={!possword ? 'password' : 'text'} placeholder='Type your password' />{eye ? <HiEye onClick={() => {
                remove()
                setPossword(!possword)
                setTimeout(() => {
                  setEye(!eye)
                }, 200);
              }} />
                :
                <HiEyeOff onClick={() => {
                  if (value === '') {
                    setSignbul(true)
                  }
                  else {
                    setIcon()
                    add()
                    setEye(!eye)
                    setTimeout(() => {
                      setPossword(!possword)
                    }, 100);
                    setColor(!color)
                    // window.location = '/';
                  }
                }} />}</div>

              </div></>
          }

          {/* box-shadow: inset 5px 5px 6px rgb(0, 0, 0), inset -5px -5px 10px rgb(253, 253, 253); */}
          <div className='inup_container'>

            <div className='inup_column'>
              <div className='in_up'>
                <FaUserPlus style={{ opacity: !inup ? '1' : '0', color: !inup ? ' lime' : 'white', scale: !inup ? '1' : '' }} />
                <CgProfile style={{ opacity: !inup ? '0' : '1', color: inup ? ' lime' : 'white', scale: inup ? '1' : '' }} />
                <div className='inup_button' style={{ left: inup ? '0px' : '', width: !inupBul ? '' : '100%' }} onClick={() => {
                  setValue('')
                  remove()
                  setInupBul(true)
                  setIcon(!icon)
                  setTimeout(() => {
                    setInup(!inup)
                  }, 360);
                  setEye(false)
                  setTimeout(() => {
                    setInupBul(false)
                  }, 400);
                  setPossword(false)


                }}></div>

              </div>
              <div className='effect_button' style={{ scale: inupBul ? '0' : '1' }}>
                <h2 >{inup ? 'Sign in' : `Sign up  `}</h2>
                <button >{inup ? 'Sign in' : `Sign up  `}</button>
              </div>
            </div>
            <div className='registr'><FaGooglePlus /> <FaFacebook /> <FaGithub /><AiFillTwitterCircle /><IoLogoAppleAppstore /></div>
          </div>


        </form>
      </div>


      <div className='user_in_up'>

      </div>

    </div>
  )
}