import React from 'react'
import ServiceCard from '../ServiceCard/ServiceCard'
import rate from '../../assets/react.svg'
import responsive from '../../assets/responsive.svg'
import serviceIcon from '../../assets/service-icon.svg'



function Services() {
    const serviceArray=[
        {Icon: responsive, title: "Responsive Design", description: "I build fast, responsive websites that look great on every screen.Clean designs, smooth layouts, and user-friendly experiences."},
        {Icon: rate, title: "Frontend Development", description: "I turn ideas and designs into interactive React applications. I build reusable, functional, and engaging user interfaces which solve users' problems."},
        {Icon: serviceIcon, title: "UI Optimization", description: "I transform Figma designs into pixel-focused, responsive interfaces.I fix frontend issues and improve usability for a better web experience."},
    ]

    
  return (
    <>
        <section className='flex flex-col px-6 md:px-[80px] md:py-[80px] mb-[20px] w-full bg-[var(--primary-card-off-white-color)]'>
            <p className='reveal text-xs font-medium text-accent tracking-widest uppercase mb-3 in text-[var(--primary-orange-color)]'>What I do</p>
            <h2 className='reveal d1 font-display font-bold text-4xl md:text-5xl text-zinc-900 dark:text-white'>Services</h2>
             <div className='grid md:grid-cols-3 gap-6 mt-10'>
                {serviceArray.map((service, index) => (
                    <ServiceCard
                        key={index}
                        Icon={service.Icon}
                        serviceTitle={service.title}
                        serviceDescription={service.description}
                        bgColor={index === 1 ? 'bg-black' : 'var(--primary-white-color: #FFFEFE;)'}
                        textColor={index === 1 ? 'text-white' : 'text-zinc-900'}
                    />
                ))}
               
             </div>
        </section>
        

        {/* <form action="">
            <div>
                <label htmlFor=""></label><br />
                <input type="text" name='firstname'  />
            </div>
            
            <div>
                <label htmlFor=""></label><br />
                <input type="text" name='lastname'  />
            </div>
            
            <div>
                <label htmlFor=""></label><br />
                <input type="text" email='firstname'  />
            </div>
            <label htmlFor=""></label><br />
            <input type="text" email='firstname'  />
            <select name="track" id="track">
                <option value="Frontend"></option>
                <option value="backend"></option>
                <option value="Mobile"></option>
            </select>
        </form> */}
    </>
  )
}
export default Services
