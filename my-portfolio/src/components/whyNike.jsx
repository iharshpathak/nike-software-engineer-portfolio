import React from 'react'
import { motion } from "motion/react"
import { assets } from '../assets/assets.js'


const WhyNike = () =>{
  return(
    <div className='pb-4'>
      <h1 className="my-20 text-center text-4xl text-neutral-200 hover:text-transparent hover:bg-gradient-to-r from-pink-300 to-slate-300 hover:bg-clip-text active:bg-gradient-to-r from-pink-300 to-slate-300 active:bg-clip-text">
        Why{" "}
        <span className="group text-neutral-500 hover:text-red-600 active:text-red-500 transition-all duration-400">
          NIKE{" "}
          <span className="relative inline-block w-[1ch]">
            <span className="absolute inset-0 -top-8 transition-all duration-400 opacity-100 group-hover:opacity-0 group-active:opacity-0">
              ?
            </span>

            <span className="absolute inset-0 -top-8 transition-all duration-400 opacity-0 group-hover:opacity-100 group-active:opacity-100">
              👟
            </span>
          </span>
        </span>
      </h1>
      <div className='flex flex-wrap'>
        <motion.div 
          whileInView={{opacity: 1, x: 0}}
          initial={{opacity: 0, x: -100}}
          transition={{duration: 0.5, ease: "easeIn"}}
          className='w-full lg:w-1/2 lg:p-8'>
          <div className='flex items-center justify-center'>
          <img className='rounded-2xl hover:-translate-y-3 transition-transform duration-900' width={550} height={500} src={assets.NikeApply} alt="about"/>
          </div>
        </motion.div>
        <motion.div
          whileInView={{opacity: 1, x: 0}}
          initial={{opacity: 0, x: 100}}
          transition={{duration: 0.5, ease: "easeIn"}}
          className='w-full lg:w-1/2'>
          <div className='flex justify-center lg:justify-start'>
            <p className='my-2 max-w-xl py-6'>Nike represents the intersection of innovation, creativity, and technology—values that strongly resonate with me as a software engineer. I'm passionate about building scalable applications, intuitive user experiences, and cloud-native solutions that empower people to do their best work.

              What excites me most about Nike is the opportunity to contribute to technology that supports the product creation process. From developing responsive web applications with React to building backend services with Java Spring Boot and Node.js, I enjoy creating software that solves real-world problems and enables teams to work more effectively.

              My experience across full-stack development, cloud platforms, API design, and UI/UX gives me a unique perspective on building products that are both technically robust and user-centric. Nike's culture of innovation and continuous improvement aligns closely with how I approach engineering—always learning, experimenting, and striving to create meaningful impact through technology.

              This portfolio highlights the projects, technologies, and experiences that I believe make me a strong fit for the Software Engineer I opportunity at Nike.</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default WhyNike