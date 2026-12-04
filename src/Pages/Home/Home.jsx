import React from 'react'
import Header from '../../components/Header/Header'
import Hero from '../../components/Herosection/Hero'
import Contact from '../../components/Contact/Contact'
import Footer from '../../components/Footer/Footer'
import { createContext, useContext } from "react";
import Aboutsection from '../../components/Aboutsection/Aboutsection'
import Herotopsection from '../../components/Herotopsection/Herotopsection'
import Services from '../../components/Services/Services'
import About from '../About/About'


function Home() {

   
  return (
    <>  
        <div className='w-full h-full overflow-x-hidden'>
            <Header/>
            <Herotopsection />
            <Services />
            <Hero />
            <About/>
            <Aboutsection/>
            <Contact />
            <Footer />

        </div>
            
    </>

  )
}

export default Home

// I create efficient, scalable, and responsive web applications with a strong focus on user experience, performance, and clean design