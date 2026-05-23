import React from 'react'
import Skills from '../../components/Skillssection/Skills'
import Herotopsection from '../Herotopsection/Herotopsection'

function Aboutsection() {
  return (
    <>
      <div className='flex flex-col md:flex-row gap-[40px] justify-center items-center px-[100px] py-[30px] bg-[var(--primary-white-color)] '>
           <Skills/>
      </div>
    </>
  )
}

export default Aboutsection