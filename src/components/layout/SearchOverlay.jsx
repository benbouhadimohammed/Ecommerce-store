import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ShoppingBag } from 'lucide-react';
import { PRODUITS } from '../../data/mockData';
import { formatPrice } from '../../utils/formatPrice';

/**
 * Overlay de recherche plein écran avec suggestions en temps réel
 * 
 * @param {boolean} ouvert - Si vrai, affiche l'overlay
 * @param {function} fermer - Callback pour fermer l'overlay
 */
export function SearchOverlay({ ouvert, fermer }) {
  const [recherche, setRecherche] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // Focus sur le champ de saisie lors de l'ouverture
  useEffect(() => {
    if (ouvert) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      setRecherche('');
      setSuggestions([]);
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [ouvert]);

  // Écouter la touche Échap pour fermer
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') fermer();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [fermer]);

  // Mettre à jour les suggestions en temps réel
  useEffect(() => {
    if (recherche.trim().length > 1) {
      const requete = recherche.toLowerCase();
      const resultats = PRODUITS.filter(
        (p) =>
          p.nom.toLowerCase().includes(requete) ||
          p.description.toLowerCase().includes(requete) ||
          p.categorie.toLowerCase().includes(requete)
      ).slice(0, 5); // Limiter à 5 suggestions pour un design épuré
      setSuggestions(resultats);
    } else {
      setSuggestions([]);
    }
  }, [recherche]);

  const gererSoumission = (e) => {
    e.preventDefault();
    if (recherche.trim()) {
      fermer();
      navigate(`/catalogue?recherche=${encodeURIComponent(recherche.trim())}`);
    }
  };

  const gererClicSuggestion = (produitId) => {
    fermer();
    navigate(`/produit/${produitId}`);
  };

  return (
    <AnimatePresence>
      {ouvert && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-start bg-dark/95 backdrop-blur-md pt-[12vh] px-4 sm:px-6">
          {/* Bouton Fermer */}
          <button
            onClick={fermer}
            className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors duration-150 p-2 border border-dark-border hover:border-white rounded-full bg-dark"
            aria-label="Fermer la recherche"
          >
            <X size={24} />
          </button>

          {/* Container Recherche */}
          <motion.div
            className="w-full max-w-2xl"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            {/* Formulaire */}
            <form onSubmit={gererSoumission} className="relative w-full border-b-2 border-dark-border focus-within:border-primary pb-3 flex items-center">
              <Search className="text-gray-500 mr-4" size={24} />
              <input
                ref={inputRef}
                type="text"
                placeholder="RECHERCHER UN MODÈLE, UN HOODIE, UN PANTALON..."
                value={recherche}
                onChange={(e) => setRecherche(e.target.value)}
                className="bg-transparent text-lg sm:text-xl font-display font-light uppercase tracking-wider text-white placeholder-gray-600 focus:outline-none w-full"
              />
              {recherche && (
                <button
                  type="button"
                  onClick={() => setRecherche('')}
                  className="text-gray-500 hover:text-white"
                >
                  <X size={18} />
                </button>
              )}
            </form>

            {/* Suggestions en temps réel */}
            <div className="mt-8">
              {recherche.trim().length > 1 ? (
                <div>
                  <h4 className="text-xs font-display font-bold text-gray-500 uppercase tracking-widest mb-4">
                    Suggestions de produits ({suggestions.length})
                  </h4>

                  {suggestions.length > 0 ? (
                    <div className="space-y-3">
                      {suggestions.map((produit) => (
                        <div
                          key={produit.id}
                          onClick={() => gererClicSuggestion(produit.id)}
                          className="flex items-center gap-4 p-3 bg-dark-surface hover:bg-dark-surfaceLight border border-dark-border hover:border-primary/40 rounded-sm cursor-pointer transition-all duration-200"
                        >
                          <img
                            src={produit.imagePrincipale}
                            alt={produit.nom}
                            className="w-12 h-16 object-cover bg-neutral-900"
                          />
                          <div className="flex-grow">
                            <span className="text-[10px] text-gray-500 uppercase tracking-widest block">{produit.categorie}</span>
                            <span className="font-sans text-sm font-medium text-white">{produit.nom}</span>
                          </div>
                          <span className="font-sans text-sm font-semibold text-primary">
                            {formatPrice(produit.enSolde ? produit.prixSolde : produit.prix)}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm font-sans font-light text-gray-500">
                      Aucun produit ne correspond à votre recherche.
                    </p>
                  )}
                </div>
              ) : (
                /* Suggestions de base / Catégories rapides */
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-xs font-display font-bold text-gray-500 uppercase tracking-widest mb-4">
                      Recherches populaires
                    </h4>
                    <ul className="space-y-2.5 text-sm font-sans text-gray-400 font-light">
                      <li>
                        <button
                          type="button"
                          onClick={() => { setRecherche('Hoodie'); }}
                          className="hover:text-primary transition-colors text-left"
                        >
                          → Hoodies Oversized
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => { setRecherche('Cargo'); }}
                          className="hover:text-primary transition-colors text-left"
                        >
                          → Pantalons Cargo Techwear
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => { setRecherche('Heavyweight'); }}
                          className="hover:text-primary transition-colors text-left"
                        >
                          → T-Shirts Graphiques
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => { setRecherche('Casquette'); }}
                          className="hover:text-primary transition-colors text-left"
                        >
                          → Accessoires Streetwear
                        </button>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-display font-bold text-gray-500 uppercase tracking-widest mb-4">
                      Accès rapide
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {['Homme', 'Femme', 'Enfant', 'Accessoires'].map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => {
                            fermer();
                            navigate(`/catalogue?categorie=${cat.toLowerCase()}`);
                          }}
                          className="px-3 py-1.5 bg-dark-surface hover:bg-primary hover:text-dark border border-dark-border hover:border-primary text-xs font-display font-medium uppercase tracking-wider text-gray-300 transition-all rounded-sm"
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default SearchOverlay;
