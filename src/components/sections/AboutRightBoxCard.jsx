import React from 'react'

const AboutRightBoxCard = (props) => {
  return (
    <div className='w-[30%]'>
        <div className='bg-[#12121A] border border-[#2A2A3A] rounded-[24px] max-w-[100%] px-[18px] py-[18px]'>
            <h3 className='space-grotesk text-[#C8FF5A] text-[28px] md:text-[48px] font-bold'>{props.aboutJobEx}</h3>
            <p className='text-[14px] font-normal text-[#9C9CB2]'>{props.aboutJobParg}</p>
       </div>
    </div>
  )
}

export default AboutRightBoxCard
