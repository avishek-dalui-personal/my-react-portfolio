import React from 'react'
import TagSubTitle from '../components/sections/TagSubTitle'
import TitleSection from '../components/sections/TitleSection'
import SkillCard from '../components/sections/SkillCard'

const Skills = () => {

  const skillsData = [
  {
    number: "01",
    title: "Frontend Development",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Bootstrap",
      "Tailwind CSS"
    ]
  },
  {
    number: "02",
    title: "CMS & Commerce",
    skills: [
      "WordPress",
      "Elementor",
      "WooCommerce"
    ]
  },
  {
    number: "03",
    title: "Shopify",
    skills: [
      "Shopify",
      "Liquid",
      "Custom Sections"
    ]
  },
  {
    number: "04",
    title: "Design & Motion",
    skills: [
      "Figma",
      "Photoshop",
      "GSAP",
      "ScrollTrigger"
    ]
  },
  {
    number: "05",
    title: "AI-Assisted Web Development",
    description: "Using AI tools like ChatGPT and Claude to accelerate web development, generate and refine code, troubleshoot issues, improve UI designs, and streamline frontend development workflows.",
    skills: [
      "AI-Assisted Web Development"
    ]
  }
];
  

  return (

    <section className='bg-[#181825] py-[60px] lg:py-[96px]'>
        <div className='container mx-auto px-4 py-2.5'>
          <div>
              <TagSubTitle tagText="02 — Skills" />
              <TitleSection titileSecText="Tools of the trade, sharpened over 13 years." />
          </div>
           <div className='mt-[56px]'>
              <SkillCard skillDataList={skillsData} />
              
           </div>
        </div>
    </section>
    
  )
}

export default Skills
