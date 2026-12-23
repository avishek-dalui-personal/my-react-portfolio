import React from 'react'
import LeftBanner from './LeftBanner'
import RightBanner from './RightBanner'

const Banner = () => {
  return (
    <section className="bg-[url('/images/glow-bg.png')] bg-size-[70%] bg-right-top bg-no-repeat min-h-[860px]">
       <div className='container mx-auto px-4 py-[96px] flex flex-col lg:flex-row  w-full'>
            <div className='lg:w-3/3 order-2 lg:order-1'>
                <LeftBanner />
            </div>
            <div className='mb-8 lg:mb-0 lg:w-2/3 order-1 lg:order-2'>
                 <RightBanner />
            </div>
           
       </div>
    </section>
  )
}

export default Banner
