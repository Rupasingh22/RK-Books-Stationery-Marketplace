import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNotification } from '../../context/NotificationContext';
import { CheckCircle2, Info, AlertTriangle, X, Sparkles } from 'lucide-react';

export const ToastNotification: React.FC = () => {
  const { toasts, removeToast } = useNotification();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none max-w-sm w-full px-4 sm:px-0">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className={`pointer-events-auto flex items-start gap-3 p-4 rounded shadow-book-hover border backdrop-blur-md ${
              toast.type === 'success'
                ? 'bg-forest/95 text-paper border-brass/30'
                : toast.type === 'brass'
                ? 'bg-ink/95 text-paper border-brass/40'
                : toast.type === 'alert'
                ? 'bg-terracotta/95 text-paper border-terracotta-dark'
                : 'bg-paper text-ink border-warm-parchment'
            }`}
          >
            <div className="mt-0.5 flex-shrink-0">
              {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-brass" />}
              {toast.type === 'brass' && <Sparkles className="w-5 h-5 text-brass-light" />}
              {toast.type === 'alert' && <AlertTriangle className="w-5 h-5 text-white" />}
              {toast.type === 'info' && <Info className="w-5 h-5 text-ink-muted" />}
            </div>
            <div className="flex-1 min-w-0">
              <h5 className="font-serif text-sm font-semibold tracking-wide">{toast.title}</h5>
              {toast.message && (
                <p className="text-xs mt-0.5 opacity-90 line-clamp-2">{toast.message}</p>
              )}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-current opacity-60 hover:opacity-100 transition-opacity p-0.5"
              aria-label="Dismiss"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
