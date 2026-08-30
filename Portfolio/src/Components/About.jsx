import React from 'react'
import logo from "../assets/sadiq.png"
import Skills from './Skills'
import { ArrowDown } from 'lucide-react'



const About = () => {
  return (
    <div className='flex flex-col items-center justify-between font-semibold text-lg italic  w-full  bg-white dark:bg-black text-gray-700 dark:text-gray-400'>
        <div className =' not-italic mt-10'>
            <p className ='animate-bounce '>About Me</p>
        <p className ='text-9xl text-gray-950 dark:text-gray-1000'>The <span className ='text-indigo-700 dark:text-teal-400'>Developer</span>.</p>
        </div>
        <div className = 'flex items-center justify-between mt-30'>
        
        
            <img className ='rounded-full hover:scale-110 transiton-all duration-500 ease-in-out w-80 h-80 ' src={logo}/>
        
        
         
            <p className ='flex m-3 w-[55%]  border-l-4 pl-3 '>
             I'm Sadiq, a Full-Stack Developer focused on building modern,
             scalable, and user-centric web applications. I work across the entire development 
             stack, from designing responsive and intuitive interfaces with React to developing secure, 
             reliable backend systems and APIs with Node.js, Express, and MongoDB. I enjoy transforming ideas 
             and complex requirements into clean, maintainable, and production-ready solutions, while continuously 
             improving my approach to performance, architecture, and user experience.

            </p>
            
        
        
        </div>
        <button className ='flex flex-col items-center justify-center animate-bounce mt-15 text-indigo-700 dark:text-teal-400'>SCROLL<ArrowDown className ='flex'/></button>
        <Skills/>
       
    </div>
    
    
  )
}

export default About