import { motion, useScroll, useTransform } from 'motion/react';
import { AbstractNetwork } from './AbstractNetwork';
import ScrollIndicator from './ScrollIndicator';
import { ArrowRight, Code2, Sparkles } from 'lucide-react';
import { useRef } from 'react';
import { Reveal, MagneticButton } from './ScrollAnimations';

export default function HeroSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  // Parallax transforms
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section ref={sectionRef} aria-label="Hero" className="relative min-h-screen overflow-hidden">
      {/* Background with gradient and subtle effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#283618] via-[#2d3f1c] to-[#283618]">
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(254, 250, 224, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(254, 250, 224, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />

        {/* Static nebula effects */}
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#BC6C25] rounded-full opacity-5 blur-[100px]" />
        <div className="absolute top-1/4 left-1/4 w-60 h-60 bg-[#283618] rounded-full opacity-20 blur-[80px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20 min-h-screen">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-12rem)]">
          {/* Left: Text Content */}
          <motion.div
            className="space-y-8"
            style={{ y: textY, willChange: 'transform' }}
          >
            <motion.div 
              className="inline-flex items-center space-x-2 bg-[#bc6c25]/10 px-4 py-2 rounded-full border border-[#bc6c25]/20"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
            >
              <Sparkles className="w-4 h-4 text-[#bc6c25] animate-pulse" />
              <span className="text-[#fefae0]">Innovating Digital Solutions</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl text-[#fefae0] tracking-tight leading-tight">
              <motion.span 
                className="block"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.6, type: "spring" }}
              >
                Akanni:
              </motion.span>
              <motion.span 
                className="block"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.6, type: "spring" }}
              >
                Crafting Digital
              </motion.span>
              <motion.span 
                className="block text-[#bc6c25]"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.6, type: "spring" }}
              >
                Excellence
              </motion.span>
            </h1>
            
            <motion.p 
              className="text-xl text-[#fefae0]/70 max-w-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              From Custom Software to White-Label SaaS, We Build Your Vision with World-Class Expertise and Innovation.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              <MagneticButton>
                <button 
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="group flex items-center justify-center space-x-2 bg-[#bc6c25] text-[#fefae0] px-8 py-4 rounded-full hover:bg-[#283618] transition-all duration-300 hover:scale-105 shadow-lg shadow-[#bc6c25]/20"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </MagneticButton>
              
              <button 
                onClick={() => document.getElementById('case-studies')?.scrollIntoView({ behavior: 'smooth' })}
                className="group flex items-center justify-center space-x-2 border-2 border-[#fefae0] text-[#fefae0] px-8 py-4 rounded-full hover:bg-[#283618] hover:text-[#fefae0] transition-all duration-300"
              >
                <Code2 className="w-5 h-5" />
                <span>View Our Work</span>
              </button>
            </motion.div>
            
            {/* Stats with counter animation */}
            <motion.div 
              className="grid grid-cols-3 gap-6 pt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="relative"
              >
                <div className="text-3xl text-[#bc6c25] font-bold">50+</div>
                <div className="text-[#fefae0]">Projects</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0, duration: 0.5 }}
              >
                <div className="text-3xl text-[#bc6c25] font-bold">30+</div>
                <div className="text-[#fefae0]">Clients</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.5 }}
              >
                <div className="text-3xl text-[#bc6c25] font-bold">24/7</div>
                <div className="text-[#fefae0]">Support</div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right: Abstract Network Visual with parallax */}
          <motion.div
            className="relative h-[500px] lg:h-[600px]"
            style={{ y, opacity, scale, willChange: 'transform, opacity' }}
          >
            <div className="h-full">
              <AbstractNetwork />
            </div>
            
            {/* Decorative elements around the network */}
            <motion.div 
              className="absolute -top-10 -right-10 w-20 h-20 border-2 border-[#bc6c25]/30 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
              className="absolute -bottom-5 -left-5 w-32 h-32 border border-[#fefae0]/10 rounded-full"
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <ScrollIndicator />
    </section>
  );
}
