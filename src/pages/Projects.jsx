import React from 'react'
import TagSubTitle from '../components/sections/TagSubTitle'
import TitleSection from '../components/sections/TitleSection'
import ProjectsCard from '../components/sections/ProjectsCard';

const Projects = () => {

  const projectData = [
  {
    number: "01",
    category: "E-COMMERCE · SHOPIFY",
    title: "Lumière Jewels",
    image: "/images/work-balla.jpg",
    description: "A premium Shopify storefront with custom Liquid sections, quick-view and a conversion-focused checkout flow.",
    skills: ["Shopify", "Liquid", "GSAP"]
  },
  {
    number: "02",
    category: "CORPORATE WEBSITE · WORDPRESS",
    title: "Orbit Digital Agency",
    image: "/images/work-oasth.jpg",
    description: "A bold agency website built with Elementor and custom widgets.",
    skills: ["WordPress", "Elementor", "Tailwind CSS"]
  },
  {
    number: "03",
    category: "WEB APP · REACT JS",
    title: "Pulse Fitness",
    image: "/images/portfolio.jpg",
    description: "A responsive React dashboard with workout analytics.",
    skills: ["React.js", "Tailwind CSS", "Figma"]
  },
  {
    number: "04",
    category: "PORTFOLIO · MOTION DESIGN",
    title: "Noir Studio",
    image: "/images/work-road.jpg",
    description: "An immersive, scroll-driven portfolio with GSAP ScrollTrigger transitions.",
    skills: ["GSAP", "ScrollTrigger", "JavaScript", "WordPress", "Elementor"]
  }
];

  return (

    <>
      <section className='py-[96px]'>
          <div className='container mx-auto px-4 py-2.5'>
              <div>
                <TagSubTitle tagText="03 — Featured Projects" />
                <TitleSection titileSecText="Selected work that moves the needle." />
              </div>
              <div className='mt-[80px]'>
                  <ProjectsCard projectList={projectData} />
                  
              </div>
          </div>
      </section>
    </>   
  )
}

export default Projects
