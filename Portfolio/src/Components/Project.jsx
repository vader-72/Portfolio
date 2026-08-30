import React from 'react'
import Project1 from './Projects/Project1'
import Project2 from './Projects/Project2'

const Project = () => {
  return (
    <div className = 'flex flex-col items-center w-full py-20 bg-black '>
      <div className ='flex items-center justify-center '><h1 className ='text-5xl font-bold text-indigo-500 dark:text-teal-400 hover:scale-105 duration-500 transition-all ease-in-out border-b-2  p-5 mb-10'>PROJECTS</h1></div>
      <Project1/>
      <Project2/>
    </div>
  )
}

export default Project