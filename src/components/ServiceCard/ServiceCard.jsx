import React from 'react'

const ServiceCard=({Icon, serviceTitle, serviceDescription, bgColor, textColor})=>{
    
  return (
    <>
        <div className={`flex flex-col ditems-center justify-center gap-4 px-8 py-6 rounded-[25px] ${bgColor} shadow-emerald-950 hover:border-1 border-[var(--primary-orange-color)] hover:shadow-emerald-950 hover:scale-105 transition-all duration-300 ease-in-out  md:h-[270px]`}>
            <div className='flex justify-center items-center w-[40px] h-[40px] rounded-md bg-[var(--primary-light-orange-color)] mb-[10px]'>
                <img src={Icon} width={22} height={22} alt="service icon" />
            </div>

            <h4 className={`Roboto ${textColor} text-xl font-display font-bold dark:text-white`}>{serviceTitle}</h4>
            <p className={`Roboto ${textColor}  text-[14px] text-justify`}>{serviceDescription}</p>
        </div>
    </>
  )
}

export default ServiceCard