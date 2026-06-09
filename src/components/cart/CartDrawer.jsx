import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import CartItem from './CartItem';
import { formatPrice } from '../../utils/formatPrice';

/**
 * Tiroir latéral (drawer) du panier qui s'ouvre par la droite
 */
export function CartDrawer() {
  const { panier, panierOuvert, setPanierOuvert, obtenirRecapitulatif } = useCart();
  const { sousTotal, nombreArticles } = obtenirRecapitulatif();

  // Empêcher le scroll du body quand le panier est ouvert
  useEffect(() => {
    if (panierOuvert) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [panierOuvert]);

  return (
    <AnimatePresence>
      {panierOuvert && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop sombre */}
          <motion.div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPanierOuvert(false)}
          />

          {/* Tiroir */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              className="w-screen max-w-md bg-dark-surface border-l border-dark-border flex flex-col h-full shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              {/* Header */}
              <div className="px-6 py-5 border-b border-dark-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag size={20} className="text-primary" />
                  <h3 className="text-md font-display font-bold uppercase tracking-wider text-white">
                    Mon Panier ({nombreArticles})
                  </h3>
                </div>
                <button
                  onClick={() => setPanierOuvert(false)}
                  className="text-gray-400 hover:text-white transition-colors duration-150 p-1"
                  aria-label="Fermer"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Contenu - Liste des articles */}
              <div className="flex-1 overflow-y-auto px-6 py-2 no-scrollbar">
                {panier.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-dark flex items-center justify-center border border-dark-border mb-4 text-gray-500">
                      <ShoppingBag size={24} />
                    </div>
                    <h4 className="font-display font-semibold text-sm text-white uppercase mb-2">
                      Votre panier est vide
                    </h4>
                    <p className="text-xs text-gray-500 font-light max-w-[240px] leading-relaxed mb-6">
                      Explorez notre catalogue et trouvez les meilleures pièces streetwear.
                    </p>
                    <Link
                      to="/catalogue"
                      onClick={() => setPanierOuvert(false)}
                      className="px-6 py-2.5 bg-primary text-dark font-display font-medium text-xs uppercase tracking-wider hover:bg-primary-light transition-colors rounded-sm"
                    >
                      Découvrir la collection
                    </Link>
                  </div>
                ) : (
                  <div className="divide-y divide-dark-border/50">
                    {panier.map((item) => (
                      <CartItem key={item.idCle} item={item} compact={true} />
                    ))}
                  </div>
                )}
              </div>

              {/* Footer - Total et CTAs */}
              {panier.length > 0 && (
                <div className="px-6 py-6 border-t border-dark-border bg-dark-surfaceLight">
                  <div className="flex justify-between items-baseline mb-4">
                    <span className="text-xs font-display font-bold text-gray-400 uppercase tracking-wider">
                      Sous-total
                    </span>
                    <span className="text-xl font-sans font-semibold text-primary">
                      {formatPrice(sousTotal)}
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-500 font-light mb-6">
                    Frais de livraison calculés à l'étape suivante. Livraison gratuite à partir de 8 000 DA.
                  </p>

                  <div className="flex flex-col gap-3">
                    <Link
                      to="/panier"
                      onClick={() => setPanierOuvert(false)}
                      className="flex items-center justify-center gap-2 w-full py-3 border border-dark-border hover:border-primary text-white font-display font-medium text-xs uppercase tracking-wider transition-colors bg-dark"
                    >
                      Voir le panier complet
                    </Link>
                    <Link
                      to="/checkout"
                      onClick={() => setPanierOuvert(false)}
                      className="flex items-center justify-center gap-2 w-full py-3 bg-primary hover:bg-primary-light text-dark font-display font-bold text-xs uppercase tracking-wider transition-all"
                    >
                      Passer la commande
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default CartDrawer;
