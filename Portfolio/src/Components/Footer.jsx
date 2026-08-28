import { MapPin } from 'lucide-react'
import React from 'react'
import { FaGithub, FaInstagram, FaLinkedin, FaTwitter,FaReddit } from 'react-icons/fa'
import { SiGmail,} from 'react-icons/si'
import { FaCode } from 'react-icons/fa'

const Footer = () => {
  return (
    <div className='bg-white dark:bg-black text-gray-700 dark:text-gray-400 border-t flex items-start  justify-between '>
        <div className =' w-250 mt-20 ml-10 '>
            <h1 className ='text-lg font-bold text-indigo-700 dark:text-teal-400 flex items-center  gap-x-4'><FaCode className ='flex'/>SADIQ.DEV</h1>
            <p className ='w-100 '>
                Building modern web experiences with React, JavaScript, and creativity. Let's create something amazing together.
            </p>
            <div className ='flex-col items-center cursor-pointer'>
                <SiGmail className ='mt-3 ml-1 '/>
                < MapPin className ='mt-3 '/>
            </div>
            <div className ='flex gap-x-5 mt-10 '>
                      <a  href='https://github.com/vader-72'><FaGithub className ='text-2xl hover:scale-110 duration-500 transition-all ease-in-out' /></a>
                      <a href='https://x.com/vader_072'><FaTwitter className ='text-2xl hover:scale-110 duration-500 transition-all ease-in-out'/></a>
                      <a href='https://www.instagram.com/_sadiq__072/'><FaInstagram className ='text-2xl hover:scale-110 duration-500 transition-all ease-in-out'/></a>
                      <a href='https://www.linkedin.com/in/muhammad-sadiq-07a45334a/'><FaLinkedin className ='text-2xl hover:scale-110 duration-500 transition-all ease-in-out'/></a>
                      <a  href='https://www.reddit.com/user/_vader_072/'><FaReddit className ='text-2xl hover:scale-110 duration-500 transition-all ease-in-out' /></a>
            </div>
            <div className ='py-10 text-sm font-semibold'>
               <p>Made with passion </p>  
            </div>
        </div>
        <div className ='w-1/4 mt-20 text-sm font-semibold  '>
         <h2 className = 'text-xl font-bold mb-4 text-indigo-700 dark:text-teal-400'>NAVIGATION</h2>
         <a href ='/home'><p className ='mt-2'>Home</p></a>
         <a href ='/about'><p className ='mt-2'>About</p></a>
         <a href ='/projects'><p className ='mt-2'>Projects</p></a>
         <a href ='/contact'><p className ='mt-2'>Contact</p></a>
        </div>
        
        <div className ='w-1/4 mt-20'><button className = 'animate-bounce bg-indigo-700 dark:bg-teal-400 text-gray-100 dark:text-gray-950 rounded-xl  p-2 hover:opacity-90'>Let's talk</button></div> 
    </div>
  )
}

export default Footer