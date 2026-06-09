import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';
import Button from '../ui/Button';

/**
 * Composant de récapitulatif financier du panier
 * Utilisé dans la page panier et l'étape checkout
 * 
 * @param {boolean} afficherCodePromoForm - Si vrai, affiche le formulaire de saisie du code promo
 */
export function CartSummary({ afficherCodePromoForm = true }) {
  const {
    codePromo,
    reduction,
    erreurCodePromo,
    appliquerCodePromo,
    obtenirRecapitulatif,
    wilayaLivraison,
    typeLivraison
  } = useCart();

  const [saisieCode, setSaisieCode] = useState(codePromo || '');
  const { sousTotal, reductionMontant, fraisLivraison, total } = obtenirRecapitulatif();

  const handleAppliquerCode = (e) => {
    e.preventDefault();
    appliquerCodePromo(saisieCode);
  };

  return (
    <div className="bg-dark-surface border border-dark-border p-6 rounded-sm space-y-6">
      <h3 className="text-sm font-display font-bold uppercase tracking-wider text-white border-b border-dark-border pb-3">
        Récapitulatif de la commande
      </h3>

      {/* Détails financiers */}
      <div className="space-y-3 font-sans text-sm text-gray-400">
        <div className="flex justify-between">
          <span>Sous-total</span>
          <span className="text-white font-medium">{formatPrice(sousTotal)}</span>
        </div>

        {reduction > 0 && (
          <div className="flex justify-between text-accent-success font-medium">
            <span>Réduction ({codePromo})</span>
            <span>-{formatPrice(reductionMontant)}</span>
          </div>
        )}

        <div className="flex justify-between">
          <div>
            <span>Frais de livraison</span>
            {wilayaLivraison && (
              <span className="text-xs text-gray-500 block">
                {wilayaLivraison.nom} ({typeLivraison === 'domicile' ? 'À Domicile' : 'Point Relais'})
              </span>
            )}
          </div>
          <span className="text-white font-medium">
            {fraisLivraison === 0 && sousTotal >= 8000 ? (
              <span className="text-accent-success font-semibold uppercase text-xs">Gratuit</span>
            ) : (
              formatPrice(fraisLivraison)
            )}
          </span>
        </div>

        {/* Ligne séparatrice */}
        <div className="border-t border-dark-border/60 my-4 pt-4 flex justify-between items-baseline">
          <span className="font-display font-bold uppercase tracking-wider text-white text-sm">Total</span>
          <span className="text-xl font-display font-bold text-primary">{formatPrice(total)}</span>
        </div>
      </div>

      {/* Formulaire Code Promo */}
      {afficherCodePromoForm && (
        <form onSubmit={handleAppliquerCode} className="pt-2 border-t border-dark-border/40">
          <label htmlFor="promo" className="text-xs font-display font-medium uppercase tracking-wider text-white block mb-2">
            Code Promo
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              id="promo"
              placeholder="Ex: DZAIR20"
              value={saisieCode}
              onChange={(e) => setSaisieCode(e.target.value)}
              className="bg-dark border border-dark-border px-3 py-2 text-sm text-white focus:outline-none focus:border-primary flex-grow uppercase rounded-sm"
            />
            <Button
              type="submit"
              variant="secondary"
              size="sm"
              className="px-4 py-2"
            >
              Appliquer
            </Button>
          </div>
          {erreurCodePromo && (
            <p className="text-xs text-accent-error mt-2 font-sans font-light">{erreurCodePromo}</p>
          )}
          {reduction > 0 && (
            <p className="text-xs text-accent-success mt-2 font-sans font-medium">
              Code promo appliqué : -20% sur les articles !
            </p>
          )}
        </form>
      )}
    </div>
  );
}

export default CartSummary;
