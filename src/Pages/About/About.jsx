import React from 'react'
import Header from '../../components/Header/Header'
import Herotopsection from '../../components/Herotopsection/Herotopsection'
import Skills from '../../components/Skillssection/Skills'
import frontendImg from '../../assets/code.svg'

function About() {
  return (
    <>
         {/* <h2 className='flex justify-self-center text-[32px] font-bold text-[var(--primary-yellow-color)] py my-[10px]'>About Me</h2>
         <Herotopsection/> 
         <div className='flex flex-col md:flex-row gap-[40px] justify-center items-center px-[100px] py-[30px] bg-[var(--primary-white-color)] '>
           <Skills/>
         </div> */}

         <section className="flex flex-col items-center mt-20">
             <h2 className='flex align-center text-[22px] md:text-[32px] font-bold text-[var(--primary-yellow-color)] py my-[10px]'>About Me</h2>
                <div className="flex flex-col-reverse md:flex-row-reverse justify-between gap-[50px] md:gap-[150px] py-[10px] px-[100px] md:py-[30px] bg-[var(--primary-white-color)] ">
                  <div className="px-[30px] md:px-[0px]">
                    <h4 className="Roboto text-(--primary-yellow-color)">Creating meaningful digital experience that matters...</h4>

                    <p className="Roboto text-(--secondary-gray-color)  text-[16px] text-justify mt-[20px] ">
                      I’m a Front-End Developer and Women Techsters Fellow (Class of
                      2026), passionate about building clean, responsive, and
                      accessible web applications that deliver seamless user
                      experiences. 
                      <br/>
                      <br />
                      I work with HTML, CSS, and JavaScript, and I’m
                      actively advancing my skills in React, Tailwind CSS, Redux, and
                      full-stack development. I’m currently focused on building
                      real-world projects that reflect modern design standards, strong
                      functionality, and user-centered thinking. 
                      <br/>
                      <br />
                      Through volunteer
                      work and collaborative projects, I’ve gained hands-on experience
                      in teamwork, problem-solving, and delivering solutions that are
                      both practical and impactful. I enjoy turning ideas into
                      interactive, functional products that genuinely solve user
                      needs. 
                    </p>

                    <div className="flex gap-4 mt-[40px]">
                      <Button
                        text="View my work"
                        color="text-white"
                        bgcolor="bg-[var(--primary-black-color)]"
                        borderRadius="rounded-sm"
                      />
                    </div>
                  </div>

                  <div className="">
                    <div className=" w-[300px] h-[300px] md:w-[400px] md:h-[400px]  rounded-full bg-yellow-400 flex items-center justify-center">
                      <img
                        className="w-[98%] h-full object-contain"
                        src={cirledImage}
                        alt="Flower Girl"
                      />
                    </div>
                  </div>
                  </div> 
          </section>
         
    </>
  )
}

export default About