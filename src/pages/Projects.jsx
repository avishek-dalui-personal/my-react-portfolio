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
  },
  {
    number: "07",
     category: "CORPORATE WEBSITE · CUSTOM",
    title: "Beek Agri & Beek Montage",
    image: "/images/work-beek.jpg",
    description: "Pixel-perfect corporate websites converted from Figma — reusable sections, mobile-friendly, cross-browser compatible.",
    skills: ["HTML", "CSS", "Javascript", "jQuery"],
    livePreview: "https://beekagri.nl/en/",
    ViewProject:false
  },
   {
    number: "08",
     category: "CORPORATE WEBSITE · WORDPRESS",
    title: "Rockfort Recruitment",
    image: "/images/work-rock.jpg",
    description: "Designed and developed responsive business websites for UK-based clients from Figma designs. Built clear service sections, contact forms and consistent page layouts, and optimised each site for desktop, tablet and mobile.",
    skills: ["WordPress", "Elementor", "Javascript", "jQuery"],
    livePreview: "https://rockfortrecruitment.com/",
    ViewProject:false
  },
  {
    number: "09",
     category: "E-COMMERCE · SHOPIFY",
    title: "Zorba Diamond",
    image: "/images/work-zorba.jpg",
    description: "Built responsive brand and e-commerce websites for jewellery clients in India. Created custom homepage sections, product showcase layouts, and mobile-friendly navigation while maintaining consistency with each brand’s visual identity.",
    skills: ["Shopify", "Liquid", "Javascript"],
    livePreview: "https://www.zorbadiamond.com/",
    ViewProject:false
  },
   {
    number: "10",
     category: "CORPORATE WEBSITE · WORDPRESS",
    title: "Richie Bags",
    image: "/images/work-richi.jpg",
    description: "Built responsive brand and online store websites for accessories and lifestyle clients in the India.",
    skills: ["WordPress", "Elementor", "Javascript", "jQuery"],
    livePreview: "https://richiebags.com/",
    ViewProject:false
  },
   {
    number: "11",
      category: "CORPORATE WEBSITE · WORDPRESS",
    title: "Sline Solarfilm Solarfilm",
    image: "/images/sline.jpg",
    description: "Designed and developed a responsive website for S-Line SolarFilm, showcasing professional window film solutions for residential and commercial properties, including solar control, UV protection, privacy, and security films.",
    skills: ["WordPress", "Elementor", "Javascript", "jQuery"],
    livePreview: "https://slinesolarfilm.co.uk/",
    ViewProject:false
  },

  {
    number: "12",
      category: "CORPORATE WEBSITE · WORDPRESS",
    title: "Lakelander Gravel Grinder",
    image: "/images/work-lake.jpg",
    description: "Designed and developed a responsive event website for Lakelander Gravel Grinder, showcasing gravel cycling challenges in County Fermanagh, Northern Ireland, with event information, multiple race routes, registration details, and sponsor highlights.",
    skills: ["WordPress", "Elementor", "Javascript", "jQuery"],
    livePreview: "https://lakelander.co.uk/",
    ViewProject:false
  },

   {
    number: "13",
      category: "CORPORATE WEBSITE · WORDPRESS",
    title: "Shield Marine",
    image: "/images/shield.jpg",
    description: "Designed and developed a responsive corporate website for Shield Marine Services, showcasing specialist marine outfitting, refurbishment, flooring, upholstery, and insulation solutions for defence, cruise, ferry, and commercial vessels worldwide.",
    skills: ["WordPress", "Elementor", "Javascript", "jQuery"],
    livePreview: "https://shieldmarine.co.uk/",
    ViewProject:false
  },

    {
    number: "14",
      category: "CORPORATE WEBSITE · WORDPRESS",
    title: "Sprout Media",
    image: "/images/sprout.jpg",
    description: "Sprout Media is a digital media and marketing website showcasing the company's services, expertise, and solutions to help businesses grow their online presence and achieve their digital marketing goals.",
    skills: ["WordPress", "Elementor", "Javascript", "jQuery"],
    livePreview: "https://sproutmedia.co.uk/",
    ViewProject:false
  }
];

  return (

    <>
      <section className='py-[60px] lg:py-[96px]'>
          <div className='container mx-auto px-4 py-2.5'>
              <div>
                <TagSubTitle tagText="03 — Featured Projects" />
                <TitleSection titileSecText="Selected work that moves the needle." />
              </div>
              <div className='mt-[80px]'>
                  <ProjectsCard projectList={projectData} />
                  
              </div>
              <div>
                 <h5 className='text-[18px] text-center text-[#C8FF5A] mt-12 border border-[#2A2A3A] rounded-[90px] py-4'>I've showcased 14 projects in my portfolio, with more available upon request.
          </h5>
              </div>
          </div>
      </section>
    </>   
  )
}

export default Projects
