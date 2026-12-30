import React, { useState } from 'react'
import Logo from './Logo'
import Navbar from './Navbar'
import Button from './Button'
import Popup from '../sections/Popup'
import { X } from 'lucide-react'

import { useEffect } from 'react';


const Header = () => {

 const [isOpen, setIsOpen] = useState(false);


 const [sticky, setSticky] = useState(false);

 useEffect(() => {
 
     const handleScroll = () => {
       if (window.scrollY > 100) {
         setSticky(true);
       } else {
         setSticky(false);
       }
     };
 
     window.addEventListener('scroll', handleScroll);
 
     return () => {
       window.removeEventListener('scroll', handleScroll);
     };
 
   }, []);


  return (

    <>
    <section className={`headerNavbar pt-[24px] bg-[url('/images/glow-bg.png')] bg-cover bg-right-top bg-no-repeat  z-30 transition-all duration-500 ease-in-out ${sticky? 'fixed  top-0 left-0 z-50 bg-[#12121A] shadow-lg w-full' : 'relative'}`}>
        <div className='container mx-auto px-4'>
            <div className='border border-[#2A2A3A] p-[12px] rounded-[90px] flex justify-between items-center gap-6'>
                <Logo />
                <Navbar />
                <div className='md:flex gap-2 hidden'>

                     <Button color={'black'} text="Let's Talk" onClickh={()=>{
                   setIsOpen(true);
                }} />
                 <Button  onClickh={() => window.open('../cv/Avishek_Dalui_Resume.pdf')} color={'black'} targEt={"_blank"} text="Download CV"/>


                </div>
               
            </div>
                   
        </div>
       

     
    </section>

       { isOpen ? (

      <div className='fixed z-40 top-0 left-0 bg-[rgba(18,18,26,0.9)] backdrop-blur-xs w-full h-[100%] flex items-center justify-center'>
            <div className='min-w-[700px] bg-[#1B1B28] rounded-[40px] border border-[#2A2A3A] animate-[popupIn_0.4s_ease-out] relative'>
                    <button
                    onClick={() => setIsOpen(false)}
                    className="text-white absolute top-[2%] right-[2%] cursor-pointer"
                  >
                  
                    <X size={30} />
                  </button>
                  <Popup />
            </div>

       </div>

      )  :  null
       
      } 

      </>         

  )
}

export default Header
