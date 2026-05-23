import React from "react";
import Button from "../../components/Button/Button";
import cirledImage from "../../assets/Uncropped-Picture.png";
import { useLocation } from "react-router-dom";

function Herotopsection({ description }) {
  const location = useLocation();

  const clickLinkedButton = () => {
    window.open("https://www.linkedin.com/in/josephineohwifo", "_blank");
  };

  return (
        // <section className="flex flex-col md:flex-row justify-between pt-[160px] bg-[var(--primary-white-color)] px-[2rem] md:px-[130px] mb-[20px] w-full bg-[var(--primary-white-color)]">
        
        //     <div className="flex flex-col gap-[20px] md:flex-row justify-between w-full">
              
        //       <div>
        //         <p className="text-[var(--primary-orange-color)] font-medium text-sm tracking-widest">AVAILABLE FOR WORK</p>
        //         <h1 className="Roboto text-(--tertiary-gray-color)  text-[42px] pt-[40px] font-bold">
        //           Hi, I am <span className="text-[var(--primary-orange-color)]">Josephine</span>
        //         </h1>

        //         <p className="Roboto text-(--secondary-gray-color) w-[400px] text-[17px] md:text-[17px] text-justify mt-[20px]">
        //           Proficient <span className="text-zinc-600 font-medium">Frontend Developer</span>. I create digital products that people love to use — fast, clean, and accessible.
        //         </p>

        //         <div className="flex gap-4 mt-[40px]">
        //           <Button
        //             text="View my work"
        //             color="text-white"
        //             bgcolor="bg-[var(--primary-black-color)]"
        //             borderRadius="rounded-full"
        //           />

        //           <Button
        //             onClick={clickLinkedButton}
        //             text="Get in touch"
        //             color="text-zinc-700"
        //             bgcolor="bg-[var(--primary-white-color)]"
        //             borderRadius="rounded-full"
        //           />
        //         </div>
        //       </div>

              
        //         <div className="relative md:w-[450px] md:h-[450px] mt-[50px]">
        //           <img
        //             src={cirledImage}
        //             alt="circled image"
        //             className="w-[250px] md:h-[250px] md:w-[350px] md:h-[350px] rounded-[30px]"
        //           />
        //           <div className="absolute w-[140px] rounded-[16px] bg-[var(--primary-orange-color)] text-xs text-white py-4 px-2 text-center left-[-10px] bottom-[-20px] md:left-[-10px] md:bottom-[75px]">
        //             Open to projects
        //           </div>

        //         </div>

        //       </div>
          

          
          
        // </section>

        <section className="flex flex-col md:flex-row justify-between pt-[160px] bg-[var(--primary-white-color)] px-6 md:px-[130px] mb-[20px] w-full overflow-hidden">

        <div className="flex flex-col gap-[20px] md:flex-row justify-between w-full">
      
          <div>
            <p className="text-[var(--primary-orange-color)] font-medium text-sm tracking-widest">
              AVAILABLE FOR WORK
            </p>
      
            <h1 className="Roboto text-(--tertiary-gray-color) text-[42px] pt-[40px] font-bold">
              Hi, I am{" "}
              <span className="text-[var(--primary-orange-color)]">
                Josephine
              </span>
            </h1>
      
            <p className="Roboto text-(--secondary-gray-color) w-full max-w-[400px] text-[17px] text-justify mt-[20px]">
              Proficient{" "}
              <span className="text-zinc-600 font-medium">
                Frontend Developer
              </span>
              . I create digital products that people love to use — fast,
              clean, and accessible.
            </p>
      
            <div className="flex gap-4 mt-[40px] flex-wrap">
              <Button
                text="View my work"
                color="text-white"
                bgcolor="bg-[var(--primary-black-color)]"
                borderRadius="rounded-full"
              />
      
              <Button
                onClick={clickLinkedButton}
                text="Get in touch"
                color="text-zinc-700"
                bgcolor="bg-[var(--primary-white-color)]"
                borderRadius="rounded-full"
              />
            </div>
          </div>
      
          <div className="relative mt-[50px] flex justify-center">
            <img
              src={cirledImage}
              alt="circled image"
              className="w-[250px] md:w-[350px] rounded-[30px]"
            />
      
            <div className="absolute w-[140px] rounded-[16px] bg-[var(--primary-orange-color)] text-xs text-white py-4 px-2 text-center left-0 bottom-[10px] md:bottom-[75px]">
              Open to projects
            </div>
          </div>
      
        </div>
      </section>
    
   
  );
}

export default Herotopsection;
