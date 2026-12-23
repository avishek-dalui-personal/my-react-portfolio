import React from 'react'

const AboutJobRoleCard = (props) => {
  return (
    <div className='border-t-1 border-[#2A2A3A] w-full relative py-[24px]'>
        <div className='space-grotesk text-[#C8FF5A] text-[16px] font-medium absolute top-[25px] left-0'>{props.aboutJobRoleCount}</div>
        <div className='pl-[50px]'>
            <h4 className='text-[#F4F4F6] space-grotesk font-medium text-[22px] mb-[4px]'>
                {props.aboutJobRoleTitle}
            </h4>
            <p className='text-[16px] text-[#9C9CB2]'>
                {props.aboutRoleDesDetl}
            </p>
        </div>
    </div>
  )
}

export default AboutJobRoleCard
