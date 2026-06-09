import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';

/**
 * Ligne d'article dans le panier / mini-panier
 * 
 * @param {object} item - L'article du panier
 * @param {boolean} compact - Si vrai, réduit l'affichage pour le tiroir latéral
 */
export function CartItem({ item, compact = false }) {
  const { modifierQuantite, retirerDuPanier } = useCart();

  const handleDiminuer = () => {
    modifierQuantite(item.idCle, item.quantite - 1);
  };

  const handleAugmenter = () => {
    modifierQuantite(item.idCle, item.quantite + 1);
  };

  if (compact) {
    return (
      <div className="flex gap-3 py-4 border-b border-dark-border">
        {/* Image */}
        <div className="relative w-16 h-20 flex-shrink-0 bg-neutral-900 overflow-hidden">
          <img
            src={item.image}
            alt={item.nom}
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Détails */}
        <div className="flex-grow flex flex-col justify-between">
          <div>
            <h4 className="font-sans text-xs font-medium text-white line-clamp-1">
              {item.nom}
            </h4>
            <div className="flex items-center gap-2 mt-1 text-[10px] text-gray-400">
              <span>Taille: <strong className="text-white">{item.taille}</strong></span>
              <span className="w-1.5 h-1.5 rounded-full bg-gray-600" />
              <span className="flex items-center gap-1">
                Couleur: 
                <span 
                  className="w-2.5 h-2.5 rounded-full border border-dark-border inline-block" 
                  style={{ backgroundColor: item.couleur.code }}
                  title={item.couleur.nom}
                />
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between mt-2">
            {/* Sélecteur de quantité */}
            <div className="flex items-center border border-dark-border bg-dark">
              <button
                onClick={handleDiminuer}
                className="p-1 text-gray-400 hover:text-white hover:bg-dark-surfaceLight"
                aria-label="Diminuer la quantité"
              >
                <Minus size={12} />
              </button>
              <span className="px-2 text-xs font-sans text-white min-w-[20px] text-center">
                {item.quantite}
              </span>
              <button
                onClick={handleAugmenter}
                className="p-1 text-gray-400 hover:text-white hover:bg-dark-surfaceLight"
                aria-label="Augmenter la quantité"
              >
                <Plus size={12} />
              </button>
            </div>

            {/* Prix & Poubelle */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-sans font-medium text-primary">
                {formatPrice(item.prix * item.quantite)}
              </span>
              <button
                onClick={() => retirerDuPanier(item.idCle)}
                className="text-gray-500 hover:text-accent-error transition-colors p-1"
                aria-label="Supprimer"
              >
                <Trash2 size={12} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Version complète pour la page /panier
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-dark-surface border border-dark-border rounded-sm">
      {/* Image & Détails */}
      <div className="flex gap-4 items-center">
        <div className="w-20 h-24 bg-neutral-900 overflow-hidden flex-shrink-0">
          <img
            src={item.image}
            alt={item.nom}
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div>
          <h4 className="font-display font-medium text-sm text-white uppercase tracking-wider">
            {item.nom}
          </h4>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-gray-400">
            <span>Taille: <strong className="text-white">{item.taille}</strong></span>
            <span className="flex items-center gap-1.5">
              Couleur: 
              <span 
                className="w-3.5 h-3.5 rounded-full border border-dark-border inline-block" 
                style={{ backgroundColor: item.couleur.code }}
              />
              <span className="text-white">{item.couleur.nom}</span>
            </span>
          </div>
          <div className="mt-1.5 text-xs text-primary font-sans font-medium">
            Prix unitaire: {formatPrice(item.prix)}
          </div>
        </div>
      </div>

      {/* Quantité, Sous-total, Actions */}
      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t border-dark-border/40 sm:border-t-0 pt-3 sm:pt-0">
        {/* Quantité */}
        <div className="flex items-center border border-dark-border bg-dark">
          <button
            onClick={handleDiminuer}
            className="p-2 text-gray-400 hover:text-white hover:bg-dark-surface"
            aria-label="Diminuer"
          >
            <Minus size={14} />
          </button>
          <span className="px-3 text-sm font-sans text-white min-w-[28px] text-center">
            {item.quantite}
          </span>
          <button
            onClick={handleAugmenter}
            className="p-2 text-gray-400 hover:text-white hover:bg-dark-surface"
            aria-label="Augmenter"
          >
            <Plus size={14} />
          </button>
        </div>

        {/* Sous-total */}
        <div className="text-right min-w-[100px]">
          <span className="text-xs text-gray-500 block">Sous-total</span>
          <span className="text-sm font-sans font-semibold text-primary">
            {formatPrice(item.prix * item.quantite)}
          </span>
        </div>

        {/* Supprimer */}
        <button
          onClick={() => retirerDuPanier(item.idCle)}
          className="text-gray-400 hover:text-accent-error transition-colors p-2"
          aria-label="Retirer du panier"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}

export default CartItem;
