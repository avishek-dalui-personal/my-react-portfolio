import React from 'react'
import { NavLink } from 'react-router-dom'
import { useState } from 'react';
import Button from './Button';
import Popup from '../sections/Popup'
import { X } from 'lucide-react'


const Navbar = () => {
     
    
  
  const [isOpen, setIsOpen] = useState(false);


   


  


  return (

     <>
      
     <div className='hidden lg:flex gap-6 text-[15px] font-medium text-[#9C9CB2] font-["Inter"]'>
          <NavLink to='/' className={
               ({isActive }) => isActive ? "text-[#C8FF5A] font-medium" : "text-white hover:text-[#C8FF5A] transition-all duration-300"

          }>Home</NavLink>
          <NavLink to='/about' className={
               ({isActive }) => isActive ? "text-[#C8FF5A] font-medium" : "text-white hover:text-[#C8FF5A] transition-all duration-300"

          }>About</NavLink>
          <NavLink to='/skill' className={
               ({isActive }) => isActive ? "text-[#C8FF5A] font-medium" : "text-white hover:text-[#C8FF5A] transition-all duration-300"

          }>Skills</NavLink>
          <NavLink to='/projects' className={
               ({isActive }) => isActive ? "text-[#C8FF5A] font-medium" : "text-white hover:text-[#C8FF5A] transition-all duration-300"

          }>Projects</NavLink>
          <NavLink to='/experience' className={
               ({isActive }) => isActive ? "text-[#C8FF5A] font-medium" : "text-white hover:text-[#C8FF5A] transition-all duration-300"

          }>Experience</NavLink>
          <NavLink to='/contact' className={
               ({isActive }) => isActive ? "text-[#C8FF5A] font-medium" : "text-white hover:text-[#C8FF5A] transition-all duration-300"

          }>Contact</NavLink>
     </div>

        <button className="order-[3] lg:hidden text-3xl"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? '✕' : '☰'}
          </button>

       <div className={`${isOpen ? 'translate-y-[0%] transition-all duration-300' : 'translate-y-[-180%] transition-all duration-300'} lg:hidden text-white p-5 absolute z-50 left-0 top-0 w-full backdrop-blur-xs bg-[rgba(10,10,15,0.8)] h-[100%] fixed`}>
           <button className="order-[3] lg:hidden text-3xl absolute top-4 right-4"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? '✕' : '☰'}
          </button>
               <div className='container mx-auto px-4 flex flex-col gap-y-4 pt-8 h-[100%] justify-center items-center'>
                      
             
                         <NavLink
                              to='/'
                              onClick={() => setIsOpen(false)}
                              className={({ isActive }) =>
                                   isActive
                                   ? "text-[#C8FF5A] font-medium"
                                   : "text-white hover:text-[#C8FF5A] transition-all duration-300"
                              }
                              >
                              Home
                              </NavLink>

                              <NavLink
                              to='/about'
                              onClick={() => setIsOpen(false)}
                              className={({ isActive }) =>
                                   isActive
                                   ? "text-[#C8FF5A] font-medium"
                                   : "text-white hover:text-[#C8FF5A] transition-all duration-300"
                              }
                              >
                              About
                              </NavLink>

                              <NavLink
                              to='/skill'
                              onClick={() => setIsOpen(false)}
                              className={({ isActive }) =>
                                   isActive
                                   ? "text-[#C8FF5A] font-medium"
                                   : "text-white hover:text-[#C8FF5A] transition-all duration-300"
                              }
                              >
                              Skills
                              </NavLink>

                              <NavLink
                              to='/projects'
                              onClick={() => setIsOpen(false)}
                              className={({ isActive }) =>
                                   isActive
                                   ? "text-[#C8FF5A] font-medium"
                                   : "text-white hover:text-[#C8FF5A] transition-all duration-300"
                              }
                              >
                              Projects
                              </NavLink>

                              <NavLink
                              to='/experience'
                              onClick={() => setIsOpen(false)}
                              className={({ isActive }) =>
                                   isActive
                                   ? "text-[#C8FF5A] font-medium"
                                   : "text-white hover:text-[#C8FF5A] transition-all duration-300"
                              }
                              >
                              Experience
                              </NavLink>

                              <NavLink
                              to='/contact'
                              onClick={() => setIsOpen(false)}
                              className={({ isActive }) =>
                                   isActive
                                   ? "text-[#C8FF5A] font-medium"
                                   : "text-white hover:text-[#C8FF5A] transition-all duration-300"
                              }
                              >
                              Contact
                              </NavLink>
                  


               <div className='flex gap-2 md:hidden'>

                     {/* <Button color={'black'} text="Let's Talk" onClickh={()=>{
                   setIsOpen(true);
                }} /> */}
                 <Button  onClickh={() => window.open('../cv/Avishek_Dalui_Resume.pdf')} color={'black'} targEt={"_blank"} text="Download CV"/>


                </div>

               </div>
             

            </div>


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

export default Navbar
