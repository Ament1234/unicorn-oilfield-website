import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'
import { getWebpSrcSet } from '../utils/responsiveImage'

export default function CTA({
  title    = "Looking for Reliable Industrial Service Solutions?",
  subtitle = "Contact us today to discuss your project requirements and discover how we can support your operations.",
  image    = "/images/ai/hero-operations.webp",
}) {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <img
        src={image}
        srcSet={getWebpSrcSet(image)}
        sizes="100vw"
        alt=""
        aria-hidden="true"
        width={1376}
        height={768}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-navy/85" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block text-orange text-xs font-bold uppercase tracking-[0.2em] mb-4">
          Get In Touch
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-5 font-display max-w-3xl mx-auto leading-tight">
          {title}
        </h2>
        <p className="text-white/70 text-base md:text-lg max-w-2xl mx-auto mb-8 md:mb-10 px-2">
          {subtitle}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/contact" className="btn-primary w-full sm:w-auto">
            Contact Our Team <ArrowRight size={16} />
          </Link>
          <a href="tel:+971586181963" className="btn-outline w-full sm:w-auto">
            <Phone size={16} /> +971 58 618 1963
          </a>
        </div>
      </div>
    </section>
  )
}
