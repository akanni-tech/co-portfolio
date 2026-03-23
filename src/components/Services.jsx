import { Palette, Layers, Wrench, BrainCircuit } from 'lucide-react';
import { Reveal, StaggeredList, StaggerItem, ScaleReveal, ClipReveal } from './ScrollAnimations';

export default function Services() {
  const services = [
    {
      icon: <Palette className="w-12 h-12" />,
      title: 'White Label Solutions',
      description: 'Fully customizable software platforms designed to match your brand identity. Ready-made solutions that adapt to your customer specifications with seamless integration.',
      features: ['Brand Customization', 'Rapid Deployment', 'Scalable Architecture', 'Full Documentation']
    },
    {
      icon: <Layers className="w-12 h-12" />,
      title: 'SaaS Builder',
      description: 'Build powerful Software-as-a-Service applications with modern tech stacks. From concept to launch, we create subscription-based platforms that scale with your business.',
      features: ['Multi-user Architecture', 'Payment Integration', 'Analytics Dashboard', 'API Development']
    },
    {
      icon: <Wrench className="w-12 h-12" />,
      title: 'Custom Software',
      description: 'Bespoke software solutions tailored precisely to your unique requirements. We turn your vision into functional, efficient, and elegant applications.',
      features: ['Requirements Analysis', 'Agile Development', 'Quality Assurance', 'Ongoing Support']
    }
  ];

  return (
    <section id="services" aria-label="Our Services" className="py-24 bg-[#fefae0] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#bc6c25]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#283618]/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal direction="up" delay={0.1}>
            <div className="inline-block bg-[#bc6c25]/10 text-[#bc6c25] px-4 py-2 rounded-full mb-4 border border-[#bc6c25]/20">
              What We Do
            </div>
          </Reveal>
          <Reveal direction="up" delay={0.2}>
            <h2 className="text-4xl md:text-5xl text-[#283618] mb-6 font-bold">
              Your Vision, Engineered
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.3}>
            <p className="text-xl text-[#283618]/70">
              We provide comprehensive software solutions that drive innovation and growth
            </p>
          </Reveal>
        </div>

        {/* Services Grid */}
        <StaggeredList delay={0.2} stagger={0.15} className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <StaggerItem 
              key={index}
              direction={index % 2 === 0 ? 'up' : 'down'}
              className="group relative"
            >
              <div 
                className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-[#283618]/5 hover:border-[#bc6c25]/30"
              >
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#bc6c25] to-[#283618] text-[#fefae0] rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                
                {/* Title */}
                <h3 className="text-2xl text-[#283618] mb-4 font-semibold">
                  {service.title}
                </h3>
                
                {/* Description */}
                <p className="text-[#283618]/70 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-[#283618]/60 group-hover:text-[#283618] transition-colors">
                      <div className="w-1.5 h-1.5 bg-[#bc6c25] rounded-full mr-3 group-hover:scale-125 transition-transform" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                {/* Decorative element */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#bc6c25]/5 to-transparent rounded-2xl transform translate-x-8 -translate-y-8 group-hover:scale-110 transition-transform duration-500" />
                
                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#bc6c25]/0 to-[#bc6c25]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            </StaggerItem>
          ))}
        </StaggeredList>
      </div>
    </section>
  );
}
