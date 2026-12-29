import { AnimatePresence, motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';

interface ToastProps {
  message: string | null;
  type?: 'cart' | 'wishlist';
}

export function Toast({ message, type = 'cart' }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 420, damping: 30 }}
          className="fixed bottom-6 left-1/2 z-[90] -translate-x-1/2 pointer-events-none"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-center gap-2.5 rounded-full bg-forest-900 px-5 py-3 text-sm font-semibold text-mint-50 shadow-elevated ring-1 ring-mint-300/30 whitespace-nowrap">
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full ${
                type === 'wishlist' ? 'bg-tangerine-500' : 'bg-mint-300 text-forest-900'
              }`}
            >
              {type === 'wishlist' ? (
                <Sparkles className="h-3.5 w-3.5 text-white" />
              ) : (
                <Check className="h-3.5 w-3.5 stroke-[3]" />
              )}
            </span>
            <span>{message}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
