import React from 'react'
import Button from '../global/Button'
import TagSubTitle from './TagSubTitle'
import { useNavigate } from 'react-router-dom'

const LeftBanner = () => {

    const navigate = useNavigate()

  return (
    <div className='lg:pr-[64px]'>
         <TagSubTitle tagText="Available for new projects · 2027" />
        <h2 className='text-[44px] md:text-[64px] lg:text-[84px] space-grotesk font-medium text-[#F4F4F6] leading-none mt-[30px] max-w-[100%] lg:max-w-[460px] mb-[30px]'>
            Hi, I'm a <span className='instrument-serif italic text-[#C8FF5A]'>Web Designer</span> & Frontend Developer.
        </h2>
        <p className='text-[18px] leading-normal max-w-[100%] md:max-w-[90%] text-[#9C9CB2] font-normal'>
            13+ years of crafting pixel-perfect interfaces and fast, scalable websites for agencies, startups and global brands — from custom WordPress and Shopify builds to React-powered products and motion-rich experiences.
        </p>

        <div className='flex gap-2 mt-[30px]'>
            <Button color={'black'} text={'View My Work'} onClickh={() => navigate('/projects')} />     
            <Button color={'white'} bg={'black'} text={'Contact Me'} stroke={'1px solid #fff'} onClickh={() => navigate('/contact')} />  
        </div>

        

    </div>
   
  )
}

export default LeftBanner
