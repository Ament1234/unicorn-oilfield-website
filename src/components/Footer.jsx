import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Globe, ArrowRight, Linkedin, Facebook, Instagram } from 'lucide-react'

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Industries', path: '/industries' },
  { label: 'Our Clients', path: '/clients' },
  { label: 'Contact Us', path: '/contact' },
]

const serviceLinks = [
  { label: 'Bolt Torquing', path: '/services#bolt-torquing' },
  { label: 'Bolt Tensioning', path: '/services#bolt-tensioning' },
  { label: 'Cold Cutting', path: '/services#cold-cutting' },
  { label: 'Flange Management', path: '/services#flange-management' },
  { label: 'Hydrotest Services', path: '/services#hydrotest' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-dark text-white">
      {/* Top bar */}
      <div className="bg-navy-industrial/30 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/60 text-sm">Your Trusted Partner for Oilfield Solutions</p>
          <div className="flex items-center gap-4">
            <a href="tel:+971509552440" className="flex items-center gap-2 text-orange text-sm hover:text-orange-light transition-colors">
              <Phone size={14} />
              +971 50 955 2440
            </a>
            <a href="mailto:sales@unicornuae.com" className="flex items-center gap-2 text-orange text-sm hover:text-orange-light transition-colors">
              <Mail size={14} />
              sales@unicornuae.com
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company info */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <div className="text-orange font-bold text-2xl tracking-tight font-display">UNICORN</div>
              <div className="text-white/50 text-xs tracking-widest uppercase">Oilfield Equipment Sales & Services</div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Delivering reliable, safe, and precision-driven industrial solutions for the Oil & Gas, Energy, Petrochemical, and Industrial sectors since 2020.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange transition-colors">
                <Linkedin size={16} />
              </a>
              <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange transition-colors">
                <Facebook size={16} />
              </a>
              <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange transition-colors">
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5 pb-2 border-b border-white/10">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-2 text-white/60 text-sm hover:text-orange transition-colors group"
                  >
                    <ArrowRight size={12} className="text-orange group-hover:translate-x-1 transition-transform" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5 pb-2 border-b border-white/10">Our Services</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-2 text-white/60 text-sm hover:text-orange transition-colors group"
                  >
                    <ArrowRight size={12} className="text-orange group-hover:translate-x-1 transition-transform" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5 pb-2 border-b border-white/10">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <div className="flex gap-3">
                  <MapPin size={16} className="text-orange shrink-0 mt-0.5" />
                  <span className="text-white/60 text-sm leading-relaxed">
                    P.O. Box: 778207, 27/A14, Plot-27A14,<br />
                    Mussafah South ICAD III,<br />
                    Industrial Area, Abu Dhabi, UAE
                  </span>
                </div>
              </li>
              <li>
                <a href="tel:+971509552440" className="flex items-center gap-3 text-white/60 text-sm hover:text-orange transition-colors">
                  <Phone size={16} className="text-orange shrink-0" />
                  +971 50 955 2440
                </a>
              </li>
              <li>
                <a href="mailto:abhishek@unicornuae.com" className="flex items-center gap-3 text-white/60 text-sm hover:text-orange transition-colors break-all">
                  <Mail size={16} className="text-orange shrink-0" />
                  abhishek@unicornuae.com
                </a>
              </li>
              <li>
                <a href="mailto:sales@unicornuae.com" className="flex items-center gap-3 text-white/60 text-sm hover:text-orange transition-colors break-all">
                  <Mail size={16} className="text-orange shrink-0" />
                  sales@unicornuae.com
                </a>
              </li>
              <li>
                <a href="https://www.unicornuae.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/60 text-sm hover:text-orange transition-colors">
                  <Globe size={16} className="text-orange shrink-0" />
                  www.unicornuae.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs text-center sm:text-left">
            © {year} Unicorn Oilfield Equipment Sales & Services LLC. All Rights Reserved.
          </p>
          <p className="text-white/40 text-xs">Abu Dhabi, United Arab Emirates</p>
        </div>
      </div>
    </footer>
  )
}

