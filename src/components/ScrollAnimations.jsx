import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { createContext, useContext, useRef } from 'react';

// Scroll Progress Indicator
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#bc6c25] to-[#283618] origin-left z-[100]"
      style={{ scaleX }}
    />
  );
}

// Reveal Animation Wrapper
export function Reveal({ 
  children, 
  delay = 0, 
  direction = 'up',
  distance = 50,
  duration = 0.6,
  once = true,
  className = ''
}) {
  const directions = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, margin: "-100px" }}
      transition={{ duration, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Staggered Animation Wrapper
export function StaggeredList({ 
  children, 
  delay = 0.1, 
  stagger = 0.05,
  className = '' 
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={{
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Stagger Item for use with StaggeredList
export function StaggerItem({ 
  children, 
  direction = 'up',
  distance = 30,
  duration = 0.5,
  className = '' 
}) {
  const directions = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
  };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, ...directions[direction] },
        visible: { opacity: 1, x: 0, y: 0, transition: { duration, ease: "easeOut" } }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Parallax Effect Wrapper
export function ParallaxSection({ 
  children, 
  speed = 0.5,
  className = '' 
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [0, -100 * speed]);

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

// Parallax with different speed for background
export function ParallaxBackground({ 
  children, 
  backgroundSpeed = 0.3,
  contentSpeed = 0.1,
  className = '' 
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -200 * backgroundSpeed]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -50 * contentSpeed]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{ y: bgY }}
      />
      <motion.div style={{ y: contentY }}>
        {children}
      </motion.div>
    </div>
  );
}

// Scale Reveal Animation
export function ScaleReveal({ 
  children, 
  delay = 0, 
  duration = 0.6,
  once = true,
  className = '' 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once, margin: "-100px" }}
      transition={{ duration, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Clip Path Reveal (21st.dev style)
export function ClipReveal({ 
  children, 
  delay = 0, 
  duration = 0.8,
  once = true,
  className = '' 
}) {
  return (
    <motion.div
      initial={{ clipPath: 'inset(0 100% 0 0)' }}
      whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
      viewport={{ once, margin: "-100px" }}
      transition={{ duration, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Horizontal Scroll Reveal
export function HorizontalScrollReveal({ 
  children, 
  className = '' 
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const x = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <motion.div ref={ref} style={{ x, opacity }} className={className}>
      {children}
    </motion.div>
  );
}

// Magnetic Button Effect
export function MagneticButton({ children, className = '' }) {
  const ref = useRef(null);
  
  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    ref.current.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
  };
  
  const handleMouseLeave = () => {
    ref.current.style.transform = 'translate(0px, 0px)';
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {children}
    </motion.div>
  );
}

// Float Animation
export function Float({ 
  children, 
  duration = 3,
  className = '' 
}) {
  return (
    <motion.div
      animate={{
        y: [-10, 10, -10],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Counter Animation
export function Counter({ 
  value, 
  suffix = '',
  duration = 2,
  className = '' 
}) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className={className}
    >
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {value}{suffix}
      </motion.span>
    </motion.span>
  );
}

// Marquee Animation
export function Marquee({ 
  children, 
  speed = 20,
  direction = 'left',
  className = '' 
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        animate={{ x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'] }}
        transition={{ 
          x: { 
            repeat: Infinity, 
            repeatType: 'loop', 
            duration: speed,
            ease: 'linear'
          } 
        }}
        className="flex whitespace-nowrap"
      >
        {children}
        {children}
      </motion.div>
    </div>
  );
}

// Viewport Animation Hook
export function useViewportAnimation(options = {}) {
  const { 
    threshold = 0.1,
    rootMargin = "-100px",
    once = true 
  } = options;

  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  return { ref, scrollYProgress };
}
