import React from 'react'
import ContactForm from '../components/sections/ContactForm'
import TagSubTitle from '../components/sections/TagSubTitle'
import TitleSection from '../components/sections/TitleSection'
import ContactSocial from '../components/sections/ContactSocial'

const Contact = () => {
  return (
    <section className='py-[60px] lg:py-[96px] bg-[#111119] px-4'>
        <div className='container mx-auto bg-[#12121A] flex flex-wrap w-full p-[20px] md:p-[60px] rounded-[48px] border border-[#2A2A3A] bg-[url("/images/form-grow-bg.png")] bg-size-[40%] bg-left-top bg-no-repeat'>
          
            <div className='w-1/1 lg:w-1/2'>
                 <TagSubTitle tagText="06 — Contact" />

                <div className='max-w-[520px]'>
                    <TitleSection
                      titileSecText={
                        <>
                          Let's Build Something{' '}
                          <span className='text-[#C8FF5A]'>Great</span> Together.
                        </>
                      }
                    />
                </div>
                 <div className='max-w-[560px] mt-6'>
                  <p className='text-[#9C9CB2] text-[18px]'>Have a project in mind, a site to redesign or a team that needs a senior frontend partner? Tell me about it — I usually reply within 24 hours.</p>
                </div>
                <ContactSocial />      
            </div>
            <div className='w-1/1 lg:w-1/2 lg:pl-6 mt-10'>
              <ContactForm />
            </div>

        </div>
    </section>
  )
}

export default Contact
