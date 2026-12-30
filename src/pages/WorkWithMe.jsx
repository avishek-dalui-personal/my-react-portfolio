import React from 'react'
import TagSubTitle from '../components/sections/TagSubTitle'
import TitleSection from '../components/sections/TitleSection'
import WorkWithCard from '../components/sections/WorkWithCard'

const WorkWithMe = () => {

    const workWithData = [

        {
            number: "01",
            workExp: "13+",
            isActive: true,
            title: "Years of Experience",
            description:"Over a decade of shipping websites for agencies, startups and brands — I know what works, and what breaks."
        },

        {
            number: "02",           
            isActive: false,
            title: "Pixel-Perfect UI",
            description:"Figma designs translated into code with obsessive accuracy: spacing, type, states and details."
        },

        {
            number: "03",            
            isActive: false,
            title: "Responsive Development",
            description:"Layouts that adapt beautifully across every screen, tested on real devices and browsers."
        },

        {
            number: "04",           
            isActive: false,
            title: "Creative Problem-Solving",
            description:"Complex briefs turned into clear, elegant solutions — without over-engineering."
        },

        {
            number: "05",
            workExp: false,
            isActive: false,
            title: "Attention to Detail",
            description:"Micro-interactions, accessibility and performance polished before launch, not after."
        }

    ]

  return (
    <section className='py-[60px] lg:py-[96px]'>
        <div className='container mx-auto px-4'>
              <div>
                <TagSubTitle tagText="05 — Why Work With Me" />
                <TitleSection titileSecText="What you get when we build together." />
            </div>
            <div className='mt-[60px]'>
                <WorkWithCard workWithList={workWithData} />
            </div>
        </div>
    </section>
  
  )
}

export default WorkWithMe
