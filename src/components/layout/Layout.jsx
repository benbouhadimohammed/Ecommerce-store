import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from '../cart/CartDrawer';
import Toast from '../ui/Toast';

/**
 * Layout principal englobant toute l'application
 * Gère les transitions de page et l'affichage des composants globaux
 */
export function Layout() {
  const location = useLocation();

  // Scroller en haut de la page lors d'un changement de route
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-dark text-white relative">
      {/* Barre de navigation fixe */}
      <Navbar />

      {/* Mini-panier latéral */}
      <CartDrawer />

      {/* Notifications Toast */}
      <Toast />

      {/* Main Content avec transitions fluides */}
      <main className="flex-grow pt-[76px] md:pt-[84px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Pied de page */}
      <Footer />
    </div>
  );
}

export default Layout;
