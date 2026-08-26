import React from 'react'
import logo from '../assets/sadiq.png'
import {Sun, Moon} from "lucide-react";


const Navbar = ({darkMode ,setDarkMode}) => {

    const toggleMode =() =>{
        setDarkMode(!darkMode)
        
    }
  return (
    <nav className = 'flex fixed top-1  rounded-md  justify-between w-full  bg-white dark:bg-black text-gray-700 dark:text-gray-400'>
        
           < a href ='/home' className = 'm-3 flex items-center gap-2 '>
            <img className = 'h-8 w-8 rounded-full'src ={logo}/>
            <span className ='text-sm font-bold'>Sadiq.dev</span>
           </a>
        
        <div className= 'items-center flex p-5 gap-x-10 text-sm font-bold   '> 
            <a className ='rounded-md p-2 hover:bg-indigo-100 hover:text-indigo-700 transition-all dark:hover:bg-teal-900 dark:hover:text-teal-600' href= '/home'>Home</a>
            <a className ='rounded-md p-2 hover:bg-indigo-100 hover:text-indigo-700 transition-all dark:hover:bg-teal-900 dark:hover:text-teal-600' href= '/about'>About</a>
            <a className ='rounded-md p-2 hover:bg-indigo-100 hover:text-indigo-700 transition-all dark:hover:bg-teal-900 dark:hover:text-teal-600' href= '/projects'>Projects</a>
            <a className ='rounded-md p-2 hover:bg-indigo-100 hover:text-indigo-700 transition-all dark:hover:bg-teal-900 dark:hover:text-teal-600' href= '/contact'>Contact</a>
            
        </div>
        <div className ='mr-7 items-center justify-between '>
            <button className = 'p-3 cursor-pointer' onClick = {toggleMode}>{darkMode?<Sun size = {18}/>:<Moon size ={18}/>}</button>
            <button className ='bg-gray-950 dark:bg-gray-100 text-gray-100 dark:text-gray-950 hover:opacity-85 transition-all rounded-md mt-4 cursor-pointer  py-1 font-semibold text-sm px-3 '>Hire Me</button>
            
        </div>

    </nav>
  )
}

export default Navbar