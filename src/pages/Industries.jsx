import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import CTA from '../components/CTA'
import { industries } from '../data/industries'
import { getWebpSrcSet } from '../utils/responsiveImage'

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay }} className={className}>
      {children}
    </motion.div>
  )
}

function PageHero() {
  return (
    <section className="page-hero">
      <img
        src="/images/ai/mission-engineering.webp"
        srcSet={getWebpSrcSet('/images/ai/mission-engineering.webp')}
        sizes="100vw"
        alt=""
        aria-hidden="true"
        width={1376}
        height={768}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-navy/85" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="inline-block text-orange text-xs font-bold uppercase tracking-[0.2em] mb-3 sm:mb-4">Markets &amp; Sectors</span>
        <h1>Supporting Critical Industries</h1>
        <span className="block w-16 h-1 bg-orange mb-5 sm:mb-6" />
        <p>Delivering reliable, specialized industrial services across critical sectors throughout the UAE, GCC, and beyond.</p>
      </div>
    </section>
  )
}

function IndustryCard({ industry, index }) {
  const isEven = index % 2 === 0
  return (
    <section id={industry.id} className={`section-padding ${isEven ? 'bg-white' : 'bg-gray-light'}`}>
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <FadeIn delay={0.05} className={!isEven ? 'lg:order-2' : ''}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              <img src={industry.image} srcSet={getWebpSrcSet(industry.image)} sizes="(max-width: 1024px) 100vw, 50vw"
                width={1376} height={768} alt={industry.title}
                className="w-full h-56 sm:h-72 md:h-80 object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" decoding="async" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/20 to-transparent" />
              <div className="absolute bottom-5 left-5 sm:bottom-6 sm:left-6">
                <div className="bg-orange text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded mb-2">
                  {industry.subtitle}
                </div>
                <h3 className="text-white font-bold text-lg sm:text-xl font-display">{industry.title}</h3>
              </div>
            </div>
          </FadeIn>

          <div className={!isEven ? 'lg:order-1' : ''}>
            <FadeIn>
              <SectionTitle tag="Industry Focus" title={industry.title} />
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-gray-text leading-relaxed text-sm sm:text-base mt-4 mb-6 sm:mb-8">{industry.description}</p>
            </FadeIn>
            {industry.details && (
              <FadeIn delay={0.15}>
                <div className="mb-6 sm:mb-8">
                  <h4 className="text-navy font-semibold text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4">Key Sectors</h4>
                  <div className="space-y-2">
                    {industry.details.map((d) => (
                      <div key={d} className="flex items-center gap-3 text-xs sm:text-sm text-gray-text">
                        <CheckCircle2 size={14} className="text-orange shrink-0" /> {d}
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            )}
            {industry.services && (
              <FadeIn delay={0.2}>
                <div className="mb-6 sm:mb-8">
                  <h4 className="text-navy font-semibold text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4">Relevant Services</h4>
                  <div className="flex flex-wrap gap-2">
                    {industry.services.map((s) => (
                      <span key={s} className="bg-navy/8 text-navy text-xs font-medium px-3 py-1.5 rounded-full border border-navy/15">{s}</span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            )}
            <FadeIn delay={0.25}>
              <Link to="/contact" className="btn-primary text-sm w-full sm:w-auto">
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
      {industries.map((ind, i) => <IndustryCard key={ind.id} industry={ind} index={i} />)}
      <CTA />
    </>
  )
}
