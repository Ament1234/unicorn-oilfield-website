import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, ShieldCheck, Star, Users, Lightbulb, CheckCircle2, Award } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import CTA from '../components/CTA'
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
        <span className="inline-block text-orange text-xs font-bold uppercase tracking-[0.2em] mb-3 sm:mb-4">Company Profile</span>
        <h1>About Unicorn Oilfield</h1>
        <span className="block w-16 h-1 bg-orange mb-5 sm:mb-6" />
        <p>Delivering Industrial Excellence Through Experience, Precision and Reliability.</p>
      </div>
    </section>
  )
}

function WhoWeAre() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <FadeIn>
            <SectionTitle tag="Our Story" title="Who We Are" />
            <div className="space-y-4 sm:space-y-5 text-gray-text leading-relaxed text-sm sm:text-base mt-4">
              <p>Unicorn Oilfield Equipment Sales &amp; Services LLC is a UAE-based company specializing in providing skilled technical crews and advanced equipment solutions for the oil, gas, and energy industries. We focus on delivering high-precision bolting and cold cutting services, ensuring safe, efficient, and reliable onsite operations for our clients across diverse industrial sectors.</p>
              <p>We provide fully equipped Bolt Torquing, Bolt Tensioning, Cold Cutting and Beveling, Flange Facing and Flange Face Serration, Hydro Testing, and Flange Management crews on a rental or service basis. Each crew is mobilized with state-of-the-art tools, certified consumables, and complete safety gear, ready to perform critical shutdown, maintenance, or modification tasks at client sites.</p>
            </div>
            <div className="mt-6 sm:mt-8">
              <Link to="/contact" className="btn-primary w-full sm:w-auto">
                Get In Touch <ArrowRight size={16} />
              </Link>
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="relative mt-6 lg:mt-0">
              <img src="/images/ai/hero-operations.webp"
                srcSet={getWebpSrcSet('/images/ai/hero-operations.webp')}
                sizes="(max-width: 1024px) 100vw, 50vw"
                width={1376}
                height={768}
                alt="Unicorn Oilfield operations"
                className="rounded-2xl shadow-2xl w-full h-64 sm:h-80 md:h-96 lg:h-[400px] object-cover"
                loading="lazy"
                decoding="async" />
              <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-orange rounded-xl p-4 sm:p-6 shadow-xl">
                <div className="text-white font-bold text-2xl sm:text-3xl font-display">2020</div>
                <div className="text-white/80 text-xs sm:text-sm">Year Established</div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

function Journey() {
  const milestones = [
    { year: '2020', title: 'Company Founded',   desc: 'Unicorn Oilfield established in Abu Dhabi, UAE, with a vision to deliver specialized industrial services.' },
    { year: '2021', title: 'Service Expansion', desc: 'Expanded our service portfolio to include specialized industrial services such as Bolt Torquing, Bolt Tensioning, Cold Cutting and Beveling, Flange Facing, Flange Face Serration, Hydro Testing, and Flange Management.' },
    { year: '2022', title: 'Market Growth',     desc: 'Strengthened presence in the UAE industrial market, supporting oil & gas and petrochemical clients.' },
    { year: '2023', title: 'GCC Ambition',      desc: 'Developed plans to expand operations across the GCC region with enhanced manpower and equipment capability.' },
    { year: '2024+','title': 'International Reach', desc: 'Continuing to grow our client base and service capabilities across international markets.' },
  ]
  return (
    <section className="section-padding bg-gray-light">
      <div className="container-custom">
        <div className="text-center mb-10 sm:mb-14">
          <SectionTitle tag="Our Journey" title="The Unicorn Oilfield Story"
            subtitle="A commitment to growth, excellence, and reliable industrial service delivery since 2020." center />
        </div>
        <div className="space-y-6 sm:space-y-8 md:space-y-10">
          {milestones.map((m, i) => (
            <FadeIn key={m.year} delay={Math.min(i * 0.1, 0.3)}>
              {/* Mobile: simple card stack */}
              <div className="md:hidden bg-white rounded-xl p-5 shadow-md">
                <div className="text-orange font-bold text-sm uppercase tracking-wider mb-1">{m.year}</div>
                <h3 className="text-navy font-bold text-base mb-2 font-display">{m.title}</h3>
                <p className="text-gray-text text-sm leading-relaxed">{m.desc}</p>
              </div>
              {/* Desktop: alternating layout */}
              <div className={`hidden md:flex gap-6 items-center ${i % 2 === 0 ? '' : 'flex-row-reverse'}`}>
                <div className={`w-1/2 ${i % 2 === 0 ? 'text-right pr-10' : 'pl-10'}`}>
                  <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow inline-block w-full">
                    <div className="text-orange font-bold text-sm uppercase tracking-wider mb-1">{m.year}</div>
                    <h3 className="text-navy font-bold text-lg mb-2 font-display">{m.title}</h3>
                    <p className="text-gray-text text-sm leading-relaxed">{m.desc}</p>
                  </div>
                </div>
                <div className="w-10 h-10 bg-orange rounded-full flex items-center justify-center shrink-0 shadow-lg z-10">
                  <div className="w-4 h-4 bg-white rounded-full" />
                </div>
                <div className="w-1/2" />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

function VisionMission() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <FadeIn>
            <div className="bg-navy rounded-2xl p-7 sm:p-10 h-full">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-orange/20 rounded-xl flex items-center justify-center mb-5 sm:mb-6">
                <Star size={24} className="text-orange" />
              </div>
              <h3 className="text-white text-xl sm:text-2xl font-bold mb-3 sm:mb-4 font-display">Our Vision</h3>
              <div className="w-12 h-1 bg-orange mb-5 sm:mb-6" />
              <p className="text-white/70 leading-relaxed text-sm sm:text-base">
                To be a trusted and leading industrial service partner, recognized for excellence, safety, innovation, and reliability in the Oil &amp; Gas and energy sectors.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="bg-orange rounded-2xl p-7 sm:p-10 h-full">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/20 rounded-xl flex items-center justify-center mb-5 sm:mb-6">
                <ShieldCheck size={24} className="text-white" />
              </div>
              <h3 className="text-white text-xl sm:text-2xl font-bold mb-3 sm:mb-4 font-display">Our Mission</h3>
              <div className="w-12 h-1 bg-white/50 mb-5 sm:mb-6" />
              <p className="text-white/90 leading-relaxed text-sm sm:text-base">
                To deliver safe, reliable, and innovative industrial services through skilled people, advanced equipment, and a commitment to quality — creating value and satisfaction for our clients while building a culture of integrity, teamwork, and continuous improvement.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

function Values() {
  const values = [
    { icon: ShieldCheck,  title: 'Safety First',       desc: 'Safety is at the heart of everything we do. We follow strict HSE procedures and approved safe work practices.' },
    { icon: Award,        title: 'Quality & Excellence',desc: 'We are committed to delivering consistent, high-quality services that meet the highest industrial standards.' },
    { icon: Users,        title: 'Skilled People',      desc: 'Our team of experienced technicians and engineers brings the expertise required for critical industrial operations.' },
    { icon: Lightbulb,    title: 'Innovation',          desc: 'We continuously seek better ways to deliver services, adopting modern equipment and techniques to improve outcomes.' },
    { icon: CheckCircle2, title: 'Reliability',         desc: 'Our clients trust us for dependable, on-time service delivery that supports their operational requirements.' },
  ]
  return (
    <section className="section-padding bg-gray-light">
      <div className="container-custom">
        <div className="text-center mb-10 sm:mb-14">
          <SectionTitle tag="What We Stand For" title="Our Core Values"
            subtitle="The principles that guide our work and define who we are as a company." center />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {values.map((v, i) => (
            <FadeIn key={v.title} delay={Math.min(i * 0.08, 0.25)}>
              <div className="bg-white rounded-xl p-6 sm:p-8 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-orange/10 rounded-xl flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-orange/20 transition-colors">
                  <v.icon size={24} className="text-orange" />
                </div>
                <h3 className="text-navy font-bold text-base sm:text-lg mb-2 sm:mb-3 font-display">{v.title}</h3>
                <p className="text-gray-text text-sm leading-relaxed">{v.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <PageHero />
      <WhoWeAre />
      <Journey />
      <VisionMission />
      <Values />
      <CTA />
    </>
  )
}
