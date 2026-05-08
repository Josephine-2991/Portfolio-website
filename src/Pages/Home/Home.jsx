import React from 'react'
import Header from '../../components/Header/Header'
import Hero from '../../components/Herosection/Hero'
import Contact from '../../components/Contact/Contact'
import Footer from '../../components/Footer/Footer'
import { createContext, useContext } from "react";


function Home() {

   
  return (
    <>
        
            <Header />
            <Hero />
            <Contact />
            <Footer />
          
        
     
    </>

  )
}

export default Home