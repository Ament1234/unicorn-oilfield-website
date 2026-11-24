import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Globe, ArrowRight, Linkedin, Facebook, Instagram } from 'lucide-react'

const quickLinks = [
  { label: 'Home',        path: '/' },
  { label: 'About Us',   path: '/about' },
  { label: 'Services',   path: '/services' },
  { label: 'Industries', path: '/industries' },
  { label: 'Our Clients',path: '/clients' },
  { label: 'Contact Us', path: '/contact' },
]

const serviceLinks = [
  { label: 'Torquing & Tensioning', path: '/services#bolt-torquing-tensioning' },
  { label: 'Bolt Torquing', path: '/services#bolt-torquing' },
  { label: 'Bolt Tensioning', path: '/services#bolt-tensioning' },
  { label: 'Pneumatic Cold Cutting', path: '/services#cold-cutting' },
  { label: 'Flange Management', path: '/services#flange-management' },
  { label: 'Hydrotest Services', path: '/services#hydrotest' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-dark text-white">

      {/* ── Top contact bar ── */}
      <div className="bg-navy-industrial/30 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/60 text-xs sm:text-sm text-center sm:text-left">
            Your Trusted Partner for Oilfield Solutions
          </p>
          <div className="flex flex-col xs:flex-row items-center gap-3 sm:gap-4">
            <a href="tel:+971509552440"
              className="flex items-center gap-2 text-orange text-xs sm:text-sm hover:text-orange-light transition-colors">
              <Phone size={13} /> +971 50 955 2440
            </a>
            <a href="mailto:sales@unicornuae.com"
              className="flex items-center gap-2 text-orange text-xs sm:text-sm hover:text-orange-light transition-colors break-all">
              <Mail size={13} /> sales@unicornuae.com
            </a>
          </div>
        </div>
      </div>

      {/* ── Main grid ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">

          {/* Company info */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <img
                src="/logo-white.png"
                alt="Unicorn Oilfield Equipment Sales & Services LLC"
                className="h-10 sm:h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Delivering reliable, safe, and precision-driven industrial solutions for the Oil &amp; Gas, Energy, Petrochemical, and Industrial sectors since 2020.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange transition-colors">
                <Linkedin size={16} />
              </a>
              <a href="#" aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange transition-colors">
                <Facebook size={16} />
              </a>
              <a href="#" aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange transition-colors">
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 pb-2 border-b border-white/10">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.path}
                    className="flex items-center gap-2 text-white/60 text-sm hover:text-orange transition-colors group">
                    <ArrowRight size={11} className="text-orange group-hover:translate-x-1 transition-transform shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 pb-2 border-b border-white/10">Our Services</h4>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.path}
                    className="flex items-center gap-2 text-white/60 text-sm hover:text-orange transition-colors group">
                    <ArrowRight size={11} className="text-orange group-hover:translate-x-1 transition-transform shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 pb-2 border-b border-white/10">Contact Us</h4>
            <ul className="space-y-3">
              <li>
                <div className="flex gap-3">
                  <MapPin size={15} className="text-orange shrink-0 mt-0.5" />
                  <span className="text-white/60 text-xs sm:text-sm leading-relaxed">
                    P.O. Box: 778207, 27/A14,<br />
                    Mussafah South ICAD III,<br />
                    Abu Dhabi, UAE
                  </span>
                </div>
              </li>
              <li>
                <a href="tel:+971509552440"
                  className="flex items-center gap-3 text-white/60 text-sm hover:text-orange transition-colors">
                  <Phone size={14} className="text-orange shrink-0" /> +971 50 955 2440
                </a>
              </li>
              <li>
                <a href="mailto:abhishek@unicornuae.com"
                  className="flex items-start gap-3 text-white/60 text-xs sm:text-sm hover:text-orange transition-colors break-all">
                  <Mail size={14} className="text-orange shrink-0 mt-0.5" /> abhishek@unicornuae.com
                </a>
              </li>
              <li>
                <a href="mailto:sales@unicornuae.com"
                  className="flex items-start gap-3 text-white/60 text-xs sm:text-sm hover:text-orange transition-colors break-all">
                  <Mail size={14} className="text-orange shrink-0 mt-0.5" /> sales@unicornuae.com
                </a>
              </li>
              <li>
                <a href="https://www.unicornuae.com" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/60 text-sm hover:text-orange transition-colors">
                  <Globe size={14} className="text-orange shrink-0" /> www.unicornuae.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white/40 text-xs text-center sm:text-left">
            © {year} Unicorn Oilfield Equipment Sales &amp; Services LLC. All Rights Reserved.
          </p>
          <p className="text-white/40 text-xs">Abu Dhabi, United Arab Emirates</p>
        </div>
      </div>
    </footer>
  )
}
