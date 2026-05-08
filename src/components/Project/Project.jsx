import React from 'react'
import ProjectButton from '../ProjectButton/ProjectButton'



function Project({project, description, image, imagePosition="left"}) {

  return (
    <>
    <section className={`flex ${imagePosition === "right" ? "flex-row-reverse" : "flex-row"} justify-center w-[800px] h-[524px]px-[10px] py-[30px] rounded-[25px] bg-[var(--white-color)] mb-[50px] shadow-emerald-950 gap-10`}>
       <div className='w-[37%] '>
          <h4 className='Roboto text-[var(--mid-gray-color)] text-[24px] mb-4'>{project}</h4>
          <p className='Roboto text-[var(--secondary-gray-color)] my-6 w-[300px] text-[12px] text-justify'>{description} </p>
          <ProjectButton text='View Projects' color="text-black" bgcolor='bg-[var(--white)]' borderRadius='rounded-[25px]'/>


       </div>
       <div className='w-[37%] h-[300px]'>
          <img className='w-[100%] h-[100%] object-contain' src={image} alt="AquaBA Landing Page" />
        
       </div>
    </section>
    
    </>
    
  )
}

export default Project