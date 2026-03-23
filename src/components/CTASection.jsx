import { ArrowRight, Sparkles } from 'lucide-react';
import { Reveal, StaggeredList, StaggerItem, ScaleReveal, MagneticButton } from './ScrollAnimations';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function CTASection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.6, 0.3]);

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-gradient-to-br from-[#283618] via-[#283618] to-[#283618]/95 relative overflow-hidden"
    >
      {/* Parallax Background Elements */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-[#bc6c25]/20 rounded-full blur-3xl pointer-events-none"
        style={{ y: bgY, opacity }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-96 h-96 bg-[#bc6c25]/10 rounded-full blur-3xl pointer-events-none"
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, 50]) }}
      />

      {/* Animated grid pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(254, 250, 224, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(254, 250, 224, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <Reveal direction="up" delay={0.1}>
          <div className="inline-flex items-center space-x-2 bg-[#bc6c25] text-[#fefae0] px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Let's Get Started</span>
          </div>
        </Reveal>

        <Reveal direction="up" delay={0.2}>
          <h2 className="text-4xl md:text-6xl text-[#fefae0] mb-6 font-bold">
            Ready to Transform Your Business?
          </h2>
        </Reveal>

        <Reveal direction="up" delay={0.3}>
          <p className="text-xl text-[#fefae0]/80 mb-10 max-w-2xl mx-auto">
            Let's discuss your project and build something extraordinary together.
            Our team is ready to bring your vision to life.
          </p>
        </Reveal>

        <Reveal direction="up" delay={0.4}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <MagneticButton>
              <motion.button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="group flex items-center space-x-2 bg-[#bc6c25] text-[#fefae0] px-8 py-4 rounded-full hover:bg-[#fefae0] hover:text-[#283618] transition-all duration-300 hover:scale-105 shadow-lg shadow-[#bc6c25]/20"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Get a Free Consultation</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </MagneticButton>

            {/* <motion.a
              href="mailto:hello@akanni.dev"
              className="flex items-center space-x-2 border-2 border-[#fefae0] text-[#fefae0] px-8 py-4 rounded-full hover:bg-[#fefae0] hover:text-[#283618] transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>hello@akanni.tech</span>
            </motion.a> */}
          </div>
        </Reveal>

        {/* Trust Indicators */}
        <StaggeredList delay={0.5} stagger={0.1} className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-[#fefae0]/10">
          <StaggerItem direction="up">
            <motion.div
              className="text-center"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-3xl text-[#bc6c25] font-bold mb-2">100%</div>
              <div className="text-[#fefae0]/70">Client Satisfaction</div>
            </motion.div>
          </StaggerItem>
          <StaggerItem direction="up">
            <motion.div
              className="text-center"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-3xl text-[#bc6c25] font-bold mb-2">Agile</div>
              <div className="text-[#fefae0]/70">Development Process</div>
            </motion.div>
          </StaggerItem>
          <StaggerItem direction="up">
            <motion.div
              className="text-center"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-3xl text-[#bc6c25] font-bold mb-2">24/7</div>
              <div className="text-[#fefae0]/70">Support Available</div>
            </motion.div>
          </StaggerItem>
        </StaggeredList>
      </div>

      {/* Floating decorative elements */}
      <motion.div
        className="absolute top-1/4 left-10 w-2 h-2 bg-[#bc6c25] rounded-full"
        animate={{
          y: [0, -20, 0],
          opacity: [0.3, 1, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute top-1/3 right-10 w-3 h-3 bg-[#fefae0]/20 rounded-full"
        animate={{
          y: [0, -30, 0],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/3 w-2 h-2 bg-[#bc6c25]/50 rounded-full"
        animate={{
          y: [0, -15, 0],
          opacity: [0.2, 0.6, 0.2],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5
        }}
      />
    </section>
  );
}
