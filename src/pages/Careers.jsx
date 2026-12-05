import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Wrench, Settings, Zap, ArrowUpRight, MapPin, Briefcase } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import CTA from '../components/CTA'
import { getWebpSrcSet } from '../utils/responsiveImage'

const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSctyG1dbCgS59JNURVa4LXY4xgTeEf6BDNkB98LnBeiwRegbQ/viewform?usp=publish-editor'

const jobOpenings = [
  {
    id: 'torquing-technician',
    title: 'Torquing Technician',
    icon: Wrench,
    intro:
      'We are seeking motivated professionals for our Torquing Technician position to support Unicorn Oilfield’s on-site bolt torquing operations across industrial and oil & gas projects.',
  },
  {
    id: 'torquing-tensioning-technician',
    title: 'Torquing and Tensioning Technician',
    icon: Settings,
    intro:
      'We are seeking skilled professionals for our Torquing and Tensioning Technician position to support Unicorn Oilfield’s precision controlled bolting and tensioning field operations.',
  },
  {
    id: 'cold-cutting-technician',
    title: 'Cold Cutting Technician',
    icon: Zap,
    intro:
      'We are seeking dedicated professionals for our Cold Cutting Technician position to support Unicorn Oilfield’s on-site pneumatic cold cutting and beveling operations.',
  },
]

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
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
    <section className="page-hero">
      <img
        src="/images/ai/hero-operations.webp"
        srcSet={getWebpSrcSet('/images/ai/hero-operations.webp')}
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
      <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy/85 to-navy/75" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="inline-block text-orange text-xs font-bold uppercase tracking-[0.2em] mb-3 sm:mb-4">
          Join Our Team
        </span>
        <h1>Careers at Unicorn Oilfield</h1>
        <span className="block w-16 h-1 bg-orange mb-5 sm:mb-6" />
        <p>
          Join our team and become part of Unicorn Oilfield. We are looking for skilled and motivated professionals to grow with our organization.
        </p>
      </div>
    </section>
  )
}

function OpeningsSection() {
  return (
    <section className="section-padding bg-gray-light">
      <div className="container-custom">
        <div className="text-center mb-10 sm:mb-14">
          <SectionTitle
            tag="Current Openings"
            title="Explore Career Opportunities"
            subtitle="Join our team and become part of Unicorn Oilfield. We are looking for skilled and motivated professionals to grow with our organization."
            center
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {jobOpenings.map((job, i) => (
            <FadeIn key={job.id} delay={Math.min(i * 0.1, 0.25)} className="h-full">
              <div className="group bg-white rounded-2xl border border-gray-100 hover:border-orange/30 p-6 sm:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-12 h-12 bg-navy rounded-xl flex items-center justify-center group-hover:bg-orange transition-colors duration-300 shrink-0">
                      <job.icon size={22} className="text-orange group-hover:text-white transition-colors duration-300" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-orange bg-orange/10 px-3 py-1 rounded-full">
                      <Briefcase size={12} /> Open Position
                    </span>
                  </div>

                  <h3 className="text-navy font-bold text-xl sm:text-2xl font-display leading-snug mb-3">
                    {job.title}
                  </h3>

                  <div className="flex items-center gap-2 text-xs text-gray-text mb-4">
                    <MapPin size={14} className="text-orange shrink-0" />
                    <span>United Arab Emirates</span>
                  </div>

                  <p className="text-gray-text text-sm leading-relaxed mb-6">
                    {job.intro}
                  </p>
                </div>

                <div className="pt-5 border-t border-gray-100">
                  <a
                    href={GOOGLE_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full text-sm justify-center"
                  >
                    Apply Now <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Careers() {
  return (
    <>
      <PageHero />
      <OpeningsSection />
      <CTA />
    </>
  )
}
