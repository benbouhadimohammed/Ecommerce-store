import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * Composant Modal générique avec animations Framer Motion
 * 
 * @param {boolean} isOpen - État d'ouverture de la modal
 * @param {function} onClose - Fonction de fermeture de la modal
 * @param {string} title - Titre affiché dans le header de la modal
 * @param {React.ReactNode} children - Le contenu de la modal
 */
export function Modal({
  isOpen,
  onClose,
  title,
  children,
  className = '',
}) {
  // Désactiver le défilement de la page lorsque la modal est ouverte
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop avec animation fade */}
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal Container avec animation scale-up */}
          <motion.div
            className={`relative w-full max-w-lg overflow-hidden rounded-sm bg-dark-surface border border-dark-border p-6 shadow-2xl z-10 ${className}`}
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.4 }}
          >
            {/* Header de la modal */}
            <div className="flex items-center justify-between border-b border-dark-border pb-4 mb-4">
              <h3 className="text-lg font-display font-bold text-white uppercase tracking-wider">
                {title}
              </h3>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors duration-150 p-1"
                aria-label="Fermer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Contenu */}
            <div className="max-h-[70vh] overflow-y-auto pr-1">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default Modal;
