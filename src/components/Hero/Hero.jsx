'use client'
import React from 'react'
import {motion} from 'framer-motion'
import { ArrowBigDownDash } from 'lucide-react';

const Hero = () => {
  const imgVaraints= {
    initial:{
      opacity:0,
      x:1400

    },
    animate:{
      opacity:1,
      x:0 
    }
  }

  const textVariants ={
    initial :{
      opacity:0,
      x:-200
    },
    animate:{
      opacity:1,
      x:0,
      transition:{
        duration:1,
        staggerChildren:.5
      }
    }
  }

  const iconVaraint={
    initial:{
      opacity:0,
      y:0
    },
    animate:{
      opacity:1,
      y:10,
      transition:{
        repeat:Infinity,
        duration:2
      }
    }
  }
  const bgVaraints = {
    initial:{
      x:0
    },
    animate:{
      x:-1400,
      transition:{
        repeat:Infinity,
        repeatType: 'mirror',
        duration:30,
      ease: "linear",

      }
    }
  }
  return (
    <div className='relative text-white'>
      

      <motion.div className='flex justify-center items-center '>
        <motion.div variants={textVariants} initial='initial' animate='animate'  className='relative -top-10'>
          <motion.div variants={textVariants} className='text-purple-700 tracking-widest text-2xl '>Good to See You</motion.div>
          <motion.div variants={textVariants} className='text-7xl w-140 leading-25 font-bold'>Web Developer and UI Designer</motion.div>
          <motion.div variants={textVariants} className="buttons my-4">
            <button className='border-2 border-white rounded-lg p-3 mr-8 ' >See the latest works</button>
            <button className='border-2 border-white rounded-lg p-3'>Contact Me</button>
          </motion.div>
          <motion.div variants={iconVaraint} ><ArrowBigDownDash/></motion.div>
        </motion.div>

        <motion.div variants={imgVaraints} initial="initial" animate="animate" transition={{type:'spring', damping:100, stiffness: 200 }} className='w-170 relative z-10' >
          <img className='' src="/nan.png" alt="" />
        </motion.div>
      </motion.div>

      <motion.div className=' whitespace-nowrap'>
        <motion.div variants={bgVaraints} initial="initial" animate='animate'  className=" absolute bottom-0 font-bold  text-[50vh] leading-none opacity-5 ">Developer Influencer Observer</motion.div></motion.div>

      
    </div>
  )
}

export default Hero
