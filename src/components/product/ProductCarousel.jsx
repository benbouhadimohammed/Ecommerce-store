import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';

/**
 * Carousel horizontal de produits défilable
 * 
 * @param {Array} produits - Liste de produits à afficher dans le carousel
 */
export function ProductCarousel({ produits = [] }) {
  const conteneurRef = useRef(null);

  const scroller = (direction) => {
    const conteneur = conteneurRef.current;
    if (conteneur) {
      const largeurCarte = conteneur.firstChild ? conteneur.firstChild.offsetWidth : 300;
      const ecart = 24; // correspond à gap-6 (24px)
      const distanceDefilement = (largeurCarte + ecart) * 2; // défiler de 2 produits à la fois

      if (direction === 'gauche') {
        conteneur.scrollBy({ left: -distanceDefilement, behavior: 'smooth' });
      } else {
        conteneur.scrollBy({ left: distanceDefilement, behavior: 'smooth' });
      }
    }
  };

  if (produits.length === 0) return null;

  return (
    <div className="relative group/carousel w-full">
      {/* Boutons de navigation (visibles sur desktop) */}
      <button
        onClick={() => scroller('gauche')}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-dark/80 backdrop-blur-sm border border-dark-border text-white hover:text-primary transition-all duration-200 opacity-0 group-hover/carousel:opacity-100 max-md:hidden shadow-lg shadow-black/30"
        aria-label="Défiler à gauche"
      >
        <ChevronLeft size={20} />
      </button>

      <button
        onClick={() => scroller('droite')}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-dark/80 backdrop-blur-sm border border-dark-border text-white hover:text-primary transition-all duration-200 opacity-0 group-hover/carousel:opacity-100 max-md:hidden shadow-lg shadow-black/30"
        aria-label="Défiler à droite"
      >
        <ChevronRight size={20} />
      </button>

      {/* Conteneur de défilement horizontal */}
      <div
        ref={conteneurRef}
        className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar scroll-smooth pb-4 px-1 snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {produits.map((produit) => (
          <div
            key={produit.id}
            className="flex-shrink-0 w-[70vw] sm:w-[35vw] lg:w-[22vw] snap-start"
          >
            <ProductCard produit={produit} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductCarousel;
