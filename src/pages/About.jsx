import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, ShieldCheck, Star, Users, Lightbulb, CheckCircle2, Award } from 'lucide-react'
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
          Company Profile
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-display">
          About Unicorn Oilfield
        </h1>
        <span className="block w-16 h-1 bg-orange mb-6" />
        <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
          Delivering Industrial Excellence Through Experience, Precision and Reliability.
        </p>
      </div>
    </section>
  )
}

function WhoWeAre() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <SectionTitle tag="Our Story" title="Who We Are" />
            <div className="space-y-5 text-gray-text leading-relaxed">
              <p>
                Unicorn Oilfield Equipment Sales & Services LLC is an Abu Dhabi-based industrial services and equipment company established in 2020. We specialize in delivering precision-driven industrial services and supplying a wide range of electrical and mechanical products to the Oil & Gas, Energy, Petrochemical, and Industrial sectors.
              </p>
              <p>
                Since our founding, Unicorn Oilfield has built a reputation for technical excellence, safety, and dependable service delivery. Our team of skilled technicians and engineers brings hands-on experience across critical industrial applications in the UAE and the broader GCC region.
              </p>
              <p>
                We are committed to expanding our reach throughout the UAE, GCC, and international markets, underpinned by our core values of safety, quality, and continuous improvement.
              </p>
            </div>
            <div className="mt-8">
              <Link to="/contact" className="btn-primary">
                Get In Touch <ArrowRight size={16} />
              </Link>
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=800&q=80"
                alt="Unicorn Oilfield operations"
                className="rounded-2xl shadow-2xl w-full h-[460px] object-cover"
                loading="lazy"
              />
              <div className="absolute -bottom-6 -right-6 bg-orange rounded-xl p-6 shadow-xl">
                <div className="text-white font-bold text-3xl font-display">2020</div>
                <div className="text-white/80 text-sm">Year Established</div>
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
    { year: '2020', title: 'Company Founded', desc: 'Unicorn Oilfield established in Abu Dhabi, UAE, with a vision to deliver specialized industrial services.' },
    { year: '2021', title: 'Service Expansion', desc: 'Expanded our service portfolio to include controlled bolt torquing, bolt tensioning, and pneumatic cold cutting.' },
    { year: '2022', title: 'Market Growth', desc: 'Strengthened presence in the UAE industrial market, supporting oil & gas and petrochemical clients.' },
    { year: '2023', title: 'GCC Ambition', desc: 'Developed plans to expand operations across the GCC region with enhanced manpower and equipment capability.' },
    { year: '2024+', title: 'International Reach', desc: 'Continuing to grow our client base and service capabilities across international markets.' },
  ]

  return (
    <section className="section-padding bg-gray-light">
      <div className="container-custom">
        <div className="text-center mb-14">
          <SectionTitle
            tag="Our Journey"
            title="The Unicorn Oilfield Story"
            subtitle="A commitment to growth, excellence, and reliable industrial service delivery since 2020."
            center
          />
        </div>
        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-orange/30 hidden md:block" />
          <div className="space-y-10">
            {milestones.map((m, i) => (
              <FadeIn key={m.year} delay={i * 0.1}>
                <div className={`flex flex-col md:flex-row gap-6 items-start md:items-center ${i % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                  <div className={`md:w-1/2 ${i % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'}`}>
                    <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                      <div className="text-orange font-bold text-sm uppercase tracking-wider mb-1">{m.year}</div>
                      <h3 className="text-navy font-bold text-lg mb-2 font-display">{m.title}</h3>
                      <p className="text-gray-text text-sm leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-10 h-10 bg-orange rounded-full items-center justify-center shrink-0 shadow-lg z-10 relative mx-auto">
                    <div className="w-4 h-4 bg-white rounded-full" />
                  </div>
                  <div className="md:w-1/2" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function VisionMission() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FadeIn>
            <div className="bg-navy rounded-2xl p-10 h-full">
              <div className="w-14 h-14 bg-orange/20 rounded-xl flex items-center justify-center mb-6">
                <Star size={28} className="text-orange" />
              </div>
              <h3 className="text-white text-2xl font-bold mb-4 font-display">Our Vision</h3>
              <div className="w-12 h-1 bg-orange mb-6" />
              <p className="text-white/70 leading-relaxed text-base">
                To be a trusted and leading industrial service partner, recognized for excellence, safety, innovation, and reliability in the Oil & Gas and energy sectors.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="bg-orange rounded-2xl p-10 h-full">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck size={28} className="text-white" />
              </div>
              <h3 className="text-white text-2xl font-bold mb-4 font-display">Our Mission</h3>
              <div className="w-12 h-1 bg-white/50 mb-6" />
              <p className="text-white/90 leading-relaxed text-base">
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
    { icon: ShieldCheck, title: 'Safety First', desc: 'Safety is at the heart of everything we do. We follow strict HSE procedures and approved safe work practices on every project.' },
    { icon: Award, title: 'Quality & Excellence', desc: 'We are committed to delivering consistent, high-quality services that meet the highest industrial standards.' },
    { icon: Users, title: 'Skilled People', desc: 'Our team of experienced technicians and engineers brings the expertise required for critical industrial operations.' },
    { icon: Lightbulb, title: 'Innovation', desc: 'We continuously seek better ways to deliver services, adopting modern equipment and techniques to improve outcomes.' },
    { icon: CheckCircle2, title: 'Reliability', desc: 'Our clients trust us for dependable, on-time service delivery that supports their operational requirements.' },
  ]

  return (
    <section className="section-padding bg-gray-light">
      <div className="container-custom">
        <div className="text-center mb-14">
          <SectionTitle
            tag="What We Stand For"
            title="Our Core Values"
            subtitle="The principles that guide our work and define who we are as a company."
            center
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <FadeIn key={v.title} delay={i * 0.08}>
              <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                <div className="w-14 h-14 bg-orange/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-orange/20 transition-colors">
                  <v.icon size={28} className="text-orange" />
                </div>
                <h3 className="text-navy font-bold text-lg mb-3 font-display">{v.title}</h3>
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

