import React from 'react'
import { NavLink } from 'react-router-dom'

const FooterNav1 = () => {
  return (

    <div>
        <h4 className='text-[12px] text-[#9C9CB2] mb-4'>ELSEWHERE</h4>
        <div className='text-[15px] font-medium text-[#9C9CB2] flex flex-col gap-y-4  font-["Inter"]'>
          <NavLink to='https://www.linkedin.com/in/avishek-dalui-dalui-2226aa68/' className={
               ({isActive }) => isActive ? "text-[#C8FF5A] font-medium" : "text-white hover:text-[#C8FF5A] transition-all duration-300"

          }>LinkedIn</NavLink>
          <NavLink to='https://github.com/avishek-dalui-personal' className={
               ({isActive }) => isActive ? "text-[#C8FF5A] font-medium" : "text-white hover:text-[#C8FF5A] transition-all duration-300"

          }>GitHub</NavLink>        
         
     </div>
    </div>

  )
}

export default FooterNav1
