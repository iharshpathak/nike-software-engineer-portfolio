import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Technologies from './components/Technologies'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Extracurriculars from './components/Extracurriculars'
import Certificates from './components/Certificates'
import Contact from './components/Contact'
import NikeIntro from './components/NikeIntro'
import { Toaster } from 'sonner'
import { motion, AnimatePresence } from 'motion/react'
import WhyNike from './components/whyNike';

function App() {
  const [introDone, setIntroGone] = useState(false)

  return (
    <>
      <AnimatePresence>
        {!introDone && (
          <NikeIntro key="intro" onComplete={() => setIntroGone(true)} />
        )}
      </AnimatePresence>

      <motion.div
        className='overflow-x-hidden text-neutral-300 antialiased selection:bg-rose-500 selection:text-zinc-900'
        initial={{ opacity: 0 }}
        animate={introDone ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* <Toaster /> */}
        <div className='fixed top-0 -z-10 h-full w-full'>
          <div className="relative h-full w-full bg-black">
            <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
            <div className="absolute left-0 right-0 top-[-10%] h-[1000px] w-[1000px] rounded-full bg-[radial-gradient(circle_400px_at_50%_300px,#fbfbfb36,#000)]"></div>
          </div>
        </div>

        <div className='container mx-auto px-8'>
          <Navbar />
          <Hero />
          <WhyNike />
          <About />
          <Technologies />
          <Experience />
          <Projects />
          <Extracurriculars />
          <Certificates />
          <Contact />
        </div>
      </motion.div>
    </>
  )
}

export default App
