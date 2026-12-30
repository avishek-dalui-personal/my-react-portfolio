import React from 'react'
import Banner from '../components/sections/Banner'
import About from './About'
import Skills from './Skills'
import Projects from './Projects'
import Experience from './Experience'
import WorkWithMe from './WorkWithMe'
import Contact from './Contact'

const Home = () => {
  return (
    <>      
      <Banner />      
      <About />
      <Skills />
      <Projects />
      <Experience />
      <WorkWithMe />
      <Contact />
    </>
   
  )
}

export default Home
