import React from 'react'
import { FaGithub } from 'react-icons/fa'
import { FaInstagram } from 'react-icons/fa'
import { FaLinkedin } from 'react-icons/fa'
import { FaTwitter } from 'react-icons/fa'

import { FaPhone } from 'react-icons/fa'
import { SiGmail } from 'react-icons/si'
import { MapPin } from 'lucide-react'
import { FaReddit } from 'react-icons/fa'


const Info = () => {
  return (
    <div className ='w-full bg-white dark:bg-black text-gray-700 dark:text-gray-400 font-semibold '>
        <div className ='py-20  flex-col'>
          <h1 className='text-5xl px-15 text-indigo-700 dark:text-teal-400'>Contact Information</h1>
          <p className='mt-10 text-sm text-gray-400  w-120 dark:text-gray-500 px-15'>Whether you're looking to build something new, solve a problem, or simply connect, I'm always open to interesting conversations and new opportunities.</p>
        <div className='p-4 items-center flex gap-5 mt-10 px-15 text-sm '>
          <SiGmail className ='text-3xl '/>
        
          <a href ='  '>sadiqmohammad414@gmail.com</a>

        </div>
        <div className ='p-4 px-15 flex gap-5 text-sm ' >
          <FaPhone className ='text-3xl '/>
          <p >Phone</p>
        </div>
        <div className ='p-4  px-15 flex text-sm gap-5'>
          <MapPin className ='text-3xl'/>
          <p>India</p>
        </div>
        </div>
        
        <div className ='flex p-4 gap-4 px-15 '>
          <a  href='https://github.com/vader-72'><FaGithub className ='text-2xl transition hover:scale-110 duration-300 ease-in-out' /></a>
          <a href='https://x.com/vader_072'><FaTwitter className ='text-2xl transition hover:scale-110 duration-300 ease-in-out' /></a>
          <a href='https://www.instagram.com/_sadiq__072/'><FaInstagram className ='text-2xl transition hover:scale-110 duration-300 ease-in-out ' /></a>
          <a href='https://www.linkedin.com/in/muhammad-sadiq-07a45334a/'><FaLinkedin className ='text-2xl transition hover:scale-110 duration-300 ease-in-out' /></a>
          <a  href='https://www.reddit.com/user/_vader_072/'><FaReddit className ='text-2xl transition hover:scale-110 duration-300 ease-in-out'  /></a>
        </div>
    </div>

  )
}

export default Info