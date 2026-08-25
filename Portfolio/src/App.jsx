import { useState } from 'react'
import React from 'react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero';



const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  
  return (
    <div className = {darkMode? "dark":""}>
      <Navbar darkMode={darkMode} setDarkMode = {setDarkMode}/>
      <Hero />
    </div>
  )
}

export default App
