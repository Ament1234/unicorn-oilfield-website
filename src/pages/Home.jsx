import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import {
  ArrowRight, ArrowUpRight, ChevronRight,
  CheckCircle2, Wrench, ShieldCheck, Users,
  Clock, FileText, MapPin,
  Factory, Star, Phone,
} from 'lucide-react'
import CTA from '../components/CTA'
import { WhatsAppIcon, WHATSAPP_URL } from '../components/WhatsAppButton'
import { services } from '../data/services'
import { getWebpSrcSet } from '../utils/responsiveImage'

/* ─── Animated counter ─────────────────────────────── */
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

/* ─── Scroll-reveal wrapper ─────────────────────────── */
function Reveal({ children, delay = 0, direction = 'up', className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const variants = {
    up: { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } },
    left: { hidden: { opacity: 0, x: -40 }, visible: { opacity: 1, x: 0 } },
    right: { hidden: { opacity: 0, x: 40 }, visible: { opacity: 1, x: 0 } },
    fade: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  }
  return (
    <motion.div ref={ref} variants={variants[direction]} initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}>
      {children}
    </motion.div>
  )
}

/* ══════════════════════════════════════════
   HERO
══════════════════════════════════════════ */
function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 600], [0, 120])
  const opacity = useTransform(scrollY, [0, 400], [1, 0])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 scale-110">
        <img
          src="/images/ai/hero-offshore.webp"
          srcSet={getWebpSrcSet('/images/ai/hero-offshore.webp')}
          sizes="100vw"
          alt="Offshore oil and gas production platform"
          width={1376}
          height={768}
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy/80 to-navy-dark/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy/30 to-transparent" />
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)', backgroundSize: '80px 80px' }} />
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-orange to-transparent" />

      <motion.div style={{ opacity }} className="relative w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-16 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* LEFT */}
            <div className="lg:col-span-7">
              {/* Badge */}
              <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }} className="inline-flex items-center gap-3 mb-6 sm:mb-10">
                <div className="flex items-center gap-2 bg-white/5 border border-orange/30 backdrop-blur-sm rounded-full pl-2 pr-4 py-2">
                  <span className="w-5 h-5 sm:w-6 sm:h-6 bg-orange rounded-full flex items-center justify-center shrink-0">
                    <span className="w-2 h-2 bg-white rounded-full" />
                  </span>
                  <span className="text-orange text-[10px] sm:text-xs font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em]">
                    Abu Dhabi, UAE · Est. 2020
                  </span>
                </div>
              </motion.div>

              {/* Heading */}
              <div className="overflow-hidden mb-6 sm:mb-8">
                {['ENGINEERING', 'EXCELLENCE.', 'INDUSTRIAL', 'RELIABILITY.'].map((word, i) => (
                  <motion.div key={word}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}>
                    <span className={`block font-black leading-[0.9] tracking-tight font-display
                      text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-[clamp(3rem,7vw,5.5rem)]
                      ${i % 2 === 1 ? 'text-orange' : 'text-white'}`}>
                      {word}
                    </span>
                  </motion.div>
                ))}
              </div>

              <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="origin-left w-24 sm:w-32 h-px bg-orange mb-6 sm:mb-8" />

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.8 }}
                className="text-white/75 text-sm sm:text-base md:text-lg leading-relaxed mb-8 sm:mb-10 max-w-xl">
                Powering the Oil &amp; Gas Industry with Reliable Equipment, Expert Engineering, and Specialized Technical Services Across the UAE, GCC, and Beyond.
              </motion.p>

              {/* CTAs */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.95 }}
                className="flex flex-col xs:flex-row flex-wrap gap-3 sm:gap-4 items-stretch xs:items-center">
                <Link to="/services"
                  className="group relative overflow-hidden bg-orange text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded font-bold text-xs sm:text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(242,140,40,0.4)] transition-shadow duration-300 w-full xs:w-auto">
                  <span className="relative z-10 flex items-center gap-2">
                    Explore Our Services
                    <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="absolute inset-0 bg-orange-dark translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300" />
                </Link>
                <Link to="/contact"
                  className="group border border-white/30 text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded font-bold text-xs sm:text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2 hover:border-white hover:bg-white/10 transition-all duration-300 backdrop-blur-sm w-full xs:w-auto">
                  Request a Quote
                  <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </motion.div>
            </div>

            {/* RIGHT — hidden on mobile, shown on lg+ */}
            <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.5 }}
              className="lg:col-span-5 hidden lg:block">
              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                  <img src="/images/ai/hero-operations.webp"
                    srcSet={getWebpSrcSet('/images/ai/hero-operations.webp')}
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    width={1376}
                    height={768}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    alt="Industrial operations" className="w-full h-72 xl:h-80 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                      <span className="text-white/70 text-xs uppercase tracking-wider">Active Operations in UAE</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <img
                        src="/images/uae-flag.png"
                        alt="UAE Flag"
                        width={168}
                        height={90}
                        loading="eager"
                        className="w-7 h-5 object-cover rounded-[3px] shadow-md border border-white/20 shrink-0"
                      />
                      <p className="text-white font-semibold text-sm">United Arab Emirates</p>
                    </div>
                  </div>
                </div>
                <motion.div animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-5 -left-5 bg-orange rounded-xl p-4 shadow-2xl">
                  <div className="text-white text-xl font-black font-display">2020</div>
                  <div className="text-white/80 text-xs uppercase tracking-wider">Established</div>
                </motion.div>
                <motion.div animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  className="absolute -bottom-4 -right-4 bg-navy border border-white/10 rounded-xl p-4 shadow-2xl">
                  <div className="text-orange text-xl font-black font-display">6</div>
                  <div className="text-white/70 text-xs uppercase tracking-wider">Core Services</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hidden sm:flex">
        <span className="text-white/30 text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-10 bg-gradient-to-b from-orange to-transparent" />
      </motion.div>
    </section>
  )
}

/* ══════════════════════════════════════════
   COMPANY INTRO
══════════════════════════════════════════ */
function CompanyIntro() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gray-light hidden lg:block" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left */}
          <Reveal direction="left">
            <span className="inline-block text-orange text-xs font-bold uppercase tracking-[0.25em] mb-4 sm:mb-5">
              — About Unicorn Oilfield
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-navy leading-[1.1] font-display mb-5 sm:mb-6">
              Powering Industries with{' '}
              <span className="text-orange">Precision</span> and Reliability
            </h2>
            <div className="w-16 h-1 bg-orange mb-6 sm:mb-8" />
            <p className="text-gray-text text-sm sm:text-base leading-relaxed mb-5">
              Unicorn Oilfield Equipment Sales &amp; Services LLC is a UAE-based company specializing in providing skilled technical crews and advanced equipment solutions for the oil, gas, and energy industries.
            </p>
            <p className="text-gray-text text-sm sm:text-base leading-relaxed mb-8 sm:mb-10">
              We focus on delivering Bolt Torquing, Bolt Tensioning, Cold Cutting and Beveling, Flange Facing and Flange Face Serration, Hydro Testing, and Flange Management — ensuring safe, efficient, and reliable onsite operations for our clients across diverse industrial sectors.
            </p>
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 mb-8 sm:mb-10">
              {['Safety-First Culture', 'Technical Excellence', 'Reliable Partnership', 'Fast Mobilisation'].map((v) => (
                <div key={v} className="flex items-center gap-3 p-3 bg-gray-light rounded-lg">
                  <div className="w-6 h-6 sm:w-7 sm:h-7 bg-orange/15 rounded-full flex items-center justify-center shrink-0">
                    <CheckCircle2 size={13} className="text-orange" />
                  </div>
                  <span className="text-dark text-xs sm:text-sm font-medium">{v}</span>
                </div>
              ))}
            </div>
            <Link to="/about"
              className="group inline-flex items-center gap-3 text-navy font-bold text-sm uppercase tracking-wider border-b-2 border-orange pb-1 hover:text-orange transition-colors">
              Discover Our Story
              <ArrowRight size={15} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </Reveal>

          {/* Right — image stack (simplified on mobile) */}
          <Reveal direction="right" delay={0.15}>
            <div className="relative h-72 sm:h-96 lg:h-[520px]">
              <div className="absolute top-0 left-0 right-0 sm:right-8 h-full sm:h-[85%] rounded-2xl overflow-hidden shadow-2xl">
                <img src="/images/ai/hero-operations.webp"
                  srcSet={getWebpSrcSet('/images/ai/hero-operations.webp')}
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  width={1376}
                  height={768}
                  alt="Industrial technician" className="w-full h-full object-cover" loading="lazy" decoding="async" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/30 to-transparent" />
              </div>
              {/* Secondary image hidden on small screens */}
              <div className="absolute bottom-0 right-0 w-40 h-40 sm:w-48 sm:h-48 rounded-2xl overflow-hidden shadow-xl border-4 border-white hidden sm:block">
                <img src="/images/ai/industrial-flange.webp"
                  srcSet={getWebpSrcSet('/images/ai/industrial-flange.webp')}
                  sizes="192px"
                  width={1264}
                  height={848}
                  alt="Industrial flange" className="w-full h-full object-cover" loading="lazy" decoding="async" />
              </div>
              {/* Floating card */}
              <motion.div animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-4 left-2 sm:-bottom-4 sm:left-4 bg-navy text-white rounded-xl px-4 py-3 shadow-2xl border border-orange/20 floating-card">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 bg-orange rounded-lg flex items-center justify-center shrink-0">
                    <MapPin size={15} className="text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-xs sm:text-sm">United Arab Emirates</div>
                    <div className="text-white/60 text-xs">Active Operations in UAE</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════
   SERVICE TICKER
══════════════════════════════════════════ */
function ServiceTicker() {
  const items = [
    'Bolt Torquing',
    'Bolt Tensioning',
    'Pneumatic Cold Cutting Services',
    'Flange Facing and Flange Face Serration',
    'Hydrotest Services',
    'Flange Management',
  ]
  const doubled = [...items, ...items]
  return (
    <div className="bg-orange py-3 sm:py-4 overflow-hidden ticker-wrap">
      <motion.div animate={{ x: ['0%', '-50%'] }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="flex whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-3 sm:gap-4 px-5 sm:px-8 text-white font-bold text-xs sm:text-sm uppercase tracking-widest">
            {item} <span className="text-white/40 text-base">·</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

/* ══════════════════════════════════════════
   SERVICES SECTION
══════════════════════════════════════════ */
function ServicesSection() {
  return (
    <section className="bg-navy py-16 sm:py-24 lg:py-28 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-orange/5 -translate-y-1/2 translate-x-1/3" />
      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-16">
          <Reveal>
            <span className="text-orange text-xs font-bold uppercase tracking-[0.25em] mb-3 block">— What We Do</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white font-display leading-tight">
              Specialized Industrial<br /><span className="text-orange">Services</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/services"
              className="group inline-flex items-center gap-2 text-white/60 hover:text-orange text-sm font-semibold uppercase tracking-wider transition-colors shrink-0">
              View All <ArrowRight size={15} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={Math.min(i * 0.08, 0.3)}>
              <Link to={`/services#${service.id}`}
                className="group relative block rounded-2xl overflow-hidden h-72 sm:h-80 shadow-xl">
                <img src={service.image} srcSet={getWebpSrcSet(service.image)} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  width={1264} height={848} alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" decoding="async" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy/75 to-navy/15 transition-all duration-500" />
                <div className="absolute inset-0 bg-orange/0 group-hover:bg-orange/15 transition-all duration-500" />
                <div className="absolute top-4 right-4 text-white/15 text-5xl sm:text-6xl font-black font-display leading-none group-hover:text-orange/30 transition-colors">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                  <span className="inline-block bg-orange/20 border border-orange/40 text-orange text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
                    Service
                  </span>
                  <h3 className="text-white font-bold text-base sm:text-lg font-display leading-tight mb-1.5">
                    {service.title}
                  </h3>
                  <p className="text-white/75 text-xs sm:text-sm leading-relaxed line-clamp-3 mb-2">
                    {service.shortDesc}
                  </p>
                  <div className="flex items-center gap-2 text-orange text-xs sm:text-sm font-semibold">
                    Learn More <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-bottom" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════
   WHY CHOOSE
══════════════════════════════════════════ */
function WhyChoose() {
  const features = [
    { icon: Users, title: 'Experienced Technicians', desc: 'Skilled technicians with hands-on experience in critical Oil & Gas and industrial applications.' },
    { icon: Wrench, title: 'Advanced Equipment', desc: 'Specialized hydraulic equipment, calibrated tools, pumps, hoses, and industrial accessories.' },
    { icon: ShieldCheck, title: 'Safety First', desc: 'Strong focus on safe work execution, approved procedures, and site HSE requirements.' },
    { icon: CheckCircle2, title: 'Quality & Reliability', desc: 'Consistent, high-quality service delivery that meets the most demanding industrial standards.' },
    { icon: Clock, title: 'Fast Mobilisation', desc: 'Flexible manpower and equipment mobilisation for maintenance, shutdowns, and project scopes.' },
    { icon: FileText, title: 'Technical Documentation', desc: 'Full records including equipment details, calibration certificates, and service completion reports.' },
  ]

  return (
    <section className="relative bg-white py-16 sm:py-24 lg:py-28 px-4 sm:px-6 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[18vw] font-black text-gray-100 select-none pointer-events-none whitespace-nowrap font-display leading-none hidden sm:block">
        UNICORN
      </div>
      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <Reveal direction="left">
              <span className="text-orange text-xs font-bold uppercase tracking-[0.25em] mb-4 block">— Our Advantage</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-navy font-display leading-tight mb-5">
                Why Choose<br /><span className="text-orange">Unicorn</span><br />Oilfield?
              </h2>
              <div className="w-16 h-1 bg-orange mb-6 sm:mb-8" />
              <p className="text-gray-text text-sm sm:text-base leading-relaxed mb-8 sm:mb-10">
                Committed to delivering safe, reliable, and high-quality industrial solutions across every project we undertake.
              </p>
              <Link to="/contact" className="btn-primary text-sm w-full sm:w-auto">
                Work With Us <ArrowRight size={15} />
              </Link>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {features.map((f, i) => (
                <Reveal key={f.title} delay={Math.min(i * 0.07, 0.25)}>
                  <div className="group flex gap-3 sm:gap-4 p-5 sm:p-6 rounded-2xl border border-gray-100 hover:border-orange/30 hover:shadow-xl hover:shadow-orange/5 hover:-translate-y-1 transition-all duration-300 bg-white">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-navy rounded-xl flex items-center justify-center shrink-0 group-hover:bg-orange transition-colors duration-300">
                      <f.icon size={20} className="text-orange group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <h3 className="text-dark font-bold text-sm sm:text-base mb-1 sm:mb-2 font-display">{f.title}</h3>
                      <p className="text-gray-text text-xs sm:text-sm leading-relaxed">{f.desc}</p>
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

/* ══════════════════════════════════════════
   INDUSTRIES
══════════════════════════════════════════ */
function IndustriesSection() {
  const industries = [
    { title: 'Energy &\nHydrocarbons', sub: 'Oil & Gas · Petrochemical · Terminals', image: '/images/ai/mission-engineering.webp' },
    { title: 'Power\nGeneration', sub: 'Plants · Utilities · Gas Grids', image: '/images/ai/hero-operations.webp' },
    { title: 'Heavy Marine\n& Infrastructure', sub: 'Shipbuilding · Dry Docks · Fabrication', image: '/images/ai/hero-offshore.webp' },
    { title: 'Process\nIndustries', sub: 'Fertilizer · Food · Manufacturing', image: '/images/ai/industrial-flange.webp' },
  ]
  return (
    <section className="bg-gray-light py-16 sm:py-24 lg:py-28 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
          <Reveal>
            <span className="text-orange text-xs font-bold uppercase tracking-[0.25em] mb-3 block">— Markets We Serve</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-navy font-display leading-tight">
              Industries &amp; Markets<br /><span className="text-orange">We Support</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/industries"
              className="group inline-flex items-center gap-2 text-navy/60 hover:text-orange text-sm font-semibold uppercase tracking-wider transition-colors shrink-0">
              All Industries <ArrowRight size={15} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </Reveal>
        </div>
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {industries.map((ind, i) => (
            <Reveal key={ind.title} delay={Math.min(i * 0.1, 0.3)}>
              <div className="group relative rounded-2xl overflow-hidden h-56 sm:h-72 lg:h-80 shadow-lg hover:shadow-2xl cursor-pointer">
                <img src={ind.image} srcSet={getWebpSrcSet(ind.image)} sizes="(max-width: 480px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  width={1376} height={768} alt={ind.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" decoding="async" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy/50 to-transparent" />
                <div className="absolute inset-0 p-4 sm:p-6 flex flex-col justify-end">
                  <h3 className="text-white font-black text-base sm:text-lg font-display leading-tight mb-1 whitespace-pre-line">
                    {ind.title}
                  </h3>
                  <p className="text-white/60 text-xs leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {ind.sub}
                  </p>
                  <div className="flex items-center gap-1 mt-2 text-orange text-xs font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-all duration-300">
                    Learn More <ChevronRight size={13} />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-orange scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════
   MISSION & VISION
══════════════════════════════════════════ */
function MissionVision() {
  return (
    <section className="relative overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <Reveal direction="left">
          <div className="relative bg-navy px-6 sm:px-10 md:px-16 py-14 sm:py-20 h-full flex flex-col justify-center overflow-hidden min-h-[300px]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <span className="text-orange text-xs font-bold uppercase tracking-[0.25em] mb-4 block">Our Vision</span>
            <div className="w-12 h-1 bg-orange mb-6" />
            <p className="text-white/80 text-base sm:text-lg md:text-xl leading-relaxed font-light relative z-10">
              "To be a trusted and leading industrial service partner, recognized for{' '}
              <span className="text-orange font-semibold">excellence, safety, innovation,</span>{' '}
              and reliability in the Oil &amp; Gas and energy sectors."
            </p>
          </div>
        </Reveal>
        <div className="relative overflow-hidden min-h-[300px]">
          <img src="/images/ai/mission-engineering.webp"
            srcSet={getWebpSrcSet('/images/ai/mission-engineering.webp')}
            sizes="(max-width: 768px) 100vw, 50vw"
            width={1376}
            height={768}
            alt="Mission" className="absolute inset-0 w-full h-full object-cover" loading="lazy" decoding="async" />
          <div className="absolute inset-0 bg-navy-dark/85" />
          <Reveal direction="right">
            <div className="relative px-6 sm:px-10 md:px-16 py-14 sm:py-20 flex flex-col justify-center min-h-[300px]">
              <span className="text-orange text-xs font-bold uppercase tracking-[0.25em] mb-4 block">Our Mission</span>
              <div className="w-12 h-1 bg-orange mb-6" />
              <p className="text-white/80 text-base sm:text-lg md:text-xl leading-relaxed font-light">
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

/* ══════════════════════════════════════════
   CLIENTS SECTION
══════════════════════════════════════════ */
function ClientsSection() {
  const clients = [
    { name: 'Target Engineering', logo: '/clients/target.webp', w: 137, h: 57 },
    { name: 'Jereh Group', logo: '/clients/jereh.webp', w: 146, h: 66 },
    { name: 'Robt Stone (ME)', logo: '/clients/robt-stone.webp', w: 145, h: 80 },
    { name: 'Galfar Engineering', logo: '/clients/galfar.webp', w: 114, h: 99 },
    { name: 'OGASCO', logo: '/clients/ogasco.webp', w: 176, h: 113 },
    { name: 'Archirodon', logo: '/clients/archirodon.webp', w: 240, h: 137 },
    { name: 'ACC Construction', logo: '/clients/acc.webp', w: 344, h: 146 },
    { name: 'Penta Global', logo: '/clients/penta-global.webp', w: 157, h: 120 },
    { name: 'NMDC Energy', logo: '/clients/nmdc.webp', w: 190, h: 174 },
  ]
  const marqueeClients = [...clients, ...clients]

  return (
    <section className="bg-white py-16 sm:py-24 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-10 sm:mb-14">
          <span className="text-orange text-xs font-bold uppercase tracking-[0.25em] mb-4 block">Our Valued Clients</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-navy font-display mb-4">
            Trusted by Industry<br />Leaders &amp; EPC Giants
          </h2>
          <div className="w-16 h-1 bg-orange mx-auto mb-5" />
          <p className="text-gray-text text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Delivering precision engineering, bolting solutions, and specialized technical services to leading contractors and energy operators across the UAE and GCC.
          </p>
        </Reveal>
      </div>

      {/* Continuous Right-to-Left Marquee */}
      <div className="relative w-full overflow-hidden py-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-white to-transparent z-10" />
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="flex w-max"
        >
          {marqueeClients.map((c, i) => (
            <div key={`${c.name}-${i}`} className="px-3 sm:px-4 shrink-0">
              <div className="group bg-white rounded-xl border border-gray-100 hover:border-orange/30 shadow-sm hover:shadow-lg px-6 py-4 w-44 sm:w-52 h-24 sm:h-28 flex items-center justify-center transition-all duration-300">
                <img
                  src={c.logo}
                  alt={c.name}
                  width={c.w}
                  height={c.h}
                  className="max-h-14 sm:max-h-16 max-w-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════
   CONTACT STRIP
══════════════════════════════════════════ */
function ContactStrip() {
  return (
    <section className="bg-gray-light py-10 sm:py-14 px-4 sm:px-6 border-t border-gray-200">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
          <Reveal direction="left">
            <div className="text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl font-black text-navy font-display mb-2">
                Ready to Start a Project?
              </h3>
              <p className="text-gray-text text-sm sm:text-base">Talk to our team about your industrial requirements.</p>
            </div>
          </Reveal>
          <Reveal direction="right">
            <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 w-full md:w-auto">
              <a href="tel:+971586181963"
                className="inline-flex items-center justify-center gap-3 bg-navy text-white px-5 sm:px-7 py-3.5 sm:py-4 rounded-lg font-bold text-sm hover:bg-navy-industrial transition-colors w-full xs:w-auto">
                <Phone size={15} className="text-orange" /> +971 58 618 1963
              </a>
              <Link to="/contact" className="btn-primary text-sm py-3.5 sm:py-4 w-full xs:w-auto">
                Send Enquiry <ArrowRight size={15} />
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white px-5 sm:px-6 py-3.5 sm:py-4 rounded-lg font-bold text-sm transition-colors w-full xs:w-auto shadow-md"
              >
                <WhatsAppIcon size={18} /> WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════
   EXPORT
══════════════════════════════════════════ */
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
