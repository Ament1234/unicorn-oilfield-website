import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Star, Building2, CheckCircle2 } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import CTA from '../components/CTA'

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
      <div className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1600&q=80')" }} />
      <div className="absolute inset-0 bg-navy/85" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="inline-block text-orange text-xs font-bold uppercase tracking-[0.2em] mb-3 sm:mb-4">Our Partners</span>
        <h1>Trusted Partnerships</h1>
        <span className="block w-16 h-1 bg-orange mb-5 sm:mb-6" />
        <p>Reliable Performance. Building long-term industrial partnerships across the UAE and GCC.</p>
      </div>
    </section>
  )
}

function ClientsGrid() {
  const clients = [
    {
      name: 'Target Engineering Construction Co.',
      short: 'Target Engineering',
      logo: '/clients/target.png',
      sector: 'EPC & Industrial Construction',
      desc: 'Leading single-source EPC contractor in the UAE & GCC, specializing in onshore and offshore oil & gas facilities.',
    },
    {
      name: 'Jereh Group',
      short: 'Jereh',
      logo: '/clients/jereh.png',
      sector: 'Oilfield Equipment & Engineering',
      desc: 'Global leader in oil & gas equipment manufacturing, oilfield engineering services, and environmental management.',
    },
    {
      name: 'Robt Stone (ME) LLC',
      short: 'Robt Stone',
      logo: '/clients/robt-stone.png',
      sector: 'Oil & Gas EPC Contracting',
      desc: 'Premier EPC contractor specialized in pipeline networks, mechanical engineering, and plant shutdowns across the UAE.',
    },
    {
      name: 'Galfar Engineering & Contracting',
      short: 'Galfar',
      logo: '/clients/galfar.png',
      sector: 'Infrastructure & Energy',
      desc: 'One of the largest multi-disciplinary engineering and contracting organizations in the GCC region.',
    },
    {
      name: 'OGASCO (Oil & Gas Construction Co.)',
      short: 'OGASCO',
      logo: '/clients/ogasco.png',
      sector: 'Oil & Gas Services & Fabrication',
      desc: 'Specialized contractor providing mechanical, fabrication, and oilfield maintenance services across the Emirates.',
    },
    {
      name: 'Archirodon',
      short: 'Archirodon',
      logo: '/clients/archirodon.png',
      sector: 'Marine & Industrial Contracting',
      desc: 'International contracting company renowned for major marine infrastructure, jetties, energy ports, and heavy civil engineering.',
    },
    {
      name: 'Arabian Construction Co. (ACC)',
      short: 'ACC',
      logo: '/clients/acc.png',
      sector: 'Major Industrial & EPC Contracting',
      desc: 'Renowned construction group delivering mega industrial facilities, commercial projects, and energy infrastructure.',
    },
    {
      name: 'Penta Global',
      short: 'Penta Global',
      logo: '/clients/penta-global.png',
      sector: 'Piping & Mechanical Solutions',
      desc: 'Global specialist in prefabrication, high-pressure piping spool fabrication, and plant installation projects.',
    },
    {
      name: 'NMDC Energy / NPCC',
      short: 'NMDC Energy',
      logo: '/clients/nmdc.png',
      sector: 'Offshore & Onshore Engineering',
      desc: 'World-class EPC powerhouse delivering flagship offshore platforms, submarine pipelines, and energy infrastructure.',
    },
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-10 sm:mb-14">
          <SectionTitle
            tag="Our Clients"
            title="Trusted by Premier EPC Contractors & Energy Leaders"
            subtitle="Unicorn Oilfield is proud to partner with leading oilfield contractors, EPC majors, and industrial organizations across the UAE and the wider GCC region."
            center
          />
        </div>

        {/* Client Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-14 sm:mb-16">
          {clients.map((c, i) => (
            <FadeIn key={c.name} delay={Math.min(i * 0.06, 0.3)}>
              <div className="group bg-white rounded-2xl border border-gray-100 hover:border-orange/30 p-6 sm:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between h-full">
                <div>
                  <div className="h-20 sm:h-24 bg-gray-50 rounded-xl p-4 flex items-center justify-center mb-6 group-hover:bg-white group-hover:border group-hover:border-orange/20 transition-all duration-300">
                    <img
                      src={c.logo}
                      alt={c.name}
                      className="max-h-14 sm:max-h-16 max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                      loading="lazy"
                    />
                  </div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-orange bg-orange/10 px-2.5 py-1 rounded mb-2.5">
                    {c.sector}
                  </span>
                  <h3 className="text-navy font-bold text-lg mb-2 font-display">
                    {c.name}
                  </h3>
                  <p className="text-gray-text text-xs sm:text-sm leading-relaxed">
                    {c.desc}
                  </p>
                </div>
                <div className="pt-4 mt-5 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
                  <span className="flex items-center gap-1.5 text-navy font-medium">
                    <CheckCircle2 size={14} className="text-green-600" /> Verified Client Partner
                  </span>
                  <span className="text-orange font-semibold">UAE &amp; GCC</span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Bottom Banner Image / Overview */}
        <FadeIn delay={0.2}>
          <div className="relative rounded-2xl overflow-hidden bg-navy-dark text-white p-8 sm:p-12 text-center">
            <div className="max-w-2xl mx-auto">
              <span className="text-orange text-xs font-bold uppercase tracking-[0.25em] mb-3 block">
                Partner With Unicorn
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-display mb-4">
                Ready to Collaborate on Your Next Major Project?
              </h3>
              <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-6">
                Discover how our specialized industrial bolting, cold cutting, flange management, and hydrotest services can bring precision, safety, and operational excellence to your sites.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/contact" className="btn-primary text-sm w-full sm:w-auto">
                  Request a Quote <ArrowRight size={15} />
                </Link>
                <Link to="/services" className="btn-outline-white text-sm w-full sm:w-auto">
                  Explore Services
                </Link>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

function WhyPartner() {
  const reasons = [
    { title: 'Technical Expertise',  desc: 'Our team brings hands-on experience in critical industrial applications across Oil & Gas and energy sectors.' },
    { title: 'Reliable Delivery',    desc: 'We are committed to on-time, on-specification service delivery that meets our clients\' operational needs.' },
    { title: 'Safety Culture',       desc: 'We uphold the highest safety standards and work in full compliance with client HSE requirements.' },
    { title: 'Flexible Mobilisation',desc: 'We provide fast and flexible resource deployment for planned maintenance, shutdowns, and projects.' },
    { title: 'Documentation',        desc: 'Full traceability with equipment records, calibration certificates, and service completion reports.' },
    { title: 'Long-term Partnership',desc: 'We build lasting relationships with our clients based on trust, transparency, and consistent performance.' },
  ]
  return (
    <section className="section-padding bg-gray-light">
      <div className="container-custom">
        <div className="text-center mb-10 sm:mb-14">
          <SectionTitle tag="Why Choose Us" title="Why Companies Partner With Unicorn Oilfield"
            subtitle="We deliver more than services — we deliver reliability, expertise, and peace of mind." center />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {reasons.map((r, i) => (
            <FadeIn key={r.title} delay={Math.min(i * 0.08, 0.25)}>
              <div className="bg-white rounded-xl p-6 sm:p-7 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 bg-orange/10 rounded-lg flex items-center justify-center mb-4">
                  <Star size={18} className="text-orange" />
                </div>
                <h3 className="text-navy font-bold text-base mb-2 sm:mb-3 font-display">{r.title}</h3>
                <p className="text-gray-text text-sm leading-relaxed">{r.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
        <div className="text-center mt-10 sm:mt-12">
          <Link to="/contact" className="btn-primary w-full sm:w-auto">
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
