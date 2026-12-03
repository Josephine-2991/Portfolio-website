import React from "react";
import Button from "../../components/Button/Button";
import cirledImage from "../../assets/Uncropped-Picture.png";
import { useLocation } from "react-router-dom";
import MetricCard from "../../components/MetricCard/MetricCard";

function Herotopsection({ description }) {
  const location = useLocation();

  const clickLinkedButton = () => {
    window.open("https://www.linkedin.com/in/josephineohwifo", "_blank");

  };

  const metricsArray=[
    {id: 1, years:"34+", text: "45"},
    {id: 2, years:"42", text: "32"},
    {id: 3, years:"12", text: "34"},
  ]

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

        <section className="flex flex-col md:flex-row justify-between pt-[160px] pb-[40px] bg-[var(--primary-white-color)] px-6 md:px-[130px] mb-[20px] w-full">

        <div className="flex flex-col gap-[3.125rem] md:flex-row justify-between w-full rounded-[25px] shadow-emerald-950 px-[20px] md:px-[0px] py-[30px]">
      
          <div className="w-[60%]">
            <p className="text-[var(--primary-orange-color)] font-medium text-sm tracking-widest">
              AVAILABLE FOR WORK
            </p>
      
            <h1 className="Roboto text-[var(--tertiary-gray-color)] text-[60px] pt-[40px] font-bold reveal d1 font-display font-bold text-4xl md:text-4xl lg:text-6xl leading-[1.05] tracking-tight text-zinc-900 dark:text-white mb-6 in">
              Hi, I am{" "}
              <span className="text-[var(--primary-orange-color)]">
                Josephine
              </span>
            </h1>
      
            <p className="Roboto mt-[20px] reveal d2 text-lg md:text-xl text-zinc-500 dark:text-zinc-400 font-light leading-relaxed max-w-md mb-10 in
">
              Proficient{" "}
              <span className="font-medium text-zinc-700 dark:text-zinc-300">
                Frontend Developer
              </span>
              . I create digital products that people love to use — fast,
              clean, and accessible.
            </p> 

           
      
            <div className="flex flex-row gap-4 mt-[40px] mb-[50px] ">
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


         <div className="flex mt-[40px]  mt-[20px] border-t-1 border-gray-200 md:w-[450px]">

            <div className="flex flex-row gap-8 mt-[40px]  mt-[20px]">

            <div className="flex flex-row gap-8 mt-[0.65rem] ">
              <div className="flex flex-col">
                  <p className="font-display font-bold text-3xl text-zinc-900 dark:text-white">12+</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Projects done</p>
              </div>
              
              <div className="flex flex-col">
                  <p className="font-display font-bold text-3xl text-zinc-900 dark:text-white">10+</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Happy clients</p>
              </div>

              <div className="flex flex-col">
                  <p className="font-display font-bold text-3xl text-zinc-900 dark:text-white">2y</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Experience</p>
              </div>
             
              
            </div>
                {metricsArray.map((metric, index) => (
                    <MetricCard
                        key={metric.id}
                        MetricYears={metric.years}
                        MetricText={metric.text}
                        
                    />
                 ))}
                
                    {/* <div className="flex flex-row gap-8 mt-[40px]  mt-[20px]">
                      <div>
                        <p className="font-display font-bold text-3xl text-zinc-900 dark:text-white">34+</p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">projects done</p>
                      </div>

                      <div>
                        <p className="font-display font-bold text-3xl text-zinc-900 dark:text-white">34+</p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">projects done</p>
                      </div>

                      <div>
                        <p className="font-display font-bold text-3xl text-zinc-900 dark:text-white">34+</p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">projects done</p>
                      </div>
                    </div> */}

                
          </div>

          </div>
          
          </div>

          
      
          <div className="relative flex justify-end w-[40%] h-[80%] border-1 border-[var(--primary-orange-color)]">
            <img
              src={cirledImage}
              alt="circled image"
              className="w-[250px] md:w-[380px] max-w-full h-auto rounded-[30px]"
            />
      
            <div className="absolute max-w-[140px] rounded-[10px] bg-[var(--primary-orange-color)] text-xs text-white py-3 px-3 text-center left-0 md:left-[-20px] bottom-[0px] md:bottom-[-10px]">
              Open to projects
            </div>
          </div>
      
        </div>
        </section>
    
   
  );
}

export default Herotopsection;
