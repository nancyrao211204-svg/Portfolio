'use client'
import React from 'react'
import { useRef } from 'react'
import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Sidebar from '@/components/Sidebar/Sidebar'
import Test from '@/Test'
import Hero from '@/components/Hero/Hero'
import Parallax from '@/components/Parallax/Parallax'
import Portfolio from '@/components/Portfolio/Portfolio'

const Home = () => {
  const containerRef = useRef(null)
  return (
    <div ref={containerRef}  className='h-screen overflow-y-scroll snap-y snap-mandatory bg-[#0B0A24]'>
      {/* <Test/>    */}
      
      <motion.section  className='Hero h-[100vh ] overflow-hidden snap-center bg-gradient-to-b from-[#0B0A24] to-[#171648]  '>
        <Navbar/>
        <Hero/>
        <Sidebar/>
      </motion.section>

      <motion.section  className='Parallax text white bg-gradient-to-b from-[#0B0A24] to-[#1d1c70] h-[100vh] snap-center '>
        <Parallax scrollContainer={containerRef}/>
      </motion.section>  

      <motion.section  className='h-[100vh] snap-center '>
          <Portfolio/>
      </motion.section>
      
      <motion.section  className='h-[100vh] snap-center bg-red-200 '>Contact</motion.section>
    </div>
  )
}

export default Home
