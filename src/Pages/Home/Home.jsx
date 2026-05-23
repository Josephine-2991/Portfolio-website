import React from 'react'
import Header from '../../components/Header/Header'
import Hero from '../../components/Herosection/Hero'
import Contact from '../../components/Contact/Contact'
import Footer from '../../components/Footer/Footer'
import { createContext, useContext } from "react";
import Aboutsection from '../../components/Aboutsection/Aboutsection'
import Herotopsection from '../../components/Herotopsection/Herotopsection'


function Home() {

   
  return (
    <>  
        <div className='flex flex-col w-full h-full'>
            <Header/><Header />
            <Herotopsection />
            <Hero />
            <Aboutsection/>
            <Contact />
            <Footer />

        </div>
            
    </>

  )
}

export default Home

// I create efficient, scalable, and responsive web applications with a strong focus on user experience, performance, and clean design