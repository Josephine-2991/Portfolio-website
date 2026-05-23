import React from 'react'
import Button from '../../components/Button/Button'
import Project from '../../components/Project/Project'
import AquaBaImage from './../../assets/AquaBA-Landing Page-cropped.png'
import Herotopsection from '../../components/Herotopsection/Herotopsection'


import './Hero.css'

function Hero(){

  const projects=[
    {id: 1, project: "AquaBa", description: "AquaBa is a React-based web application that streamlines seafood inventory management, provides real-time risk alerts, and improves decision-making for small-scale vendors.", image: AquaBaImage},
    {id: 2, project: "E-commerce Website", description: "An e-commerce website built with JavaScript, featuring a modern design and seamless user experience.It helps users find and purchase products easily.", image: AquaBaImage},
    {id: 3, project: "Personal Portfolio", description: "A personal portfolio website built with React, showcasing my projects, skills, and experience. It features a clean design and responsive layout.", image: AquaBaImage},
    {id: 4, project: "Personal Portfolio", description: "A personal portfolio website built with React, showcasing my projects, skills, and experience. It features a clean design and responsive layout.", image: AquaBaImage},
  ]

   
  return (
    <>
      <section className='main-container flex flex-col'>
          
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

      </section>
    </>
  )
}

export default Hero