import { Star, Quote } from 'lucide-react';
import { useState } from 'react';
import { Reveal, StaggeredList, StaggerItem, ScaleReveal } from './ScrollAnimations';
import { motion, AnimatePresence } from 'motion/react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const testimonials = [
    {
      quote: "Akanni transformed our vision into a scalable SaaS platform that exceeded all expectations. Their technical expertise and attention to detail are unmatched.",
      author: "Sarah Mwende",
      role: "CEO, TechFlow Solutions",
      rating: 5
    },
    {
      quote: "Working with Akanni was a game-changer for our business. They delivered a white-label solution that perfectly matched our brand and customer needs.",
      author: "Michael Omondi",
      role: "Founder, RetailHub",
      rating: 5
    },
    {
      quote: "The custom software Akanni built for us has revolutionized our operations. Highly professional team with exceptional problem-solving skills.",
      author: "Emma Wanjiru",
      role: "CTO, HealthTech Inc.",
      rating: 5
    }
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-[#bc6c25]/5 via-[#fefae0] to-[#283618]/5 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#bc6c25]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#283618]/10 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal direction="up" delay={0.1}>
          <div className="text-center mb-12">
            <div className="inline-block bg-[#bc6c25]/10 text-[#bc6c25] px-4 py-2 rounded-full mb-4 border border-[#bc6c25]/20">
              Client Testimonials
            </div>
            <h2 className="text-4xl text-[#283618] mb-4 font-bold">
              Trusted by Industry Leaders
            </h2>
          </div>
        </Reveal>

        {/* Testimonial Slider */}
        <Reveal direction="up" delay={0.2}>
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-[#283618]/5 relative overflow-hidden">
              {/* Decorative quote */}
              <Quote className="absolute top-8 right-8 w-16 h-16 text-[#bc6c25]/10" />
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="mb-8">
                    <p className="text-xl md:text-2xl text-[#283618] leading-relaxed font-medium">
                      "{testimonials[activeIndex].quote}"
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <motion.div 
                        className="text-lg text-[#283618] font-semibold"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        {testimonials[activeIndex].author}
                      </motion.div>
                      <motion.div 
                        className="text-[#283618]/60"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        {testimonials[activeIndex].role}
                      </motion.div>
                    </div>
                    
                    <motion.div 
                      className="flex space-x-1"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                        >
                          <Star className="w-5 h-5 fill-[#bc6c25] text-[#bc6c25]" />
                        </motion.div>
                      ))}
                    </motion.div>
                  </div>
                </motion.div>
              </AnimatePresence>
              
              {/* Decorative gradient border */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#bc6c25] to-[#283618]" />
            </div>
          </div>
        </Reveal>
        
        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mt-8">
          {/* Previous button */}
          <motion.button
            onClick={handlePrev}
            className="w-12 h-12 rounded-full bg-white shadow-md border border-[#283618]/10 flex items-center justify-center text-[#283618] hover:bg-[#283618] hover:text-[#fefae0] transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            ←
          </motion.button>
          
          {/* Dots Navigation */}
          <div className="flex justify-center space-x-2">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`rounded-full transition-all duration-300 ${
                  index === activeIndex 
                    ? 'bg-[#bc6c25] w-8' 
                    : 'bg-[#283618]/20 w-3 hover:bg-[#283618]/40'
                }`}
                whileHover={{ scale: 1.2 }}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
          
          {/* Next button */}
          <motion.button
            onClick={handleNext}
            className="w-12 h-12 rounded-full bg-white shadow-md border border-[#283618]/10 flex items-center justify-center text-[#283618] hover:bg-[#283618] hover:text-[#fefae0] transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            →
          </motion.button>
        </div>

        {/* Auto-play indicator */}
        <motion.div 
          className="flex justify-center mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <p className="text-sm text-[#283618]/50">
            Click to navigate or wait for auto-rotation
          </p>
        </motion.div>
      </div>
    </section>
  );
}
