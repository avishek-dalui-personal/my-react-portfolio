import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex gap-6 text-[15px] font-medium text-[#9C9CB2] font-["Inter"]'>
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
  )
}

export default Navbar
