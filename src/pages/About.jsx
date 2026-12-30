import React from 'react'
import LeftAbout from '../components/sections/LeftAbout'
import RightAbout from '../components/sections/RightAbout'
import Banner from '../components/sections/Banner'

const About = () => {

    const aboutBoxCards = [

    {
      aboutJobNum : "13+",
      aboutJobtext : "Years of experience"
    },

    {
      aboutJobNum : "250+",
      aboutJobtext : "Projects delivered"
    },
    

    {
      aboutJobNum : "40+",
      aboutJobtext : "Happy clients"
    }

  ]

   const aboutJobRoleList = [

    {
      aboutRoleNum : "01",
      aboutRoleTitle: "Discover & Design",
      aboutRoleDes: "Research, wireframes and high-fidelity UI in Figma — built on a consistent 8px grid and reusable components."
    },

     {
      aboutRoleNum : "02",
      aboutRoleTitle: "Build & Animate",
      aboutRoleDes: "Clean, semantic HTML, CSS and JavaScript with React, Tailwind, WordPress or Shopify — plus GSAP motion."
    },

     {
      aboutRoleNum : "03",
      aboutRoleTitle: "Launch & Optimise",
      aboutRoleDes: "Performance, accessibility and SEO tuned before go-live, with AI-assisted workflows for faster iteration."
    }

   ]
  

  return (
    <>
    
      <section className='border-t border-[#000]'>
        <div className='container mx-auto px-4 py-[60px] lg:py-[96px] flex w-full flex-wrap lg:flex-nowrap'>
              <div className='w-3/3 md:w-2/3'>
                  <div className='md:max-w-[480px] mb-8 lg:mb-0'>
                      <LeftAbout />
                  </div>

                  
              </div>
              <div className='w-3/3 lg:pl-[15px]'>
                  <RightAbout usersAboutBox={aboutBoxCards} aboutJobRole={aboutJobRoleList} />
              </div>
            
        </div>
      </section>
    </>
  )
}

export default About
