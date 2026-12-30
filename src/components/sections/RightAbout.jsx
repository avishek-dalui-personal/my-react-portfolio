import React from 'react'
import AboutRightBoxCard from './AboutRightBoxCard'
import AboutJobRoleCard from './AboutJobRoleCard'

const RightAbout = (props) => {
  return (
    <div>
       <p className='text-[18px] leading-normal  text-[#F4F4F6] font-normal leading-relaxed'>
            I’m a Senior Web Designer and Frontend Developer with 13+ years of experience turning ideas into polished, high-performing websites. I’ve worked with agencies, startups and global brands — from custom WordPress and Shopify builds to React-powered interfaces and motion-rich experiences.
       </p>

       <p className='text-[18px] leading-normal  text-[#9C9CB2] font-normal leading-relaxed mt-[24px]'>
            My approach is simple: start with the user, design a system, then craft every pixel in code. Clean structure, thoughtful spacing and smooth interaction — delivered fast, with AI-assisted workflows that keep quality high and iteration quick.
       </p>
       <div className='flex gap-2 md:gap-5 mt-7 flex-wrap'>
        {props.usersAboutBox.map(function(elem, idx){

          return  <AboutRightBoxCard key={idx} aboutJobEx={elem.aboutJobNum} aboutJobParg={elem.aboutJobtext} />

        })}
         
       </div>

        <div className='mt-[40px]'>
          {props.aboutJobRole.map(function(elem2, idx2){      
             return  <AboutJobRoleCard key={idx2} aboutJobRoleCount={elem2.aboutRoleNum} aboutJobRoleTitle={elem2.aboutRoleTitle} aboutRoleDesDetl={elem2.aboutRoleDes} />
          })}
          
        </div>

    </div>
  )
}

export default RightAbout
