import React from 'react'
import BackToTop from './BackToTop'

const FooterBottom = () => {
  return (
    <section>
        <div className='container mx-auto px-4 py-[20px] flex flex-wrap w-full'>
             <div className="w-full md:w-1/2 lg:w-1/2">
                    <p className='tex-[#9C9CB2] text-[14px] font-normal'>© 2026 Avishek Dalui. All rights reserved.</p>
             </div>
              <div className="mt-4 md:mt-0 w-full md:w-1/2 lg:w-1/2 md:text-right">
                   <BackToTop />
             </div>
        </div>
    </section>
  )
}

export default FooterBottom
