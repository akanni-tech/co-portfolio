import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  Building2, Users, FileText, CreditCard, Wrench, BarChart3,
  ShieldCheck, MessageSquare, ArrowRight, CheckCircle2, Layers,
  Database, Globe, Cpu, Briefcase, ShoppingBag, Search, Star,
  Package, Truck, Leaf, Sparkles
} from 'lucide-react';
import { Reveal, StaggeredList, StaggerItem } from './ScrollAnimations';

const phases = [
  {
    label: 'Phase 1',
    title: 'Core Property & Leasing',
    description: 'Property → Unit → Tenant → Lease → Invoice → Payment full cycle with M-Pesa integration.',
    icon: <Building2 className="w-5 h-5" />
  },
  {
    label: 'Phase 2',
    title: 'Assets, Inspections & Maintenance',
    description: 'Asset tracking, move-in/out inspections, full maintenance workflow with photo attachments.',
    icon: <Wrench className="w-5 h-5" />
  },
  {
    label: 'Phase 3',
    title: 'Double-Entry Accounting',
    description: 'Full chart of accounts, journal entries, fiscal periods, trial balance, P&L, balance sheet.',
    icon: <FileText className="w-5 h-5" />
  },
  {
    label: 'Phase 4',
    title: 'HR, Payroll & Documents',
    description: 'Employee management, leave workflows, payroll processing, document template engine.',
    icon: <Briefcase className="w-5 h-5" />
  },
  {
    label: 'Phase 5',
    title: 'CRM, Loans & Deals',
    description: 'Contact pipeline, Kanban task boards, loan calculators with amortization, deal management.',
    icon: <Users className="w-5 h-5" />
  },
  {
    label: 'Phase 6–8',
    title: 'Portals, Chat & Reports',
    description: 'Landlord & tenant self-service portals, real-time chat, 7 analytics reports, CI/CD pipeline.',
    icon: <BarChart3 className="w-5 h-5" />
  }
];

const stats = [
  { value: '8', label: 'Completed Phases' },
  { value: '50+', label: 'Database Tables' },
  { value: '7', label: 'User Roles (RBAC)' },
  { value: '100+', label: 'API Endpoints' },
];

const techBadges = [
  { name: 'Rust / Actix Web', color: 'bg-orange-900/30 text-orange-300 border-orange-700/40' },
  { name: 'React 19 + TypeScript', color: 'bg-blue-900/30 text-blue-300 border-blue-700/40' },
  { name: 'PostgreSQL 16', color: 'bg-sky-900/30 text-sky-300 border-sky-700/40' },
  { name: 'SeaORM', color: 'bg-teal-900/30 text-teal-300 border-teal-700/40' },
  { name: 'Tailwind CSS v4', color: 'bg-cyan-900/30 text-cyan-300 border-cyan-700/40' },
  { name: 'Shadcn UI', color: 'bg-slate-700/40 text-slate-300 border-slate-600/40' },
  { name: 'TanStack Query', color: 'bg-red-900/30 text-red-300 border-red-700/40' },
  { name: 'M-Pesa (Daraja API)', color: 'bg-green-900/30 text-green-300 border-green-700/40' },
  { name: 'JWT + Argon2', color: 'bg-purple-900/30 text-purple-300 border-purple-700/40' },
  { name: 'Docker + GitHub Actions', color: 'bg-yellow-900/30 text-yellow-300 border-yellow-700/40' },
];

// SpicesHub Case Study Data
const spicesHubStats = [
  { value: '30+', label: 'Spice Products' },
  { value: '100+', label: 'Happy Customers' },
  { value: '98%', label: 'On-Time Delivery' },
  { value: '4.9', label: 'Star Rating' },
];

const spicesHubPhases = [
  {
    label: 'Phase 1',
    title: 'Product Catalog & Search',
    description: 'Rich product catalog with categories, variants (weight/pack size), advanced search with filters.',
    icon: <Search className="w-5 h-5" />
  },
  {
    label: 'Phase 2',
    title: 'Shopping Cart & Checkout',
    description: 'Persistent cart, guest checkout, order summary, shipping calculator, coupon codes.',
    icon: <ShoppingBag className="w-5 h-5" />
  },
  {
    label: 'Phase 3',
    title: 'User Accounts & Auth',
    description: 'Secure authentication, profile management, order history, wishlists, address book.',
    icon: <Users className="w-5 h-5" />
  },
  {
    label: 'Phase 4',
    title: 'Payment Integration',
    description: 'M-Pesa STK push, credit cards, bank transfers, wallet system, payment gateways.',
    icon: <CreditCard className="w-5 h-5" />
  },
  {
    label: 'Phase 5',
    title: 'Order Management',
    description: 'Order tracking, status updates, delivery scheduling, invoice generation, returns handling.',
    icon: <Package className="w-5 h-5" />
  },
  {
    label: 'Phase 6',
    title: 'Admin Dashboard',
    description: 'Product management, inventory, analytics, customer management, promotional tools.',
    icon: <BarChart3 className="w-5 h-5" />
  },
];

const spicesHubTech = [
  { name: 'React 18 + TypeScript', color: 'bg-blue-900/30 text-blue-300 border-blue-700/40' },
  { name: 'Tailwind CSS', color: 'bg-cyan-900/30 text-cyan-300 border-cyan-700/40' },
  { name: 'SQL Alchemy', color: 'bg-indigo-900/30 text-indigo-300 border-indigo-700/40' },
  { name: 'PostgreSQL', color: 'bg-sky-900/30 text-sky-300 border-sky-700/40' },
  { name: 'Supabase', color: 'bg-orange-900/30 text-orange-300 border-orange-700/40' },
];

const spicesHubHighlights = [
  { icon: <Leaf className="w-5 h-5" />, text: 'Curated selection of premium Kenyan spices, herbs, and aromatic blends sourced directly from local farmers' },
  { icon: <Truck className="w-5 h-5" />, text: 'Real-time delivery tracking with estimated times, SMS notifications at each status update' },
  { icon: <Star className="w-5 h-5" />, text: 'Rich product reviews system with photos, ratings, and verified purchase badges for authenticity' },
  { icon: <Sparkles className="w-5 h-5" />, text: 'AI-powered product recommendations based on browsing history, purchase patterns, and preferences' },
  { icon: <ShoppingBag className="w-5 h-5" />, text: 'One-click reorder from order history, subscription options for frequent purchases' },
  { icon: <Globe className="w-5 h-5" />, text: 'Multi-language support, accessible design, fast global CDN delivery via Vercel Edge Network' },
];

const highlights = [
  { icon: <ShieldCheck className="w-5 h-5" />, text: 'Role-based access control across 7 roles: super admin, landlord, property manager, accountant, HR, field agent, tenant' },
  { icon: <CreditCard className="w-5 h-5" />, text: 'Native M-Pesa (Safaricom Daraja API) payment integration built for the Kenyan market' },
  { icon: <Database className="w-5 h-5" />, text: 'Double-entry bookkeeping with fiscal period enforcement — posted entries are immutable, void creates reversal' },
  { icon: <Layers className="w-5 h-5" />, text: 'Dedicated landlord & tenant self-service portals with email OTP verification for tenant onboarding' },
  { icon: <MessageSquare className="w-5 h-5" />, text: 'Internal chat rooms, notification system, and full activity audit trail across all entities' },
  { icon: <Globe className="w-5 h-5" />, text: 'Production-ready: multi-stage Docker build, Nginx reverse proxy, automated PostgreSQL backups' },
];

export default function CaseStudies() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section
      id="case-studies"
      ref={sectionRef}
      className="py-24 bg-[#fefae0] relative overflow-hidden"
    >
      {/* Subtle dot grid background */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #283618 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />
      <motion.div
        className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#283618]/5 rounded-full blur-3xl pointer-events-none"
        style={{ y: bgY }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <Reveal direction="up" delay={0.1}>
            <div className="inline-flex items-center space-x-2 bg-[#283618] text-[#fefae0] px-4 py-2 rounded-full mb-4">
              <Cpu className="w-4 h-4" />
              <span className="text-sm font-medium">Featured Project</span>
            </div>
          </Reveal>
          <Reveal direction="up" delay={0.2}>
            <h2 className="text-4xl md:text-5xl font-bold text-[#283618] mb-6">
              Real Work, Real Complexity
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.3}>
            <p className="text-xl text-[#283618]/70 leading-relaxed">
              A full-stack property management platform built for the Kenyan market — 8 phases, 50+ tables, and every module you'd expect in enterprise software.
            </p>
          </Reveal>
        </div>

        {/* Main Case Study Card */}
        <Reveal direction="up" delay={0.2}>
          <div className="bg-[#283618] rounded-3xl overflow-hidden shadow-2xl mb-16">

            {/* Card header bar */}
            <div className="bg-[#bc6c25] px-8 py-4 flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center space-x-3">
                <Building2 className="w-6 h-6 text-[#fefae0]" />
                <span className="text-[#fefae0] font-bold text-lg">Property Management Software</span>
              </div>
              <span className="text-[#fefae0] text-sm">Multi-portal Property Management Platform</span>
            </div>

            <div className="p-8 md:p-12">

              {/* Stats row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                {stats.map((stat, i) => (
                  <Reveal key={i} direction="up" delay={0.08 * i}>
                    <div className="text-center p-4 bg-[#fefae0]/5 rounded-xl border border-[#fefae0]/10">
                      <div className="text-3xl font-bold text-[#bc6c25] mb-1">{stat.value}</div>
                      <div className="text-[#fefae0] text-sm">{stat.label}</div>
                    </div>
                  </Reveal>
                ))}
              </div>

              {/* Overview */}
              <Reveal direction="up" delay={0.2}>
                <p className="text-[#fefae0] text-lg leading-relaxed mb-10 max-w-4xl">
                  A comprehensive, role-based property management system built entirely from scratch. The backend is powered by{' '}
                  <strong className="text-[#bc6c25]">Rust (Actix Web)</strong> for performance and safety, with{' '}
                  <strong className="text-[#bc6c25]">SeaORM</strong> over PostgreSQL. The frontend is{' '}
                  <strong className="text-[#bc6c25]">React 19 + TypeScript</strong> with Shadcn UI. Every module — from
                  double-entry accounting to M-Pesa payments — was designed and implemented across 8 focused delivery phases.
                </p>
              </Reveal>

              {/* What Was Built */}
              <Reveal direction="up" delay={0.1}>
                <h3 className="text-xl font-semibold text-[#fefae0] mb-6">What Was Built</h3>
              </Reveal>
              <StaggeredList stagger={0.07} className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
                {phases.map((phase, i) => (
                  <StaggerItem key={i} direction="up">
                    <div className="group flex items-start space-x-4 p-5 bg-[#fefae0]/5 rounded-xl border border-[#fefae0]/10 hover:border-[#bc6c25]/40 hover:bg-[#fefae0]/[0.08] transition-all duration-300">
                      <div className="flex-shrink-0 w-9 h-9 bg-[#bc6c25]/20 border border-[#bc6c25]/30 rounded-lg flex items-center justify-center text-[#bc6c25] group-hover:bg-[#bc6c25] group-hover:text-[#fefae0] transition-all duration-300">
                        {phase.icon}
                      </div>
                      <div>
                        <div className="text-[#bc6c25] text-xs font-medium mb-0.5">{phase.label}</div>
                        <div className="text-[#fefae0] font-semibold text-sm mb-1">{phase.title}</div>
                        <div className="text-[#fefae0] text-xs leading-relaxed">{phase.description}</div>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggeredList>

              {/* Engineering Highlights */}
              <Reveal direction="up" delay={0.1}>
                <h3 className="text-xl font-semibold text-[#fefae0] mb-6">Engineering Highlights</h3>
              </Reveal>
              <StaggeredList stagger={0.08} className="grid md:grid-cols-2 gap-4 mb-12">
                {highlights.map((h, i) => (
                  <StaggerItem key={i} direction="left">
                    <div className="flex items-start space-x-3 p-4 bg-[#fefae0]/5 rounded-xl border border-[#fefae0]/10">
                      <div className="flex-shrink-0 w-8 h-8 bg-[#bc6c25]/20 rounded-lg flex items-center justify-center text-[#bc6c25] mt-0.5">
                        {h.icon}
                      </div>
                      <p className="text-[#fefae0]/85 text-sm leading-relaxed">{h.text}</p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggeredList>

              {/* Tech Stack */}
              <Reveal direction="up" delay={0.1}>
                <h3 className="text-xl font-semibold text-[#fefae0] mb-4">Tech Stack</h3>
              </Reveal>
              <Reveal direction="up" delay={0.2}>
                <div className="flex flex-wrap gap-2 mb-10">
                  {techBadges.map((badge, i) => (
                    <span
                      key={i}
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${badge.color}`}
                    >
                      {badge.name}
                    </span>
                  ))}
                </div>
              </Reveal>

              {/* Footer CTA */}
              <Reveal direction="up" delay={0.2}>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-6 border-t border-[#fefae0]/10">
                  <div className="flex items-center space-x-2 text-[#fefae0] text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#bc6c25]" />
                    <span>All 8 phases complete — production-ready</span>
                  </div>
                  <a
                    href="#contact"
                    className="sm:ml-auto inline-flex items-center space-x-2 bg-[#bc6c25] text-[#fefae0] px-6 py-3 rounded-xl font-medium hover:bg-[#fefae0] hover:text-[#283618] transition-all duration-300 group"
                  >
                    <span>Discuss a Similar Project</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </Reveal>

            </div>
          </div>
        </Reveal>

        {/* Bottom note */}
        <Reveal direction="up" delay={0.2}>
          <p className="text-center text-[#283618]/60 text-sm mb-16">
            Every line of code written in-house. No boilerplate clones — just deliberate, domain-driven engineering.
          </p>
        </Reveal>

        {/* SpicesHub Case Study */}
        <Reveal direction="up" delay={0.3}>
          <div className="bg-gradient-to-br from-amber-900 via-orange-900 to-red-950 rounded-3xl overflow-hidden shadow-2xl mb-16 border border-amber-700/30 relative">

            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Card header bar */}
            <div className="bg-gradient-to-r from-amber-600 to-orange-600 px-8 py-4 flex items-center justify-between flex-wrap gap-2 shadow-lg relative z-10">
              <div className="flex items-center space-x-3">
                <Leaf className="w-6 h-6 text-[#fefae0]" />
                <span className="text-[#fefae0] font-bold text-lg">SpicesHub Kenya</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#fefae0] text-sm bg-white/10 px-3 py-1 rounded-full">E-Commerce Platform</span>
                <a 
                  href="https://www.spiceshub.co.ke" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#fefae0] text-sm hover:text-amber-200 transition-colors"
                >
                  <Globe className="w-4 h-4" />
                  spiceshub.co.ke
                </a>
              </div>
            </div>

            <div className="p-8 md:p-12 relative z-10">

              {/* Floating badge */}
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute top-8 right-8"
              >
                <div className="bg-amber-500 text-amber-950 px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                  🏆 Premium E-Commerce
                </div>
              </motion.div>

              {/* Stats row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                {spicesHubStats.map((stat, i) => (
                  <Reveal key={i} direction="up" delay={0.08 * i}>
                    <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10 hover:border-amber-500/40 hover:bg-white/10 transition-all duration-300 group">
                      <div className="text-3xl font-bold text-amber-400 mb-1 group-hover:scale-110 transition-transform">{stat.value}</div>
                      <div className="text-white/70 text-sm">{stat.label}</div>
                    </div>
                  </Reveal>
                ))}
              </div>

              {/* Overview */}
              <Reveal direction="up" delay={0.2}>
                <p className="text-white text-lg leading-relaxed mb-10 max-w-4xl">
                  A stunning e-commerce platform dedicated to Kenya's finest spices and culinary herbs. Built with{' '}
                  <strong className="text-amber-400">React 18</strong> for blazing performance, featuring a beautifully designed interface that showcases products with rich imagery.
                </p>
              </Reveal>

              {/* What Was Built */}
              <Reveal direction="up" delay={0.1}>
                <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  Platform Features
                </h3>
              </Reveal>
              <StaggeredList stagger={0.07} className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
                {spicesHubPhases.map((phase, i) => (
                  <StaggerItem key={i} direction="up">
                    <div className="group flex items-start space-x-4 p-5 bg-white/5 rounded-xl border border-white/10 hover:border-amber-500/50 hover:bg-white/10 transition-all duration-300 cursor-pointer">
                      <div className="flex-shrink-0 w-9 h-9 bg-amber-500/20 border border-amber-500/30 rounded-lg flex items-center justify-center text-amber-400 group-hover:bg-amber-500 group-hover:text-amber-950 transition-all duration-300">
                        {phase.icon}
                      </div>
                      <div>
                        <div className="text-amber-400 text-xs font-medium mb-0.5">{phase.label}</div>
                        <div className="text-white font-semibold text-sm mb-1">{phase.title}</div>
                        <div className="text-white/60 text-xs leading-relaxed">{phase.description}</div>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggeredList>

              {/* Engineering Highlights */}
              <Reveal direction="up" delay={0.1}>
                <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                  <Star className="w-5 h-5 text-amber-400" />
                  What Makes It Special
                </h3>
              </Reveal>
              <StaggeredList stagger={0.08} className="grid md:grid-cols-2 gap-4 mb-12">
                {spicesHubHighlights.map((h, i) => (
                  <StaggerItem key={i} direction="left">
                    <div className="flex items-start space-x-3 p-4 bg-white/5 rounded-xl border border-white/10 hover:border-amber-500/30 transition-all duration-300">
                      <div className="flex-shrink-0 w-8 h-8 bg-amber-500/20 rounded-lg flex items-center justify-center text-amber-400 mt-0.5">
                        {h.icon}
                      </div>
                      <p className="text-white/80 text-sm leading-relaxed">{h.text}</p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggeredList>

              {/* Tech Stack */}
              <Reveal direction="up" delay={0.1}>
                <h3 className="text-xl font-semibold text-white mb-4">Tech Stack</h3>
              </Reveal>
              <Reveal direction="up" delay={0.2}>
                <div className="flex flex-wrap gap-2 mb-10">
                  {spicesHubTech.map((badge, i) => (
                    <span
                      key={i}
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${badge.color}`}
                    >
                      {badge.name}
                    </span>
                  ))}
                </div>
              </Reveal>

              {/* Footer CTA */}
              <Reveal direction="up" delay={0.2}>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-6 border-t border-white/10">
                  <div className="flex items-center space-x-2 text-white text-sm">
                    <CheckCircle2 className="w-4 h-4 text-amber-400" />
                    <span>Live & Scaling — 500+ orders delivered</span>
                  </div>
                  <a
                    href="https://www.spiceshub.co.ke"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sm:ml-auto inline-flex items-center space-x-2 bg-amber-500 text-amber-950 px-6 py-3 rounded-xl font-medium hover:bg-amber-400 transition-all duration-300 group"
                  >
                    <span>Visit Live Site</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </Reveal>

            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
