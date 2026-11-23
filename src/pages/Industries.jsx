import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import CTA from '../components/CTA'
import { industries } from '../data/industries'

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
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80')" }}
      />
      <div className="absolute inset-0 bg-navy/85" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="inline-block text-orange text-xs font-bold uppercase tracking-[0.2em] mb-4">
          Markets & Sectors
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-display">
          Supporting Critical Industries
        </h1>
        <span className="block w-16 h-1 bg-orange mb-6" />
        <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
          Delivering reliable, specialized industrial services across critical sectors throughout the UAE, GCC, and beyond.
        </p>
      </div>
    </section>
  )
}

function IndustryCard({ industry, index }) {
  const isEven = index % 2 === 0
  return (
    <section id={industry.id} className={`section-padding ${isEven ? 'bg-white' : 'bg-gray-light'}`}>
      <div className="container-custom">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-14 items-center ${!isEven ? 'lg:flex lg:flex-row-reverse' : ''}`}>
          {/* Image */}
          <FadeIn delay={0.05}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              <img
                src={industry.image}
                alt={industry.title}
                className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/20 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <div className="bg-orange text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded mb-2">
                  {industry.subtitle}
                </div>
                <h3 className="text-white font-bold text-xl font-display">{industry.title}</h3>
              </div>
            </div>
          </FadeIn>

          {/* Text */}
          <div>
            <FadeIn>
              <SectionTitle tag="Industry Focus" title={industry.title} />
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-gray-text leading-relaxed mb-8">{industry.description}</p>
            </FadeIn>
            {/* Sector details */}
            {industry.details && (
              <FadeIn delay={0.15}>
                <div className="mb-8">
                  <h4 className="text-navy font-semibold text-sm uppercase tracking-wider mb-4">Key Sectors</h4>
                  <div className="space-y-2">
                    {industry.details.map((d) => (
                      <div key={d} className="flex items-center gap-3 text-sm text-gray-text">
                        <CheckCircle2 size={15} className="text-orange shrink-0" />
                        {d}
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            )}
            {/* Related services */}
            {industry.services && (
              <FadeIn delay={0.2}>
                <div className="mb-8">
                  <h4 className="text-navy font-semibold text-sm uppercase tracking-wider mb-4">Relevant Services</h4>
                  <div className="flex flex-wrap gap-2">
                    {industry.services.map((s) => (
                      <span key={s} className="bg-navy/8 text-navy text-xs font-medium px-3 py-1.5 rounded-full border border-navy/15">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            )}
            <FadeIn delay={0.25}>
              <Link to="/contact" className="btn-primary text-sm">
                Discuss Your Requirements <ArrowRight size={15} />
              </Link>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Industries() {
  return (
    <>
      <PageHero />
      {industries.map((ind, i) => (
        <IndustryCard key={ind.id} industry={ind} index={i} />
      ))}
      <CTA />
    </>
  )
}

