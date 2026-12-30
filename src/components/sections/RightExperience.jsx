import React from 'react'

const RightExperience = (props) => {
  return (
    <>


     {props.experienceCompany.map((elem, indx)=>{

        return    <div id='indx' className='grid  md:grid-cols-[20%_3%_75%] gap-4 flex-wrap lg:flex-nowrap'>
        <div>
            <span className='text-[#9C9CB2] text-[15px] font-medium'>{elem.date}</span>
        </div>
        <div>
            <div className='w-[18px] h-[100%]'>
                <span className={`block w-[16px] h-[16px] rounded-[50%] ml-[-7px] 
                    ${elem.isActive ? "bg-[#C8FF5A]" :
                    "bg-[#1B1B28] border border-[#2A2A3A]" 
                    }`}></span>
                <div className='w-[2px] h-[100%] bg-[#2A2A3A]'>
                </div>
            </div>            
        </div>
        <div className='pb-[30px] lg:pr-[15px]'>
            <h3 className='space-grotesk text-[24px] font-medium mb-[10px] text-[#F4F4F6]'>{elem.designation}</h3>
            <h4 className='text-[#C8FF5A] text-[16px] font-medium my-[8px]'>{elem.companyName}</h4>
            <p className='text-[#9C9CB2] text-[16px] font-normal'>
               {elem.companyDescr}
            </p>
        </div>
     </div>

     })}
     

    </>
    
  )
}

export default RightExperience
