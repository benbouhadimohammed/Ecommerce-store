import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Clock, ShoppingBag, ArrowRight, HelpCircle, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice } from '../utils/formatPrice';
import ProductGrid from '../components/product/ProductGrid';
import Button from '../components/ui/Button';

export function FavorisPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { favoris, viderWishlist } = useWishlist();
  const { afficherToast } = useCart();

  // On garde le système d'onglets pour le design, même si "Favoris" est l'onglet principal
  const ongletActif = searchParams.get('onglet') || 'liste';

  const gererChangementOnglet = (onglet) => {
    setSearchParams({ onglet });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* HEADER PAGE */}
      <div className="border-b border-dark-border pb-6">
        <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-white uppercase tracking-tighter">
          Mes Favoris
        </h1>
        <p className="text-xs text-gray-500 font-light mt-1">
          Retrouvez ici tous les articles DzairWear que vous avez mis de côté.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* SIDEBAR NAVIGATION (Même design que ComptePage) */}
        <aside className="bg-dark-surface border border-dark-border rounded-sm overflow-hidden flex flex-row lg:flex-col lg:sticky lg:top-[100px] overflow-x-auto no-scrollbar">
          
          <button
            onClick={() => gererChangementOnglet('liste')}
            className={`flex items-center gap-3 px-6 py-4 text-xs font-display font-bold uppercase tracking-wider text-left border-b lg:border-b-0 border-r lg:border-r-0 lg:border-l-2 border-dark-border shrink-0 ${
              ongletActif === 'liste' 
                ? 'bg-dark text-primary lg:border-l-primary' 
                : 'text-gray-400 hover:text-white hover:bg-dark-surfaceLight'
            }`}
          >
            <Heart size={16} />
            Ma Liste ({favoris.length})
          </button>

          <button
            onClick={() => gererChangementOnglet('aide')}
            className={`flex items-center gap-3 px-6 py-4 text-xs font-display font-bold uppercase tracking-wider text-left border-b lg:border-b-0 border-r lg:border-r-0 lg:border-l-2 border-dark-border shrink-0 ${
              ongletActif === 'aide' 
                ? 'bg-dark text-primary lg:border-l-primary' 
                : 'text-gray-400 hover:text-white hover:bg-dark-surfaceLight'
            }`}
          >
            <HelpCircle size={16} />
            Aide & Livraison
          </button>

          {favoris.length > 0 && (
            <button
              onClick={() => {
                if(window.confirm("Vider votre liste de favoris ?")) viderWishlist();
              }}
              className="flex items-center gap-3 px-6 py-4 text-xs font-display font-bold uppercase tracking-wider text-left text-accent-error hover:bg-dark-surfaceLight lg:border-l-2 lg:border-l-transparent shrink-0 mt-auto"
            >
              Vider la liste
            </button>
          )}
        </aside>

        {/* CONTENU CENTRAL DROIT */}
        <section className="lg:col-span-3 bg-dark-surface border border-dark-border p-6 rounded-sm min-h-[500px]">
          
          {/* 1. ONGLET: MA LISTE D'ENVIES */}
          {ongletActif === 'liste' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-dark-border pb-3">
                <h2 className="text-sm font-display font-bold uppercase tracking-wider text-white">
                  Articles enregistrés
                </h2>
                <span className="text-[10px] text-gray-500 font-sans uppercase">
                  {favoris.length} Produit{favoris.length > 1 ? 's' : ''}
                </span>
              </div>

              {favoris.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 space-y-6 text-center">
                  <div className="w-16 h-16 bg-dark border border-dark-border rounded-full flex items-center justify-center text-gray-600">
                    <Heart size={30} strokeWidth={1} />
                  </div>
                  <div className="space-y-2">
                    <p className="font-sans text-xs text-gray-400 max-w-xs mx-auto">
                      Votre liste est vide. Parcourez nos collections pour ajouter vos coups de cœur ici.
                    </p>
                  </div>
                  <Button
                    onClick={() => navigate('/catalogue')}
                    variant="primary"
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    Découvrir le catalogue <ArrowRight size={14} />
                  </Button>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <ProductGrid produits={favoris} />
                </motion.div>
              )}
            </div>
          )}

          {/* 2. ONGLET: AIDE (Optionnel, pour remplir le design) */}
          {ongletActif === 'aide' && (
            <div className="space-y-8 font-sans text-xs text-gray-400 leading-relaxed">
              <h2 className="text-sm font-display font-bold uppercase tracking-wider text-white border-b border-dark-border pb-3">
                Besoin d'aide ?
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h3 className="text-white font-bold uppercase text-[11px] flex items-center gap-2">
                    <Clock size={14} className="text-primary" /> Délais de livraison
                  </h3>
                  <p>
                    Alger & Blida : 24h - 48h<br />
                    Nord : 3 - 5 jours<br />
                    Sud : 5 - 7 jours
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-white font-bold uppercase text-[11px] flex items-center gap-2">
                    <ShoppingBag size={14} className="text-primary" /> Retours & Échanges
                  </h3>
                  <p>
                    Vous disposez de 48h après réception pour demander un échange de taille ou signaler un défaut.
                  </p>
                </div>
              </div>

              <div className="bg-dark p-6 border border-dark-border rounded-sm space-y-4">
                <p className="text-white font-medium">Une question spécifique sur un produit ?</p>
                <p>Notre service client est disponible sur Instagram @DzairWear ou par téléphone au 0550 XX XX XX.</p>
                <Button variant="secondary" size="sm" onClick={() => window.open('https://instagram.com')}>
                  Nous contacter
                </Button>
              </div>
            </div>
          )}

        </section>
      </div>
    </div>
  );
}

export default FavorisPage;