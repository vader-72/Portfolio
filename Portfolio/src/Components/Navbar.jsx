import React from 'react'
import logo from '../assets/sadiq.png'
import {Sun, Moon} from "lucide-react";


const Navbar = ({darkMode ,setDarkMode}) => {

    const toggleMode =() =>{
        setDarkMode(!darkMode)
        
    }
  return (
    <nav className = 'flex fixed top-0 rounded-full  justify-between w-full  bg-white dark:bg-black text-gray-700 dark:text-gray-400'>
        
           < a href ='/home' className = 'm-3 flex items-center gap-2 '>
            <img className = 'h-8 w-8 rounded-full'src ={logo}/>
            <span className ='text-sm font-bold'>Sadiq.dev</span>
           </a>
        
        <div className= 'items-center flex p-5 gap-x-10 text-sm font-bold   '> 
            <a className ='hover:bg-teal-200   ' href= '/home'>Home</a>
            <a href= '/about'>About</a>
            <a href= '/projects'>Projects</a>
            <a href= '/contact'>Contact</a>
            
        </div>
        <div className ='mr-7 items-center justify-between '>
            <button className = 'p-3 cursor-pointer' onClick = {toggleMode}>{darkMode?<Sun size = {18}/>:<Moon size ={18}/>}</button>
            <button className ='bg-gray-950  dark:bg-gray-100 text-gray-400  hover:bg-gray-400 hover:dark:bg-teal-700 transition-all rounded-md mt-4 cursor-pointer py-1 font-semibold text-sm px-3 '>Hire Me</button>
            
        </div>

    </nav>
  )
}

export default Navbar