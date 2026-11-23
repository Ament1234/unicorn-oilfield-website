import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  Wrench,
  ShieldCheck,
  Users,
  Zap,
  Clock,
  FileText,
  MapPin,
  Calendar,
  Factory,
  Star,
} from 'lucide-react'
import ServiceCard from '../components/ServiceCard'
import SectionTitle from '../components/SectionTitle'
import CTA from '../components/CTA'
import { services } from '../data/services'

// ─── Fade-in wrapper ───────────────────────────────────────────────────────
function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// ─── Hero ───────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=1920&q=85')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-navy-dark/95 via-navy/85 to-navy-industrial/75" />

      {/* Geometric accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-orange/5 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-4xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-orange/20 border border-orange/40 rounded-full px-5 py-2 mb-8"
          >
            <span className="w-2 h-2 bg-orange rounded-full animate-pulse" />
            <span className="text-orange text-xs font-bold uppercase tracking-widest">
              Your Trusted Partner for Oilfield Solutions
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-white mb-6 font-display leading-[0.95] tracking-tight"
          >
            ENGINEERING
            <span className="block text-orange">EXCELLENCE.</span>
            <span className="block">INDUSTRIAL</span>
            <span className="block text-orange">RELIABILITY.</span>
          </motion.h1>

          {/* Sub-heading */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-white/80 text-xl mb-4 max-w-2xl leading-relaxed"
          >
            Your Trusted Partner for Oilfield Equipment, Industrial Engineering and Specialized Technical Services.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-white/60 text-base mb-10 max-w-xl leading-relaxed"
          >
            Delivering reliable, safe, and precision-driven industrial solutions for the Oil & Gas, Energy, Petrochemical, and Industrial sectors.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link to="/services" className="btn-primary text-sm">
              Explore Our Services <ArrowRight size={16} />
            </Link>
            <Link to="/contact" className="btn-outline text-sm">
              Request a Quote
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
      </motion.div>
    </section>
  )
}

// ─── Company Intro ──────────────────────────────────────────────────────────
function CompanyIntro() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <SectionTitle
              tag="Who We Are"
              title="Powering Industries with Precision and Reliability"
              subtitle="Unicorn Oilfield Equipment Sales & Services LLC was established in 2020 in the UAE, focused on becoming a leading stockist and distributor of a wide range of electrical and mechanical products while delivering specialized industrial services."
            />
            <p className="text-gray-text leading-relaxed mb-8">
              Based in Abu Dhabi, UAE, we deliver specialized industrial services including bolting, cold cutting, and machining. Our vision is to expand throughout the UAE, GCC, and international markets by delivering dependable industrial solutions built on expertise, safety, and trust.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              {['Safety First', 'Technical Excellence', 'Reliable Partnership', 'Industry Expertise'].map((v) => (
                <div key={v} className="flex items-center gap-2 text-sm font-medium text-dark">
                  <CheckCircle2 size={16} className="text-orange" />
                  {v}
                </div>
              ))}
            </div>
            <Link to="/about" className="btn-outline-orange">
              Read More About Us <ArrowRight size={16} />
            </Link>
          </FadeIn>

          {/* Image + floating card */}
          <FadeIn delay={0.15} className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80"
                alt="Industrial engineer at work"
                className="w-full h-[500px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent" />
            </div>
            {/* Floating card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-6 -left-6 bg-orange rounded-xl p-5 shadow-2xl"
            >
              <div className="flex items-center gap-3">
                <Calendar size={28} className="text-white" />
                <div>
                  <div className="text-white font-bold text-lg">Established</div>
                  <div className="text-white/80 text-sm">2020 · Abu Dhabi, UAE</div>
                </div>
              </div>
            </motion.div>
            {/* Corner badge */}
            <div className="absolute top-4 right-4 bg-navy/90 backdrop-blur rounded-lg px-4 py-3 text-center">
              <div className="text-orange font-bold text-lg">UAE</div>
              <div className="text-white text-xs">Based</div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

// ─── Highlights ─────────────────────────────────────────────────────────────
function Highlights() {
  const cards = [
    { icon: Calendar, label: 'Established', value: '2020', desc: 'Founded in Abu Dhabi, UAE' },
    { icon: MapPin, label: 'Location', value: 'Abu Dhabi', desc: 'United Arab Emirates' },
    { icon: Factory, label: 'Industry', value: 'Oil & Gas', desc: 'Energy & Industrial Sectors' },
    { icon: Star, label: 'Services', value: '5+', desc: 'Specialized Industrial Services' },
  ]

  return (
    <section className="bg-gray-light py-16 px-4">
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, i) => (
            <FadeIn key={card.label} delay={i * 0.1}>
              <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center group">
                <div className="w-14 h-14 bg-orange/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-orange/20 transition-colors">
                  <card.icon size={28} className="text-orange" />
                </div>
                <div className="text-3xl font-bold text-navy mb-1 font-display">{card.value}</div>
                <div className="text-sm font-semibold text-dark mb-1">{card.label}</div>
                <div className="text-xs text-gray-text">{card.desc}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Services ───────────────────────────────────────────────────────────────
function ServicesSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-14">
          <SectionTitle
            tag="What We Do"
            title="Specialized Industrial Services"
            subtitle="Precision-engineered services designed to support critical industrial operations across the Oil & Gas, Energy, and Process sectors."
            center
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/services" className="btn-primary">
            View All Services <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}

// ─── Why Choose ─────────────────────────────────────────────────────────────
function WhyChoose() {
  const features = [
    { icon: Users, title: 'Experienced Technicians', desc: 'Skilled technicians with practical experience in critical industrial and Oil & Gas applications.' },
    { icon: Wrench, title: 'Advanced Equipment', desc: 'Specialized hydraulic equipment, calibrated tools, pumps, hoses, and industrial accessories.' },
    { icon: ShieldCheck, title: 'Safety First', desc: 'Strong focus on safe work execution, approved procedures, and site HSE requirements.' },
    { icon: CheckCircle2, title: 'Quality & Reliability', desc: 'Delivering consistent service quality and dependable industrial performance.' },
    { icon: Clock, title: 'Fast Mobilisation', desc: 'Flexible manpower and equipment mobilisation for maintenance, shutdowns, and project requirements.' },
    { icon: FileText, title: 'Technical Documentation', desc: 'Proper records, equipment details, calibration documentation, and service reports.' },
  ]

  return (
    <section className="relative py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-navy" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange/5 rounded-full -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-navy-industrial/50 rounded-full translate-y-1/2 -translate-x-1/3" />
      <div className="relative container-custom">
        <div className="text-center mb-14">
          <SectionTitle
            tag="Our Advantage"
            title="Why Choose Unicorn Oilfield?"
            subtitle="Committed to delivering safe, reliable, and high-quality industrial solutions."
            light
            center
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <FadeIn key={f.title} delay={i * 0.08}>
              <div className="group border border-white/10 rounded-xl p-7 hover:bg-white/10 hover:border-orange/40 transition-all duration-300">
                <div className="w-12 h-12 bg-orange/15 rounded-lg flex items-center justify-center mb-5 group-hover:bg-orange/30 transition-colors">
                  <f.icon size={24} className="text-orange" />
                </div>
                <h3 className="text-white font-semibold text-base mb-3 font-display">{f.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Industries ─────────────────────────────────────────────────────────────
function IndustriesSection() {
  const industries = [
    {
      title: 'Energy & Hydrocarbons',
      desc: 'Oil & Gas fields, petrochemical refineries, and bulk liquid tank terminals.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80',
    },
    {
      title: 'Power Generation',
      desc: 'Power plants, utility networks, and gas distribution grids.',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=700&q=80',
    },
    {
      title: 'Heavy Marine & Infrastructure',
      desc: 'Commercial shipbuilding, dry docks, fabrication yards, and manufacturing hubs.',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&q=80',
    },
    {
      title: 'Process Industries',
      desc: 'Fertilizer complexes, food processing plants, and industrial manufacturing facilities.',
      image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=700&q=80',
    },
  ]

  return (
    <section className="section-padding bg-gray-light">
      <div className="container-custom">
        <div className="text-center mb-14">
          <SectionTitle
            tag="Markets"
            title="Industries & Markets We Support"
            subtitle="Delivering specialized industrial services across critical sectors in the UAE, GCC, and beyond."
            center
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((ind, i) => (
            <FadeIn key={ind.title} delay={i * 0.1}>
              <div className="group relative h-72 rounded-xl overflow-hidden shadow-md hover:shadow-xl cursor-pointer">
                <img
                  src={ind.image}
                  alt={ind.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
                <div className="absolute inset-0 p-5 flex flex-col justify-end">
                  <h3 className="text-white font-bold text-base mb-2 font-display leading-tight">{ind.title}</h3>
                  <p className="text-white/70 text-xs leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {ind.desc}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/industries" className="btn-outline-orange">
            View All Industries <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}

// ─── Mission Vision ──────────────────────────────────────────────────────────
function MissionVision() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <FadeIn>
            <div className="relative rounded-2xl overflow-hidden h-80 lg:h-full min-h-[300px]">
              <img
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80"
                alt="Industrial operations"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-navy/60" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl font-bold text-orange/30 font-display">UAE</div>
                  <div className="text-white text-sm uppercase tracking-widest">Based in Abu Dhabi</div>
                </div>
              </div>
            </div>
          </FadeIn>
          <div className="space-y-6">
            <FadeIn delay={0.1}>
              <div className="bg-gray-light rounded-xl p-8 border-l-4 border-orange">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-orange/15 rounded-lg flex items-center justify-center">
                    <Star size={20} className="text-orange" />
                  </div>
                  <h3 className="text-navy font-bold text-xl font-display">Our Vision</h3>
                </div>
                <p className="text-gray-text leading-relaxed">
                  To be a trusted and leading industrial service partner, recognized for excellence, safety, innovation, and reliability in the Oil & Gas and energy sectors.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="bg-navy rounded-xl p-8 border-l-4 border-orange">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-orange/20 rounded-lg flex items-center justify-center">
                    <ShieldCheck size={20} className="text-orange" />
                  </div>
                  <h3 className="text-white font-bold text-xl font-display">Our Mission</h3>
                </div>
                <p className="text-white/70 leading-relaxed">
                  To deliver safe, reliable, and innovative industrial services through skilled people, advanced equipment, and a commitment to quality — creating value and satisfaction for our clients while building a culture of integrity, teamwork, and continuous improvement.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Clients ────────────────────────────────────────────────────────────────
function ClientsSection() {
  return (
    <section className="section-padding bg-gray-light">
      <div className="container-custom">
        <div className="text-center mb-10">
          <SectionTitle
            tag="Our Partners"
            title="Building Trust Through Reliable Partnerships"
            subtitle="We are committed to delivering dependable industrial solutions that earn the trust of our clients."
            center
          />
        </div>
        <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 p-16 text-center">
          <div className="w-16 h-16 bg-orange/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Star size={28} className="text-orange" />
          </div>
          <h4 className="text-navy font-semibold text-lg mb-3">Client Logos Coming Soon</h4>
          <p className="text-gray-text text-sm max-w-md mx-auto">
            This section is reserved for client logos and partner branding. As Unicorn Oilfield continues to grow its client portfolio, verified client logos will be displayed here.
          </p>
          <Link to="/clients" className="btn-outline-orange mt-6 inline-flex">
            View Our Clients Page <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}

// ─── Home ───────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <Hero />
      <CompanyIntro />
      <Highlights />
      <ServicesSection />
      <WhyChoose />
      <IndustriesSection />
      <MissionVision />
      <ClientsSection />
      <CTA />
    </>
  )
}

