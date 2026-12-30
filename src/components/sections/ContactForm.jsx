import React from 'react'

const ContactForm = () => {
  return (
     <div className="w-full p-5  md:p-7 sm:p-9 bg-[#1B1B28] border border-[#2A2A3A] rounded-[30px]" >        
         
            <form className="space-y-6" onSubmit={(e)=>{
                e.preventDefault
            }}>
              {/* Your Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-[15px] font-normal text-white mb-2.5"
                >
                  Your name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Jane Cooper"
                  className="w-full rounded-2xl bg-[#0a0a0f] border border-white/[0.08] px-5 py-4 text-[15px] text-white placeholder-zinc-500 outline-none transition-colors focus:border-limeAccent/60 focus:ring-1 focus:ring-limeAccent/30"
                />
              </div>

              {/* Email Address */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-[15px] font-normal text-white mb-2.5"
                >
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="jane@company.com"
                  className="w-full rounded-2xl bg-[#0a0a0f] border border-white/[0.08] px-5 py-4 text-[15px] text-white placeholder-zinc-500 outline-none transition-colors focus:border-limeAccent/60 focus:ring-1 focus:ring-limeAccent/30"
                />
              </div>

              {/* Project Type */}
              <div>
                <label
                  htmlFor="projectType"
                  className="block text-[15px] font-normal text-white mb-2.5"
                >
                  Project type
                </label>
                <div className="relative">
                  <select
                    id="projectType"
                    defaultValue=""
                    className="w-full appearance-none rounded-2xl bg-[#0a0a0f] border border-white/[0.08] px-5 py-4 pr-12 text-[15px] text-zinc-500 outline-none transition-colors focus:border-limeAccent/60 focus:ring-1 focus:ring-limeAccent/30"
                  >
                    <option value="" disabled>
                      Choose a project type
                    </option>
                    <option value="web-design" className="bg-[#12121a] text-white">
                      Web Design &amp; UI/UX
                    </option>
                    <option value="frontend" className="bg-[#12121a] text-white">
                      Frontend Development (React)
                    </option>
                    <option value="shopify" className="bg-[#12121a] text-white">
                      Shopify Store
                    </option>
                    <option value="wordpress" className="bg-[#12121a] text-white">
                      WordPress / Elementor
                    </option>
                  </select>
                  <svg
                    className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              {/* Project Details */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-[15px] font-medium text-white mb-2.5"
                >
                  Tell me about your project
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Share goals, timeline and any links..."
                  className="w-full rounded-2xl bg-[#0a0a0f] border border-white/[0.08] px-5 py-4 text-[15px] text-white placeholder-zinc-500 outline-none resize-none transition-colors focus:border-limeAccent/60 focus:ring-1 focus:ring-limeAccent/30"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full rounded-full bg-[#C8FF5A] text-[#09090d] font-semibold text-[16px] py-4 px-6 transition-colors flex items-center justify-center gap-2 cursor-pointer mt-2 border   border-[#C8FF5A] hover:bg-[#1B1B28] hover:text-[#F4F4F6] hover:scale-104 hover:transition-all hover:ease-in-out hover:duration-300"
              >
                <span>Send Message</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7 17L17 7M7 7h10v10"
                  />
                </svg>
              </button>
            </form>
          </div>
  )
}

export default ContactForm
