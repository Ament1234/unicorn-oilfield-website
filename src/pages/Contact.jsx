import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { Phone, Mail, MapPin, Linkedin, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import { services } from '../data/services'
import { getWebpSrcSet } from '../utils/responsiveImage'

const EMAILJS_SERVICE_ID  = (import.meta.env.VITE_EMAILJS_SERVICE_ID  || '').trim() || 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = (import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '').trim() || 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY  = (import.meta.env.VITE_EMAILJS_PUBLIC_KEY  || '').trim() || 'YOUR_PUBLIC_KEY'

// Initialize EmailJS with the Public Key if available
if (EMAILJS_PUBLIC_KEY && EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
  emailjs.init(EMAILJS_PUBLIC_KEY)
}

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
      <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy/85 to-navy/75" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="inline-block text-orange text-xs font-bold uppercase tracking-[0.2em] mb-3 sm:mb-4">Contact Us</span>
        <h1>Let's Discuss Your Next Project</h1>
        <span className="block w-16 h-1 bg-orange mb-5 sm:mb-6" />
        <p>Contact our team for industrial service enquiries, technical support, and project requirements.</p>
      </div>
    </section>
  )
}

function ContactSection() {
  const formRef = useRef(null)
  const [form, setForm]     = useState({ name:'', company:'', email:'', phone:'', service:'', message:'' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [errorMsg, setErrorMsg] = useState('')

  // Diagnostic to report variable presence in console without revealing actual values
  useEffect(() => {
    const diagnostic = {
      VITE_EMAILJS_SERVICE_ID_PRESENT: Boolean(EMAILJS_SERVICE_ID && EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID'),
      VITE_EMAILJS_TEMPLATE_ID_PRESENT: Boolean(EMAILJS_TEMPLATE_ID && EMAILJS_TEMPLATE_ID !== 'YOUR_TEMPLATE_ID'),
      VITE_EMAILJS_PUBLIC_KEY_PRESENT: Boolean(EMAILJS_PUBLIC_KEY && EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY'),
      MODE: import.meta.env.MODE,
    }
    console.info('[EmailJS Diagnostic]', diagnostic)
  }, [])

  const serviceOptions = services.map((s) => s.title)

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Full name is required'
    if (!form.email.trim())   e.email   = 'Email address is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email address'
    if (!form.message.trim()) e.message = 'Please enter your message'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return }
    setStatus('sending'); setErrorMsg('')
    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name: form.name, company: form.company || 'N/A',
        reply_to: form.email, phone: form.phone || 'N/A',
        service: form.service || 'General Enquiry', message: form.message,
        to_email: 'sales@unicornuae.com',
      }, EMAILJS_PUBLIC_KEY)
      setStatus('success')
      setForm({ name:'', company:'', email:'', phone:'', service:'', message:'' })
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
      setErrorMsg(err?.text || 'Something went wrong. Please try again or call us directly.')
    }
  }

  const inputClass = (field) =>
    `w-full px-3 sm:px-4 py-3 rounded-lg border text-sm text-dark placeholder-gray-text bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-orange/40 focus:border-orange ${
      errors[field] ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-orange/40'
    }`

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Stack on mobile: contact info first, then form */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">

          {/* ── Contact Details ── */}
          <div className="lg:col-span-2 order-1">
            <FadeIn>
              <SectionTitle tag="Reach Us" title="Contact Information" />
              <div className="space-y-5 sm:space-y-6 mt-5 sm:mt-6">
                <div className="flex gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange/10 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin size={20} className="text-orange" />
                  </div>
                  <div>
                    <div className="text-dark font-semibold text-sm mb-1">Location</div>
                    <p className="text-gray-text text-xs sm:text-sm leading-relaxed mb-1">
                      Unicorn Oilfield Equipment Sales &amp; Services LLC<br />
                      Abu Dhabi, United Arab Emirates
                    </p>
                    <a href="https://share.google/G9QPpqtBjwa2xxxRh" target="_blank" rel="noopener noreferrer"
                      className="text-orange text-xs sm:text-sm font-medium hover:underline break-all">
                      View Location on Google Maps
                    </a>
                  </div>
                </div>
                <div className="flex gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange/10 rounded-xl flex items-center justify-center shrink-0">
                    <Phone size={20} className="text-orange" />
                  </div>
                  <div>
                    <div className="text-dark font-semibold text-sm mb-1">Landline</div>
                    <a href="tel:+97126397678" className="text-gray-text text-sm hover:text-orange transition-colors">
                      +971-26397678
                    </a>
                  </div>
                </div>
                <div className="flex gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange/10 rounded-xl flex items-center justify-center shrink-0">
                    <Phone size={20} className="text-orange" />
                  </div>
                  <div>
                    <div className="text-dark font-semibold text-sm mb-1">Phone</div>
                    <a href="tel:+971586181963" className="text-gray-text text-sm hover:text-orange transition-colors">
                      +971 58 618 1963
                    </a>
                  </div>
                </div>
                <div className="flex gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange/10 rounded-xl flex items-center justify-center shrink-0">
                    <Mail size={20} className="text-orange" />
                  </div>
                  <div>
                    <div className="text-dark font-semibold text-sm mb-1">Email</div>
                    <a href="mailto:sales@unicornuae.com" className="block text-gray-text text-xs sm:text-sm hover:text-orange transition-colors break-all">
                      sales@unicornuae.com
                    </a>
                  </div>
                </div>
                <div className="flex gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange/10 rounded-xl flex items-center justify-center shrink-0">
                    <Linkedin size={20} className="text-orange" />
                  </div>
                  <div>
                    <div className="text-dark font-semibold text-sm mb-1">LinkedIn</div>
                    <a href="https://www.linkedin.com/company/unicorn-oilfield-/" target="_blank" rel="noopener noreferrer"
                      className="text-gray-text text-xs sm:text-sm hover:text-orange transition-colors break-all">
                      linkedin.com/company/unicorn-oilfield-
                    </a>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="mt-6 sm:mt-8 rounded-xl overflow-hidden border border-gray-200 shadow-md">
                <div className="bg-gray-light h-44 sm:h-56 flex flex-col items-center justify-center gap-3">
                  <MapPin size={32} className="text-orange" />
                  <div className="text-center">
                    <div className="text-navy font-semibold text-sm">Unicorn Oilfield Equipment Sales &amp; Services LLC</div>
                    <div className="text-gray-text text-xs">Abu Dhabi, UAE</div>
                  </div>
                  <a href="https://share.google/G9QPpqtBjwa2xxxRh"
                    target="_blank" rel="noopener noreferrer" className="btn-primary text-xs py-2 px-4">
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* ── Contact Form ── */}
          <div className="lg:col-span-3 order-2">
            <FadeIn delay={0.1}>
              <div className="bg-gray-light rounded-2xl p-6 sm:p-8 md:p-10 shadow-sm">
                <h3 className="text-navy font-bold text-lg sm:text-xl mb-2 font-display">Send Us an Enquiry</h3>
                <p className="text-gray-text text-xs sm:text-sm mb-6 sm:mb-8">
                  Fill in the form below and we will get back to you promptly. Required fields are marked with *.
                </p>

                {/* SUCCESS */}
                {status === 'success' && (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-10 sm:py-12">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-5">
                      <CheckCircle2 size={36} className="text-green-600" />
                    </div>
                    <h4 className="text-navy font-bold text-xl sm:text-2xl mb-3 font-display">Message Sent!</h4>
                    <p className="text-gray-text text-sm max-w-sm mx-auto leading-relaxed mb-5 sm:mb-6">
                      Your enquiry has been delivered successfully. Our team will get back to you as soon as possible.
                    </p>
                    <button onClick={() => setStatus('idle')} className="text-orange text-sm font-semibold hover:underline">
                      Submit Another Enquiry
                    </button>
                  </motion.div>
                )}

                {/* ERROR */}
                {status === 'error' && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-lg p-3 sm:p-4 mb-5 sm:mb-6">
                    <AlertCircle size={16} className="text-red-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-red-700 text-sm font-semibold">Failed to send message</p>
                      <p className="text-red-600 text-xs mt-1">{errorMsg}</p>
                    </div>
                  </motion.div>
                )}

                {/* FORM */}
                {status !== 'success' && (
                  <form ref={formRef} onSubmit={handleSubmit} className="space-y-4 sm:space-y-5" noValidate>
                    {/* Row 1 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <div>
                        <label className="block text-dark text-xs font-semibold uppercase tracking-wider mb-1.5 sm:mb-2">Full Name *</label>
                        <input type="text" name="name" value={form.name} onChange={handleChange}
                          placeholder="Your full name" className={inputClass('name')} />
                        {errors.name && (
                          <p className="mt-1 text-red-500 text-xs flex items-center gap-1">
                            <AlertCircle size={11} /> {errors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-dark text-xs font-semibold uppercase tracking-wider mb-1.5 sm:mb-2">Company Name</label>
                        <input type="text" name="company" value={form.company} onChange={handleChange}
                          placeholder="Your company" className={inputClass('company')} />
                      </div>
                    </div>
                    {/* Row 2 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <div>
                        <label className="block text-dark text-xs font-semibold uppercase tracking-wider mb-1.5 sm:mb-2">Email Address *</label>
                        <input type="email" name="email" value={form.email} onChange={handleChange}
                          placeholder="your@email.com" className={inputClass('email')} />
                        {errors.email && (
                          <p className="mt-1 text-red-500 text-xs flex items-center gap-1">
                            <AlertCircle size={11} /> {errors.email}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-dark text-xs font-semibold uppercase tracking-wider mb-1.5 sm:mb-2">Phone Number</label>
                        <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                          placeholder="+971 50 000 0000" className={inputClass('phone')} />
                      </div>
                    </div>
                    {/* Service dropdown */}
                    <div>
                      <label className="block text-dark text-xs font-semibold uppercase tracking-wider mb-1.5 sm:mb-2">Service Required</label>
                      <select name="service" value={form.service} onChange={handleChange} className={inputClass('service')}>
                        <option value="">Select a service...</option>
                        {serviceOptions.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    {/* Message */}
                    <div>
                      <label className="block text-dark text-xs font-semibold uppercase tracking-wider mb-1.5 sm:mb-2">Message *</label>
                      <textarea name="message" value={form.message} onChange={handleChange} rows={5}
                        placeholder="Please describe your project, service requirements, or any questions you may have..."
                        className={`${inputClass('message')} resize-none`} />
                      {errors.message && (
                        <p className="mt-1 text-red-500 text-xs flex items-center gap-1">
                          <AlertCircle size={11} /> {errors.message}
                        </p>
                      )}
                    </div>
                    {/* Submit */}
                    <button type="submit" disabled={status === 'sending'}
                      className="btn-primary w-full justify-center text-sm py-3.5 disabled:opacity-60 disabled:cursor-not-allowed">
                      {status === 'sending'
                        ? <><Loader2 size={16} className="animate-spin" /> Sending...</>
                        : <><Send size={16} /> Send Enquiry</>
                      }
                    </button>
                    <p className="text-gray-text text-xs text-center leading-relaxed">
                      Your message will be sent directly to our team at Unicorn Oilfield.
                    </p>
                  </form>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Contact() {
  return (
    <>
      <PageHero />
      <ContactSection />
    </>
  )
}
