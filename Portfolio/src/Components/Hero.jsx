import React from 'react'
import logo from "../assets/sadiq.png"

const Hero = () => {
  return (
    <div className = 'flex items-start  justify-between  w-full bg-white dark:bg-black ' >
        <div className ='flex flex-col w-[40%] m-10 px-3 items-start '>
          <div className='flex '>
            <span className ='text-7xl font-extrabold text-indigo-950 dark:text-teal-500'>
            SADIQ.</span>
            
            </div>
            
              <p className ='mt-7 font-semibold italic text-lg leading-8 pl-4 border-l-4 border-gray-400 text-indigo-950 dark:text-teal-500 '>

            I'm Sadiq, a Full-Stack Developer focused on building modern,
             scalable, and user-centric web applications. I work across the entire development 
             stack, from designing responsive and intuitive interfaces with React to developing secure, 
             reliable backend systems and APIs with Node.js, Express, and MongoDB. I enjoy transforming ideas 
             and complex requirements into clean, maintainable, and production-ready solutions, while continuously 
             improving my approach to performance, architecture, and user experience.
            </p>
            
            <div className ='mt-8 '>
            <button className='cursor-pointer bg-teal-500 dark:bg-teal-600 rounded-full hover:bg-teal-700 transition-all px-2 py-2 font-bold text-sm '>
            View work
            </button>
            <button  className='cursor-pointer bg-teal-500 dark:bg-teal-600 hover:bg-teal-700 transition-all rounded-full px-2 py-2 font-bold text-sm'>
            Contact me 
            </button>
            </div>

            
            
        

          </div>
          <div className ='flex'>
           <img className ='rounded-xl  m-10 h-full w-full ' src ={logo} />
          </div>
       
        
    </div>
  ) 
}

export default Hero