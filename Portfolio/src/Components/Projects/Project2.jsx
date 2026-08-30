import React from 'react'
import { FaGithub } from 'react-icons/fa'

const Project2 = () => {
  return (
    <div className ='p-30 flex '>
        <div className ='rounded-3xl border-2 hover:scale-105 duration-500 transtion-all ease-in-out '>
           <img className ='rounded-3xl' src='./src/assets/project2.png'/>
        </div>
        <div className ='ml-10'>
          <h2 className ='text-indigo-500  dark:text-teal-400 text-lg  font-semibold flex items-center justify-between'>
            TASK MANAGER.<a href=''>
              <FaGithub className ='mr-5  flex text-lg text-gray-100 hover:scale-120 duration-500 transition-all ease-in-out'/>
              </a></h2>
           <p className ='text-gray-400  font-medium text-md flex py-10'>
            A workplace task management platform for assigning, tracking, and managing employee tasks with dedicated admin and employee dashboards.
            </p>
        </div>
    </div>
  )
}

export default Project2