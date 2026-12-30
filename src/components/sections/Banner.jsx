import React from 'react'
import LeftBanner from './LeftBanner'
import RightBanner from './RightBanner'
import ThreeBackground from './ThreeBackground'

const Banner = () => {
  return (
    <section className="bg-[url('/images/glow-bg.png')] bg-size-[70%] bg-right-top bg-no-repeat min-h-[860px] overflow-hidden">
      <ThreeBackground />
       <div className='container mx-auto px-4 py-[60px] lg:py-[96px] flex flex-col lg:flex-row  w-full relative z-10'>
            <div className='lg:w-3/3'>
                <LeftBanner />
            </div>
            <div className='mb-8 mt-[45px] lg:mb-0 lg:w-2/3 lg:mt-0'>
                 <RightBanner />
            </div>
           
       </div>
    </section>
  )
}

export default Banner
