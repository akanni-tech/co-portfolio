import { Lightbulb, Users, Gauge, Shield, HeadphonesIcon, Award } from 'lucide-react';
import { Reveal, StaggeredList, StaggerItem, ParallaxSection, ScaleReveal } from './ScrollAnimations';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import codes from "../assets/codes.jpg";


export default function WhyAkanni() {
  const advantages = [
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: 'Innovation-Driven',
      description: 'Latest technologies and future-proof architectures that keep you ahead of the curve'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Client-Centric',
      description: 'Understanding your goals and collaborating closely throughout the entire journey'
    },
    {
      icon: <Gauge className="w-6 h-6" />,
      title: 'Agile Development',
      description: 'Efficient, transparent, and iterative processes that deliver value quickly'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Quality & Reliability',
      description: 'Robust, secure, and scalable solutions built with enterprise-grade standards'
    },
    {
      icon: <HeadphonesIcon className="w-6 h-6" />,
      title: 'Post-Launch Support',
      description: 'Ongoing maintenance, optimization and support'
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: 'World-Class Expertise',
      description: 'Seasoned developers with diverse technical knowledge'
    }
  ];

  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section id="about" ref={sectionRef} aria-label="Why Choose Akanni" className="py-24 bg-[#fefae0] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#bc6c25]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#283618]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal direction="up" delay={0.1}>
            <div className="inline-block bg-[#bc6c25]/10 text-[#bc6c25] px-4 py-2 rounded-full mb-4 border border-[#bc6c25]/20">
              Why Choose Us
            </div>
          </Reveal>
          <Reveal direction="up" delay={0.2}>
            <h2 className="text-4xl md:text-5xl text-[#283618] mb-6 font-bold">
              The Akanni Advantage
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.3}>
            <p className="text-xl text-[#283618]/70">
              We don't just write code—we architect solutions that transform businesses
            </p>
          </Reveal>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          {/* Left - Image with parallax */}
          <Reveal direction="left" delay={0.2} className="relative order-2 md:order-1">
            <motion.div style={{ y: imageY, willChange: 'transform' }} className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#bc6c25]/20 to-[#283618]/10 rounded-3xl blur-2xl" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={codes}
                  className="w-full h-full object-cover"
                  alt="Akanni development team collaborating on a software project"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#283618]/40 to-transparent" />
                
                {/* Overlay badge */}
                <motion.div 
                  className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <div className="flex items-center justify-between">
                    <div className="text-[#fefae0]">
                      <div className="text-2xl font-bold">5+ Years</div>
                      <div className="text-sm opacity-80">of Excellence</div>
                    </div>
                    <div className="w-px h-10 bg-white/20" />
                    <div className="text-[#fefae0] text-right">
                      <div className="text-2xl font-bold">100%</div>
                      <div className="text-sm opacity-80">Client Satisfaction</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </Reveal>
          
          {/* Right - Description */}
          <div className="space-y-6 order-1 md:order-2">
            <Reveal direction="right" delay={0.2}>
              <h3 className="text-3xl text-[#283618] font-bold">
                Technology Meets Innovation
              </h3>
            </Reveal>
            
            <Reveal direction="right" delay={0.3}>
              <p className="text-lg text-[#283618]/70 leading-relaxed">
                At Akanni, we combine technical excellence with creative problem-solving to deliver 
                software that exceeds expectations. Our team of seasoned developers brings together 
                diverse expertise to craft solutions that are not only functional but transformative.
              </p>
            </Reveal>
            
            <Reveal direction="right" delay={0.4}>
              <p className="text-lg text-[#283618]/70 leading-relaxed">
                From discovery to implementation and beyond, we're your trusted partner in digital transformation. 
                We believe in building long-term relationships through transparent communication 
                and an unwavering commitment to quality.
              </p>
            </Reveal>
            
            <Reveal direction="right" delay={0.5}>
              <div className="flex flex-wrap gap-3 pt-4">
                <motion.div 
                  className="px-4 py-2 bg-[#283618] text-[#fefae0] rounded-lg"
                  whileHover={{ scale: 1.05 }}
                >
                  React & Next.js
                </motion.div>
                <motion.div 
                  className="px-4 py-2 bg-[#283618] text-[#fefae0] rounded-lg"
                  whileHover={{ scale: 1.05 }}
                >
                  Rust & Python
                </motion.div>
                <motion.div 
                  className="px-4 py-2 bg-[#283618] text-[#fefae0] rounded-lg"
                  whileHover={{ scale: 1.05 }}
                >
                  Cloud Architecture
                </motion.div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Advantages Grid */}
        <StaggeredList delay={0.3} stagger={0.1} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((advantage, index) => (
            <StaggerItem 
              key={index}
              direction={index % 2 === 0 ? 'up' : 'up'}
              className="group"
            >
              <motion.div 
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-1 border border-[#283618]/5 hover:border-[#bc6c25]/30 relative overflow-hidden"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-start space-x-4">
                  <motion.div 
                    className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#bc6c25] to-[#283618] rounded-lg flex items-center justify-center text-[#fefae0]"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {advantage.icon}
                  </motion.div>
                  <div>
                    <h4 className="text-lg text-[#283618] mb-2 font-semibold">
                      {advantage.title}
                    </h4>
                    <p className="text-[#283618]/70 text-sm">
                      {advantage.description}
                    </p>
                  </div>
                </div>

                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#bc6c25]/0 to-[#bc6c25]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </motion.div>
            </StaggerItem>
          ))}
        </StaggeredList>
      </div>
    </section>
  );
}
