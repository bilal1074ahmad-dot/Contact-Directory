import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Fetchapp from './Cont-Di'
import React from 'react'
import NavBar from './Nav-Bar.jsx'

import checking from './checking.jsx'
import Hero from './heroSection.jsx'
import Features from './Featuers.jsx'
import Footer from './Footer.jsx'


function App() {
  

  return (
    <>
    {/* both navbar and herosection are imported form tallgrid */}
         <NavBar />
         <Hero/>
         <Features/>
         <Fetchapp/>
          <Footer/>

    </>
  )
}

export default App
