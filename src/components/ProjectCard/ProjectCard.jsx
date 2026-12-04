import React from 'react'
import Tools from "../../components/Tools/Tools";
import { Link } from "react-router-dom";
import ProjectOne from "./../../assets/Project-One.png";


const ProjectCard = ({title, image, tools, description, descriptionTwo, descriptionThree, maxHeight, maxWidth}) => {
    
   return (
        <div className="flex flex-col hover:border-1 border-[var(--primary-orange-color)] rounded-[25px] shadow-emerald-950 gap-4 bg-[var(--primary-gray-one-color)] hover:shadow-emerald-950 transition-all duration-300 ease-in-out mb-2">
            <img
                className={`rounded-t-[25px] md:h-[350px] md:w-full`}
                src={ProjectOne}
                alt="Project-One"
                style={{height: maxHeight, width: maxWidth}}
            />
            <div className="flex flex-col gap-2 px-4">
                
                <div className="flex flex-row gap-2">
                    {tools?.map((tool, index) => (
                        <Tools
                             key={index}
                             toolTitle={tool}
                             borderColor={
                               index === 0
                                 ? "var(--primary-orange-color)"
                                 : "var(--primary-gray-one-color)"
                             }
                             bgColor={
                               index === 0
                                 ? "var(--primary-light-orange-color)"
                                 : "var(--primary-light-gray-color)"
                             }
                             fontColor={
                               index === 0
                                 ? "var(--primary-orange-color)"
                                 : "var(--mid-gray-color)"
                             }
                           />
                         ))}
                       </div>
        
                
            </div>

            <h4 className="font-display font-bold text-2xl text-zinc-900 dark:text-white hover:text-[var(--primary-orange-color)] px-4">
              {title}
            </h4>

            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed px-4">
              {description}
            </p>

             {descriptionTwo && (
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed px-4">
                {descriptionTwo}
                </p>
              )}

            {descriptionThree && (
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed px-4">
                {descriptionThree}
                </p>
              )}
                
            <div className="flex flex-row gap-4 px-4 pb-4">
                <Link to="/project-details" className="text-[var(--primary-orange-color)] text-[.9rem] font-bold hover:underline">View Project</Link>
            </div>

           
        </div>
    
  )
}

export default ProjectCard