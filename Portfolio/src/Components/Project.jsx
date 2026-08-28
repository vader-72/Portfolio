import React from 'react'
import Project1 from './Projects/Project1'
import Project2 from './Projects/Project2'

const Project = () => {
  return (
    <div className = 'flex items-center w-full py-20 bg-black '>
      <Project1/>
      <Project2/>
    </div>
  )
}

export default Project