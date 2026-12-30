import React from 'react'
import FooterLogoSec from '../sections/FooterLogoSec'
import FooterNav1 from '../sections/FooterNav1'
import FooterNav2 from '../sections/FooterNav2'
import FooterBottom from '../sections/FooterBottom'

const Footer = () => {
  return (

    <>
       <section className='bg-[#000] border-t border-t-[#000]'>
        <div className='container mx-auto px-4 py-[60px] lg:py-[96px] flex flex-wrap w-full'>
               <div className="w-full md:w-1/2 lg:w-[50%]">
                  <div className='md:pr-3.5'>
                      <FooterLogoSec />
                  </div>
                  
               </div>
              <div className="w-full md:w-1/2 lg:w-[30%]">
                  <div className='md:px-3.5'>
                      <FooterNav1 />
                  </div>
              </div>
              <div className=" mt-8 md:mt-0 w-full md:w-1/2 lg:w-[20%]">
                  <FooterNav2 />
              </div>
              <div className="w-full lg:w-[100%]">
                 <h5 className="text-[9vw] space-grotesk text-[#F4F4F6] font-bold opacity-5">Avishek Dalui</h5>
              </div>
        </div>
    </section>

    <FooterBottom />
    </>
   
  )
}

export default Footer
