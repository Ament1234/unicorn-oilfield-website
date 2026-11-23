import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function SectionTitle({ tag, title, subtitle, light = false, center = false }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={center ? 'text-center' : ''}
    >
      {tag && (
        <span className="inline-block text-orange text-xs font-bold uppercase tracking-[0.2em] mb-3">
          {tag}
        </span>
      )}
      <h2 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight font-display ${
        light ? 'text-white' : 'text-navy'
      }`}>
        {title}
      </h2>
      <span className={`block w-16 h-1 bg-orange mt-4 mb-5 ${center ? 'mx-auto' : ''}`} />
      {subtitle && (
        <p className={`text-sm sm:text-base md:text-lg leading-relaxed ${
          light ? 'text-white/70' : 'text-gray-text'
        } max-w-2xl ${center ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
