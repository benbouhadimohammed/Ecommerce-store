import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';
import ProductCarousel from '../components/product/ProductCarousel';
import { PRODUITS } from '../data/mockData';

export function PanierPage() {
  const { panier, viderPanier } = useCart();

  // Produits recommandés pour la section "Vous aimerez aussi" (par ex. meilleures ventes qui ne sont pas dans le panier)
  const produitsRecommandes = PRODUITS.filter(
    (p) => !panier.some((item) => item.id === p.id)
  ).slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      <div>
        <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-white">
          Mon Panier
        </h1>
        <p className="text-xs text-gray-500 font-light mt-1">
          Gérez vos articles avant de finaliser votre commande
        </p>
      </div>

      {panier.length === 0 ? (
        /* PANIER VIDE STATE */
        <div className="flex flex-col items-center justify-center py-20 text-center border border-dashed border-dark-border rounded-sm bg-dark-surface/30">
          <div className="w-20 h-20 rounded-full bg-dark flex items-center justify-center border border-dark-border mb-6 text-gray-500">
            <ShoppingBag size={32} />
          </div>
          <h2 className="text-lg font-display font-bold text-white uppercase mb-3">
            Votre panier est actuellement vide
          </h2>
          <p className="text-xs text-gray-400 font-sans font-light max-w-sm leading-relaxed mb-8">
            Retrouvez nos hoodies oversized, cargos tactiques et t-shirts graphiques en visitant notre catalogue complet.
          </p>
          <Link
            to="/catalogue"
            className="px-8 py-4 bg-primary text-dark hover:bg-primary-light font-display font-bold text-xs uppercase tracking-wider transition-colors rounded-sm"
          >
            Découvrir nos collections
          </Link>
        </div>
      ) : (
        /* GRID PANIER */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Liste des Articles (Gauche) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Boutons d'actions rapides */}
            <div className="flex justify-between items-center border-b border-dark-border/60 pb-3">
              <span className="text-xs font-display font-bold uppercase tracking-wider text-gray-400">
                Articles ({panier.reduce((acc, item) => acc + item.quantite, 0)})
              </span>
              <button
                onClick={viderPanier}
                className="text-gray-500 hover:text-accent-error transition-colors text-xs font-sans font-light flex items-center gap-1.5"
              >
                <Trash2 size={14} />
                Vider le panier
              </button>
            </div>

            {/* Liste CartItems */}
            <div className="space-y-4">
              {panier.map((item) => (
                <CartItem key={item.idCle} item={item} compact={false} />
              ))}
            </div>

            {/* Continuer le shopping */}
            <div className="pt-4">
              <Link
                to="/catalogue"
                className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-wider text-primary hover:text-white transition-colors"
              >
                <ArrowLeft size={14} />
                Continuer mes achats
              </Link>
            </div>
          </div>

          {/* Récapitulatif (Droite) */}
          <div className="space-y-6">
            <CartSummary afficherCodePromoForm={true} />
            <Link
              to="/checkout"
              className="flex items-center justify-center gap-2 w-full py-4 bg-primary hover:bg-primary-light text-dark font-display font-extrabold text-xs uppercase tracking-widest transition-all rounded-sm shadow-xl hover:shadow-primary/10"
            >
              Passer la commande
            </Link>
          </div>

        </div>
      )}

      {/* Section Recommandations */}
      {produitsRecommandes.length > 0 && (
        <section className="space-y-8 border-t border-dark-border/40 pt-16">
          <div className="flex flex-col">
            <h2 className="text-lg sm:text-xl font-display font-extrabold text-white uppercase tracking-wider">
              Vous aimerez aussi
            </h2>
            <p className="text-xs text-gray-500 font-light mt-1">
              Des pièces streetwear sélectionnées pour compléter votre look
            </p>
          </div>
          <ProductCarousel produits={produitsRecommandes} />
        </section>
      )}

    </div>
  );
}

export default PanierPage;
