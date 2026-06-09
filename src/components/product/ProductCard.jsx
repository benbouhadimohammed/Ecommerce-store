import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatPrice } from '../../utils/formatPrice';
import Badge from '../ui/Badge';

/**
 * Carte produit unitaire avec animations de survol
 * 
 * @param {object} produit - L'objet produit de mockData
 */
export function ProductCard({ produit }) {
  const { ajouterAuPanier } = useCart();
  const { basculerFavori, estFavori } = useWishlist();
  const [estSurvole, setEstSurvole] = useState(false);
  const [boutonClique, setBoutonClique] = useState(false);

  const favori = estFavori(produit.id);

  // Prix affiché en fonction des soldes
  const aDesSoldes = produit.enSolde && produit.prixSolde;
  const prixAffiche = aDesSoldes ? produit.prixSolde : produit.prix;

  // Gérer l'ajout rapide au panier
  const gererAjoutPanier = (e) => {
    e.preventDefault(); // Éviter la navigation vers la fiche produit
    
    // Par défaut, on ajoute la première taille et couleur disponibles
    const tailleDefaut = produit.tailles[0];
    const couleurDefaut = produit.couleurs[0];
    
    const succes = ajouterAuPanier(produit, 1, tailleDefaut, couleurDefaut);
    
    if (succes) {
      setBoutonClique(true);
      setTimeout(() => {
        setBoutonClique(false);
      }, 1500);
    }
  };

  const gererFavoris = (e) => {
    e.preventDefault();
    basculerFavori(produit);
  };

  return (
    <motion.div
      className="group relative flex flex-col w-full bg-dark-surface border border-dark-border overflow-hidden"
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -6, scale: 1.025 }}
      transition={{ duration: 0.3 }}
      onMouseEnter={() => setEstSurvole(true)}
      onMouseLeave={() => setEstSurvole(false)}
    >
      {/* Container Images */}
      <Link to={`/produit/${produit.id}`} className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-900 block">
        {/* Badges en haut à gauche */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 pointer-events-none">
          {produit.nouveau && <Badge variant="primary">NEW</Badge>}
          {aDesSoldes && (
            <Badge variant="danger">
              -{Math.round(((produit.prix - produit.prixSolde) / produit.prix) * 100)}%
            </Badge>
          )}
          {produit.stock === 0 && <Badge variant="secondary">Rupture</Badge>}
        </div>

        {/* Bouton Favoris */}
        <button
          onClick={gererFavoris}
          className="absolute top-3 right-3 z-10 flex items-center justify-center w-8 h-8 rounded-full bg-dark/70 backdrop-blur-sm border border-dark-border text-white hover:text-primary transition-colors duration-200"
          aria-label="Ajouter aux favoris"
        >
          <Heart
            size={16}
            className={`transition-all ${favori ? 'fill-primary text-primary scale-110' : 'text-white'}`}
          />
        </button>

        {/* Image Principale */}
        <img
          src={produit.imagePrincipale}
          alt={produit.nom}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${
            estSurvole && produit.imageSecondaire ? 'opacity-0' : 'opacity-100'
          }`}
          loading="lazy"
        />

        {/* Image Secondaire (au survol) */}
        {produit.imageSecondaire && (
          <img
            src={produit.imageSecondaire}
            alt={`${produit.nom} vue 2`}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${
              estSurvole ? 'opacity-100' : 'opacity-0'
            }`}
            loading="lazy"
          />
        )}

        {/* Overlay d'action rapide au survol sur desktop */}
        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 max-md:hidden">
          <motion.button
            onClick={gererAjoutPanier}
            disabled={produit.stock === 0}
            className={`flex items-center justify-center gap-2 w-[85%] py-2.5 font-display font-medium text-xs uppercase tracking-wider ${
              boutonClique 
                ? 'bg-accent-success text-white' 
                : 'bg-white text-dark hover:bg-primary hover:text-dark'
            } transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed`}
            whileTap={{ scale: 0.95 }}
          >
            {boutonClique ? (
              <>
                <Check size={14} className="animate-bounce" />
                Ajouté
              </>
            ) : (
              <>
                <ShoppingBag size={14} />
                Ajout rapide
              </>
            )}
          </motion.button>
        </div>
      </Link>

      {/* Détails Produit */}
      <div className="flex flex-col flex-grow p-4">
        {/* Catégorie */}
        <span className="text-[10px] text-gray-500 uppercase tracking-widest mb-1.5 block">
          {produit.categorie}
        </span>

        {/* Nom */}
        <Link to={`/produit/${produit.id}`} className="hover:text-primary transition-colors duration-150">
          <h3 className="font-display font-semibold text-sm leading-snug line-clamp-1 mb-2 tracking-normal normal-case text-white">
            {produit.nom}
          </h3>
        </Link>

        {/* Prix */}
        <div className="flex items-baseline gap-2 mt-auto">
          <span className="text-sm font-sans font-semibold text-primary">
            {formatPrice(prixAffiche)}
          </span>
          {aDesSoldes && (
            <span className="text-xs font-sans font-light text-gray-500 line-through">
              {formatPrice(produit.prix)}
            </span>
          )}
        </div>

        {/* Bouton Ajouter au panier visible sur mobile uniquement */}
        <div className="mt-3 md:hidden">
          <button
            onClick={gererAjoutPanier}
            disabled={produit.stock === 0}
            className={`flex items-center justify-center gap-2 w-full py-2 font-display font-medium text-xs uppercase tracking-wider ${
              boutonClique 
                ? 'bg-accent-success text-white' 
                : 'bg-dark-surfaceLight border border-dark-border text-white hover:border-primary'
            } transition-colors duration-300 rounded-sm disabled:opacity-50`}
          >
            {boutonClique ? <Check size={12} /> : <ShoppingBag size={12} />}
            {boutonClique ? 'Ajouté' : 'Ajouter'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default ProductCard;
