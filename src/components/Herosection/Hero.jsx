import React from 'react'
import Button from '../../components/Button/Button'
import Project from '../../components/Project/Project'
import FlowerGirl from './../../assets/Image-Flower-girl.png'
import yelowCard from './../../assets/yellow-bg.svg'
import AquaBaImage from './../../assets/AquaBA-Landing Page-cropped.png'

import './Hero.css'

function Hero() {
  const projects=[
    {id: 1, project: "AquaBa", description: "AquaBa is a React-based web application that streamlines seafood inventory management, provides real-time risk alerts, and improves decision-making for small-scale vendors.", image: AquaBaImage},
    {id: 2, project: "E-commerce Website", description: "An e-commerce website built with JavaScript, featuring a modern design and seamless user experience.It helps users find and purchase products easily.", image: AquaBaImage},
    {id: 3, project: "Personal Portfolio", description: "A personal portfolio website built with React, showcasing my projects, skills, and experience. It features a clean design and responsive layout.", image: AquaBaImage},
    {id: 4, project: "Personal Portfolio", description: "A personal portfolio website built with React, showcasing my projects, skills, and experience. It features a clean design and responsive layout.", image: AquaBaImage},
  ]

   
  return (
    <>
      <section className='flex justify-between px-[100px] py-[30px] '>
        <div className=''>
            <h4 className='Roboto text-(--primary-yellow-color)'>SOFTWARE DEVELOPER</h4>
            <h1 className='Roboto text-(--tertiary-gray-color) w-[414px] h-[308px] text-[64px] pt-[15px]'>Hello, my name is Josephine Ohwifo</h1>
            {/* <h1 className='Roboto text-(--tertiary-gray-color) w-[410px] text-[64px] pb-[15px]'>is Josephine Ohwifo</h1> */}
            <p className='Roboto text-(--secondary-gray-color) w-[400px] text-[16px] text-justify mt-[100px]' >I create efficient and scalable web applications with a focus on user experience.I create efficient and scalable </p>
            <div className='flex justify-center gap-4 mt-[40px]'>
                <Button text='Projects' color="text-black" bgcolor='bg-[var(--primary-yellow-color)]' borderRadius='rounded-sm'/>
                <Button text='LinkedIn' color="text-black" bgcolor='bg-[var(--primary-yellow-color)]' borderRadius='rounded-sm'/>
            </div>

        </div>
       



        <div className="">
        <div className="w-[600px] h-[400px]">
            <img
            className=" absolute top-[0px] right-[-380px] w-full h-full object-fill z-11"
            src={yelowCard}
            alt="Yellow Card"
            />
            <div  className="absolute top-[60px] right-[-630px] w-full h-full object-cover z-20 border-4 border-red-900">
              <img
              className=" w-[47%] h-[75%] object-cover z-20"
              src={FlowerGirl}
              alt="Flower Girl"
              />

            </div>
            
        </div>
        </div>
        
      </section>


      <section className='flex flex-col justify-center items-center px-[100px] py-[30px] bg-[var(--primary-white-color)] '>
           <h3 className='Roboto text-[30px] text-[var(--mid-gray-color)]'>Project</h3>
           <hr className='w-[70px] border-2 border-[var(--primary-yellow-color)] mb-[40px]'></hr>
           {projects.map((project, index) => (
             <Project
               key={project.id}
               project={project.project}
               description={project.description}
               image={project.image}
               imagePosition={index % 2 === 0 ? "left" : "right"}
             />
           ))}
      </section>
    </>
  )
}

export default Hero