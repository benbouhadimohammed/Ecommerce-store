import React from 'react';
import ProductCard from './ProductCard';
import Skeleton from '../ui/Skeleton';

/**
 * Grille de produits responsive avec support Skeleton loader
 * 
 * @param {Array} produits - Liste de produits à afficher
 * @param {boolean} chargeant - Affiche des skeletons si vrai
 * @param {number} limiteSkeletons - Nombre de squelettes à afficher (par défaut 8)
 */
export function ProductGrid({
  produits = [],
  chargeant = false,
  limiteSkeletons = 8,
  className = ''
}) {
  if (chargeant) {
    return (
      <div className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 ${className}`}>
        {Array.from({ length: limiteSkeletons }).map((_, index) => (
          <div key={index} className="flex flex-col w-full bg-dark-surface border border-dark-border p-0 rounded-sm">
            <Skeleton variant="rect" className="aspect-[3/4] w-full" />
            <div className="p-4 space-y-2">
              <Skeleton variant="text" width="w-1/3" height="h-3" />
              <Skeleton variant="text" width="w-3/4" height="h-4" />
              <Skeleton variant="text" width="w-1/2" height="h-4" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (produits.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <p className="text-gray-400 font-light text-base mb-2">Aucun produit trouvé.</p>
        <p className="text-gray-600 text-xs">Essayez de modifier vos critères de filtrage ou réinitialisez les filtres.</p>
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 ${className}`}>
      {produits.map((produit) => (
        <ProductCard key={produit.id} produit={produit} />
      ))}
    </div>
  );
}

export default ProductGrid;
