import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import {
  ArrowRight, ArrowUpRight, ChevronRight,
  CheckCircle2, Wrench, ShieldCheck, Users,
  Zap, Clock, FileText, MapPin, Calendar,
  Factory, Star, Play, Phone,
} from 'lucide-react'
import ServiceCard from '../components/ServiceCard'
import CTA from '../components/CTA'
import { services } from '../data/services'

/* ─── Animated counter ──────────────────────────────────────────────────── */
function Counter({ to, suffix = '', duration = 2 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = to / (duration * 60)
    const timer = setInterval(() => {
      start += step
      if (start >= to) { setCount(to); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 1000 / 60)
    return () => clearInterval(timer)
  }, [inView, to, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

/* ─── Scroll-reveal wrapper ─────────────────────────────────────────────── */
function Reveal({ children, delay = 0, direction = 'up', className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const variants = {
    up:    { hidden: { opacity: 0, y: 50 },   visible: { opacity: 1, y: 0 } },
    left:  { hidden: { opacity: 0, x: -50 },  visible: { opacity: 1, x: 0 } },
    right: { hidden: { opacity: 0, x: 50 },   visible: { opacity: 1, x: 0 } },
    fade:  { hidden: { opacity: 0 },           visible: { opacity: 1 } },
  }
  return (
    <motion.div
      ref={ref}
      variants={variants[direction]}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ══════════════════════════════════════════════════════════
   SECTION 1 — HERO
══════════════════════════════════════════════════════════ */
function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 600], [0, 150])
  const opacity = useTransform(scrollY, [0, 400], [1, 0])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Parallax background */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 scale-110"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=1920&q=90')" }}
        />
      </motion.div>

      {/* Layered overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/98 via-navy/90 to-navy/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent" />

      {/* Decorative grid lines */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '80px 80px' }}
      />

      {/* Orange accent bar left */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-orange to-transparent" />

      <motion.div style={{ opacity }} className="relative w-full">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* LEFT — Main content */}
            <div className="lg:col-span-7">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-3 mb-10"
              >
                <div className="flex items-center gap-2 bg-white/5 border border-orange/30 backdrop-blur-sm rounded-full pl-2 pr-5 py-2">
                  <span className="w-6 h-6 bg-orange rounded-full flex items-center justify-center">
                    <span className="w-2 h-2 bg-white rounded-full" />
                  </span>
                  <span className="text-orange text-xs font-bold uppercase tracking-[0.2em]">
                    Abu Dhabi, UAE · Est. 2020
                  </span>
                </div>
              </motion.div>

              {/* Giant heading */}
              <div className="overflow-hidden mb-8">
                {['ENGINEERING', 'EXCELLENCE.', 'INDUSTRIAL', 'RELIABILITY.'].map((word, i) => (
                  <motion.div
                    key={word}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className={`block text-[clamp(3rem,8vw,6.5rem)] font-black leading-[0.9] tracking-tight font-display ${
                      i % 2 === 1 ? 'text-orange' : 'text-white'
                    }`}>
                      {word}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Divider line */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="origin-left w-32 h-px bg-orange mb-8"
              />

              {/* Subtext */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.8 }}
                className="text-white/75 text-lg leading-relaxed mb-10 max-w-xl"
              >
                Your Trusted Partner for Oilfield Equipment, Industrial Engineering and Specialized Technical Services across the UAE, GCC and beyond.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.95 }}
                className="flex flex-wrap gap-4 items-center"
              >
                <Link
                  to="/services"
                  className="group relative overflow-hidden bg-orange text-white px-8 py-4 rounded font-bold text-sm uppercase tracking-wider inline-flex items-center gap-3 hover:shadow-[0_0_40px_rgba(242,140,40,0.4)] transition-shadow duration-300"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Explore Our Services
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="absolute inset-0 bg-orange-dark translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300" />
                </Link>

                <Link
                  to="/contact"
                  className="group border border-white/30 text-white px-8 py-4 rounded font-bold text-sm uppercase tracking-wider inline-flex items-center gap-3 hover:border-white hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                >
                  Request a Quote
                  <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </motion.div>
            </div>

            {/* RIGHT — Stats card panel */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.5 }}
              className="lg:col-span-5 hidden lg:block"
            >
              <div className="relative">
                {/* Main image card */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                  <img
                    src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=700&q=85"
                    alt="Industrial operations"
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                      <span className="text-white/70 text-xs uppercase tracking-wider">Active Operations</span>
                    </div>
                    <p className="text-white font-semibold text-sm">Mussafah Industrial Area, Abu Dhabi</p>
                  </div>
                </div>

                {/* Floating stat cards */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-6 -left-6 bg-orange rounded-xl p-5 shadow-2xl border border-orange-light/20"
                >
                  <div className="text-white text-2xl font-black font-display">2020</div>
                  <div className="text-white/80 text-xs uppercase tracking-wider mt-1">Established</div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  className="absolute -bottom-5 -right-5 bg-navy border border-white/10 rounded-xl p-5 shadow-2xl backdrop-blur"
                >
                  <div className="text-orange text-2xl font-black font-display">5+</div>
                  <div className="text-white/70 text-xs uppercase tracking-wider mt-1">Core Services</div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Bottom stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.1 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10"
          >
            {[
              { value: 2020, suffix: '', label: 'Year Founded' },
              { value: 5, suffix: '+', label: 'Core Services' },
              { value: 4, suffix: '', label: 'Industries Served' },
              { value: 100, suffix: '%', label: 'Safety Focused' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/5 backdrop-blur px-8 py-6 text-center hover:bg-white/10 transition-colors">
                <div className="text-3xl font-black text-white font-display">
                  <Counter to={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-white/50 text-xs uppercase tracking-wider mt-2">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-white/30 text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-12 bg-gradient-to-b from-orange to-transparent"
        />
      </motion.div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   SECTION 2 — COMPANY INTRO (split layout)
══════════════════════════════════════════════════════════ */
function CompanyIntro() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Decorative background shape */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gray-light hidden lg:block" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* Left */}
          <Reveal direction="left">
            <div>
              <span className="inline-block text-orange text-xs font-bold uppercase tracking-[0.25em] mb-5">
                — About Unicorn Oilfield
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-navy leading-[1.1] font-display mb-6">
                Powering Industries with{' '}
                <span className="text-orange">Precision</span> and Reliability
              </h2>
              <div className="w-16 h-1 bg-orange mb-8" />
              <p className="text-gray-text text-base leading-relaxed mb-6">
                Unicorn Oilfield Equipment Sales & Services LLC was established in 2020 in Abu Dhabi, UAE. We specialize in delivering precision industrial services and supplying a wide range of electrical and mechanical products to the Oil & Gas, Energy, and Industrial sectors.
              </p>
              <p className="text-gray-text text-base leading-relaxed mb-10">
                Based in the heart of Abu Dhabi's industrial zone, our vision is to expand throughout the UAE, GCC, and international markets — delivering dependable industrial solutions built on expertise, safety, and trust.
              </p>

              {/* Value pills */}
              <div className="grid grid-cols-2 gap-3 mb-10">
                {[
                  'Safety-First Culture',
                  'Technical Excellence',
                  'Reliable Partnership',
                  'Fast Mobilisation',
                ].map((v) => (
                  <div key={v} className="flex items-center gap-3 p-3 bg-gray-light rounded-lg">
                    <div className="w-7 h-7 bg-orange/15 rounded-full flex items-center justify-center shrink-0">
                      <CheckCircle2 size={14} className="text-orange" />
                    </div>
                    <span className="text-dark text-sm font-medium">{v}</span>
                  </div>
                ))}
              </div>

              <Link to="/about" className="group inline-flex items-center gap-3 text-navy font-bold text-sm uppercase tracking-wider border-b-2 border-orange pb-1 hover:text-orange transition-colors">
                Discover Our Story
                <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </Reveal>

          {/* Right — image stack */}
          <Reveal direction="right" delay={0.15}>
            <div className="relative h-[560px]">
              {/* Primary image */}
              <div className="absolute top-0 left-0 right-10 h-[420px] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=85"
                  alt="Industrial technician"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/30 to-transparent" />
              </div>

              {/* Secondary image */}
              <div className="absolute bottom-0 right-0 w-56 h-56 rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=400&q=85"
                  alt="Industrial flange"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Floating info card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-16 left-4 bg-navy text-white rounded-xl px-5 py-4 shadow-2xl border border-orange/20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange rounded-lg flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-sm">Abu Dhabi, UAE</div>
                    <div className="text-white/60 text-xs">Mussafah Industrial Area</div>
                  </div>
                </div>
              </motion.div>

              {/* Orange accent line */}
              <div className="absolute top-8 -left-4 w-1 h-32 bg-orange rounded-full" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   SECTION 3 — MARQUEE TICKER (services belt)
══════════════════════════════════════════════════════════ */
function ServiceTicker() {
  const items = [
    'Controlled Bolt Torquing', 'Bolt Tensioning', 'Pneumatic Cold Cutting',
    'Flange Management', 'Hydrotest Services', 'Industrial Equipment Supply',
  ]
  const doubled = [...items, ...items]

  return (
    <div className="bg-orange py-4 overflow-hidden">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="flex whitespace-nowrap"
      >
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-4 px-8 text-white font-bold text-sm uppercase tracking-widest">
            {item}
            <span className="text-white/40 text-lg">·</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════
   SECTION 4 — CORE SERVICES (premium cards)
══════════════════════════════════════════════════════════ */
function ServicesSection() {
  return (
    <section className="bg-navy py-28 px-6 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-orange/5 -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-navy-industrial/80 translate-y-1/2 -translate-x-1/4" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <Reveal>
            <div>
              <span className="text-orange text-xs font-bold uppercase tracking-[0.25em] mb-4 block">
                — What We Do
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-white font-display leading-tight">
                Specialized Industrial<br />
                <span className="text-orange">Services</span>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/services" className="group inline-flex items-center gap-3 text-white/60 hover:text-orange text-sm font-semibold uppercase tracking-wider transition-colors shrink-0">
              View All Services
              <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </Reveal>
        </div>

        {/* Service cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={i * 0.08}>
              <Link
                to={`/services#${service.id}`}
                className="group relative block rounded-2xl overflow-hidden h-72 shadow-xl"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Default overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/95 via-navy/60 to-navy/10 transition-all duration-500" />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-orange/0 group-hover:bg-orange/15 transition-all duration-500" />

                {/* Number */}
                <div className="absolute top-5 right-5 text-white/20 text-6xl font-black font-display leading-none group-hover:text-orange/30 transition-colors">
                  {String(i + 1).padStart(2, '0')}
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="inline-block bg-orange/20 border border-orange/40 text-orange text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
                    Service
                  </span>
                  <h3 className="text-white font-bold text-lg font-display mb-2 leading-tight">
                    {service.title}
                  </h3>
                  <div className="flex items-center gap-2 text-white/0 group-hover:text-orange transition-all duration-300 translate-y-2 group-hover:translate-y-0 text-sm font-semibold">
                    Learn More <ArrowRight size={14} />
                  </div>
                </div>

                {/* Left border accent */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-bottom" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   SECTION 5 — WHY CHOOSE (dark premium)
══════════════════════════════════════════════════════════ */
function WhyChoose() {
  const features = [
    { icon: Users,       title: 'Experienced Technicians',   desc: 'Skilled technicians with hands-on experience in critical Oil & Gas and industrial applications.' },
    { icon: Wrench,      title: 'Advanced Equipment',        desc: 'Specialized hydraulic equipment, calibrated tools, pumps, hoses, and industrial accessories.' },
    { icon: ShieldCheck, title: 'Safety First',              desc: 'Strong focus on safe work execution, approved procedures, and site HSE requirements.' },
    { icon: CheckCircle2,'title': 'Quality & Reliability',   desc: 'Consistent, high-quality service delivery that meets the most demanding industrial standards.' },
    { icon: Clock,       title: 'Fast Mobilisation',         desc: 'Flexible manpower and equipment mobilisation for maintenance, shutdowns, and project scopes.' },
    { icon: FileText,    title: 'Technical Documentation',   desc: 'Full records including equipment details, calibration certificates, and service completion reports.' },
  ]

  return (
    <section className="relative bg-white py-28 px-6 overflow-hidden">
      {/* Large decorative text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[14vw] font-black text-gray-100 select-none pointer-events-none whitespace-nowrap font-display leading-none">
        UNICORN
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

          {/* Left sticky label */}
          <div className="lg:col-span-4">
            <Reveal direction="left">
              <span className="text-orange text-xs font-bold uppercase tracking-[0.25em] mb-5 block">
                — Our Advantage
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-navy font-display leading-tight mb-6">
                Why Choose<br />
                <span className="text-orange">Unicorn</span><br />
                Oilfield?
              </h2>
              <div className="w-16 h-1 bg-orange mb-8" />
              <p className="text-gray-text leading-relaxed mb-10">
                Committed to delivering safe, reliable, and high-quality industrial solutions across every project we undertake.
              </p>
              <Link to="/contact" className="btn-primary text-sm">
                Work With Us <ArrowRight size={15} />
              </Link>
            </Reveal>
          </div>

          {/* Right grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {features.map((f, i) => (
                <Reveal key={f.title} delay={i * 0.07}>
                  <div className="group flex gap-4 p-6 rounded-2xl border border-gray-100 hover:border-orange/30 hover:shadow-xl hover:shadow-orange/5 hover:-translate-y-1 transition-all duration-400 bg-white">
                    <div className="w-12 h-12 bg-navy rounded-xl flex items-center justify-center shrink-0 group-hover:bg-orange transition-colors duration-300">
                      <f.icon size={22} className="text-orange group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <h3 className="text-dark font-bold text-base mb-2 font-display">{f.title}</h3>
                      <p className="text-gray-text text-sm leading-relaxed">{f.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   SECTION 6 — INDUSTRIES (full-width image row)
══════════════════════════════════════════════════════════ */
function IndustriesSection() {
  const industries = [
    { title: 'Energy &\nHydrocarbons',        sub: 'Oil & Gas · Petrochemical · Terminals',   image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80' },
    { title: 'Power\nGeneration',              sub: 'Plants · Utilities · Gas Grids',           image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=700&q=80' },
    { title: 'Heavy Marine\n& Infrastructure', sub: 'Shipbuilding · Dry Docks · Fabrication',  image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&q=80' },
    { title: 'Process\nIndustries',            sub: 'Fertilizer · Food · Manufacturing',       image: 'https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=700&q=80' },
  ]

  return (
    <section className="bg-gray-light py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <Reveal>
            <div>
              <span className="text-orange text-xs font-bold uppercase tracking-[0.25em] mb-4 block">
                — Markets We Serve
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-navy font-display leading-tight">
                Industries &amp; Markets<br />
                <span className="text-orange">We Support</span>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/industries" className="group inline-flex items-center gap-3 text-navy/60 hover:text-orange text-sm font-semibold uppercase tracking-wider transition-colors shrink-0">
              All Industries <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </Reveal>
        </div>

        {/* Industry grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {industries.map((ind, i) => (
            <Reveal key={ind.title} delay={i * 0.1}>
              <div className="group relative rounded-2xl overflow-hidden h-80 shadow-lg hover:shadow-2xl cursor-pointer">
                <img
                  src={ind.image}
                  alt={ind.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy/50 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-white font-black text-lg font-display leading-tight mb-2 whitespace-pre-line">
                      {ind.title}
                    </h3>
                    <p className="text-white/60 text-xs leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {ind.sub}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mt-3 text-orange text-xs font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300">
                    Learn More <ChevronRight size={14} />
                  </div>
                </div>
                {/* Bottom accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-orange scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   SECTION 7 — MISSION & VISION (dark split)
══════════════════════════════════════════════════════════ */
function MissionVision() {
  return (
    <section className="relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[500px]">
        {/* Vision — navy */}
        <Reveal direction="left">
          <div className="relative bg-navy px-10 md:px-16 py-20 h-full flex flex-col justify-center overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <span className="text-orange text-xs font-bold uppercase tracking-[0.25em] mb-5 block">Our Vision</span>
            <div className="w-12 h-1 bg-orange mb-8" />
            <p className="text-white/80 text-lg md:text-xl leading-relaxed font-light relative z-10">
              "To be a trusted and leading industrial service partner, recognized for{' '}
              <span className="text-orange font-semibold">excellence, safety, innovation,</span>{' '}
              and reliability in the Oil & Gas and energy sectors."
            </p>
          </div>
        </Reveal>

        {/* Mission — image + text */}
        <div className="relative overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=900&q=80"
            alt="Industrial mission"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-navy-dark/88" />
          <Reveal direction="right">
            <div className="relative px-10 md:px-16 py-20 h-full flex flex-col justify-center min-h-[400px]">
              <span className="text-orange text-xs font-bold uppercase tracking-[0.25em] mb-5 block">Our Mission</span>
              <div className="w-12 h-1 bg-orange mb-8" />
              <p className="text-white/80 text-lg md:text-xl leading-relaxed font-light">
                "To deliver safe, reliable, and innovative industrial services through{' '}
                <span className="text-orange font-semibold">skilled people, advanced equipment,</span>{' '}
                and a commitment to quality — creating value for our clients while building a culture of integrity, teamwork, and continuous improvement."
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   SECTION 8 — CLIENTS placeholder
══════════════════════════════════════════════════════════ */
function ClientsSection() {
  return (
    <section className="bg-white py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-14">
          <span className="text-orange text-xs font-bold uppercase tracking-[0.25em] mb-4 block">Our Partners</span>
          <h2 className="text-4xl md:text-5xl font-black text-navy font-display mb-4">
            Building Trust Through<br />Reliable Partnerships
          </h2>
          <div className="w-16 h-1 bg-orange mx-auto mb-6" />
          <p className="text-gray-text max-w-xl mx-auto leading-relaxed">
            We build long-term relationships with our clients across the UAE, GCC, and international markets based on trust, quality, and dependable performance.
          </p>
        </Reveal>

        {/* Logo grid placeholder */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-10">
          {Array.from({ length: 12 }).map((_, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <div className="h-20 rounded-xl border-2 border-dashed border-gray-200 flex items-center justify-center hover:border-orange/40 hover:bg-orange/5 transition-all duration-300 group">
                <Factory size={22} className="text-gray-200 group-hover:text-orange/40 transition-colors" />
              </div>
            </Reveal>
          ))}
        </div>

        <div className="text-center">
          <Link to="/clients" className="btn-outline-orange text-sm">
            View Clients Page <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   SECTION 9 — CONTACT STRIP
══════════════════════════════════════════════════════════ */
function ContactStrip() {
  return (
    <section className="bg-gray-light py-14 px-6 border-t border-gray-200">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <Reveal direction="left">
            <div>
              <h3 className="text-2xl md:text-3xl font-black text-navy font-display mb-2">
                Ready to Start a Project?
              </h3>
              <p className="text-gray-text">Talk to our team about your industrial requirements.</p>
            </div>
          </Reveal>
          <Reveal direction="right">
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:+971509552440" className="group inline-flex items-center gap-3 bg-navy text-white px-7 py-4 rounded-lg font-bold text-sm hover:bg-navy-industrial transition-colors">
                <Phone size={16} className="text-orange" />
                +971 50 955 2440
              </a>
              <Link to="/contact" className="btn-primary text-sm py-4">
                Send Enquiry <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   PAGE EXPORT
══════════════════════════════════════════════════════════ */
export default function Home() {
  return (
    <>
      <Hero />
      <CompanyIntro />
      <ServiceTicker />
      <ServicesSection />
      <WhyChoose />
      <IndustriesSection />
      <MissionVision />
      <ClientsSection />
      <ContactStrip />
      <CTA />
    </>
  )
}
