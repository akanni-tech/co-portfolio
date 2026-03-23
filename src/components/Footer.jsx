import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { Reveal, StaggeredList, StaggerItem } from './ScrollAnimations';
import { motion } from 'motion/react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Mail, href: '#', label: 'Email' },
  ];

  const footerLinks = {
    services: [
      { label: 'White-Label Solutions', href: '#white-label' },
      { label: 'AI automations', href: '#white-label' },
      { label: 'SaaS Builder', href: '#services' },
      { label: 'Custom Software', href: '#services' },
      { label: 'Consulting', href: '#' },
    ],
    company: [
      { label: 'About Us', href: '#about' },
      { label: 'Careers', href: '#' },
      { label: 'Contact', href: '#contact' },
    ],
    resources: [
      { label: 'Documentation', href: '#' },
      { label: 'Support', href: '#' },
      { label: 'Blog', href: '#' },
    ],
  };

  return (
    <footer className="bg-[#283618] text-[#fefae0] py-12 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#bc6c25]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#283618]/50 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <Reveal direction="up" delay={0.1} className="col-span-2 md:col-span-1">
            <div className="text-2xl mb-4 tracking-wider font-bold">AKANNI</div>
            <p className="text-[#fefae0]/70 mb-4">
              Building innovative software solutions for tomorrow's challenges.
            </p>
            <div className="flex space-x-4">
              {/* {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-[#bc6c25] rounded-lg flex items-center justify-center hover:bg-[#fefae0] hover:text-[#283618] transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))} */}
            </div>
          </Reveal>
          
          {/* Services */}
          <Reveal direction="up" delay={0.2}>
            <h3 className="text-lg mb-4 font-semibold">Services</h3>
            <ul className="space-y-2 text-[#fefae0]/70">
              {footerLinks.services.map((link, index) => (
                <motion.li 
                  key={link.label}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                >
                  <a href={link.href} className="hover:text-[#bc6c25] transition-colors inline-block">
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </Reveal>
          
          {/* Company */}
          <Reveal direction="up" delay={0.3}>
            <h3 className="text-lg mb-4 font-semibold">Company</h3>
            <ul className="space-y-2 text-[#fefae0]/70">
              {footerLinks.company.map((link, index) => (
                <motion.li 
                  key={link.label}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                >
                  <a href={link.href} className="hover:text-[#bc6c25] transition-colors inline-block">
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </Reveal>
          
          {/* Resources */}
          {/* <Reveal direction="up" delay={0.4}>
            <h3 className="text-lg mb-4 font-semibold">Resources</h3>
            <ul className="space-y-2 text-[#fefae0]/70">
              {footerLinks.resources.map((link, index) => (
                <motion.li 
                  key={link.label}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                >
                  <a href={link.href} className="hover:text-[#bc6c25] transition-colors inline-block">
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </Reveal> */}
        </div>
        
        {/* Bottom Bar */}
        <motion.div 
          className="border-t border-[#fefae0]/10 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-[#fefae0]/60">
            © {currentYear} Akanni. All rights reserved.
          </p>
          {/* <div className="flex space-x-6 text-[#fefae0]/60">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item, index) => (
              <motion.a
                key={item}
                href="#"
                className="hover:text-[#bc6c25] transition-colors"
                whileHover={{ y: -2 }}
              >
                {item}
              </motion.a>
            ))}
          </div> */}
        </motion.div>
      </div>
    </footer>
  );
}
