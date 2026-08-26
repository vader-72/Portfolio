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
    <div className=' bg-white dark:bg-black flex items-start w-full flex-col not-italic mt-40'>
        <h1 className = 'flex-start text-9xl font-bold text-indigo-950 dark:text-teal-500 '>SKILLS.</h1>
        
        <h2 className ='mt-40 text-5xl font-semibold text-indigo-950 dark:text-teal-500'>Languages</h2> 
        <div className ='  font-semibold text-indigo-950 dark:text-teal-500 flex items-start gap-20'>
           <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
           
            <FaJs className ='text-5xl'/>
            <p className='text-sm font-bold '>JavasScript</p>
        </div> 
        <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
            <SiTypescript/>
            <p className='text-sm font-bold '>TypeScript</p>
        </div>
         <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
            <FaPython/>
            <p className='text-sm font-bold '>Python</p>
        </div>
         <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
            <SiCplusplus/>
            <p className='text-sm font-bold '>C++</p>
        </div>
        </div>
        <h2 className ='mt-40 text-5xl font-semibold text-indigo-950 dark:text-teal-500'>Frontend</h2> 
        <div className ='  font-semibold text-indigo-950 dark:text-teal-500 flex items-start gap-20'>
           <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
           
            <FaReact/>
            <p className='text-sm font-bold '>React</p>
        </div> 
        <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
            <SiTailwindcss/>
            <p className='text-sm font-bold '>Tailwind</p>
        </div>
         <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
            <FaHtml5/>
            <p className='text-sm font-bold '>html</p>
        </div>
         <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
            <FaCss3Alt/>
            <p className='text-sm font-bold '>Css</p>
        </div>
        </div>
        <h2 className ='mt-40 text-5xl font-semibold text-indigo-950 dark:text-teal-500'>Backend</h2> 
        <div className ='  font-semibold text-indigo-950 dark:text-teal-500 flex items-start gap-20'>
           <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
           
            <FaNodeJs/>
            <p className='text-sm font-bold '>Node.Js</p>
        </div> 
        <div className ='p-10 mt-20  hover:bg-teal-600 transition-all rounded-md'>
            <SiMongodb/>
            <p className='text-sm font-bold '>MongoDB</p>
        </div>
         <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
            <SiExpress/>
            <p className='text-sm font-bold '>Express</p>
        </div>
        
        </div>
        <h2 className ='mt-40 text-5xl font-semibold text-indigo-950 dark:text-teal-500'>Tools</h2> 
        <div className ='  font-semibold text-indigo-950 dark:text-teal-500 flex items-start gap-20'>
           <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
           
            <FaGitAlt/>
            <p className='text-sm font-bold '>Git</p>
        </div> 
        <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
            <FaGithub/>
            <p className='text-sm font-bold '>Github</p>
        </div>
         <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
            <SiPostman/>
            <p className='text-sm font-bold '>Postman</p>
        </div>
         <div className ='p-10 mt-20 hover:bg-teal-600 transition-all rounded-md'>
            <SiVite/>
            <p className='text-sm font-bold '>Vite</p>
        </div>
        </div>
        
    </div>
  )
}

export default Skills