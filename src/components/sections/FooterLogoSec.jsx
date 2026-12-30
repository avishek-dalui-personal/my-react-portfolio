import React from 'react'
import { Link } from 'react-router-dom'

const FooterLogoSec = () => {
  return (
    <div className='max-w-[360px]'>        
        <Link to="/"><img src='.././images/logo.svg' className='full' alt='Logo' /></Link>
        <p className='text-[#9C9CB2] text-[16px] mt-[15px]'>
            Senior Web Designer & Frontend Developer crafting premium web experiences since 2013.
        </p>
    </div>
  )
}

export default FooterLogoSec
