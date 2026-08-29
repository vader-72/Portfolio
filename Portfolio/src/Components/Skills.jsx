import { Wrench } from 'lucide-react';
import React from 'react'
import { 
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaPython,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaCode,  
  FaWrench
} from "react-icons/fa";

import {
  SiTypescript,
  SiCplusplus,
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiVite,
  SiPostman,
} from "react-icons/si";

const Skills = () => {
  return (
    <div className=' bg-black flex items-start w-full flex-col not-italic mt-40 text-gray-100'>
        <div className ='mb-20 '>
        <h1 className = 'flex-start text-9xl flex-col font-bold text-indigo-500 dark:text-teal-400 ml-10  '><span className='flex text-gray-100'>MY</span>SKILLS.</h1>
        
        <h2 className ='mt-40 text-5xl font-semibold ml-10 flex items-center gap-x-5 '><FaCode className ='flex text-indigo-500'/>Languages</h2> 
        <div className ='  font-semibold flex items-start gap-20'>
           <div className ='p-10 mt-20 border-[1px] border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-indigo-950/40  transition-all  hover:scale-110 duration-800 ease-in-out rounded-md hover:bg-gray-800'>
           
                <FaJs className ='text-5xl' color = '#F7DF1E'/>
            
            </div> 
        <div className ='p-10 mt-20 border-[1px] border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-indigo-950/40 transition-all hover:scale-110 duration-800 ease-in-out rounded-md'>
            <SiTypescript className ='text-5xl' color = '#3178C6'/>
    
        </div>
         <div className ='p-10 mt-20  border-[1px] border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-indigo-950/40 hover:bg-gray-800 transition-all hover:scale-110 duration-800 ease-in-out rounded-md'>
            <FaPython className ='text-5xl' color = '#d2e61f'/>
    
        </div>
         <div className ='p-10 mt-20 border-[1px] border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-indigo-950/40 hover:bg-gray-800 transition-all hover:scale-110 duration-800 ease-in-out rounded-md'>
            <SiCplusplus className ='text-5xl' color = '#00599C'/>
    
        </div>
        </div>
        <h2 className ='mt-40 text-5xl font-semibold ml-10'>Frontend</h2> 
        <div className ='  font-semibold flex items-start gap-20'>
           <div className ='p-10 mt-20 border-[1px] border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-indigo-950/40 hover:bg-gray-800 transition-all hover:scale-110 duration-800 ease-in-out rounded-md'>
           
            <FaReact className ='text-5xl' color = '#61DAFB'/>
    
        </div> 
        <div className ='p-10 mt-20 border-[1px] border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-indigo-950/40 hover:bg-gray-800 transition-all hover:scale-110 duration-800 ease-in-out rounded-md'>
            <SiTailwindcss className ='text-5xl' color = '#06B6D4'/>
            
        </div>
         <div className ='p-10 mt-20 border-[1px] border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-indigo-950/40 hover:bg-gray-800 transition-all hover:scale-110 duration-800 ease-in-out rounded-md'>
            <FaHtml5 className ='text-5xl' color = '#E34F26'/>
    
        </div>
         <div className ='p-10 mt-20 border-[1px] border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-indigo-950/40 hover:bg-gray-800 transition-all hover:scale-110 duration-800 ease-in-out rounded-md'>
            <FaCss3Alt className ='text-5xl' color = '#1572B6'/>
    
        </div>
        </div>
        <h2 className ='mt-40 text-5xl font-semibold  ml-10'>Backend</h2> 
        <div className ='  font-semibold flex items-start gap-20'>
           <div className ='p-10 mt-20 border-[1px] border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-indigo-950/40 hover:bg-gray-800 transition-all hover:scale-110 duration-800 ease-in-out rounded-md'>
           
            <FaNodeJs className ='text-5xl' color = '#339933'/>
            
        </div> 
        <div className ='p-10 mt-20 border-[1px] border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-indigo-950/40 hover:bg-gray-800 transition-all hover:scale-110 duration-800 ease-in-out rounded-md'>
            <SiMongodb className ='text-5xl' color = '#47A248'/>
    
        </div>
         <div className ='p-10 mt-20 border-[1px] border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-indigo-950/40 hover:bg-gray-800 transition-all hover:scale-110 duration-800 ease-in-out rounded-md'>
            <SiExpress className ='text-5xl' color = '#FFFFFF'/>
    
        </div>
        
        </div>
        <h2 className ='mt-40 text-5xl font-semibold ml-10 flex items-center gap-x-5 '><Wrench className ='flex mt-3 ' size ={40}/>Tools</h2> 
        <div className ='  font-semibold flex items-start gap-20 '>
           <div className ='p-10 mt-20 border-[1px] border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-indigo-950/40 hover:bg-gray-800 transition-all hover:scale-110 duration-800 ease-in-out rounded-md'>
           
            <FaGitAlt className ='text-5xl' color = '#F05032'/>
    
        </div> 
        <div className ='p-10 mt-20 border-[1px] border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-indigo-950/40 hover:bg-gray-800 transition-all hover:scale-110 duration-800 ease-in-out rounded-md'>
            <FaGithub className ='text-5xl' color = '#FFFFFF'/>
    
        </div>
         <div className ='p-10 mt-20 border-[1px] border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-indigo-950/40 hover:bg-gray-800 transition-all hover:scale-110 duration-800 ease-in-out rounded-md'>
            <SiPostman className ='text-5xl' color = '#FF6C37'/>
    
        </div>
         <div className ='p-10 mt-20 border-[1px] border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-indigo-950/40 hover:bg-gray-800 transition-all hover:scale-110 duration-800 ease-in-out rounded-md'>
            <SiVite className ='text-5xl' color = '#646CFF'/>
    
        </div>
        </div>
        </div>
        
    </div>
  )
}

export default Skills