import React from 'react'
import logo from "../assets/sadiq.png"
import Skills from './Skills'


const About = () => {
  return (
    <div className='flex flex-col items-center justify-between font-semibold text-lg italic  w-full  bg-white dark:bg-black text-gray-700 dark:text-gray-400'>
        <div className =' not-italic mt-10'>
            <p className ='animate-bounce'>About Me</p>
        <p className ='text-9xl dark:text-teal-500'>The Developer.</p>
        </div>
        <div className = 'flex items-center justify-between mt-40'>
        
        
            <img className ='rounded-full w-80 h-80 ' src={logo}/>
        
        
         
            <p className ='flex m-3 w-[55%]  border-l-4 pl-3 '>
             I'm Sadiq, a Full-Stack Developer focused on building modern,
             scalable, and user-centric web applications. I work across the entire development 
             stack, from designing responsive and intuitive interfaces with React to developing secure, 
             reliable backend systems and APIs with Node.js, Express, and MongoDB. I enjoy transforming ideas 
             and complex requirements into clean, maintainable, and production-ready solutions, while continuously 
             improving my approach to performance, architecture, and user experience.

            </p>
            
        
        
        </div>
        <Skills/>
       
    </div>
    
    
  )
}

export default About