import React from 'react'

const RightBanner = () => {
  return (
    <div className="bg-[url('/images/heroVisual-bg.svg')] bg-cover bg-center bg-no-repeat w-[520px] h-[400px] md:h-[640px] overflow-hidden rounded-[40px] border-[#2A2A3A] border relative w-full">
       <img src='./images/avi.png' className='w-full h-[100%] object-cover' alt='hero' />
       <div className='bg-[rgba(27,27,40,0.9)] border border-[#2A2A3A] rounded-[24px] absolute top-[20px] md:top-[50px] left-[20px] md:left-[25px] max-w-[172px] px-[18px] py-[16px] shadow-[0_10px_40px_rgba(27,27,40,0.9)]'>
          <h3 className='space-grotesk text-[#C8FF5A] text-[30px] md:text-[40px] font-bold'>13+</h3>
          <p className='text-[13px] font-normal text-[#9C9CB2]'>Years of experience</p>
       </div>


       <div className='bg-[rgba(27,27,40,0.9)] border border-[#2A2A3A] rounded-[24px] absolute bottom-[35%] right-[25px] max-w-[235px] px-[18px] py-[15px] shadow-[0_10px_40px_rgba(27,27,40,0.9)]'>
         
          <p className='text-[14px] font-normal text-[#F4F4F6]'>React · Shopify · WordPress</p>
       </div>

        <div className='bg-[rgba(27,27,40,0.9)] border border-[#2A2A3A] rounded-[24px] absolute bottom-[20px] md:bottom-[50px] right-[20px] md:right-[25px] max-w-[172px] px-[18px] py-[16px] shadow-[0_10px_40px_rgba(27,27,40,0.9)]'>
          <h3 className='space-grotesk text-[#C8FF5A] text-[30px] md:text-[40px] font-bold'>200+</h3>
          <p className='text-[13px] font-normal text-[#9C9CB2]'>Projects delivered</p>
       </div>
    </div>
  )
}

export default RightBanner
