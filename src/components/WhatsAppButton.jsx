import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

const WHATSAPP_NUMBER = '971586181963'
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hello Unicorn Oilfield, I would like to send an enquiry regarding your services.'
)}`

function WhatsAppIcon({ size = 26 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.004 3C8.834 3 3 8.834 3 16.004c0 2.523.723 4.985 2.092 7.116L3.73 28.27l5.29-1.387A12.95 12.95 0 0 0 16.004 29C23.174 29 29 23.174 29 16.004S23.174 3 16.004 3zm7.584 18.42c-.318.898-1.86 1.718-2.576 1.82-.68.097-1.54.138-2.487-.163-.574-.183-1.31-.426-2.256-.834-3.968-1.713-6.56-5.71-6.76-5.975-.198-.266-1.615-2.148-1.615-4.097 0-1.95 1.022-2.908 1.384-3.304.363-.396.79-.495 1.054-.495.264 0 .528.003.759.014.244.012.571-.093.893.681.33.792 1.121 2.735 1.22 2.933.098.198.164.429.033.694-.132.264-.198.429-.396.66-.198.23-.416.515-.594.692-.198.198-.404.413-.173.81.23.396 1.025 1.692 2.201 2.741 1.512 1.348 2.787 1.766 3.184 1.964.396.198.627.165.858-.099.23-.264.99-1.155 1.254-1.551.264-.396.528-.33.89-.198.363.132 2.31 1.09 2.706 1.288.396.198.66.297.759.462.099.165.099.957-.22 1.855z" />
    </svg>
  )
}

export { WhatsAppIcon, WHATSAPP_URL }

export default function WhatsAppButton() {
  const [showPopup, setShowPopup] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!dismissed) setShowPopup(true)
    }, 5000)
    return () => clearTimeout(timer)
  }, [dismissed])

  const handleDismiss = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setShowPopup(false)
    setDismissed(true)
  }

  return (
    <div className="fixed bottom-5 left-5 sm:bottom-7 sm:left-7 z-50 flex items-end gap-3">
      {/* Floating WhatsApp Icon */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (+971 58 618 1963)"
        className="relative w-13 h-13 sm:w-14 sm:h-14 bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-full flex items-center justify-center shadow-2xl transition-transform duration-300 hover:scale-105 shrink-0 p-3"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping pointer-events-none" />
        <WhatsAppIcon size={28} />
      </a>

      {/* 5-second Enquiry Popup */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0, x: -16, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -16, scale: 0.95 }}
            transition={{ duration: 0.35 }}
            className="relative bg-white border border-gray-200 rounded-xl shadow-2xl p-3.5 pr-8 max-w-[230px] sm:max-w-[260px]"
          >
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Close WhatsApp enquiry popup"
              className="absolute top-2 right-2 text-gray-400 hover:text-navy p-0.5 rounded transition-colors"
            >
              <X size={14} />
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="flex items-center gap-1.5 mb-1">
                <span className="w-2 h-2 bg-[#25D366] rounded-full" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-navy">
                  Quick Enquiry
                </span>
              </div>
              <p className="text-gray-text text-xs leading-snug mb-1.5">
                Need assistance? Send us an enquiry directly on WhatsApp.
              </p>
              <span className="text-[#1ebe5d] group-hover:underline text-xs font-bold">
                Chat Now (+971 58 618 1963) →
              </span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
