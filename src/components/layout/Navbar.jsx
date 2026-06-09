import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, User, Heart, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useScrollNavbar } from '../../hooks/useScrollNavbar';
import SearchOverlay from './SearchOverlay';

/**
 * Navbar globale responsive avec méga-menu et gestion du scroll
 */
export function Navbar() {
  const { setPanierOuvert, obtenirRecapitulatif } = useCart();
  const { favoris } = useWishlist();
  const navigationFiltree = useScrollNavbar(50);
  const [rechercheOuverte, setRechercheOuverte] = useState(false);
  const [menuMobileOuvert, setMenuMobileOuvert] = useState(false);
  const navigate = useNavigate();

  const { nombreArticles } = obtenirRecapitulatif();

  // Mega-menu hover content
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);

  const categoriesMegaMenu = {
    homme: [
      { titre: 'Hauts', items: ['Hoodies', 'Sweatshirts', 'T-Shirts Heavyweight', 'Vestes & Blousons'] },
      { titre: 'Bas', items: ['Pantalons Cargo', 'Jogger Pants', 'Shorts Mesh'] },
      { titre: 'Collections', items: ['Nouveautés', 'Meilleures Ventes', 'Collection Makam', 'Soldes Éte'] }
    ],
    femme: [
      { titre: 'Hauts', items: ['Crop Hoodies', 'Oversized Tees', 'Ensembles Loungewear'] },
      { titre: 'Bas', items: ['Cargo Pants', 'Jogger Pants', 'Bikers'] },
      { titre: 'Collections', items: ['Nouveautés', 'Basiques Unis', 'Style Saharien'] }
    ],
  };

  const gererClicCompte = () => {
    const user = localStorage.getItem('user');
    if (user) {
      navigate('/compte');
    } else {
      navigate('/connexion');
    }
  };

  return (
    <>
      <header
        className={`fixed backdrop-blur-3xl bg-transparent top-0 left-0 w-full z-40 transition-all duration-300 ${
          navigationFiltree
            ? 'bg-dark/95 backdrop-blur-md border-b border-dark-border py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Menu Hamburger (Mobile) */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setMenuMobileOuvert(true)}
              className="text-white hover:text-primary transition-colors p-2"
              aria-label="Ouvrir le menu"
            >
              <Menu size={22} />
            </button>
          </div>

          {/* Logo (Gauche) */}
          <Link
            to="/"
            className="flex items-center gap-1.5 focus:outline-none"
          >
            <span className="font-display font-extrabold text-lg sm:text-xl md:text-2xl uppercase tracking-widest text-white">
              DZAIR<span className="text-primary">WEAR</span>
            </span>
          </Link>

          {/* Navigation Menu (Centre - Desktop) */}
          <nav className="hidden lg:flex items-center gap-8 font-display font-bold text-xs uppercase tracking-wider text-white">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `hover:text-primary transition-colors ${isActive ? 'text-primary' : ''}`
              }
            >
              Accueil
            </NavLink>

            {/* Menu Homme (Hover Mega Menu) */}
            <div
              className="relative py-2"
              onMouseEnter={() => setActiveMegaMenu('homme')}
              onMouseLeave={() => setActiveMegaMenu(null)}
            >
              <Link
                to="/catalogue?categorie=homme"
                className="hover:text-primary transition-colors flex items-center gap-1"
              >
                Homme
              </Link>

              {/* Mega Menu Dropdown */}
              <AnimatePresence>
                {activeMegaMenu === 'homme' && (
                  <motion.div
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[600px] z-50 pointer-events-auto"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="bg-dark-surface border border-dark-border p-6 shadow-2xl grid grid-cols-3 gap-6 rounded-sm">
                      {categoriesMegaMenu.homme.map((col, idx) => (
                        <div key={idx}>
                          <h4 className="text-[11px] font-display font-extrabold text-primary uppercase tracking-widest mb-3 border-b border-dark-border pb-1">
                            {col.titre}
                          </h4>
                          <ul className="space-y-2 text-[11px] font-sans font-light text-gray-400">
                            {col.items.map((item, itemIdx) => (
                              <li key={itemIdx}>
                                <Link
                                  to={`/catalogue?categorie=homme&recherche=${item}`}
                                  className="hover:text-white transition-colors"
                                >
                                  {item}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Menu Femme (Hover Mega Menu) */}
            <div
              className="relative py-2"
              onMouseEnter={() => setActiveMegaMenu('femme')}
              onMouseLeave={() => setActiveMegaMenu(null)}
            >
              <Link
                to="/catalogue?categorie=femme"
                className="hover:text-primary transition-colors flex items-center gap-1"
              >
                Femme
              </Link>

              <AnimatePresence>
                {activeMegaMenu === 'femme' && (
                  <motion.div
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[600px] z-50 pointer-events-auto"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="bg-dark-surface border border-dark-border p-6 shadow-2xl grid grid-cols-3 gap-6 rounded-sm">
                      {categoriesMegaMenu.femme.map((col, idx) => (
                        <div key={idx}>
                          <h4 className="text-[11px] font-display font-extrabold text-primary uppercase tracking-widest mb-3 border-b border-dark-border pb-1">
                            {col.titre}
                          </h4>
                          <ul className="space-y-2 text-[11px] font-sans font-light text-gray-400">
                            {col.items.map((item, itemIdx) => (
                              <li key={itemIdx}>
                                <Link
                                  to={`/catalogue?categorie=femme&recherche=${item}`}
                                  className="hover:text-white transition-colors"
                                >
                                  {item}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink
              to="/catalogue?categorie=enfant"
              className={({ isActive }) =>
                `hover:text-primary transition-colors ${isActive ? 'text-primary' : ''}`
              }
            >
              Enfant
            </NavLink>

            <NavLink
              to="/catalogue?categorie=accessoires"
              className={({ isActive }) =>
                `hover:text-primary transition-colors ${isActive ? 'text-primary' : ''}`
              }
            >
              Accessoires
            </NavLink>

            <NavLink
              to="/catalogue"
              className={({ isActive }) =>
                `hover:text-primary transition-colors ${isActive ? 'text-primary' : ''}`
              }
            >
              Catalogue
            </NavLink>
          </nav>

          {/* Icônes d'action (Droite) */}
          <div className="flex items-center gap-1 sm:gap-3 text-white">
            {/* Recherche */}
            <button
              onClick={() => setRechercheOuverte(true)}
              className="hover:text-primary transition-colors p-2"
              aria-label="Recherche"
            >
              <Search size={20} />
            </button>

            {/* Compte */}
            
            {/* Wishlist */}
            <Link
              to="/compte?onglet=wishlist"
              className="hover:text-primary transition-colors p-2 relative"
              aria-label="Favoris"
            >
              <Heart size={20} />
              {favoris.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-primary rounded-full" />
              )}
            </Link>

            {/* Panier */}
            <button
              onClick={() => setPanierOuvert(true)}
              className="hover:text-primary transition-colors p-2 relative flex items-center"
              aria-label="Panier"
            >
              <ShoppingBag size={20} />
              <AnimatePresence>
                {nombreArticles > 0 && (
                  <motion.span
                    key={nombreArticles}
                    className="absolute -top-1 -right-1 flex h-4 min-w-[16px] px-1 items-center justify-center rounded-full bg-primary text-[9px] font-sans font-extrabold text-dark"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                  >
                    {nombreArticles}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Overlay de Recherche */}
      <SearchOverlay
        ouvert={rechercheOuverte}
        fermer={() => setRechercheOuverte(false)}
      />

      {/* Menu Mobile Drawer (Gauche) */}
      <AnimatePresence>
        {menuMobileOuvert && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuMobileOuvert(false)}
            />

            {/* Tiroir Gauche */}
            <motion.div
              className="relative w-full max-w-xs bg-dark-surface border-r border-dark-border flex flex-col h-full z-10"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              {/* Header */}
              <div className="px-6 py-5 border-b border-dark-border flex items-center justify-between">
                <span className="font-display font-extrabold text-base uppercase tracking-widest text-white">
                  DZAIR<span className="text-primary">WEAR</span>
                </span>
                <button
                  onClick={() => setMenuMobileOuvert(false)}
                  className="text-gray-400 hover:text-white p-1"
                  aria-label="Fermer le menu"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex-grow px-6 py-8 flex flex-col gap-6 font-display font-bold text-sm uppercase tracking-wider text-white">
                <Link
                  to="/"
                  onClick={() => setMenuMobileOuvert(false)}
                  className="hover:text-primary transition-colors py-1 border-b border-dark-border/20"
                >
                  Accueil
                </Link>
                <Link
                  to="/catalogue?categorie=homme"
                  onClick={() => setMenuMobileOuvert(false)}
                  className="hover:text-primary transition-colors py-1 border-b border-dark-border/20"
                >
                  Homme
                </Link>
                <Link
                  to="/catalogue?categorie=femme"
                  onClick={() => setMenuMobileOuvert(false)}
                  className="hover:text-primary transition-colors py-1 border-b border-dark-border/20"
                >
                  Femme
                </Link>
                <Link
                  to="/catalogue?categorie=enfant"
                  onClick={() => setMenuMobileOuvert(false)}
                  className="hover:text-primary transition-colors py-1 border-b border-dark-border/20"
                >
                  Enfant
                </Link>
                <Link
                  to="/catalogue?categorie=accessoires"
                  onClick={() => setMenuMobileOuvert(false)}
                  className="hover:text-primary transition-colors py-1 border-b border-dark-border/20"
                >
                  Accessoires
                </Link>
                <Link
                  to="/catalogue"
                  onClick={() => setMenuMobileOuvert(false)}
                  className="hover:text-primary transition-colors py-1 border-b border-dark-border/20"
                >
                  Catalogue complet
                </Link>
              </nav>

              {/* Footer info in menu */}
              <div className="p-6 border-t border-dark-border text-center text-xs text-gray-500 font-sans font-light">
                <p>Besoin d'aide ?</p>
                <p className="mt-1 text-white font-medium">support@dzairwear.dz</p>
                <p className="mt-1">0550 12 34 56</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
