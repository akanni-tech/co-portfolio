import { ChevronDown, Mouse } from 'lucide-react';
import { motion } from 'motion/react'
import React from 'react'

const ScrollIndicator = () => {
  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  return (
    <motion.div
      initial={{opacity: 0, y: -10}}
      animate={{opacity:1, y: 0}}
      transition={{
        delay: 1.5,
        duration: 0.5,
      }}
      className='absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer group'
      onClick={scrollToContent}
    >
      {/* Mouse icon with pulse */}
      <motion.div
        className="mb-2"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Mouse className="text-[#fefae0]/50 w-6 h-6" />
      </motion.div>
      
      <span className="text-sm mb-2 text-[#FEFAE0]/70 group-hover:text-[#BC6C25] transition-colors">
        Scroll to explore
      </span>
      
      <motion.div
        animate={{ 
          y: [0, 8, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      >
        <ChevronDown className='text-[#BC6C25] w-8 h-8' />
      </motion.div>

      {/* Animated ring */}
      <motion.div
        className="absolute -bottom-4 w-12 h-12 border-2 border-[#BC6C25]/30 rounded-full"
        animate={{
          scale: [1, 1.5],
          opacity: [0.5, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </motion.div>
  )
}

export default ScrollIndicator
