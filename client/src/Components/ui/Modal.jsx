import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react' // tick icon

export default function Modal({ open, onClose, children, autoCloseMs = 0, type = "default" }) {
  useEffect(() => {
    if (!open || !autoCloseMs) return
    const id = setTimeout(() => onClose?.(), autoCloseMs)
    return () => clearTimeout(id)
  }, [open, autoCloseMs, onClose])

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/40" onClick={onClose} />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="relative z-10 w-full max-w-sm rounded-xl bg-white shadow-xl p-6 text-center"
          >
            {type === "success" && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                className="flex justify-center mb-3"
              >
                <CheckCircle2 size={60} className="text-green-500" />
              </motion.div>
            )}
            {children}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
