import React from 'react'
import TagSubTitle from '../components/sections/TagSubTitle'
import TitleSection from '../components/sections/TitleSection'
import ProjectsCard from '../components/sections/ProjectsCard';

const Projects = () => {

  const projectData = [
  {
    number: "01",
    category: "E-COMMERCE · SHOPIFY",
    title: " Bella Leigh - Shopify Store",
    image: "/images/work-balla.jpg",
    description: "A premium Shopify storefront with custom Liquid sections, quick-view and a conversion-focused checkout flow.",
    skills: ["Shopify", "Liquid", "Javascript"],
    livePreview: "https://www.bellaleigh.com/",
    ViewProject:false
  },
  {
    number: "02",
    category: "CORPORATE WEBSITE · WORDPRESS",
    title: "Oast House Ventures",
    image: "/images/work-oasth.jpg",
    description: "A bold agency website built with Elementor and custom widgets.",
    skills: ["WordPress", "Elementor", "Tailwind CSS", "Javascript"],
    livePreview: "https://www.oasthouseventures.com/",
    ViewProject:false
  },
  {
    number: "03",
    category: "WEB APP · REACT JS",
    title: "My Portfolio",
    image: "/images/portfolio.jpg",
    description: "A modern, responsive portfolio website built with React and Tailwind CSS, showcasing my skills, experience, and selected projects with a clean UI and smooth interactions.",
    skills: ["React.js", "Tailwind CSS", "Figma"],
    LivePreview: "http://localhost:5173/",
    ViewProject: "https://github.com/avishek-dalui-personal/my-react-portfolio"
  },
  {
    number: "04",
     category: "CORPORATE WEBSITE · WORDPRESS",
    title: "Road Race Rally Prints",
    image: "/images/work-road.jpg",
    description: "A dynamic racing-themed website featuring immersive visuals, smooth GSAP scroll animations, and engaging interactive transitions.",
    skills: ["GSAP", "ScrollTrigger", "JavaScript", "WordPress", "Elementor"],
    livePreview: "https://roadracerallyprints.com/",
    ViewProject:false
  },
  {
    number: "05",
    category: "E-COMMERCE · SHOPIFY",
    title: "Edited by Ivory – Shopify Store",
    image: "/images/work-edited.jpg",
    description: "A premium Shopify storefront with custom Liquid sections, quick-view and a conversion-focused checkout flow.",
    skills: ["Shopify", "Liquid", "Javascript"],
    livePreview: "https://editedbyivory.ie/",
    ViewProject:false
  },
   {
    number: "06",
     category: "CORPORATE WEBSITE · WORDPRESS",
    title: "Mode Photo",
    image: "/images/work-mode.jpg",
    description: "A modern property photography and marketing website showcasing professional photography, videography, drone services, and immersive visual content with a clean, responsive design.",
    skills: ["WordPress", "Elementor", "Javascript"],
    livePreview: "https://modephoto.co.uk/",
    ViewProject:false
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
