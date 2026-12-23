import React from 'react'
import TagSubTitle from '../components/sections/TagSubTitle'
import TitleSection from '../components/sections/TitleSection'

const Projects = () => {
  return (

    <>
      <section className='py-[96px]'>
          <div className='container mx-auto px-4 py-2.5'>
              <div>
                <TagSubTitle tagText="03 — Featured Projects" />
                <TitleSection titileSecText="Selected work that moves the needle." />
              </div>
          </div>
      </section>
    </>   
  )
}

export default Projects
