import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, ChevronDown, RefreshCw, X } from 'lucide-react';
import { PRODUITS, CATEGORIES } from '../data/mockData';
import ProductGrid from '../components/product/ProductGrid';

export function CataloguePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // États des Filtres
  const [categorieFiltre, setCategorieFiltre] = useState('tous');
  const [tailleFiltre, setTailleFiltre] = useState('');
  const [couleurFiltre, setCouleurFiltre] = useState('');
  const [prixMaxFiltre, setPrixMaxFiltre] = useState(12000);
  const [rechercheTerm, setRechercheTerm] = useState('');
  
  // État du tri
  const [triFiltre, setTriFiltre] = useState('pertinence');

  // États UI
  const [chargeant, setChargeant] = useState(true);
  const [sidebarMobileOuverte, setSidebarMobileOuverte] = useState(false);
  const [visibleCount, setVisibleCount] = useState(8);
  const [simulerChargementPlus, setSimulerChargementPlus] = useState(false);

  // Couleurs disponibles (extraites ou fixes pour l'UI des pastilles)
  const pastillesCouleurs = [
    { nom: 'Noir', code: '#000000' },
    { nom: 'Blanc', code: '#FFFFFF' },
    { nom: 'Vert', code: '#14532D' },
    { nom: 'Beige / Sable', code: '#D7C49E' },
    { nom: 'Gris', code: '#9CA3AF' },
    { nom: 'Bleu', code: '#BAE6FD' },
    { nom: 'Rose', code: '#FBCFE8' }
  ];

  // Tailles disponibles
  const listeTailles = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Taille Unique'];

  // Récupérer les paramètres de l'URL au montage ou changement d'URL
  useEffect(() => {
    const catUrl = searchParams.get('categorie');
    const rechercheUrl = searchParams.get('recherche');
    const triUrl = searchParams.get('tri');

    if (catUrl) setCategorieFiltre(catUrl);
    else setCategorieFiltre('tous');

    if (rechercheUrl) setRechercheTerm(rechercheUrl);
    else setRechercheTerm('');

    if (triUrl) setTriFiltre(triUrl);
  }, [searchParams]);

  // Simuler le chargement des Skeletons à chaque modification de filtre
  useEffect(() => {
    setChargeant(true);
    const minuterie = setTimeout(() => {
      setChargeant(false);
    }, 60007 / 100); // environ 600ms
    
    // Réinitialiser la pagination
    setVisibleCount(8);
    return () => clearTimeout(minuterie);
  }, [categorieFiltre, tailleFiltre, couleurFiltre, prixMaxFiltre, rechercheTerm, triFiltre]);

  // Réinitialiser tous les filtres
  const reinitialiserFiltres = () => {
    setCategorieFiltre('tous');
    setTailleFiltre('');
    setCouleurFiltre('');
    setPrixMaxFiltre(12000);
    setRechercheTerm('');
    setSearchParams({});
  };

  // Filtrage des produits
  let produitsFiltres = PRODUITS.filter((produit) => {
    // Categorie
    if (categorieFiltre !== 'tous' && produit.categorie !== categorieFiltre) {
      return false;
    }
    // Taille
    if (tailleFiltre && !produit.tailles.includes(tailleFiltre)) {
      return false;
    }
    // Couleur
    if (couleurFiltre) {
      const aLaCouleur = produit.couleurs.some(
        (c) => c.nom.toLowerCase().includes(couleurFiltre.toLowerCase())
      );
      if (!aLaCouleur) return false;
    }
    // Prix Max
    const prixActuel = produit.enSolde ? produit.prixSolde : produit.prix;
    if (prixActuel > prixMaxFiltre) {
      return false;
    }
    // Recherche textuelle
    if (rechercheTerm) {
      const req = rechercheTerm.toLowerCase();
      const matchNom = produit.nom.toLowerCase().includes(req);
      const matchDesc = produit.description.toLowerCase().includes(req);
      const matchCat = produit.categorie.toLowerCase().includes(req);
      if (!matchNom && !matchDesc && !matchCat) return false;
    }
    return true;
  });

  // Tri des produits
  if (triFiltre === 'prix-croissant') {
    produitsFiltres.sort((a, b) => {
      const prixA = a.enSolde ? a.prixSolde : a.prix;
      const prixB = b.enSolde ? b.prixSolde : b.prix;
      return prixA - prixB;
    });
  } else if (triFiltre === 'prix-decroissant') {
    produitsFiltres.sort((a, b) => {
      const prixA = a.enSolde ? a.prixSolde : a.prix;
      const prixB = b.enSolde ? b.prixSolde : b.prix;
      return prixB - prixA;
    });
  } else if (triFiltre === 'nouveautes') {
    produitsFiltres.sort((a, b) => {
      // Les nouveautés d'abord
      if (a.nouveau && !b.nouveau) return -1;
      if (!a.nouveau && b.nouveau) return 1;
      return 0;
    });
  }

  // Produits affichés (pagination simulée)
  const produitsAffiches = produitsFiltres.slice(0, visibleCount);

  // Charger plus de produits
  const chargerPlus = () => {
    setSimulerChargementPlus(true);
    setTimeout(() => {
      setVisibleCount((prev) => prev + 8);
      setSimulerChargementPlus(false);
    }, 800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* HEADER DE LA PAGE */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-dark-border pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-white">
            Catalogue
          </h1>
          <p className="text-xs text-gray-500 font-light mt-1">
            {rechercheTerm ? `Résultats de recherche pour "${rechercheTerm}"` : "Parcourez notre vestiaire streetwear premium"}
          </p>
        </div>

        {/* Barre de tri & Filtre Mobile Trigger */}
        <div className="flex items-center justify-between sm:justify-end gap-4">
          {/* Bouton Filtres Mobile */}
          <button
            onClick={() => setSidebarMobileOuverte(true)}
            className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-dark-surface border border-dark-border hover:border-primary text-xs font-display font-bold uppercase text-white tracking-wider transition-colors"
          >
            <SlidersHorizontal size={14} />
            Filtres
          </button>

          {/* Sélecteur de Tri */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 hidden sm:inline">Trier par:</span>
            <div className="relative">
              <select
                value={triFiltre}
                onChange={(e) => setTriFiltre(e.target.value)}
                className="appearance-none bg-dark-surface border border-dark-border px-4 py-2.5 pr-10 text-xs font-display font-medium text-white uppercase tracking-wider rounded-sm focus:outline-none focus:border-primary cursor-pointer"
              >
                <option value="pertinence">Pertinence</option>
                <option value="prix-croissant">Prix croissant</option>
                <option value="prix-decroissant">Prix décroissant</option>
                <option value="nouveautes">Nouveautés</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={14} />
            </div>
          </div>
        </div>
      </div>

      {/* CONTENU PRINCIPAL (FILTRES SIDEBAR + GRILLE PRODUITS) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* FILTRES SIDEBAR (DESKTOP) */}
        <aside className="hidden lg:block space-y-6 bg-dark-surface border border-dark-border p-6 sticky top-[100px] rounded-sm">
          <div className="flex items-center justify-between border-b border-dark-border pb-4">
            <h3 className="text-xs font-display font-bold uppercase tracking-wider text-white">
              Filtres
            </h3>
            <button
              onClick={reinitialiserFiltres}
              className="text-gray-500 hover:text-primary transition-colors text-[10px] uppercase font-display font-medium flex items-center gap-1.5"
            >
              <RefreshCw size={10} />
              Reset
            </button>
          </div>

          {/* Filtre Catégorie */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-display font-bold uppercase tracking-widest text-primary">Catégorie</h4>
            <div className="space-y-2 text-xs font-sans font-light text-gray-400">
              <label className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors">
                <input
                  type="radio"
                  name="categorie"
                  checked={categorieFiltre === 'tous'}
                  onChange={() => setCategorieFiltre('tous')}
                  className="accent-primary"
                />
                Tous les vêtements
              </label>
              {CATEGORIES.map((cat) => (
                <label key={cat.id} className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors">
                  <input
                    type="radio"
                    name="categorie"
                    checked={categorieFiltre === cat.id}
                    onChange={() => setCategorieFiltre(cat.id)}
                    className="accent-primary"
                  />
                  {cat.nom}
                </label>
              ))}
            </div>
          </div>

          {/* Filtre Taille */}
          <div className="space-y-3 border-t border-dark-border/40 pt-4">
            <h4 className="text-[11px] font-display font-bold uppercase tracking-widest text-primary">Taille</h4>
            <div className="flex flex-wrap gap-1.5">
              {listeTailles.map((taille) => (
                <button
                  key={taille}
                  onClick={() => setTailleFiltre(tailleFiltre === taille ? '' : taille)}
                  className={`px-3 py-1.5 border text-[10px] font-display font-medium uppercase tracking-wider transition-all rounded-sm ${
                    tailleFiltre === taille
                      ? 'bg-primary text-dark border-primary'
                      : 'bg-dark border-dark-border text-white hover:border-gray-500'
                  }`}
                >
                  {taille}
                </button>
              ))}
            </div>
          </div>

          {/* Filtre Couleur */}
          <div className="space-y-3 border-t border-dark-border/40 pt-4">
            <h4 className="text-[11px] font-display font-bold uppercase tracking-widest text-primary">Couleur</h4>
            <div className="flex flex-wrap gap-2">
              {pastillesCouleurs.map((coul) => (
                <button
                  key={coul.nom}
                  onClick={() => setCouleurFiltre(couleurFiltre === coul.nom ? '' : coul.nom)}
                  className={`w-6 h-6 rounded-full border flex items-center justify-center relative transition-transform hover:scale-110 ${
                    couleurFiltre === coul.nom ? 'border-primary scale-110' : 'border-dark-border'
                  }`}
                  style={{ backgroundColor: coul.code }}
                  title={coul.nom}
                >
                  {coul.code === '#FFFFFF' && (
                    <span className="w-1.5 h-1.5 rounded-full bg-dark" style={{ opacity: couleurFiltre === coul.nom ? 1 : 0 }} />
                  )}
                  {coul.code !== '#FFFFFF' && (
                    <span className="w-1.5 h-1.5 rounded-full bg-white" style={{ opacity: couleurFiltre === coul.nom ? 1 : 0 }} />
                  )}
                </button>
              ))}
            </div>
            {couleurFiltre && (
              <span className="text-[10px] text-gray-500 block">Filtre actif : {couleurFiltre}</span>
            )}
          </div>

          {/* Filtre Prix */}
          <div className="space-y-3 border-t border-dark-border/40 pt-4">
            <div className="flex justify-between items-center text-[11px] font-display font-bold uppercase tracking-widest text-primary">
              <span>Prix Max</span>
              <span className="text-white font-sans">{prixMaxFiltre} DA</span>
            </div>
            <input
              type="range"
              min="1000"
              max="15000"
              step="500"
              value={prixMaxFiltre}
              onChange={(e) => setPrixMaxFiltre(parseInt(e.target.value))}
              className="w-full h-1 bg-dark-surfaceLight rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between text-[10px] text-gray-500">
              <span>1 000 DA</span>
              <span>15 000 DA</span>
            </div>
          </div>
        </aside>

        {/* SECTION PRODUITS (Compteur + Grille + Pagination) */}
        <section className="lg:col-span-3 space-y-6">
          {/* Compteur de résultats */}
          <div className="flex justify-between items-center text-xs text-gray-500 font-sans font-light">
            <span>
              {produitsFiltres.length} {produitsFiltres.length > 1 ? 'produits trouvés' : 'produit trouvé'}
            </span>
            {rechercheTerm && (
              <span>Recherche : "{rechercheTerm}"</span>
            )}
          </div>

          {/* Grille de produits */}
          <ProductGrid produits={produitsAffiches} chargeant={chargeant} limiteSkeletons={8} />

          {/* Bouton de chargement (simulé) */}
          {!chargeant && produitsFiltres.length > produitsAffiches.length && (
            <div className="flex justify-center pt-8">
              <button
                onClick={chargerPlus}
                disabled={simulerChargementPlus}
                className="flex items-center justify-center gap-2 px-8 py-3.5 bg-dark-surface border border-dark-border hover:border-primary text-white font-display font-bold text-xs uppercase tracking-wider transition-colors min-w-[200px]"
              >
                {simulerChargementPlus ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Chargement...
                  </>
                ) : (
                  'Charger plus de produits'
                )}
              </button>
            </div>
          )}
        </section>
      </div>

      {/* FILTRES DRAWER (MOBILE) */}
      <AnimatePresence>
        {sidebarMobileOuverte && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarMobileOuverte(false)}
            />

            {/* Container Drawer Gauche */}
            <motion.div
              className="relative w-full max-w-xs bg-dark-surface border-r border-dark-border flex flex-col h-full z-10 p-6 overflow-y-auto"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-dark-border pb-4 mb-6">
                <h3 className="text-sm font-display font-bold uppercase tracking-wider text-white">
                  Filtres
                </h3>
                <div className="flex gap-4 items-center">
                  <button
                    onClick={reinitialiserFiltres}
                    className="text-gray-500 hover:text-primary transition-colors text-[10px] uppercase font-display font-medium"
                  >
                    Reset
                  </button>
                  <button
                    onClick={() => setSidebarMobileOuverte(false)}
                    className="text-gray-400 hover:text-white p-1"
                    aria-label="Fermer"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* Contenu Filtres (Mobile) */}
              <div className="space-y-6 flex-grow">
                {/* Catégories */}
                <div className="space-y-3">
                  <h4 className="text-[11px] font-display font-bold uppercase tracking-widest text-primary">Catégorie</h4>
                  <div className="space-y-2.5 text-xs font-sans font-light text-gray-400">
                    <label className="flex items-center gap-2 cursor-pointer hover:text-white">
                      <input
                        type="radio"
                        name="categorieMobile"
                        checked={categorieFiltre === 'tous'}
                        onChange={() => { setCategorieFiltre('tous'); setSidebarMobileOuverte(false); }}
                        className="accent-primary"
                      />
                      Tous les vêtements
                    </label>
                    {CATEGORIES.map((cat) => (
                      <label key={cat.id} className="flex items-center gap-2 cursor-pointer hover:text-white">
                        <input
                          type="radio"
                          name="categorieMobile"
                          checked={categorieFiltre === cat.id}
                          onChange={() => { setCategorieFiltre(cat.id); setSidebarMobileOuverte(false); }}
                          className="accent-primary"
                        />
                        {cat.nom}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Tailles */}
                <div className="space-y-3 border-t border-dark-border/40 pt-4">
                  <h4 className="text-[11px] font-display font-bold uppercase tracking-widest text-primary">Taille</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {listeTailles.map((taille) => (
                      <button
                        key={taille}
                        onClick={() => setTailleFiltre(tailleFiltre === taille ? '' : taille)}
                        className={`px-3 py-1.5 border text-[10px] font-display font-medium uppercase tracking-wider transition-all rounded-sm ${
                          tailleFiltre === taille
                            ? 'bg-primary text-dark border-primary'
                            : 'bg-dark border-dark-border text-white'
                        }`}
                      >
                        {taille}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Couleurs */}
                <div className="space-y-3 border-t border-dark-border/40 pt-4">
                  <h4 className="text-[11px] font-display font-bold uppercase tracking-widest text-primary">Couleur</h4>
                  <div className="flex flex-wrap gap-2">
                    {pastillesCouleurs.map((coul) => (
                      <button
                        key={coul.nom}
                        onClick={() => setCouleurFiltre(couleurFiltre === coul.nom ? '' : coul.nom)}
                        className={`w-6 h-6 rounded-full border flex items-center justify-center relative transition-transform hover:scale-110 ${
                          couleurFiltre === coul.nom ? 'border-primary' : 'border-dark-border'
                        }`}
                        style={{ backgroundColor: coul.code }}
                        title={coul.nom}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-white" style={{ opacity: couleurFiltre === coul.nom ? 1 : 0 }} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Prix */}
                <div className="space-y-3 border-t border-dark-border/40 pt-4">
                  <div className="flex justify-between items-center text-[11px] font-display font-bold uppercase tracking-widest text-primary">
                    <span>Prix Max</span>
                    <span className="text-white font-sans">{prixMaxFiltre} DA</span>
                  </div>
                  <input
                    type="range"
                    min="1000"
                    max="15000"
                    step="500"
                    value={prixMaxFiltre}
                    onChange={(e) => setPrixMaxFiltre(parseInt(e.target.value))}
                    className="w-full h-1 bg-dark-surfaceLight rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-[10px] text-gray-500">
                    <span>1 000 DA</span>
                    <span>15 000 DA</span>
                  </div>
                </div>
              </div>

              {/* Bouton Appliquer */}
              <div className="pt-6 border-t border-dark-border">
                <button
                  onClick={() => setSidebarMobileOuverte(false)}
                  className="w-full py-3 bg-primary text-dark font-display font-bold text-xs uppercase tracking-wider text-center"
                >
                  Appliquer les filtres
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default CataloguePage;
