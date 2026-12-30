import React from 'react'
import Button from '../global/Button'

const ProjectsCard = (props) => {
  return (
      
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-7 gap-y-[75px]'>
        {props.projectList.map(function(elem, indx){

           const isLarge = indx % 4 === 0 || indx % 4 === 3;

            return <div key={indx} className={`flex flex-col gap-y-[16px] ${isLarge ? "col-span-7" : "col-span-7 lg:col-span-5"}`}>
              <div className='overflow-hidden mb-[15px]'>
                  <img src={elem.image} alt='' className='rounded-[24px]' />     
              </div>
              <div className='flex justify-between gap-2'>
                <h4 className='text-[#C8FF5A] text-[13px] font-medium'>{elem.category}</h4> <span className='text-[#9C9CB2] text-[14px] font-medium space-grotesk'>{elem.number}</span>
              </div>
              <div>
                <h3 className='space-grotesk text-[#F4F4F6] text-[28px] lg:text-[36px] font-medium mb-[4px]'>{elem.title}</h3>
                <p className='text-[#9C9CB2] text-[16px] font-normal'>{elem.description}</p>
              </div>
              <div className='flex gap-2 flex-wrap'>
                
                  {elem.skills.map((skill, i)=>{

                      return  <span id={i} className='block bg-[#1B1B28] border border-[#2A2A3A] rounded-[99px] px-[16px] py-[6px]'>{skill}</span>

                  })}
              </div>
              <div className='flex gap-2.5 flex-wrap mt-2'>
                <Button bg={'#C8FF5A'} color={'#0A0A0F'} text={'Live Preview'} link={elem.livePreview} target={'_blank'} />
                {elem.ViewProject && (
                    <Button bg={'black'} color={'#F4F4F6'} text={'View Project'} stroke={'1px solid #fff'} link={elem.ViewProject} target={'_blank'} />
                )}
                
              </div>
          </div>

        })}
          
      </div>
  )
}

export default ProjectsCard
