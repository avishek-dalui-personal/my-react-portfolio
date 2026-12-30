import React from 'react'
import { useState } from 'react';

const SkillCard = (props) => {

      const [activeIndex, setActiveIndex] = useState(null);
 


  return (

    <>


    
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                {props.skillDataList.map(function(elem, idx){

                    return  <div key={idx} onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}  className={`bg-[#12121A] border border-[#2A2A3A] rounded-[32px] p-[30px] flex flex-col gap-y-[22px] transition-all hover:bg-[rgba(124,92,255,0.2)] md:last:col-span-2   ${activeIndex === idx
                                ? "bg-[rgba(124,92,255,0.2)]"
                                : "bg-[#12121A] hover:bg-[rgba(124,92,255,0.2)]"
                            }  `} >
                        <h4 className='space-grotesk'>{elem.number}</h4> 
                        <h3 className='space-grotesk text-[24px] text-[#F4F4F6] font-medium'>{elem.title}</h3>
                        <p className='text-[16px] font-normal text-[#9C9CB2]'>{elem.description}</p>
                        <div className='flex flex-wrap gap-2'>
                            {/* <span className='block bg-[#1B1B28] rounded-[99px] border border-[#2A2A3A] px-[16px] py-[6px]'>HTML5</span>
                            <span className='block bg-[#1B1B28] rounded-[99px] border border-[#2A2A3A] px-[16px] py-[6px]'>CSS3</span>
                            <span className='block bg-[#1B1B28] rounded-[99px] border border-[#2A2A3A] px-[16px] py-[6px]'>JavaScript</span>
                            <span className='block bg-[#1B1B28] rounded-[99px] border border-[#2A2A3A] px-[16px] py-[6px]'>React.js</span>
                            <span className='block bg-[#1B1B28] rounded-[99px] border border-[#2A2A3A] px-[16px] py-[6px]'>Bootstrap</span>
                            <span className='block bg-[#1B1B28] rounded-[99px] border border-[#2A2A3A] px-[16px] py-[6px]'>Tailwind CSS</span> */}
                             
                             {elem.skills.map(function(skill, i){
                                  
                               return   <span key={i} className='block bg-[#1B1B28] rounded-[99px] border border-[#2A2A3A] px-[16px] py-[6px]'>{skill}</span>

                             })}
                        </div>
                    </div>

                })}
         </div> 
    </>
  )
}

export default SkillCard
