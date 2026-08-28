import React from 'react'
import logo from '../assets/sadiq.png'
import {Sun, Moon , ArrowRight, Search} from "lucide-react";



const Navbar = ({darkMode ,setDarkMode}) => {

    const toggleMode =() =>{
        setDarkMode(!darkMode)
        
    }
  return (
    <nav className = 'fixed inset-x-4 top-4 md:inset-x-8 rounded-2xl  px-4 py-2 relative z-0 flex items-center justify-between bg-white/85 dark:bg-black/80 backdrop:blur-3xl  border border-gray-200/60 dark:border-gray-800/60 shadow-lg shadow-black/5 dark:shadow-white/5'>
        
        
        < a href ='/home' className = ' flex items-center gap-2 '>
            <img className = 'h-10 w-10 rounded-full hover:scale-110 duration-500 'src ={logo}/>
            <div className ='flex-col flex leading-tight'>
                <span className ='text-sm font-bold text-gray-950 dark:text-gray-100'>Sadiq.dev</span>
                <span className ='text-[10px] font-medium  tracking-widest text-gray-400 dark:text-gray-500'>Engineer</span>
            </div>
            
        </a>
        
        
        <div className= 'hidden md:flex items-center justify-between gap-x-5 text-sm font-semibold text-gray-700 dark:text-gray-400  '> 
            <a className ='rounded-lg px-3 py-2 hover:scale-115 duration-400 ease-in-out hover:bg-indigo-50 hover:text-indigo-700 transition-all dark:hover:bg-teal-950/50 dark:hover:text-teal-600' href= '/home'>Home</a>
            <a className ='rounded-lg px-3 py-2 hover:scale-115 duration-400 ease-in-out hover:bg-indigo-50 hover:text-indigo-700 transition-all dark:hover:bg-teal-950/50 dark:hover:text-teal-600' href= '/about'>About</a>
            <a className ='rounded-lg px-3 py-2 hover:scale-115 duration-400 ease-in-out hover:bg-indigo-50 hover:text-indigo-700 transition-all dark:hover:bg-teal-950/50 dark:hover:text-teal-600' href= '/projects'>Projects</a>
            <a className ='rounded-lg px-3 py-2 hover:scale-115 duration-400 ease-in-out hover:bg-indigo-50 hover:text-indigo-700 transition-all dark:hover:bg-teal-950/50 dark:hover:text-teal-600' href= '/contact'>Contact</a>
            
        </div>
        <div className =' flex justify-between items-center gap-x-5  '>
            <button className = 'cursor-pointer hover:scale-115 duration-500 transition-all ease-in-out bg-gray-100 border-1 border-gray-200 dark:border-gray-950 dark:bg-black px-2 py-2 rounded-lg  text-gray-950 dark:text-gray-300' onClick = {toggleMode}>{darkMode?<Sun size = {18}/>:<Moon size ={18}/>}</button>
            <button className ='bg-gray-950 dark:bg-gray-100 hover:scale-102 transition-all ease-in-out duration-500 text-gray-100 dark:text-gray-950 hover:opacity-80 transition-all rounded-lg cursor-pointer py-2 font-md text-sm px-5 flex items-center gap-x-2'>Hire Me<ArrowRight size ={12}/></button>
            
        </div>
        

    </nav>
  )
}

export default Navbar