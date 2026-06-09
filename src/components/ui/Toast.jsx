import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Info } from 'lucide-react';
import { useCart } from '../../context/CartContext';

/**
 * Toast de notification animé (s'affiche en bas à droite)
 */
export function Toast() {
  const { toast } = useCart();

  return (
    <AnimatePresence>
      {toast.visible && (
        <motion.div
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 bg-dark-surface border border-primary/40 rounded-sm shadow-2xl shadow-primary/5 min-w-[280px]"
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9, transition: { duration: 0.2 } }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        >
          <div className="text-primary flex-shrink-0">
            {toast.message.includes('✓') ? (
              <CheckCircle size={20} className="text-primary" />
            ) : (
              <Info size={20} className="text-gray-400" />
            )}
          </div>
          <p className="text-sm font-sans font-light text-white leading-relaxed">
            {toast.message}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Toast;
