'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Map, Bot, FlaskConical, Palette, BarChart2, Users,
  ArrowRight, Music2, Check, Star, ChevronRight,
} from 'lucide-react'
import { VocalJourneyMap } from '@/components/student/vocal-journey-map'

// -------------------------
// Animated particles
// -------------------------
function Particles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    delay: Math.random() * 6,
    duration: Math.random() * 4 + 4,
  }))

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-neon-purple/40"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

// -------------------------
// Section fade-in wrapper
// -------------------------
function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  )
}

const features = [
  { icon: Map, title: 'Vocal Journey Map', description: 'Navigate an interactive constellation of skill nodes from fundamentals to professional mastery. Chart your unique path.', color: 'from-neon-purple/20 to-transparent' },
  { icon: Bot, title: 'AI Vocal Coach', description: 'Claude-powered coaching available 24/7. Get instant feedback, personalized exercises, and guidance on any technique.', color: 'from-neon-blue/20 to-transparent' },
  { icon: FlaskConical, title: 'Technique Lab', description: 'Structured exercises for melisma, breath support, resonance, vibrato, dynamics, and ear training — all in one place.', color: 'from-neon-cyan/20 to-transparent' },
  { icon: Palette, title: 'Artist Development', description: 'Define your artistic vision, build your brand, and create your career roadmap with guided frameworks.', color: 'from-neon-pink/20 to-transparent' },
  { icon: BarChart2, title: 'Progress Analytics', description: 'Rich dashboards showing practice streaks, skill development, assignment completion, and growth trends.', color: 'from-amber-500/20 to-transparent' },
  { icon: Users, title: 'Academy Management', description: 'Powerful tools for admins and teachers: course building, student management, and real-time analytics.', color: 'from-neon-purple/20 to-transparent' },
]

const testimonials = [
  {
    quote: "Artistry Lab transformed how I run my vocal academy. The AI coach alone saved us 40% of private lesson time while improving student results dramatically.",
    author: "Dr. Maria Santos",
    role: "Director, Bellcanto Vocal Academy",
    rating: 5,
  },
  {
    quote: "My students are practicing more consistently than ever. The Vocal Journey Map gamifies progress in a way that keeps them deeply motivated.",
    author: "James Morrison",
    role: "Senior Vocal Coach, NYC Music Conservatory",
    rating: 5,
  },
  {
    quote: "As an independent artist, the Artist Development section gave me a framework I had no idea how to build alone. It's like having a music manager in your pocket.",
    author: "Sophia Lin",
    role: "Independent Pop Artist",
    rating: 5,
  },
]

const pricingPlans = [
  {
    name: 'Student',
    price: '$29',
    period: '/month',
    description: 'For individual singers and aspiring artists',
    features: ['AI Vocal Coach (unlimited)', 'Vocal Journey Map', 'Technique Lab access', 'Artist Development tools', 'Recording uploads (5/month)', 'Progress analytics'],
    cta: 'Start Free Trial',
    highlighted: false,
    gradient: 'from-neon-blue/10 to-transparent',
  },
  {
    name: 'Academy',
    price: '$99',
    period: '/month',
    description: 'For vocal academies up to 50 students',
    features: ['Everything in Student', 'Up to 50 students', 'Teacher dashboards', 'Course builder', 'Assignment management', 'AI feedback on recordings', 'Academy analytics', 'Priority support'],
    cta: 'Start Free Trial',
    highlighted: true,
    gradient: 'from-neon-purple/20 to-neon-blue/10',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For large academies and music schools',
    features: ['Everything in Academy', 'Unlimited students', 'Custom branding', 'Dedicated account manager', 'API access', 'SSO integration', 'SLA guarantee', 'Custom AI fine-tuning'],
    cta: 'Contact Sales',
    highlighted: false,
    gradient: 'from-neon-pink/10 to-transparent',
  },
]

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-space text-white overflow-x-hidden">

      {/* NAVBAR */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass border-b border-white/8 py-3' : 'py-5'}`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center glow-purple">
              <Music2 className="w-4 h-4 text-white" />
            </div>
            <span className="text-base font-display font-bold text-white tracking-wider">ARTISTRY LAB</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {['Features', 'Pricing', 'About'].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="text-sm text-white/60 hover:text-white transition-colors">{l}</a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-white/60 hover:text-white transition-colors hidden sm:block">Sign In</Link>
            <Link href="/register">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-4 py-2 text-sm font-medium rounded-xl bg-gradient-to-r from-neon-purple to-neon-blue text-white hover:brightness-110 transition-all shadow-lg shadow-neon-purple/25"
              >
                Get Started
              </motion.button>
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 aurora-bg overflow-hidden">
        <Particles />

        {/* Radial glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-neon-purple/5 blur-3xl" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-neon-purple/30 text-xs text-neon-purple-bright mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-neon-purple animate-pulse" />
            Powered by Claude AI + GPT-4o
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6"
          >
            The Operating System
            <br />
            <span className="gradient-text">for Artist Development</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-lg text-white/60 max-w-2xl mx-auto mb-10"
          >
            AI-powered education platform for vocal academies, music schools, and independent artists.
            Transform how you teach and develop world-class talent.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-16"
          >
            <Link href="/register">
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: '0 0 40px rgba(139,92,246,0.4)' }}
                whileTap={{ scale: 0.97 }}
                className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-neon-purple to-neon-blue text-white font-semibold flex items-center gap-2 shadow-lg shadow-neon-purple/30 text-sm"
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-7 py-3.5 rounded-xl glass border border-white/20 text-white font-semibold text-sm hover:border-white/30 transition-colors"
            >
              Watch Demo
            </motion.button>
          </motion.div>

          {/* Mock dashboard preview */}
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="relative mx-auto max-w-3xl"
          >
            <div className="glass-strong rounded-2xl border border-white/12 p-4 glow-purple">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <div className="flex-1 mx-3 h-5 rounded-md bg-white/5" />
              </div>
              <div className="grid grid-cols-4 gap-3 mb-4">
                {['7 days', '24 lessons', '48 hours', 'Level 3'].map((v, i) => (
                  <div key={i} className="glass rounded-xl p-3 text-center">
                    <p className="text-sm font-display font-bold text-white">{v}</p>
                    <p className="text-[10px] text-white/40 mt-0.5">{['Streak', 'Complete', 'Logged', 'Current'][i]}</p>
                  </div>
                ))}
              </div>
              <div className="glass rounded-xl p-4" style={{ height: '160px' }}>
                <p className="text-xs text-white/40 mb-3">Vocal Journey Map</p>
                <VocalJourneyMap />
              </div>
            </div>
            {/* Gradient fade at bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-space to-transparent rounded-b-2xl" />
          </motion.div>
        </div>
      </section>

      {/* LOGOS BAR */}
      <Section className="py-16 border-y border-white/5">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-center text-xs text-white/30 uppercase tracking-widest mb-8">Trusted by leading vocal academies worldwide</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {['Bellcanto Academy', 'Vocal Arts NYC', 'Harmony School', 'Star Studio', 'Voice Lab LA', 'Aria Academy'].map((name) => (
              <div key={name} className="px-5 py-2.5 rounded-xl glass border border-white/8 text-sm text-white/40 font-medium">
                {name}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* FEATURES */}
      <Section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Everything you need to develop
              <br />
              <span className="gradient-text">world-class artists</span>
            </h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto">
              A complete ecosystem for vocal education — built with AI at the core.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="group glass rounded-2xl p-6 border border-white/8 hover:border-white/16 transition-all duration-300 cursor-default"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <f.icon className="w-6 h-6 text-white/80" />
                </div>
                <h3 className="text-base font-display font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* JOURNEY PREVIEW */}
      <Section className="py-24 px-6 bg-gradient-to-b from-transparent via-neon-purple/5 to-transparent">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Chart your path from student
              <br />
              <span className="gradient-text-pink">to professional artist</span>
            </h2>
            <p className="text-white/50 text-lg">
              A visual constellation of milestones guides every step of your vocal development.
            </p>
          </div>
          <div className="glass rounded-3xl p-8 border border-white/8 glow-purple">
            <VocalJourneyMap />
          </div>
        </div>
      </Section>

      {/* TESTIMONIALS */}
      <Section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-display font-bold text-white text-center mb-4">What educators are saying</h2>
          <p className="text-white/40 text-center mb-12">Real results from real vocal coaches and academy directors.</p>
          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass rounded-2xl p-6 border border-white/8 flex flex-col"
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-white/70 leading-relaxed flex-1 mb-4">&ldquo;{t.quote}&rdquo;</p>
                <div>
                  <p className="text-sm font-semibold text-white">{t.author}</p>
                  <p className="text-xs text-white/40">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* PRICING */}
      <Section id="pricing" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-white/50">Start free for 14 days. No credit card required.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {pricingPlans.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={`relative rounded-2xl p-6 flex flex-col border transition-all ${
                  p.highlighted
                    ? 'border-neon-purple/50 bg-gradient-to-b from-neon-purple/15 to-neon-blue/5 glow-purple scale-[1.02]'
                    : 'glass border-white/8 hover:border-white/16'
                }`}
              >
                {p.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-3 py-1 rounded-full text-[10px] font-semibold bg-gradient-to-r from-neon-purple to-neon-blue text-white">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-lg font-display font-bold text-white mb-1">{p.name}</h3>
                  <p className="text-xs text-white/50 mb-4">{p.description}</p>
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-display font-bold text-white">{p.price}</span>
                    <span className="text-white/40 text-sm mb-1">{p.period}</span>
                  </div>
                </div>
                <ul className="space-y-2.5 flex-1 mb-6">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-neon-purple flex-shrink-0" />
                      <span className="text-sm text-white/70">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/register">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full py-3 rounded-xl text-sm font-semibold transition-all ${
                      p.highlighted
                        ? 'bg-gradient-to-r from-neon-purple to-neon-blue text-white shadow-lg shadow-neon-purple/30 hover:brightness-110'
                        : 'glass border border-white/20 text-white hover:border-white/30'
                    }`}
                  >
                    {p.cta} {p.highlighted && <ChevronRight className="inline w-4 h-4" />}
                  </motion.button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA BANNER */}
      <Section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            whileHover={{ scale: 1.005 }}
            className="relative rounded-3xl overflow-hidden p-12 text-center bg-gradient-to-br from-neon-purple/20 via-neon-blue/15 to-neon-cyan/10 border border-white/10"
          >
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-neon-purple/10 blur-3xl" />
            </div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                Ready to transform
                <br />
                <span className="gradient-text">your academy?</span>
              </h2>
              <p className="text-white/50 text-lg mb-8 max-w-xl mx-auto">
                Join 200+ academies and 5,000+ artists already using Artistry Lab.
              </p>
              <Link href="/register">
                <motion.button
                  whileHover={{ scale: 1.03, boxShadow: '0 0 50px rgba(139,92,246,0.4)' }}
                  whileTap={{ scale: 0.97 }}
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-neon-purple to-neon-blue text-white font-bold text-base shadow-lg shadow-neon-purple/30 inline-flex items-center gap-2"
                >
                  Start Your Free Trial
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
              <p className="text-white/30 text-xs mt-4">14 days free — no credit card required</p>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="border-t border-white/8 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center">
                <Music2 className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-sm font-display font-bold text-white/70 tracking-wider">ARTISTRY LAB</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6">
              {['Features', 'Pricing', 'About', 'Privacy', 'Terms', 'Contact'].map((l) => (
                <a key={l} href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors">{l}</a>
              ))}
            </div>
            <p className="text-xs text-white/30">&copy; 2025 Artistry Lab. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
