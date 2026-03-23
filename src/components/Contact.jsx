import { Mail, MessageSquare, Send } from 'lucide-react';
import { useState, useRef } from 'react';
import { Reveal, StaggeredList, StaggerItem, ScaleReveal, ClipReveal } from './ScrollAnimations';
import { motion } from 'motion/react';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const [focusedField, setFocusedField] = useState(null);
  const formRef = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Replace these with your EmailJS credentials
      // Get your keys at https://www.emailjs.com/
      await emailjs.sendForm(
        'service_rba1av7', //EmailJS service ID
        'template_jkopw92', //EmailJS template ID
        formRef.current,
        'R9uHQtxHMnmL7vtbC' //EmailJS public key
      );
      alert('Thank you for your message! We will get back to you soon.');
      setFormData({ name: '', email: '', company: '', message: '' });
    } catch (error) {
      console.error('Error sending email:', error);
      alert('Failed to send message. Please try again or email us directly at info@akanni.tech');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-[#fefae0] to-[#bc6c25]/5 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#bc6c25]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#283618]/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Info */}
          <Reveal direction="left" delay={0.1}>
            <div className="space-y-8">
              <motion.div
                className="inline-block bg-[#bc6c25]/10 text-[#bc6c25] px-4 py-2 rounded-full border border-[#bc6c25]/20"
                whileHover={{ scale: 1.02 }}
              >
                Get In Touch
              </motion.div>

              <h2 className="text-4xl md:text-5xl text-[#283618] font-bold">
                Ready to Transform Your Business?
              </h2>

              <p className="text-xl text-[#283618]/70">
                Let's discuss your project and build something extraordinary together.
                Drop us a message and we'll get back to you within 24 hours.
              </p>

              <StaggeredList delay={0.2} stagger={0.1} className="space-y-6">
                <StaggerItem direction="left">
                  <motion.div
                    className="flex items-start space-x-4 group"
                    whileHover={{ x: 5 }}
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-[#bc6c25] to-[#283618] rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Mail className="w-6 h-6 text-[#fefae0]" />
                    </div>
                    <div>
                      <h3 className="text-xl text-[#283618] mb-1 font-semibold">Email Us</h3>
                      <a href="mailto:info@akanni.tech" className="text-[#283618]/70 hover:text-[#bc6c25] transition-colors">info@akanni.tech</a>
                    </div>
                  </motion.div>
                </StaggerItem>

                <StaggerItem direction="left">
                  {/* <motion.div 
                    className="flex items-start space-x-4 group"
                    whileHover={{ x: 5 }}
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-[#bc6c25] to-[#283618] rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <MessageSquare className="w-6 h-6 text-[#fefae0]" />
                    </div>
                    <div>
                      <h3 className="text-xl text-[#283618] mb-1 font-semibold">Live Chat</h3>
                      <p className="text-[#283618]/70">Available 24/7 for support</p>
                    </div>
                  </motion.div> */}
                </StaggerItem>
              </StaggeredList>

              {/* Decorative Element */}
              <motion.div
                className="relative h-2 w-32 bg-gradient-to-r from-[#bc6c25] to-[#283618] rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: 128 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#bc6c25] to-[#283618] rounded-full blur-lg opacity-50" />
              </motion.div>
            </div>
          </Reveal>

          {/* Right - Form */}
          <Reveal direction="right" delay={0.2}>
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10 border border-[#283618]/5 relative overflow-hidden">
              {/* Decorative gradient */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#bc6c25] to-[#283618]" />

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  <label htmlFor="name" className="block text-[#283618] mb-2 font-medium">
                    Your Name
                  </label>
                  <motion.input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[#283618]/20 focus:border-[#bc6c25] focus:outline-none focus:ring-2 focus:ring-[#bc6c25]/20 transition-colors"
                    placeholder="John Kamau"
                    whileFocus={{ scale: 1.01 }}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <label htmlFor="email" className="block text-[#283618] mb-2 font-medium">
                    Email Address
                  </label>
                  <motion.input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[#283618]/20 focus:border-[#bc6c25] focus:outline-none focus:ring-2 focus:ring-[#bc6c25]/20 transition-colors"
                    placeholder="john@example.com"
                    whileFocus={{ scale: 1.01 }}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  <label htmlFor="company" className="block text-[#283618] mb-2 font-medium">
                    Company (Optional)
                  </label>
                  <motion.input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('company')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full px-4 py-3 rounded-xl border border-[#283618]/20 focus:border-[#bc6c25] focus:outline-none focus:ring-2 focus:ring-[#bc6c25]/20 transition-colors"
                    placeholder="Your Company"
                    whileFocus={{ scale: 1.01 }}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  <label htmlFor="message" className="block text-[#283618] mb-2 font-medium">
                    Your Message
                  </label>
                  <motion.textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-[#283618]/20 focus:border-[#bc6c25] focus:outline-none focus:ring-2 focus:ring-[#bc6c25]/20 transition-colors resize-none"
                    placeholder="Tell us about your project..."
                    whileFocus={{ scale: 1.01 }}
                  />
                </motion.div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-[#bc6c25] to-[#283618] text-[#fefae0] px-8 py-4 rounded-xl hover:shadow-xl transition-all duration-300 group disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                  whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  {isSubmitting ? (
                    <>
                      <svg
                        className="animate-spin w-5 h-5 text-[#fefae0] flex-shrink-0"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                      </svg>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Get a Free Consultation</span>
                      <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
