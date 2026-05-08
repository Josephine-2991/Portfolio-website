import React from 'react'
import './Contact.css'

function Contact() {
    
  return (
    <>
        <section className='flex flex-col justify-center items-center px-[100px] py-[30px] bg-[var(--primary-white-color)] '>
           <h3 className='Roboto text-[30px] text-[var(--mid-gray-color)]'>Project</h3>
           <hr className='w-[70px] border-2 border-[var(--primary-yellow-color)] mb-[40px]'></hr>

           <form className='flex flex-col items-center w-[400px] h-[445px]' action="">
                <div className='flex flex-col mb-[10px]'>
                    <label htmlFor="name" className= 'mb-[5px] text-base font-semibold'>Name</label>
                    <input className='name w-[400px] h-[50px] mb-[20px] rounded-sm  px-4 bg-[var(--white-color)] ' type="text" placeholder='Name' />
                </div>

                <div className='flex flex-col mb-[10px]'>
                    <label htmlFor="email" className='mb-[5px] text-base font-semibold'>Email</label>
                    <input className='email w-[400px] h-[50px] mb-[20px] rounded-sm px-4 bg-[var(--white-color)] ' type="email" placeholder='Email' />
                </div>

                <div className='flex flex-col'>
                    <label htmlFor="message" className='mb-[5px] text-base font-semibold'>Message</label>
                    <textarea className='w-[400px] h-[150px] mb-[20px] rounded-sm bg-[var(--white-color)] px-4' placeholder='Message' id="message" ></textarea>
        
                    <div className="flex justify-end">
                    <button className='w-[100px] bg-[var(--primary-yellow-color)] text-black py-2 px-6 rounded-sm hover:bg-[var(--primary-color)]'>Send</button>
                    </div>
                </div>

           </form>
           
             
           
       </section> 
    </>
  )
}

export default Contact