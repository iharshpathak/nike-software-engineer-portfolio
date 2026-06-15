import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

export default function NikeIntro({ onComplete }) {
  const [phase, setPhase] = useState('in') // in → exit

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('exit'), 2200)
    const t2 = setTimeout(() => onComplete(), 3000)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [onComplete])

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="nike-intro"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black"
          animate={phase === 'exit' ? { opacity: 0, scale: 1.05 } : { opacity: 1, scale: 1 }}
          transition={phase === 'exit' ? { duration: 0.7, ease: 'easeInOut' } : {}}
        >
          <motion.img
            src="/nike-intro.png"
            alt="Nike — Just Do It"
            className="w-full max-w-2xl px-8 select-none"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            draggable={false}
          />

          {/* progress bar */}
          <motion.div
            className="absolute bottom-0 left-0 h-[3px] bg-red-600"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 2.0, ease: 'easeInOut' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
