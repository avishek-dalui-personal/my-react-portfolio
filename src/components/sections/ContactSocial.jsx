import React from 'react'

const ContactSocial = () => {
  return (
    <>
        <div className='mt-8'>
            <h3 className='text-[#9C9CB2] text-[12px] font-medium'>EMAIL</h3>
            <div>
                <a href='mailto:avishek.dalui12@gmail.com' className='text-[#C8FF5A] text-[20px] md:text-[28px] font-medium space-grotesk'>avishek.dalui12@gmail.com</a>              
            </div>

            <h3 className='text-[#9C9CB2] text-[12px] font-medium mt-6'>PHONE</h3>
            <div>
                <a href='tel:9007126142' className='text-[#C8FF5A] text-[20px] md:text-[28px] font-medium space-grotesk'>9007126142</a>              
            </div>

            <div className='flex w-full flex-wrap gap-2.5 mt-3.5'>
                <a href='#' target='_balnk' className='text-[#1B1B28] border border-[#39394a] rounded-[99px] px-[18px] py-[8px] text-[#b1b1c8] font-medium hover:scale-104 hover:transition-all hover:ease-in-out hover:duration-300'>LinkedIn ↗</a>
                <a href='#' target='_balnk' className='text-[#1B1B28] border border-[#39394a] rounded-[99px] px-[18px] py-[8px] text-[#b1b1c8] font-medium hover:scale-104 hover:transition-all hover:ease-in-out hover:duration-300'>GitHub ↗</a>
            </div>
        </div>
    </>
  
  )
}

export default ContactSocial
