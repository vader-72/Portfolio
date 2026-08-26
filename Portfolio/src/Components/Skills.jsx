import React from 'react'
import { 
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaPython,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub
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
    // const languages =[
    //     {name:"JavaScript",icon:FaJs},
    //     {name:"TypeScript",icon:SiTypescript},
    //     {name:"Python",icon:FaPython},
    //     {name:"C++",icon:SiCplusplus}
    // ]
    //  const frontend =[
    //     {name:"React",icon:FaReact},
    //     {name:"Tailwind",icon:SiTailwindcss},
    //     {name:"Html",icon:FaHtml5},
    //     {name:"Css",icon:FaCss3Alt}
    // ]
    //  const backend =[
    //     {name:"Node.js",icon:FaNodeJs},
    //     {name:"Express",icon:SiExpress},
    //     {name:"Mongodb",icon:SiMongodb},
        
    // ]
    //   const tools =[
    //     {name:"git",icon:FaGitAlt},
    //     {name:"github",icon:FaGithub},
    //     {name:"PostMan",icon:SiPostman},
    //     {name:"Vite",icon:SiVite},
        
    // ]
  return (
    <div className=' bg-white dark:bg-black flex items-start w-full flex-col not-italic mt-40 text-gray-700 dark:text-400'>
        <h1 className = 'flex-start text-9xl font-bold text-indigo-950 dark:text-teal-500 '>SKILLS.</h1>
        
        <h2 className ='mt-40 text-5xl font-semibold '>Languages</h2> 
        <div className ='  font-semibold flex items-start gap-20'>
           <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
           
            <FaJs className ='text-5xl'/>
            
        </div> 
        <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
            <SiTypescript className ='text-5xl'/>
    
        </div>
         <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
            <FaPython className ='text-5xl'/>
    
        </div>
         <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
            <SiCplusplus className ='text-5xl'/>
    
        </div>
        </div>
        <h2 className ='mt-40 text-5xl font-semibold '>Frontend</h2> 
        <div className ='  font-semibold flex items-start gap-20'>
           <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
           
            <FaReact className ='text-5xl'/>
    
        </div> 
        <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
            <SiTailwindcss className ='text-5xl'/>
            
        </div>
         <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
            <FaHtml5 className ='text-5xl'/>
    
        </div>
         <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
            <FaCss3Alt className ='text-5xl'/>
    
        </div>
        </div>
        <h2 className ='mt-40 text-5xl font-semibold'>Backend</h2> 
        <div className ='  font-semibold flex items-start gap-20'>
           <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
           
            <FaNodeJs className ='text-5xl'/>
            
        </div> 
        <div className ='p-10 mt-20  hover:bg-teal-600 transition-all rounded-md'>
            <SiMongodb className ='text-5xl'/>
    
        </div>
         <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
            <SiExpress className ='text-5xl'/>
    
        </div>
        
        </div>
        <h2 className ='mt-40 text-5xl font-semibold '>Tools</h2> 
        <div className ='  font-semibold flex items-start gap-20'>
           <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
           
            <FaGitAlt className ='text-5xl'/>
    
        </div> 
        <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
            <FaGithub className ='text-5xl'/>
    
        </div>
         <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
            <SiPostman className ='text-5xl'/>
    
        </div>
         <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
            <SiVite className ='text-5xl'/>
    
        </div>
        </div>
        
    </div>
  )
}

export default Skills