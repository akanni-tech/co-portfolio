import { Sparkles, Zap, ShoppingCart, Building2, Settings } from 'lucide-react';
import { Reveal, StaggeredList, StaggerItem, ParallaxSection, ParallaxBackground, ScaleReveal } from './ScrollAnimations';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function WhiteLabelShowcase() {
  const whiteLabelProducts = [
    {
      title: 'WL-Ecommerce',
      description: 'Full-featured online store ready to launch under your brand with payments and inventory built in',
      features: [
        'Product & Inventory Management',
        'Secure Payment Integration',
        'Order Tracking & Fulfilment',
        'Custom Storefront Design'
      ],
      icon: <ShoppingCart className="w-8 h-8" />
    },
    {
      title: 'WL-Property Management',
      description: 'Multi-portal property platform covering landlords, tenants, leases, invoicing and M-Pesa payments',
      features: [
        'Landlord & Tenant Portals',
        'Lease & Invoice Management',
        'M-Pesa Payment Integration',
        'Maintenance & Inspection Tracking'
      ],
      icon: <Building2 className="w-8 h-8" />
    },
    {
      title: 'WL-Event Mangement',
      description: 'Streamline the entire lifecycle of your events—from registration and ticketing to attendee communication.',
      features: [
        'Customizable Registration Forms',
        'Automated Email & SMS Communication',
        'Attendee Management & Check-in Tools',
        'Real-time RSVP Tracking'
      ],
      icon: <Zap className="w-8 h-8" />
    }
  ];

  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.5, 0.3]);

  return (
    <section
      id="white-label"
      ref={sectionRef}
      className="py-24 bg-gradient-to-br from-[#283618] via-[#283618] to-[#283618]/95 relative overflow-hidden"
    >
      {/* Parallax Background Elements */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-[#bc6c25]/10 rounded-full blur-3xl pointer-events-none"
        style={{ y: bgY, opacity: bgOpacity }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-96 h-96 bg-[#bc6c25]/5 rounded-full blur-3xl pointer-events-none"
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, 100]) }}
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal direction="up" delay={0.1}>
            <div className="inline-flex items-center space-x-2 bg-[#bc6c25] text-[#fefae0] px-4 py-2 rounded-full mb-4">
              <Sparkles className="w-4 h-4" />
              <span>Ready Solutions</span>
            </div>
          </Reveal>
          <Reveal direction="up" delay={0.2}>
            <h2 className="text-4xl md:text-5xl text-[#fefae0] mb-6 font-bold">
              Accelerate Your Business with Our White-Label Power
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.3}>
            <p className="text-xl text-[#fefae0]/80">
              Fully customizable, rapidly deployable software solutions under your brand
            </p>
          </Reveal>
        </div>

        {/* Products Grid */}
        <StaggeredList delay={0.3} stagger={0.1} className="grid md:grid-cols-3 gap-8 mb-12">
          {whiteLabelProducts.map((product, index) => (
            <StaggerItem
              key={index}
              direction="up"
              className="group"
            >
              <div
                className="relative bg-[#fefae0]/5 backdrop-blur-sm border border-[#fefae0]/10 rounded-2xl p-8 hover:bg-[#fefae0]/10 transition-all duration-500 hover:-translate-y-2 hover:border-[#bc6c25]/30"
              >
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#bc6c25] to-[#bc6c25]/80 text-[#fefae0] rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {product.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl text-[#fefae0] mb-3 font-semibold">
                  {product.title}
                </h3>

                {/* Description */}
                <p className="text-[#fefae0]/70 mb-6 leading-relaxed">
                  {product.description}
                </p>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  <div className="text-[#bc6c25] font-medium">Key Features:</div>
                  <ul className="space-y-2">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-[#fefae0]/60">
                        <div className="w-1.5 h-1.5 bg-[#bc6c25] rounded-full mr-3 group-hover:scale-125 transition-transform" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <button
                  className="w-full flex items-center justify-center space-x-2 bg-[#bc6c25] text-[#fefae0] px-6 py-3 rounded-lg hover:bg-[#fefae0] hover:text-[#283618] transition-all duration-300 group-hover:scale-[1.02]"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <span>Customize Now</span>
                </button>
              </div>
            </StaggerItem>
          ))}
        </StaggeredList>

        {/* Benefits Section */}
        <ParallaxSection speed={0.3} className="grid md:grid-cols-2 gap-12 items-center mt-20">
          {/* Left - Image */}
          <Reveal direction="left" delay={0.2} className="relative">
            <div className="absolute inset-0 bg-[#bc6c25]/20 rounded-3xl blur-2xl" />
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#fefae0]/10">
              <img
                src="https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGRhc2hib2FyZCUyMGFuYWx5dGljc3xlbnwxfHx8fDE3NjIxNjUyMDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="White-label dashboard mockup"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#283618]/60 to-transparent" />
            </div>
          </Reveal>

          {/* Right - Content */}
          <Reveal direction="right" delay={0.3}>
            <div className="space-y-6">
              <h3 className="text-3xl text-[#fefae0] font-bold">
                Why Choose Our White-Label/ Ready Solutions?
              </h3>

              <div className="space-y-4">
                <StaggeredList stagger={0.1} className="space-y-4">
                  <StaggerItem direction="right">
                    <div className="flex items-start space-x-4 group">
                      <div className="w-8 h-8 bg-[#bc6c25] rounded-lg flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform">
                        <Zap className="w-5 h-5 text-[#fefae0]" />
                      </div>
                      <div>
                        <h4 className="text-lg text-[#fefae0] mb-1 font-medium">Rapid Deployment</h4>
                        <p className="text-[#fefae0]/70">Launch in weeks, not months. Pre-built functionality ready to customize.</p>
                      </div>
                    </div>
                  </StaggerItem>

                  <StaggerItem direction="right">
                    <div className="flex items-start space-x-4 group">
                      <div className="w-8 h-8 bg-[#bc6c25] rounded-lg flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform">
                        <Sparkles className="w-5 h-5 text-[#fefae0]" />
                      </div>
                      <div>
                        <h4 className="text-lg text-[#fefae0] mb-1 font-medium">Full Brand Customization</h4>
                        <p className="text-[#fefae0]/70">Logo, colors, domain—make it 100% yours with seamless white-labeling.</p>
                      </div>
                    </div>
                  </StaggerItem>

                  <StaggerItem direction="right">
                    <div className="flex items-start space-x-4 group">
                      <div className="w-8 h-8 bg-[#bc6c25] rounded-lg flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform">
                        <Settings className="w-5 h-5 text-[#fefae0]" />
                      </div>
                      <div>
                        <h4 className="text-lg text-[#fefae0] mb-1 font-medium">Scalable Architecture</h4>
                        <p className="text-[#fefae0]/70">Built to grow with your business from day one to enterprise scale.</p>
                      </div>
                    </div>
                  </StaggerItem>
                </StaggeredList>
              </div>
            </div>
          </Reveal>
        </ParallaxSection>
      </div>
    </section>
  );
}
