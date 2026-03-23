import { Search, Palette, Code, Rocket, HeadphonesIcon } from 'lucide-react';
import { Reveal, StaggeredList, StaggerItem, HorizontalScrollReveal, ScaleReveal } from './ScrollAnimations';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Process() {
  const steps = [
    {
      number: '01',
      icon: <Search className="w-8 h-8" />,
      title: 'Discovery',
      description: 'We dive deep into understanding your business goals, challenges, and target audience'
    },
    {
      number: '02',
      icon: <Palette className="w-8 h-8" />,
      title: 'Design',
      description: 'Crafting intuitive user experiences and elegant interfaces that align with your brand'
    },
    {
      number: '03',
      icon: <Code className="w-8 h-8" />,
      title: 'Development',
      description: 'Building robust, scalable solutions using cutting-edge technologies and best practices'
    },
    {
      number: '04',
      icon: <Rocket className="w-8 h-8" />,
      title: 'Deployment',
      description: 'Seamless launch with thorough testing, optimization, and performance monitoring'
    },
    {
      number: '05',
      icon: <HeadphonesIcon className="w-8 h-8" />,
      title: 'Support',
      description: 'Ongoing maintenance, updates, and optimization to ensure continued success'
    }
  ];

  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#bc6c25] to-transparent" />

      {/* Animated background shapes */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-[#bc6c25]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-[#283618]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <Reveal direction="up" delay={0.1}>
            <div className="inline-block bg-[#bc6c25]/10 text-[#bc6c25] px-4 py-2 rounded-full mb-4 border border-[#bc6c25]/20">
              Our Approach
            </div>
          </Reveal>
          <Reveal direction="up" delay={0.2}>
            <h2 className="text-4xl md:text-5xl text-[#283618] mb-6 font-bold">
              From Concept to Launch
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.3}>
            <p className="text-xl text-[#283618]/70">
              A proven process that ensures quality, transparency, and results
            </p>
          </Reveal>
        </div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Animated Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 -translate-y-1/2">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-[#283618]/20 via-[#bc6c25]/60 to-[#283618]/20"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              style={{ transformOrigin: "left" }}
            />
          </div>

          {/* Steps */}
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <Reveal
                key={index}
                direction={index % 2 === 0 ? 'up' : 'up'}
                delay={0.2 + index * 0.1}
                className="relative group"
              >
                {/* Step Card */}
                <motion.div
                  className="bg-[#fefae0] border-2 border-[#283618]/10 rounded-2xl p-6 hover:border-[#bc6c25] transition-all duration-500 hover:-translate-y-2 hover:shadow-xl relative overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                >
                  {/* Number */}
                  <motion.div
                    className="absolute -top-3 left-6 bg-gradient-to-br from-[#bc6c25] to-[#283618] text-[#fefae0] w-12 h-12 rounded-xl flex items-center justify-center shadow-lg"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {step.number}
                  </motion.div>

                  {/* Icon */}
                  <div className="mt-6 mb-4 text-[#283618] group-hover:text-[#bc6c25] transition-colors duration-300">
                    {step.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl text-[#283618] mb-3 font-semibold">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#283618]/70 text-sm leading-relaxed">
                    {step.description}
                  </p>

                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#bc6c25]/0 to-[#bc6c25]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </motion.div>

                {/* Connector for mobile */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden absolute -bottom-4 left-1/2 w-8 h-8 -translate-x-1/2 flex items-center justify-center">
                    <div className="w-full h-0.5 bg-[#bc6c25]/30" />
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <p className="text-lg text-[#283618]/70 mb-6">
            Every project is unique. We adapt our process to fit your specific needs.
          </p>
          <motion.button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center space-x-2 bg-[#bc6c25] text-[#fefae0] px-8 py-4 rounded-full hover:bg-[#283618] transition-all duration-300 hover:scale-105 shadow-lg shadow-[#bc6c25]/20"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Start Your Project</span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
