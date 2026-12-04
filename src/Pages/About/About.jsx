import React from 'react'
import cirledImage from "../../assets/Uncropped-Picture.png";

function About() {

   const tools=["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Redux", "Git", "GitHub", "Node.js"]
  //  const aboutMe=[
  //   "I’m a Front-End Developer and Women Techsters Fellow (Class of 2026), passionate about building clean, responsive, and accessible web applications that deliver seamless user experiences.",
  //   "I work with HTML, CSS, and JavaScript, and I’m actively advancing my skills in React, Tailwind CSS, Redux, and full-stack development. I’m currently focused on building real-world projects that reflect modern design standards, strong functionality, and user-centered thinking.",
  //   "Through volunteer work and collaborative projects, I’ve gained hands-on experience in teamwork, problem-solving, and delivering solutions that are both practical and impactful. I enjoy turning ideas into interactive, functional products that genuinely solve user needs."
  //  ]
  return (
    <>
      <section className="flex flex-row p-22 bg-[var(--primary-gray-one-color)] gap-26">
            <div className='relative flex justify-end w-[40%] h-[80%] flex-row '>
                <img
                    src={cirledImage}
                    alt="circled image"
                    className="w-[250px] md:w-[380px] max-w-full h-auto rounded-full py-12"
                /> 
            </div>

            <div className='flex flex-col w-[60%]'>
                <h2 className='text-[var(--primary-orange-color)] font-medium text-sm tracking-widest'>About Me</h2>
                <h1 className="reveal d1 py-3 font-display font-bold text-4xl md:text-5xl text-zinc-900 dark:text-white leading-tight in w-[18.5rem]">
                     A bit about who I am
                 </h1>

                 {/* {aboutMe.map((text, index) => (
                   <p className='text-lg text-gray-700 dark:text-gray-300 leading-relaxed' key={index}>
                     {text}
                   </p>
                 ))} */}

                      <p className='reveal d2 text-zinc-500 dark:text-zinc-400 leading-relaxed mb-4 in text-justify'>
                      I’m a Front-End Developer and Women Techsters Fellow (Class of
                      2026), passionate about building clean, responsive, and
                      accessible web applications that deliver seamless user
                      experiences.
                      </p> 
                    
                     <p className='reveal d2 text-zinc-500 dark:text-zinc-400 leading-relaxed mb-4 in text-justify'>I work with HTML, CSS, and JavaScript, and I’m
                      actively advancing my skills in React, Tailwind CSS, Redux, and
                      full-stack development. I’m currently focused on building
                      real-world projects that reflect modern design standards, strong
                      functionality, and user-centered thinking. 
                      </p> 
                     
                      {/* <p>Through volunteer
                      work and collaborative projects, I’ve gained hands-on experience
                      in teamwork, problem-solving, and delivering solutions that are
                      both practical and impactful. I enjoy turning ideas into
                      interactive, functional products that genuinely solve user
                      needs. 
                    </p> */}

                    <br/>

                    <p className='text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-3'>STACK & TOOLS</p>
                    
                    
                    <div className='flex flex-row flex-wrap '>
                    {tools.map((tool, index) => (
                       <span key={index} className=' stag text-sm bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 px-3.5 py-1.5 rounded-full hover:border-accent hover:text-accent transition-colors duration-200 ease-in-out mr-2 mb-2'>
                         {tool}
                       </span>
                    ))}

                      </div>
                 


               
            </div>
      </section>


       {/* <section className="flex flex-col items-center mt-20">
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
          </section> */}
      
         
    </>
  )
}

export default About