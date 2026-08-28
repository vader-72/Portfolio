import React from 'react'
import logo from "../assets/sadiq.png"

const Hero = () => {
  return (
    <div className = 'flex items-start  justify-between  w-full bg-white dark:bg-black text-gray-700 dark:text-gray-400 ' >
        <div className ='mt-40 flex-col w-[40%] px-10 items-start '>
          <div className='flex'>
            <span className ='text-7xl font-extrabold text-gray-950 dark:text-gray-100 '>
            SADIQ<span className='text-indigo-600 dark:text-teal-400'>.</span></span>
            
            </div>
            
              <p className ='mt-7 font-semibold italic text-lg leading-8 pl-4 border-l-4 border-gray-400 '>

            I'm Sadiq, a Full-Stack Developer focused on building modern,
             scalable, and user-centric web applications. I work across the entire development 
             stack, from designing responsive and intuitive interfaces with React to developing secure, 
             reliable backend systems and APIs with Node.js, Express, and MongoDB. I enjoy transforming ideas 
             and complex requirements into clean, maintainable, and production-ready solutions, while continuously 
             improving my approach to performance, architecture, and user experience.
            </p>
            
            <div className ='mt-8 '>
            <button className=' text-black cursor-pointer hover:scale-105 duration-400 ease-in-out bg-teal-500 dark:bg-teal-600 rounded-full hover:opacity-80 transition-all px-2 py-2 font-bold text-sm '>
            View work
            </button>
            <button  className='text-black cursor-pointer hover:scale-105 duration-400 ease-in-out bg-teal-500 dark:bg-teal-600 hover:opacity-80 transition-all rounded-full px-2 py-2 font-bold text-sm'>
            Contact me 
            </button>
            </div>

            
            
        

          </div>
          <div className ='flex mt-30'>
           <img className ='rounded-xl  m-10 h-full w-full hover:scale-110 transiton-all duration-500 ease-in-out ' src ={logo} />
          </div>
       
        
    </div>
  ) 
}

export default Hero