import React from 'react'
import { NavLink } from 'react-router-dom'
import { useState } from 'react';

const Navbar = () => {

  const [isOpen, setIsOpen] = useState(false);


  return (

     <>
      
     <div className='hidden md:flex gap-6 text-[15px] font-medium text-[#9C9CB2] font-["Inter"]'>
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

        <button className="order-[3] md:hidden text-3xl"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? '✕' : '☰'}
          </button>

       <div className={`${isOpen ? 'block' : 'hidden'} md:hidden text-white p-5 absolute z-20 left-0 top-[17%] w-full bg-[rgba(10,10,15,0.9)]`}>
               <div className='container mx-auto px-4'>
                       <ul className="flex flex-col gap-5">

                    <li onClick={() => setIsOpen(false)}>
                        <a href="#home">Home</a>
                    </li>

                    <li onClick={() => setIsOpen(false)}>
                        <a href="#about">About</a>
                    </li>

                    <li onClick={() => setIsOpen(false)}>
                        <a href="#skills">Skills</a>
                    </li>

                    <li onClick={() => setIsOpen(false)}>
                        <a href="#contact">Contact</a>
                    </li>

                </ul>
               </div>
             

            </div>

     </>    

  )
}

export default Navbar
