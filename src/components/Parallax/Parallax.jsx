'use client'
import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const Parallax = ({ scrollContainer }) => {
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    container: scrollContainer,
    offset: ["start start", "end start"],
  })

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "80%"])
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "500%"])

  return (
    <div ref={ref} className='relative text-white  overflow-hidden h-[100vh]'>
      
      {/* Background stars */}
      <motion.div className='relative overflow-hidden w-[900vw] h-full'>
      <motion.img 
        style={{ x: yBg  }} 
        className='absolute scale-190 object-cover opacity-20 '
        src="/stars.png" 
        alt="stars" 
      />
      </motion.div>

      {/* Text */}
      <motion.div 
        style={{ y: yText }}
        className="absolute top-[38%] left-[37%] text-7xl font-bold"
      >
        What we Do?
      </motion.div>

      {/* Foreground mountains */}
      <img 
        className='w-[100vw] h-[98vh] absolute bottom-0' 
        src="/mountains.png" 
        alt="mountains" 
      />
    </div>
  )
}

export default Parallax
