import React, { useState } from 'react'
import Logo from './Logo'
import Navbar from './Navbar'
import Button from './Button'
import Popup from '../sections/Popup'




const Header = () => {

 const [isOpen, setIsOpen] = useState(false);


  return (
    <section className="pt-[24px] bg-[url('/images/glow-bg.png')] bg-cover bg-right-top bg-no-repeat">
        <div className='container mx-auto px-4'>
            <div className='border border-[#2A2A3A] p-[12px] rounded-[90px] flex justify-between items-center gap-6'>
                <Logo />
                <Navbar />
                <Button color={'black'} text="Let's Talk" onClickh={()=>{
                   setIsOpen(true);
                }} />
            </div>
                   
        </div>
       

      { isOpen ? (

      <div className='fixed z-20 top-0 left-0 bg-[rgba(18,18,26,0.9)] w-full h-[100%] flex items-center justify-center'>
            <div className='min-w-[700px] bg-[#1B1B28] rounded-[40px] border border-[#2A2A3A] animate-[popupIn_0.4s_ease-out]'>
                    <button
                    onClick={() => setIsOpen(false)}
                    className="text-white"
                  >
                    Close
                  </button>
                  <Popup />
            </div>

       </div>

      )  :  null
       
      }
    </section>
  )
}

export default Header
