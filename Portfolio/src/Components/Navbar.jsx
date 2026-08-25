import React from 'react'
import logo from '../assets/billa.jpeg'
import {Sun, Moon} from "lucide-react";


const Navbar = ({darkMode ,setDarkMode}) => {

    const toggleMode =() =>{
        setDarkMode(!darkMode)
        document.documentElement.classlist.toggle("dark");
    }
  return (
    <nav className = 'flex  justify-between w-full border-b bg-white text-black dark:bg-gray-950 dark:text-white'>
        <div className=''>
           < a href ='/home' className = 'm-3 flex items-center gap-2 '>
            <img className = 'h-8 w-8 rounded-full'src ={logo}/>
            <span className ='text-sm font-bold'>Sadiq.dev</span>
           </a>
        </div>
        <div className= 'items-center flex p-5 gap-x-10 text-sm font-bold   '> 
            <a href= '/home'>Home</a>
            <a href= '/projects'>Projects</a>
            <a href= '/contact'>Contact</a>
            <a href= 'About'>About</a>
        </div>
        <div className ='mr-4 items-center '>
            <button className = 'p-3 cursor-pointer' onClick = {toggleMode}>{darkMode?<Sun size = {18}/>:<Moon size ={18}/>}</button>
            <button className ='bg-indigo-950 text-white rounded-md mt-4 cursor-pointer py-1 font-semibold text-sm px-3 '>Hire Me</button>
            
        </div>

    </nav>
  )
}

export default Navbar