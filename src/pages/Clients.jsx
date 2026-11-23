import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Star, Building2 } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import CTA from '../components/CTA'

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
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1600&q=80')" }}
      />
      <div className="absolute inset-0 bg-navy/85" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="inline-block text-orange text-xs font-bold uppercase tracking-[0.2em] mb-4">
          Our Partners
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-display">
          Trusted Partnerships
        </h1>
        <span className="block w-16 h-1 bg-orange mb-6" />
        <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
          Reliable Performance. Building long-term industrial partnerships across the UAE and GCC.
        </p>
      </div>
    </section>
  )
}

function ClientsGrid() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-14">
          <SectionTitle
            tag="Our Clients"
            title="Building Trust Through Reliable Partnerships"
            subtitle="We are committed to delivering dependable industrial solutions that earn the lasting trust of our clients across the Oil & Gas, Energy, and Industrial sectors."
            center
          />
        </div>

        {/* Empty state - placeholder */}
        <FadeIn>
          <div className="bg-gray-light rounded-2xl border-2 border-dashed border-gray-200 p-16 md:p-24 text-center mb-12">
            <div className="w-20 h-20 bg-orange/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Building2 size={36} className="text-orange" />
            </div>
            <h3 className="text-navy font-bold text-2xl mb-4 font-display">Client Portfolio</h3>
            <p className="text-gray-text text-base max-w-lg mx-auto leading-relaxed mb-6">
              This section is reserved for our client logos and partner branding. As Unicorn Oilfield continues to grow its client portfolio across the UAE and GCC, verified client logos will be prominently displayed here.
            </p>
            <div className="inline-flex items-center gap-2 bg-orange/10 border border-orange/30 rounded-lg px-5 py-3 text-orange text-sm font-semibold">
              <Star size={16} />
              Client logos will be added upon confirmation
            </div>
          </div>
        </FadeIn>

        {/* Placeholder logo grid */}
        <FadeIn delay={0.1}>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="bg-gray-light rounded-xl border border-gray-200 h-20 flex items-center justify-center hover:border-orange/40 hover:bg-orange/5 transition-all duration-300"
              >
                <Building2 size={24} className="text-gray-300" />
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

function WhyPartner() {
  const reasons = [
    { title: 'Technical Expertise', desc: 'Our team brings hands-on experience in critical industrial applications across Oil & Gas and energy sectors.' },
    { title: 'Reliable Delivery', desc: 'We are committed to on-time, on-specification service delivery that meets our clients\' operational needs.' },
    { title: 'Safety Culture', desc: 'We uphold the highest safety standards and work in full compliance with client HSE requirements.' },
    { title: 'Flexible Mobilisation', desc: 'We provide fast and flexible resource deployment for planned maintenance, shutdowns, and projects.' },
    { title: 'Documentation', desc: 'Full traceability with equipment records, calibration certificates, and service completion reports.' },
    { title: 'Long-term Partnership', desc: 'We build lasting relationships with our clients based on trust, transparency, and consistent performance.' },
  ]

  return (
    <section className="section-padding bg-gray-light">
      <div className="container-custom">
        <div className="text-center mb-14">
          <SectionTitle
            tag="Why Choose Us"
            title="Why Companies Partner With Unicorn Oilfield"
            subtitle="We deliver more than services — we deliver reliability, expertise, and peace of mind."
            center
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <FadeIn key={r.title} delay={i * 0.08}>
              <div className="bg-white rounded-xl p-7 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 bg-orange/10 rounded-lg flex items-center justify-center mb-4">
                  <Star size={20} className="text-orange" />
                </div>
                <h3 className="text-navy font-bold text-base mb-3 font-display">{r.title}</h3>
                <p className="text-gray-text text-sm leading-relaxed">{r.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/contact" className="btn-primary">
            Become a Partner <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default function Clients() {
  return (
    <>
      <PageHero />
      <ClientsGrid />
      <WhyPartner />
      <CTA />
    </>
  )
}

