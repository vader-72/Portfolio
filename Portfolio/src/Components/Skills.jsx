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
} from "react-icons/fa";

import {
  SiTypescript,
  SiCplusplus,
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiRedux,
  SiVite,
  SiPostman,
  SiFigma
} from "react-icons/si";

const Skills = () => {
  return (
    <div className=' bg-black flex items-start w-full flex-col not-italic mt-40 text-gray-100 mb-10'>
        <h1 className = 'flex-start text-9xl font-bold text-teal-500 '>SKILLS.</h1>
        
        <h2 className ='mt-40 text-5xl font-semibold  ml-10 '>Languages</h2> 
        <div className ='  font-semibold flex items-start gap-20'>
           <div className ='p-10 mt-20 transition ease-in-out rounded-md hover:bg-gray-800'>
           
                <FaJs className ='text-5xl'/>
            
            </div> 
        <div className ='p-10 mt-20 hover:bg-gray-800 transition-all rounded-md'>
            <SiTypescript className ='text-5xl'/>
    
        </div>
         <div className ='p-10 mt-20 hover:bg-gray-800 transition-all rounded-md'>
            <FaPython className ='text-5xl'/>
    
        </div>
         <div className ='p-10 mt-20 hover:bg-gray-800 transition-all rounded-md'>
            <SiCplusplus className ='text-5xl'/>
    
        </div>
        </div>
        <h2 className ='mt-40 text-5xl font-semibold ml-10'>Frontend</h2> 
        <div className ='  font-semibold flex items-start gap-20'>
           <div className ='p-10 mt-20 hover:bg-gray-800 transition-all rounded-md'>
           
            <FaReact className ='text-5xl'/>
    
        </div> 
        <div className ='p-10 mt-20 hover:bg-gray-800 transition-all rounded-md'>
            <SiTailwindcss className ='text-5xl'/>
            
        </div>
         <div className ='p-10 mt-20 hover:bg-gray-800 transition-all rounded-md'>
            <FaHtml5 className ='text-5xl'/>
    
        </div>
         <div className ='p-10 mt-20 hover:bg-gray-800 transition-all rounded-md'>
            <FaCss3Alt className ='text-5xl'/>
    
        </div>
        </div>
        <h2 className ='mt-40 text-5xl font-semibold  ml-10'>Backend</h2> 
        <div className ='  font-semibold flex items-start gap-20'>
           <div className ='p-10 mt-20 hover:bg-gray-800 transition-all rounded-md'>
           
            <FaNodeJs className ='text-5xl'/>
            
        </div> 
        <div className ='p-10 mt-20  hover:bg-gray-800 transition-all rounded-md'>
            <SiMongodb className ='text-5xl'/>
    
        </div>
         <div className ='p-10 mt-20 hover:bg-gray-800 transition-all rounded-md'>
            <SiExpress className ='text-5xl'/>
    
        </div>
        
        </div>
        <h2 className ='mt-40 text-5xl font-semibold ml-10'>Tools</h2> 
        <div className ='  font-semibold flex items-start gap-20 '>
           <div className ='p-10 mt-20 hover:bg-gray-800 transition-all rounded-md'>
           
            <FaGitAlt className ='text-5xl'/>
    
        </div> 
        <div className ='p-10 mt-20 hover:bg-gray-800 transition-all rounded-md'>
            <FaGithub className ='text-5xl'/>
    
        </div>
         <div className ='p-10 mt-20 hover:bg-gray-800 transition-all rounded-md'>
            <SiPostman className ='text-5xl'/>
    
        </div>
         <div className ='p-10 mt-20 hover:bg-gray-800 transition-all rounded-md'>
            <SiVite className ='text-5xl'/>
    
        </div>
        </div>
        
    </div>
  )
}

export default Skills