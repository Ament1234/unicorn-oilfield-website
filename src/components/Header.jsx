import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  {
    label: 'Services',
    path: '/services',
    dropdown: [
      { label: 'Bolt Torquing', path: '/services#bolt-torquing' },
      { label: 'Bolt Tensioning', path: '/services#bolt-tensioning' },
      { label: 'Pneumatic Cold Cutting Services', path: '/services#cold-cutting' },
      { label: 'Flange Facing and Flange Face Serration', path: '/services#flange-facing' },
      { label: 'Hydrotest Services', path: '/services#hydrotest' },
      { label: 'Flange Management', path: '/services#flange-management' },
    ],
  },
  { label: 'Industries', path: '/industries' },
  { label: 'Careers', path: '/careers' },
  { label: 'Contact Us', path: '/contact' },
]

export default function Header() {
  const [scrolled,     setScrolled]     = useState(false)
  const [mobileOpen,   setMobileOpen]   = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  /* scroll detection */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* close menu on route change */
  useEffect(() => {
    setMobileOpen(false)
    setDropdownOpen(false)
  }, [location])

  /* lock body scroll when mobile nav is open */
  useEffect(() => {
    document.body.classList.toggle('nav-open', mobileOpen)
    return () => document.body.classList.remove('nav-open')
  }, [mobileOpen])

  const headerBg = scrolled
    ? 'bg-navy shadow-xl'
    : isHome
    ? 'bg-transparent'
    : 'bg-navy'

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center group shrink-0 py-1">
            <img
              src="/logo-white.webp"
              alt="Unicorn Oilfield Equipment Sales & Services"
              width={480}
              height={160}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-10 sm:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            />
          </Link>

          {/* ── Desktop Nav ── */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.dropdown ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `flex items-center gap-1 px-3 xl:px-4 py-2 text-sm font-medium rounded transition-colors duration-200 ${
                        isActive ? 'text-orange' : 'text-white/90 hover:text-orange'
                      }`
                    }
                  >
                    {link.label}
                    <ChevronDown size={13} className={`transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                  </NavLink>
                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-1 w-60 bg-white rounded-lg shadow-2xl border border-gray-100 overflow-hidden z-50"
                      >
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.label}
                            to={item.path}
                            className="flex items-center gap-2 px-4 py-3 text-sm text-dark hover:bg-gray-light hover:text-orange transition-colors border-b border-gray-100 last:border-0 font-medium"
                          >
                            <ArrowRight size={12} className="text-orange shrink-0" />
                            {item.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <NavLink
                  key={link.label}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-3 xl:px-4 py-2 text-sm font-medium rounded transition-colors duration-200 ${
                      isActive ? 'text-orange' : 'text-white/90 hover:text-orange'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              )
            )}
            <Link to="/contact" className="ml-3 btn-primary text-xs py-2.5 px-4 xl:px-5">
              Request a Quote
            </Link>
          </nav>

          {/* ── Hamburger ── */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white p-2 rounded hover:bg-white/10 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* ── Mobile Nav Drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden bg-navy-dark border-t border-white/10 max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) =>
                link.dropdown ? (
                  <div key={link.label}>
                    <NavLink
                      to={link.path}
                      className="block px-3 py-3 text-white/90 font-semibold text-base hover:text-orange"
                    >
                      {link.label}
                    </NavLink>
                    <div className="pl-4 border-l-2 border-orange/30 ml-3 space-y-0.5">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.label}
                          to={item.path}
                          className="block px-3 py-2 text-white/70 text-sm hover:text-orange transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <NavLink
                    key={link.label}
                    to={link.path}
                    className={({ isActive }) =>
                      `block px-3 py-3 text-base font-medium rounded transition-colors ${
                        isActive ? 'text-orange bg-white/5' : 'text-white/90 hover:text-orange hover:bg-white/5'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                )
              )}
              <div className="pt-3 pb-2">
                <Link to="/contact" className="btn-primary w-full text-sm py-3">
                  Request a Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
