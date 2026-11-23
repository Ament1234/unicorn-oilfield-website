import { useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, CheckCircle2, Phone, Mail } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import CTA from '../components/CTA'
import { services } from '../data/services'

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

function PageHero() {
  return (
    <section className="relative pt-32 pb-24 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=1600&q=80')" }}
      />
      <div className="absolute inset-0 bg-navy/85" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="inline-block text-orange text-xs font-bold uppercase tracking-[0.2em] mb-4">
          What We Offer
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-display">
          Our Industrial Services
        </h1>
        <span className="block w-16 h-1 bg-orange mb-6" />
        <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
          Comprehensive industrial engineering services designed to deliver precision, safety, and operational reliability.
        </p>
      </div>
    </section>
  )
}

function ServiceDetail({ service, index }) {
  const isEven = index % 2 === 0
  return (
    <section id={service.id} className={`section-padding ${isEven ? 'bg-white' : 'bg-gray-light'}`}>
      <div className="container-custom">
        {/* Title */}
        <div className="mb-12">
          <FadeIn>
            <div className="flex items-center gap-4 mb-4">
              <span className="bg-orange text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded">
                Service {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <SectionTitle tag="Industrial Service" title={service.title} subtitle={service.description} />
            {service.highlight && (
              <div className="mt-4 inline-flex items-center gap-3 bg-orange/10 border border-orange/30 rounded-lg px-5 py-3">
                <CheckCircle2 size={18} className="text-orange" />
                <span className="text-orange font-semibold text-sm">{service.highlight}</span>
              </div>
            )}
          </FadeIn>
        </div>

        {/* Content grid */}
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-start ${!isEven ? 'lg:flex lg:flex-row-reverse' : ''}`}>
          {/* Image */}
          <FadeIn delay={0.1}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-72 md:h-96 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="bg-navy/80 backdrop-blur text-white text-xs px-3 py-1 rounded">
                  {service.title}
                </span>
              </div>
            </div>
          </FadeIn>

          {/* Details */}
          <div className="space-y-8">
            {/* Applications */}
            {service.applications && (
              <FadeIn delay={0.15}>
                <div>
                  <h3 className="text-navy font-bold text-lg mb-4 font-display flex items-center gap-2">
                    <span className="w-6 h-6 bg-orange/15 rounded flex items-center justify-center">
                      <ArrowRight size={12} className="text-orange" />
                    </span>
                    Key Applications
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.applications.map((app) => (
                      <div key={app} className="flex items-center gap-2 text-sm text-gray-text">
                        <CheckCircle2 size={14} className="text-orange shrink-0" />
                        {app}
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            )}

            {/* Process */}
            {service.process && (
              <FadeIn delay={0.2}>
                <div>
                  <h3 className="text-navy font-bold text-lg mb-4 font-display flex items-center gap-2">
                    <span className="w-6 h-6 bg-orange/15 rounded flex items-center justify-center">
                      <ArrowRight size={12} className="text-orange" />
                    </span>
                    Service Process
                  </h3>
                  <div className="space-y-2">
                    {service.process.map((step, i) => (
                      <div key={step} className="flex items-start gap-3 text-sm text-gray-text">
                        <span className="w-5 h-5 bg-orange rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        {step}
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            )}

            {/* Benefits */}
            {service.benefits && (
              <FadeIn delay={0.25}>
                <div>
                  <h3 className="text-navy font-bold text-lg mb-4 font-display flex items-center gap-2">
                    <span className="w-6 h-6 bg-orange/15 rounded flex items-center justify-center">
                      <ArrowRight size={12} className="text-orange" />
                    </span>
                    Key Benefits
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.benefits.map((b) => (
                      <div key={b} className="flex items-center gap-2 text-sm text-gray-text">
                        <CheckCircle2 size={14} className="text-orange shrink-0" />
                        {b}
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            )}

            {/* CTA */}
            <FadeIn delay={0.3}>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link to="/contact" className="btn-primary text-sm">
                  Enquire About This Service <ArrowRight size={15} />
                </Link>
                <a href="tel:+971509552440" className="btn-outline-orange text-sm">
                  <Phone size={15} /> Call Us
                </a>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Services() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '')
      setTimeout(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    }
  }, [location])

  return (
    <>
      <PageHero />
      {/* Quick nav */}
      <div className="bg-navy sticky top-20 z-30 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto gap-0 scrollbar-hide">
            {services.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="shrink-0 px-5 py-4 text-white/60 text-xs font-semibold uppercase tracking-wider hover:text-orange hover:bg-white/5 transition-colors border-b-2 border-transparent hover:border-orange whitespace-nowrap"
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </div>
      {services.map((service, i) => (
        <ServiceDetail key={service.id} service={service} index={i} />
      ))}
      <CTA />
    </>
  )
}

