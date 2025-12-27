'use client'
import React from 'react'
import { motion } from 'framer-motion'

const Navbar = () => {
  return (
    <div>
      
      {/* Sidebar */}

      <div className='flex justify-between items-center py-7 px-7 mx-35'>
        <motion.div
        initial={{opacity:0, scale:.5}}
        animate={{opacity:1 , scale:1}}
        transition={{duration:2}}
         className='text-white text-2xl'>NR Gautam
         </motion.div>
        <motion.div
        initial={{opacity:0, scale:.5}}
        animate={{opacity:1 , scale:1}}
        transition={{duration:2}}
         className='flex gap-6 '>
            <img className='w-5 h-5' src="/instagram.png" alt="" />
            <img className='w-5 h-5' src="/linkedin.png" alt="" />
            <img className='w-5 h-5' src="/git.png" alt="" />
            <img className='w-5 h-5 rounded-full' src="/nancy-navbar.jpg" alt="" />
        </motion.div>

      </div>
    </div>
  )
}

export default Navbar
