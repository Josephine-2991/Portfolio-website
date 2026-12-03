import React from 'react'
import ProjectButton from '../ProjectButton/ProjectButton'
import { Link } from 'react-router-dom';



function Project({project, description, image, imagePosition="left", bgColor}) {

  return (
    <>
    {/* <section className={`flex ${imagePosition === "right" ? "flex-row-reverse" : "flex-row"} justify-center w-[800px] h-[524px]px-[10px] py-[30px] rounded-[25px] bg-[var(--white-color)] mb-[50px] shadow-emerald-950 gap-10`}>
       <div className='w-[37%] '>
          <h4 className='Roboto text-[var(--mid-gray-color)] text-[24px] mb-4'>{project}</h4>
          <p className='Roboto text-[var(--secondary-gray-color)] my-6 w-[300px] text-[12px] text-justify'>{description} </p>
          <ProjectButton text='View Projects' color="text-black" bgcolor='bg-[var(--white)]' borderRadius='rounded-[25px]'/>


       </div>
       <div className='w-[37%] h-[300px]'>
          <img className='w-[100%] h-[100%] object-contain' src={image} alt="AquaBA Landing Page" />
        
       </div>
    </section> */}

    {/* <section className={`flex flex-col border-1 border-red-500 md:w-[400px] px-[10px] py-[30px] rounded-[25px] bg-[var(--white-color)] mb-[50px] shadow-emerald-950 gap-10`}>
       <div className='w-[37%] '>
          <h4 className='Roboto text-[var(--mid-gray-color)] text-[24px] mb-4'>{project}</h4>
          <p className='Roboto text-[var(--secondary-gray-color)] my-6 w-[300px] text-[12px] text-justify'>{description} </p>
          <ProjectButton text='View Projects' color="text-black" bgcolor='bg-[var(--white)]' borderRadius='rounded-[25px]'/>


       </div>
       <div className='w-[37%] h-[300px]'>
          <img className='w-[100%] h-[100%] object-contain' src={image} alt="AquaBA Landing Page" />
        
       </div>
    </section> */}

      <section className='flex flex-col gap-4 px-8 py-6 rounded-[25px] ${bgColor} shadow-emerald-950'>
            <p className='reveal text-xs font-medium text-accent tracking-widest uppercase mb-3 in text-[var(--primary-orange-color)]'>What I do</p>
               <h2 className='reveal d1 font-display font-bold text-4xl md:text-5xl text-zinc-900 dark:text-white in'>Services</h2>
                <div className='grid md:grid-cols-2 gap-6 mt-10'>
                     <div>
                        <h1>Service 1</h1>
                     </div>

                     <div className='grid md:grid-row-2 gap-6 mt-10'>

                        <div>
                        <div className={`flex ${imagePosition === "right" ? "flex-row-reverse" : "flex-row"} justify-center w-[800px] h-[524px]px-[10px] py-[30px] rounded-[25px] bg-[var(--white-color)] mb-[50px] shadow-emerald-950 gap-10`}>
                              <div className='w-[37%] '>
                                       <h4 className='Roboto text-[var(--mid-gray-color)] text-[24px] mb-4'>{project}</h4>
                                       <p className='Roboto text-[var(--secondary-gray-color)] my-6 w-[300px] text-[12px] text-justify'>{description} </p>
                                       <ProjectButton text='View Projects' color="text-black" bgcolor='bg-[var(--white)]' borderRadius='rounded-[25px]'/>

                                       <div className='w-[37%] h-[300px]'>
                                          <img className='w-[100%] h-[100%] object-contain' src={image} alt="AquaBA Landing Page" /> 
                                       </div>
    

                              </div>
                              
                        </div>
                           
                     </div>
                     </div>
                </div>
      </section>
      

    
    </>
    
  )
}

export default Project