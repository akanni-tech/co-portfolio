import { motion } from 'motion/react'
import logo from '../assets/logo.png'

const PageLoader = () => {
  return (
    <motion.div
      className="fixed inset-0 z-[200] bg-[#FEFAE0] flex flex-col items-center justify-center gap-6 md:gap-10"
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* Logo */}
      <motion.img
        src={logo}
        alt="Akanni"
        className="w-32 md:w-60 object-contain"
        initial={{ opacity: 0, scale: 0.6, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.34, 1.56, 0.64, 1] }}
      />

      {/* Bouncing dots */}
      <div className="flex gap-2 md:gap-3">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="block w-2.5 h-2.5 md:w-2 md:h-2 rounded-full bg-[#BC6C25]"
            animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
            transition={{
              duration: 0.7,
              repeat: Infinity,
              delay: i * 0.15,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    </motion.div>
  )
}

export default PageLoader
