import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function ServiceCard({ service, index = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
        <div className="absolute bottom-3 left-4">
          <span className="bg-orange text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded">
            Service
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-navy font-bold text-lg mb-3 font-display group-hover:text-orange transition-colors">
          {service.title}
        </h3>
        <p className="text-gray-text text-sm leading-relaxed mb-5">
          {service.shortDesc}
        </p>
        <Link
          to={`/services#${service.id}`}
          className="inline-flex items-center gap-2 text-orange font-semibold text-sm hover:gap-3 transition-all duration-300"
        >
          Learn More <ArrowRight size={16} />
        </Link>
      </div>
    </motion.div>
  )
}

