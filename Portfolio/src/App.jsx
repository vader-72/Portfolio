import { useState } from 'react'
import React from 'react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero';
import About from './Components/About';
import Info from './Components/Info';
import Project from './Components/Project';
import { Contact } from 'lucide-react';
import Footer from './Components/Footer';
import Skills from './Components/Skills';



const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  
  return (
    <div className = {darkMode? "dark":""}>
      <Navbar darkMode={darkMode} setDarkMode = {setDarkMode}/>
      <Hero />
      <About/>
      {/* <Skills/> */}
      <Info/>
       {/* <Project/>
      
      <Footer/>   */}
    </div>
  )
}

export default App
