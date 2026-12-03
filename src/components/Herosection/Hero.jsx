import React from "react";
import { Link } from "react-router-dom";
import ProjectOne from "./../../assets/Project-One.png";
import Tools from "../../components/Tools/Tools";
import "./Hero.css";
import ProjectCard from "../../components/ProjectCard/ProjectCard";

function Hero() {
  
  const toolsArray2 = [
    {
      title: "AquaBa",
      image: ProjectOne,
      tools: ["SaaS", "Figma", "Tailwind"],
      description: "AquaBa is a React-based web application designed to simplify seafood inventory management for small-scale vendors. It provides an intuitive platform for tracking stock, monitoring inventory levels, and managing daily operations efficiently.",
      descriptionTwo: "The application helps vendors make informed business decisions through real-time inventory updates and risk alerts. With a user-friendly interface, AquaBa makes it easier to monitor seafood availability and reduce stock management challenges.",
      descriptionThree: "AquaBa features a clean, responsive interface that ensures a seamless user experience across different devices. It simplifies inventory management through intuitive navigation and accessible tools."
    },
  ];
  
  const toolsArray3 = [
    {
      title: "E Commerce Website",
      image: ProjectOne,
      tools: ["Fintech", "Agency"],
      description: "A responsive e-commerce application that allows users to browse products, view details, and shop seamlessly."
    },
  
    {
      title: "E Commerce Website",
      image: ProjectOne,
      tools: ["Tailwind", "Figma"],
      description: "A responsive e-commerce application that allows users to browse products, view details, and shop seamlessly."
    }
  ];




  return (
    <>
      <section
        className={`flex flex-col gap-4 px-8 pt-18 pb-6 rounded-[25px] bg-[var(--primary-white-color)] shadow-emerald-950 mb-[50px]`}
      >
        <p className="reveal text-xs font-medium md:px-16 text-accent tracking-widest uppercase mb-3 in text-[var(--primary-orange-color)]">
          Portfolio
        </p>
        <div className="flex flex-row justify-between">
          <h2 className="reveal d1 font-display font-bold text-4xl md:text-5xl text-zinc-900 dark:text-white md:px-[60px]">
            Selected Work
          </h2>
          <Link
            to="/projects"
            className="reveal text-xs font-medium text-accent tracking-widest text-[var(--primary-orange-color)] cursor-pointer hover:underline"
          >
            all projects
          </Link>
        </div>

        
        <div className="grid md:grid-cols-2 px-6 md:px-[80px] md:py-[80px] mb-[20px] w-full bg-[var(--primary-white-color)] gap-6 rounded-[30px] shadow-emerald-950">
        

        {toolsArray2.map((tool, index) => (
          <ProjectCard
            key={index}
            title={tool.title}
           image={tool.image}
           tools={tool.tools}
           description={tool.description}
           descriptionTwo={tool.descriptionTwo}
           descriptionThree={tool.descriptionThree}
           maxHeight="350px"
           maxWidth="100%"
         />
         ))} 

           <div className="grid md:grid-rows-2 gap-6">
                {toolsArray3.map((tool,index) => (
                  <ProjectCard
                    key={index}
                    title={tool.title}
                    image={tool.image}
                    tools={tool.tools}
                    description={tool.description}
                    maxHeight="200px"
                    maxWidth="100%"
                  />
                ))}

           </div>


        </div>


      </section>
    </>
  )
}

export default Hero


