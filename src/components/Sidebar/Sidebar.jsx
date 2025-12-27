'use client'
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Menu } from 'lucide-react'

const Sidebar = () => {
  const [open, setOpen] = useState(false)
  console.log(open ? 'open' : 'closed')

  const sidebarVariants = {
    closed: {
      clipPath: 'circle(24px at 40px 40px)',
      transition: { type: 'spring', stiffness: 200, damping: 30 },
    },
    open: {
      clipPath: 'circle(1200px at 40px 40px)',
      transition: { type: 'spring', stiffness: 80, damping: 20 },
    },
  }

  const links = ["Homepage", "Services", "Portfolio", "Contact", "About"]

  const listVariants = {
    open: {
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
    closed: {
      transition: { staggerChildren: 0.05, staggerDirection: -1 },
    },
  }

  const itemVariants = {
    open: { opacity: 1, y: 0 },
    closed: { opacity: 0, y: 20 },
  }

  return (
    <div>
      {/* Button OUTSIDE the motion div */}
      <button
        onClick={() => setOpen(!open)}
        className='left-5 top-5 fixed z-50 bg-white p-2 rounded-full'
      >
        <Menu />
      </button>

      {/* Animated Sidebar */}
      <motion.div
        variants={sidebarVariants}
        initial='closed'
        animate={open ? 'open' : 'closed'}
        className='bg-white fixed top-0 left-0 w-[350px] h-screen flex justify-center items-center overflow-hidden z-40'
      >
        <motion.div
          variants={listVariants}
          initial='closed'
          animate={open ? 'open' : 'closed'}
          className='flex flex-col gap-4 justify-center items-center'
        >
          {links.map((item, idx) => (
            <motion.a
              key={idx}
              href='#'
              variants={itemVariants}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className='text-3xl font-medium'
            >
              {item}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Sidebar
