import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Check, ChevronRight, HelpCircle, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { obtenirProduitParId, obtenirProduits } from '../services/api';
import { formatPrice } from '../utils/formatPrice';
import Modal from '../components/ui/Modal';
import ProductCarousel from '../components/product/ProductCarousel';
import Skeleton from '../components/ui/Skeleton';

export function FicheProduitPage() {
  const { id } = useParams();
  const { ajouterAuPanier, setPanierOuvert } = useCart();
  const { basculerFavori, estFavori } = useWishlist();

  // États du produit
  const [produit, setProduit] = useState(null);
  const [produitsSimilaires, setProduitsSimilaires] = useState([]);
  const [imageAffichee, setImageAffichee] = useState('');
  const [tailleSelectionnee, setTailleSelectionnee] = useState('');
  const [couleurSelectionnee, setCouleurSelectionnee] = useState(null);
  const [quantite, setQuantite] = useState(1);

  // États UI
  const [chargeant, setChargeant] = useState(true);
  const [ongletActif, setOngletActif] = useState('description'); // 'description' | 'composition' | 'livraison'
  const [modalGuideTaillesOuverte, setModalGuideTaillesOuverte] = useState(false);
  const [ajoutSucces, setAjoutSucces] = useState(false);
  const [imageZoom, setImageZoom] = useState(false);

  // Charger le produit
  useEffect(() => {
    const chargerDonnees = async () => {
      setChargeant(true);
      try {
        const prod = await obtenirProduitParId(id);
        if (prod) {
          setProduit(prod);
          setImageAffichee(prod.imagePrincipale);
          setTailleSelectionnee(prod.tailles[0] !== 'Taille Unique' ? '' : 'Taille Unique');
          setCouleurSelectionnee(prod.couleurs[0]);
          setQuantite(1);

          // Charger les produits similaires
          const tousLesProds = await obtenirProduits();
          const similaires = tousLesProds
            .filter((p) => p.categorie === prod.categorie && p.id !== prod.id)
            .slice(0, 6);
          setProduitsSimilaires(similaires);
        }
      } catch (err) {
        console.error("Erreur de chargement du produit", err);
      } finally {
        setChargeant(false);
      }
    };

    chargerDonnees();
  }, [id]);

  if (chargeant) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <Skeleton variant="text" width="w-48" height="h-4" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <div className="space-y-4">
            <Skeleton variant="rect" className="aspect-[3/4] w-full" />
            <div className="grid grid-cols-4 gap-4">
              <Skeleton variant="rect" className="aspect-[3/4]" />
              <Skeleton variant="rect" className="aspect-[3/4]" />
            </div>
          </div>
          <div className="space-y-6">
            <Skeleton variant="text" width="w-2/3" height="h-8" />
            <Skeleton variant="text" width="w-1/3" height="h-6" />
            <Skeleton variant="rect" className="w-full h-24" />
            <Skeleton variant="rect" className="w-full h-12" />
          </div>
        </div>
      </div>
    );
  }

  if (!produit) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-6">
        <h2 className="text-xl font-display font-bold text-white uppercase">Produit Introuvable</h2>
        <p className="text-sm text-gray-500 font-light max-w-md mx-auto">
          Le produit demandé n'existe pas ou a été retiré de notre catalogue.
        </p>
        <Link
          to="/catalogue"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-dark font-display font-bold text-xs uppercase tracking-wider"
        >
          <ArrowLeft size={14} />
          Retour au catalogue
        </Link>
      </div>
    );
  }

  const favori = estFavori(produit.id);
  const aDesSoldes = produit.enSolde && produit.prixSolde;
  const prixAffiche = aDesSoldes ? produit.prixSolde : produit.prix;

  const incrementerQuantite = () => {
    if (quantite < produit.stock) {
      setQuantite(quantite + 1);
    }
  };

  const decrementerQuantite = () => {
    if (quantite > 1) {
      setQuantite(quantite - 1);
    }
  };

  const gererAjoutPanier = () => {
    if (!tailleSelectionnee) {
      alert("Veuillez sélectionner une taille.");
      return;
    }
    
    const succes = ajouterAuPanier(produit, quantite, tailleSelectionnee, couleurSelectionnee);
    if (succes) {
      setAjoutSucces(true);
      setTimeout(() => {
        setAjoutSucces(false);
        setPanierOuvert(true); // Ouvre automatiquement le drawer du panier
      }, 1200);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      
      {/* Fil d'Ariane */}
      <div className="flex items-center gap-2 text-xs text-gray-500 font-sans font-light">
        <Link to="/" className="hover:text-primary transition-colors">Accueil</Link>
        <ChevronRight size={12} />
        <Link to={`/catalogue?categorie=${produit.categorie}`} className="hover:text-primary transition-colors capitalize">
          {produit.categorie}
        </Link>
        <ChevronRight size={12} />
        <span className="text-white truncate max-w-[200px]" title={produit.nom}>{produit.nom}</span>
      </div>

      {/* Détails du Produit */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-start">
        
        {/* Galerie Images (Gauche) */}
        <div className="flex flex-col gap-4">
          <div 
            className="relative aspect-[3/4] w-full bg-neutral-900 border border-dark-border overflow-hidden rounded-sm group cursor-crosshair"
            onMouseEnter={() => setImageZoom(true)}
            onMouseLeave={() => setImageZoom(false)}
          >
            <img
              src={imageAffichee}
              alt={produit.nom}
              className={`w-full h-full object-cover object-center transition-transform duration-300 ${
                imageZoom ? 'scale-115' : 'scale-100'
              }`}
            />
          </div>

          {/* Miniatures */}
          {produit.imageSecondaire && (
            <div className="flex gap-4">
              <button
                onClick={() => setImageAffichee(produit.imagePrincipale)}
                className={`w-20 h-24 bg-neutral-900 border overflow-hidden rounded-sm transition-all ${
                  imageAffichee === produit.imagePrincipale ? 'border-primary opacity-100' : 'border-dark-border opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={produit.imagePrincipale}
                  alt={`${produit.nom} vignette 1`}
                  className="w-full h-full object-cover"
                />
              </button>
              <button
                onClick={() => setImageAffichee(produit.imageSecondaire)}
                className={`w-20 h-24 bg-neutral-900 border overflow-hidden rounded-sm transition-all ${
                  imageAffichee === produit.imageSecondaire ? 'border-primary opacity-100' : 'border-dark-border opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={produit.imageSecondaire}
                  alt={`${produit.nom} vignette 2`}
                  className="w-full h-full object-cover"
                />
              </button>
            </div>
          )}
        </div>

        {/* Informations (Droite) */}
        <div className="flex flex-col space-y-6">
          {/* Nom du produit & Marque */}
          <div>
            <span className="text-xs font-display font-bold tracking-widest text-primary uppercase block mb-1">
              DzairWear Streetwear
            </span>
            <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-white leading-tight">
              {produit.nom}
            </h1>
          </div>

          {/* Prix */}
          <div className="flex items-baseline gap-3">
            <span className="text-xl sm:text-2xl font-sans font-semibold text-primary">
              {formatPrice(prixAffiche)}
            </span>
            {aDesSoldes && (
              <span className="text-sm font-sans font-light text-gray-500 line-through">
                {formatPrice(produit.prix)}
              </span>
            )}
          </div>

          {/* Sélecteur de Couleurs */}
          <div className="space-y-2.5">
            <span className="text-xs font-display font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
              Couleur: <strong className="text-gray-400 font-sans font-light">{couleurSelectionnee?.nom}</strong>
            </span>
            <div className="flex gap-3">
              {produit.couleurs.map((couleur) => (
                <button
                  key={couleur.code}
                  onClick={() => setCouleurSelectionnee(couleur)}
                  className={`w-7 h-7 rounded-full border flex items-center justify-center relative transition-all hover:scale-110 ${
                    couleurSelectionnee?.code === couleur.code
                      ? 'border-primary scale-110'
                      : 'border-dark-border'
                  }`}
                  style={{ backgroundColor: couleur.code }}
                  title={couleur.nom}
                >
                  {couleur.code === '#FFFFFF' ? (
                    <span className="w-2 h-2 rounded-full bg-dark" style={{ opacity: couleurSelectionnee?.code === couleur.code ? 1 : 0 }} />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-white" style={{ opacity: couleurSelectionnee?.code === couleur.code ? 1 : 0 }} />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Sélecteur de Tailles */}
          {produit.tailles.length > 0 && produit.tailles[0] !== 'Taille Unique' && (
            <div className="space-y-2.5 border-t border-dark-border/40 pt-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-display font-bold uppercase tracking-wider text-white">
                  Taille: <strong className="text-primary">{tailleSelectionnee || "Sélectionnez"}</strong>
                </span>
                {/* Guide des tailles */}
                <button
                  onClick={() => setModalGuideTaillesOuverte(true)}
                  className="text-gray-400 hover:text-white transition-colors text-xs font-sans font-light flex items-center gap-1"
                >
                  <HelpCircle size={14} />
                  Guide des tailles
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {produit.tailles.map((taille) => (
                  <button
                    key={taille}
                    onClick={() => setTailleSelectionnee(taille)}
                    className={`min-w-[44px] h-10 px-3 border text-xs font-display font-bold uppercase tracking-wider transition-all rounded-sm ${
                      tailleSelectionnee === taille
                        ? 'bg-primary text-dark border-primary'
                        : 'bg-dark border-dark-border text-white hover:border-gray-500'
                    }`}
                  >
                    {taille}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantité & Boutons d'action */}
          <div className="flex gap-4 border-t border-dark-border/40 pt-6">
            
            {/* Quantité */}
            {produit.stock > 0 && (
              <div className="flex items-center border border-dark-border bg-dark h-12 flex-shrink-0">
                <button
                  onClick={decrementerQuantite}
                  className="px-3.5 h-full text-gray-400 hover:text-white transition-colors"
                  aria-label="Diminuer quantité"
                >
                  -
                </button>
                <span className="px-2 text-sm font-sans font-semibold text-white min-w-[32px] text-center">
                  {quantite}
                </span>
                <button
                  onClick={incrementerQuantite}
                  className="px-3.5 h-full text-gray-400 hover:text-white transition-colors"
                  aria-label="Augmenter quantité"
                >
                  +
                </button>
              </div>
            )}

            {/* Ajouter au Panier */}
            <motion.button
              onClick={gererAjoutPanier}
              disabled={produit.stock === 0}
              className={`flex-grow h-12 flex items-center justify-center gap-2 font-display font-bold text-xs uppercase tracking-wider transition-all rounded-sm shadow-xl ${
                ajoutSucces
                  ? 'bg-accent-success text-white'
                  : 'bg-primary hover:bg-primary-light text-dark'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
              whileTap={{ scale: 0.97 }}
            >
              {ajoutSucces ? (
                <>
                  <Check size={16} className="animate-bounce" />
                  Produit ajouté
                </>
              ) : (
                <>
                  <ShoppingBag size={16} />
                  {produit.stock > 0 ? 'Ajouter au panier' : 'Rupture de stock'}
                </>
              )}
            </motion.button>

            {/* Favoris */}
            <button
              onClick={() => basculerFavori(produit)}
              className="w-12 h-12 flex items-center justify-center border border-dark-border bg-dark-surface hover:border-primary/40 rounded-sm text-white transition-all flex-shrink-0"
              aria-label="Favoris"
            >
              <Heart
                size={20}
                className={`transition-colors ${favori ? 'fill-primary text-primary scale-110' : 'text-white'}`}
              />
            </button>

          </div>

          {/* Onglets d'information Description/Composition/Livraison */}
          <div className="border-t border-dark-border/40 pt-6">
            <div className="flex border-b border-dark-border">
              {['description', 'composition', 'livraison'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setOngletActif(tab)}
                  className={`py-3 px-4 text-xs font-display font-bold uppercase tracking-wider relative transition-colors ${
                    ongletActif === tab ? 'text-primary' : 'text-gray-500 hover:text-white'
                  }`}
                >
                  {tab === 'livraison' ? 'Livraison & Retours' : tab}
                  {ongletActif === tab && (
                    <motion.div
                      layoutId="ongletActifBarre"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="py-4 text-xs text-gray-400 font-sans font-light leading-relaxed space-y-3">
              {ongletActif === 'description' && (
                <p>{produit.description}</p>
              )}
              {ongletActif === 'composition' && (
                <p>{produit.composition}</p>
              )}
              {ongletActif === 'livraison' && (
                <div className="space-y-2">
                  <p>📦 <strong>Livraison Rapide :</strong> Expédition sous 24/48h sur 58 Wilayas.</p>
                  <p>📍 <strong>Point Relais :</strong> Récupérez vos colis dans le point de retrait le plus proche de chez vous.</p>
                  <p>🔄 <strong>Retours :</strong> Échange possible sous 3 jours après réception en cas de problème de taille (produit non porté avec étiquette).</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Produits Similaires */}
      {produitsSimilaires.length > 0 && (
        <section className="space-y-8 border-t border-dark-border/40 pt-16">
          <h2 className="text-lg sm:text-xl font-display font-extrabold text-white uppercase tracking-wider">
            Produits Similaires
          </h2>
          <ProductCarousel produits={produitsSimilaires} />
        </section>
      )}

      {/* Modal Guide des tailles */}
      <Modal
        isOpen={modalGuideTaillesOuverte}
        onClose={() => setModalGuideTaillesOuverte(false)}
        title="Guide des Tailles Streetwear"
      >
        <div className="space-y-4 font-sans font-light text-xs text-gray-400">
          <p className="leading-relaxed">
            Nos articles sont taillés dans des coupes <strong>oversized</strong> décontractées. Si vous préférez une coupe plus ajustée, nous vous conseillons de prendre une taille en dessous.
          </p>

          <table className="w-full text-left border-collapse border border-dark-border mt-4">
            <thead>
              <tr className="bg-dark-surface font-display text-[10px] font-bold text-white uppercase tracking-wider">
                <th className="p-3 border border-dark-border">Taille</th>
                <th className="p-3 border border-dark-border">Poitrine (cm)</th>
                <th className="p-3 border border-dark-border">Épaule (cm)</th>
                <th className="p-3 border border-dark-border">Longueur (cm)</th>
              </tr>
            </thead>
            <tbody className="text-white">
              <tr className="border-b border-dark-border/40">
                <td className="p-3 border border-dark-border font-bold">XS</td>
                <td className="p-3 border border-dark-border">104</td>
                <td className="p-3 border border-dark-border">48</td>
                <td className="p-3 border border-dark-border">68</td>
              </tr>
              <tr className="border-b border-dark-border/40 bg-dark-surface/30">
                <td className="p-3 border border-dark-border font-bold">S</td>
                <td className="p-3 border border-dark-border">110</td>
                <td className="p-3 border border-dark-border">50</td>
                <td className="p-3 border border-dark-border">70</td>
              </tr>
              <tr className="border-b border-dark-border/40">
                <td className="p-3 border border-dark-border font-bold">M</td>
                <td className="p-3 border border-dark-border">116</td>
                <td className="p-3 border border-dark-border">52</td>
                <td className="p-3 border border-dark-border">72</td>
              </tr>
              <tr className="border-b border-dark-border/40 bg-dark-surface/30">
                <td className="p-3 border border-dark-border font-bold">L</td>
                <td className="p-3 border border-dark-border">122</td>
                <td className="p-3 border border-dark-border">54</td>
                <td className="p-3 border border-dark-border">74</td>
              </tr>
              <tr className="border-b border-dark-border/40">
                <td className="p-3 border border-dark-border font-bold">XL</td>
                <td className="p-3 border border-dark-border">128</td>
                <td className="p-3 border border-dark-border">56</td>
                <td className="p-3 border border-dark-border">76</td>
              </tr>
              <tr>
                <td className="p-3 border border-dark-border font-bold">XXL</td>
                <td className="p-3 border border-dark-border">134</td>
                <td className="p-3 border border-dark-border">58</td>
                <td className="p-3 border border-dark-border">78</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Modal>

    </div>
  );
}

export default FicheProduitPage;
