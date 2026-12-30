import React from 'react'
import LeftExperience from '../components/sections/LeftExperience'
import RightExperience from '../components/sections/RightExperience'

const Experience = () => {

  const experienceList = [

    {
      date: "Mar 2021 — Present",
      designation: " Web Designer | UI Developer | Frontend Developer",
      companyName: "Crescentek",
      companyDescr: `Responsible for designing and developing responsive, user-friendly websites using
                HTML5, CSS3, JavaScript, React, jQuery, Bootstrap, WordPress, Elementor, and Shopify.
                Experienced in converting Figma designs into pixel-perfect layouts, developing
                custom Shopify sections, and creating interactive animations using CSS, JavaScript,
                jQuery, and GSAP. Utilized AI tools like ChatGPT and Claude to improve design and
                development workflows. Received the **Best Work Award twice** in recognition of
                performance and contributions.`,
      isActive: true
    },

    {

      date: "Mar 2016 - Mar 2022",
      designation: "Web Designer & UI Developer",
      companyName: "iGuru Software Solutions Pvt. Ltd.",
      companyDescr: `Working as a Web / UI Designer and UI Developer, responsible for designing and
                    developing responsive, user-friendly websites using Photoshop, HTML5, CSS3,
                    JavaScript, jQuery, Bootstrap, WordPress.`,
      isActive: false

    },

    {

      date: "Jul 2014 - Mar 2016",
      designation: "Web Designer",
      companyName: "Lee & Nee Softwares (Exports) Limited",
      companyDescr: `Working as a Web / UI Designer and UI Developer, responsible for designing and
                    developing responsive, user-friendly websites using Photoshop, HTML5, CSS3,
                    JavaScript, jQuery, Bootstrap, WordPress.`,
      isActive: false

    },

    {

      date: "Nov 2013 - Jun 2014",
      designation: "Web Designer",
      companyName: "Supertron Infotech Pvt Ltd",
      companyDescr: `Working as a Web / UI Designer and UI Developer, responsible for designing and
                    developing responsive, user-friendly websites using Photoshop, HTML5, CSS3,
                    JavaScript, jQuery, WordPress.`,
      isActive: false

    },

    {

      date: "Apr 2013 - Oct 2013",
      designation: "Web Designer",
      companyName: "Acumen Consultancy Services Pvt Ltd",
      companyDescr: `Working as a Web / UI Designer and UI Developer, responsible for designing and
                    developing responsive, user-friendly websites using Photoshop, HTML5, CSS3,
                    JavaScript, jQuery, WordPress.`,
      isActive: false

    },

    {

      date: "Nov 2011 - Nov 2013",
      designation: "Web Designer",
      companyName: "Primediart Technologies",
      companyDescr: `Working as a Web / UI Designer and UI Developer, responsible for designing and
                  developing responsive, user-friendly websites using Photoshop, HTML5, CSS3,
                  JavaScript, jQuery.`,
      isActive: false
                  

    }

  ]

  return (
       <section className='border-t border-[#000] bg-[#181825]'>
            <div className='container mx-auto px-4 py-[60px] lg:py-[96px] flex w-full flex-wrap lg:flex-nowrap'>
                <div className='w-2/3 md:pr-[30px]'>
                   <div className='lg:max-w-[400px]'>
                       <LeftExperience />
                    </div>
                </div>
                <div className='w-3/3 mt-8 lg:mt-0'>
                    <RightExperience experienceCompany={experienceList} />                     
                </div>
            </div>            
       </section>
  )
}

export default Experience
