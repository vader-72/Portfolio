import { useState } from 'react'
import React from 'react'
import Navbar from './Components/Navbar'


const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  
  return (
    <div className = {darkMode? "dark":""}>
      <Navbar darkMode={darkMode} setDarkMode = {setDarkMode}/>
    </div>
  )
}

export default App
