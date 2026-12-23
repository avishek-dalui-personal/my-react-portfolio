import React from 'react'
import LeftBanner from './LeftBanner'
import RightBanner from './RightBanner'

const Banner = () => {
  return (
    <section className="bg-[url('/images/glow-bg.png')] bg-size-[70%] bg-right-top bg-no-repeat min-h-[860px]">
       <div className='container mx-auto px-4 py-[96px] flex w-full'>
            <div className='w-3/3'>
                <LeftBanner />
            </div>
            <div className='w-2/3'>
                 <RightBanner />
            </div>
           
       </div>
    </section>
  )
}

export default Banner
