import React from 'react'
import { useState } from 'react';

const WorkWithCard = (props) => {

        const [activeIndex, setActiveIndex] = useState(0);

  return (
    <>
       <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>


        {props.workWithList.map((elem, indx)=>{

            return  <div key={indx} onClick={()=> setActiveIndex(indx)} className={`border border-[#2A2A3A] rounded-[32px] p-[30px] flex flex-col gap-y-[11px] transition-all md:first:col-span-2 hover:bg-[#C8FF5A] hover:text-[#0A0A0F] ${activeIndex===indx ? "bg-[#C8FF5A] text-[#0A0A0F] active-box-workCard" : "text-[#9C9CB2]"}`}>
                     <h4 className='space-grotesk text-[#C8FF5A]'>{elem.number}</h4>
                     
                    { elem.isActive &&  (<h5 className='space-grotesk text-[72px] lg:text-[120px] font-bold leading-none my-3'>{elem.workExp}</h5>)}
                    <h3 className='space-grotesk text-[24px]  font-medium'>{elem.title}</h3>
                    <p className='text-[16px] font-normal '>{elem.description}</p>
            </div>

        })}
           

        </div>      
    </>
   
  )
}



export default WorkWithCard
