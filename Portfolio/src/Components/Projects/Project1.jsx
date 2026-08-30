import React from 'react'
import { FaGithub } from 'react-icons/fa'

const Project1 = () => {
  return (
    <div className ='p-30 flex'>
        <div className ='mr-10 '>
          <h2 className ='text-indigo-500 dark:text-teal-400 text-lg mt-2 font-semibold flex items-center justify-between'>PORTFOLIO APP.<a href=''><FaGithub className ='mr-5  flex text-lg text-gray-100 hover:scale-120 duration-500 transition-all ease-in-out'/></a></h2>
           <p className ='text-gray-400  font-medium text-md flex py-10'>A modern developer portfolio built to showcase my skills, projects, and journey as a full-stack developer.</p>
        </div>
        <div className ='rounded-3xl border-2 hover:scale-105 duration-500 transtion-all ease-in-out shadow-white/50 '>
           <img className ='rounded-3xl' src='./src/assets/project1.png'/>
           
        </div>
        
    </div>
  )
}

export default Project1