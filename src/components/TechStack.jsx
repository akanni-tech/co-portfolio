import { Code2 } from 'lucide-react';
import { Reveal, StaggeredList, StaggerItem, Marquee, ClipReveal } from './ScrollAnimations';
import { motion } from 'motion/react';

export default function TechStack() {
  const technologies = [
    { name: 'React', category: 'Frontend' },
    { name: 'Next.js', category: 'Frontend' },
    { name: 'TypeScript', category: 'Frontend' },
    { name: 'Rust', category: 'Backend' },
    { name: 'Python', category: 'Backend' },
    { name: 'Django', category: 'Backend' },
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'Sqlite3', category: 'Database' },
    { name: 'Redis', category: 'Database' },
    { name: 'MySQL', category: 'Database' },
    { name: 'Docker', category: 'DevOps' },
    { name: 'CI/CD', category: 'DevOps' }
  ];

  const categories = ['Frontend', 'Backend', 'Database', 'DevOps'];

  return (
    <section className="py-20 bg-gradient-to-br from-[#fefae0] via-[#fefae0] to-[#bc6c25]/5 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-[#bc6c25]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-[#283618]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal direction="up" delay={0.1}>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center space-x-2 bg-[#bc6c25]/10 text-[#bc6c25] px-4 py-2 rounded-full mb-4 border border-[#bc6c25]/20">
              <Code2 className="w-4 h-4" />
              <span>Technologies</span>
            </div>
            <h2 className="text-4xl md:text-5xl text-[#283618] mb-6 font-bold">
              Powered by the Latest Technologies
            </h2>
            <p className="text-xl text-[#283618]/70">
              We leverage cutting-edge tools and frameworks to build robust, scalable solutions
            </p>
          </div>
        </Reveal>

        {/* Tech Grid by Category */}
        <div className="space-y-8">
          {categories.map((category, idx) => (
            <Reveal key={idx} direction="up" delay={0.1 * idx} className="space-y-4">
              <h3 className="text-xl text-[#bc6c25] pl-2 font-semibold flex items-center">
                <span className="w-2 h-2 bg-[#bc6c25] rounded-full mr-3" />
                {category}
              </h3>
              <motion.div 
                className="flex flex-wrap gap-3"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.05,
                      delayChildren: 0.1
                    }
                  }
                }}
              >
                {technologies
                  .filter(tech => tech.category === category)
                  .map((tech, index) => (
                    <motion.div
                      key={index}
                      variants={{
                        hidden: { opacity: 0, scale: 0.8, y: 10 },
                        visible: { 
                          opacity: 1, 
                          scale: 1, 
                          y: 0,
                          transition: { 
                            type: "spring",
                            stiffness: 300,
                            damping: 20
                          }
                        }
                      }}
                      className="group px-6 py-3 bg-white rounded-lg shadow-sm hover:shadow-md border border-[#283618]/10 hover:border-[#bc6c25]/30 transition-all duration-300 hover:-translate-y-1 cursor-pointer relative overflow-hidden"
                      whileHover={{ scale: 1.05 }}
                    >
                      {/* Hover background effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-[#bc6c25]/0 to-[#bc6c25]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="text-[#283618] group-hover:text-[#bc6c25] transition-colors relative z-10 font-medium">
                        {tech.name}
                      </span>
                    </motion.div>
                  ))}
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* Bottom Message */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-lg text-[#283618]/70">
            And many more technologies tailored to your specific needs
          </p>
        </motion.div>

        {/* Animated Tech Pillars */}
        <motion.div 
          className="flex justify-center mt-12 gap-8 flex-wrap"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          {['Scalable', 'Secure', 'Modern'].map((tag, idx) => (
            <motion.div
              key={tag}
              className="px-6 py-2 bg-gradient-to-r from-[#283618] to-[#bc6c25] text-[#fefae0] rounded-full text-sm font-medium"
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: idx * 0.3,
                ease: "easeInOut"
              }}
            >
              {tag}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
