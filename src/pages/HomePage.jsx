import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Percent, ShieldCheck, Truck } from 'lucide-react';
import { PRODUITS, CATEGORIES, BANNIERES_PROMO } from '../data/mockData';
import ProductGrid from '../components/product/ProductGrid';
import ProductCarousel from '../components/product/ProductCarousel';

export function HomePage() {
  const [indexBanniere, setIndexBanniere] = useState(0);

  // Auto-scroll pour le slider Hero toutes les 6 secondes
  useEffect(() => {
    const timer = setInterval(() => {
      setIndexBanniere((prev) => (prev + 1) % BANNIERES_PROMO.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const bannierePrecedente = () => {
    setIndexBanniere((prev) => (prev - 1 + BANNIERES_PROMO.length) % BANNIERES_PROMO.length);
  };

  const banniereSuivante = () => {
    setIndexBanniere((prev) => (prev + 1) % BANNIERES_PROMO.length);
  };

  // Filtrer les données mockées pour les sections correspondantes
  const nouveautes = PRODUITS.filter(p => p.nouveau).slice(0, 8);
  const meilleuresVentes = PRODUITS.filter(p => p.meilleureVente);

  // Marque partenaires fictives
  const marquesPartenaires = [
    { nom: 'Makam Tech', logo: 'MAKAM TECH' },
    { nom: 'Nomad Wear', logo: 'NOMAD WEAR' },
    { nom: 'El-Bahdja', logo: 'EL-BAHDJA' },
    { nom: 'Sirocco Co', logo: 'SIROCCO CO' },
    { nom: 'Sidi Bou', logo: 'SIDI BOU' }
  ];

  // Variantes d'animation pour le stagger du Hero
  const conteneurHeroVar = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemHeroVar = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <div className="space-y-20 pb-20 overflow-hidden">
      
      {/* SECTION 1: HERO SLIDER PLEIN ÉCRAN */}
      <section className="relative h-[85vh] sm:h-[90vh] bg-black overflow-hidden -mt-[76px] md:-mt-[84px]">
        {/* Navigation du Slider */}
        <button
          onClick={bannierePrecedente}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center rounded-full bg-black/40 hover:bg-primary/80 hover:text-dark text-white border border-white/10 transition-all duration-300"
          aria-label="Bannière précédente"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={banniereSuivante}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center rounded-full bg-black/40 hover:bg-primary/80 hover:text-dark text-white border border-white/10 transition-all duration-300"
          aria-label="Bannière suivante"
        >
          <ChevronRight size={24} />
        </button>

        {/* Slides */}
        <AnimatePresence mode="wait">
          {BANNIERES_PROMO.map((banniere, idx) => (
            idx === indexBanniere && (
              <div key={banniere.id} className="absolute inset-0 w-full h-full">
                {/* Image de fond avec overlay sombre */}
                <motion.div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{ backgroundImage: `url(${banniere.image})` }}
                  initial={{ scale: 1.08, opacity: 0 }}
                  animate={{ scale: 1, opacity: 0.6 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ duration: 1 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent" />

                {/* Contenu Texte Centré / Alignement gauche */}
                <div className="absolute inset-0 flex items-center">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <motion.div
                      className="max-w-2xl text-left space-y-6"
                      variants={conteneurHeroVar}
                      initial="hidden"
                      animate="show"
                    >
                      {/* Badge */}
                      <motion.span
                        className="inline-block px-3 py-1 bg-primary text-dark font-display font-extrabold text-[10px] uppercase tracking-widest rounded-sm"
                        variants={itemHeroVar}
                      >
                        {banniere.badge}
                      </motion.span>

                      {/* Titre */}
                      <motion.h1
                        className="text-4xl sm:text-5xl lg:text-7xl font-display font-extrabold tracking-tight leading-none text-white drop-shadow-md"
                        variants={itemHeroVar}
                      >
                        {banniere.titre}
                      </motion.h1>

                      {/* Sous-titre */}
                      <motion.p
                        className="text-base sm:text-lg text-gray-300 font-sans font-light max-w-lg leading-relaxed drop-shadow"
                        variants={itemHeroVar}
                      >
                        {banniere.sousTitre}
                      </motion.p>

                      {/* CTA */}
                      <motion.div variants={itemHeroVar} className="pt-2">
                        <Link
                          to={banniere.lien}
                          className="inline-flex items-center gap-3 px-8 py-4 bg-white hover:bg-primary text-dark hover:text-dark font-display font-bold text-xs uppercase tracking-wider transition-all duration-300 rounded-sm shadow-xl hover:shadow-primary/20"
                        >
                          Découvrir la collection
                          <ArrowRight size={14} />
                        </Link>
                      </motion.div>
                    </motion.div>
                  </div>
                </div>
              </div>
            )
          ))}
        </AnimatePresence>

        {/* Slide Indicators (dots) */}
        <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2.5 z-30">
          {BANNIERES_PROMO.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setIndexBanniere(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                idx === indexBanniere ? 'bg-primary w-8' : 'bg-white/40'
              }`}
              aria-label={`Aller à la slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* SECTION 2: AVANTAGES RAPIDES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 px-8 bg-dark-surface border border-dark-border rounded-sm">
          <div className="flex items-center gap-4 py-4 sm:border-r border-dark-border last:border-0">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-dark text-primary border border-primary/20">
              <Truck size={20} />
            </div>
            <div>
              <h4 className="text-xs font-display font-bold text-white uppercase">Livraison 58 Wilayas</h4>
              <p className="text-[11px] text-gray-500 font-light mt-0.5">À domicile ou en point relais très rapidement</p>
            </div>
          </div>
          <div className="flex items-center gap-4 py-4 sm:border-r border-dark-border last:border-0 sm:pl-6">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-dark text-primary border border-primary/20">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h4 className="text-xs font-display font-bold text-white uppercase">Paiement Sécurisé</h4>
              <p className="text-[11px] text-gray-500 font-light mt-0.5">Payez en cash à la livraison ou en ligne (CIB)</p>
            </div>
          </div>
          <div className="flex items-center gap-4 py-4 sm:pl-6">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-dark text-primary border border-primary/20">
              <Percent size={20} />
            </div>
            <div>
              <h4 className="text-xs font-display font-bold text-white uppercase">Qualité Supérieure</h4>
              <p className="text-[11px] text-gray-500 font-light mt-0.5">Coton lourd peigné et coutures renforcées</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CATÉGORIES (Homme/Femme/Enfant/Accessoires) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center md:text-left">
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-white">
            Catégories
          </h2>
          <p className="text-xs text-gray-500 font-light mt-1">Explorez nos différentes sélections streetwear</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat) => (
            <motion.div
              key={cat.id}
              className="relative aspect-[3/4] overflow-hidden group border border-dark-border cursor-pointer bg-neutral-900 rounded-sm"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
            >
              {/* Image de fond */}
              <img
                src={cat.image}
                alt={cat.nom}
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-60 group-hover:opacity-75"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/95 via-dark/30 to-transparent" />

              {/* Contenu textuel */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <h3 className="text-lg font-display font-bold text-white uppercase tracking-wider">
                  {cat.nom}
                </h3>
                <p className="text-[11px] text-gray-400 font-sans font-light mt-1 line-clamp-2 max-w-[200px] leading-relaxed">
                  {cat.description}
                </p>
                <Link
                  to={`/catalogue?categorie=${cat.id}`}
                  className="inline-flex items-center gap-1.5 text-xs text-primary font-display font-medium uppercase mt-4 hover:text-white transition-colors"
                >
                  Découvrir
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* BANNIÈRE FLASH PROMO INTERMÉDIAIRE (Animée) */}
      <section className="bg-primary py-8 overflow-hidden relative border-y border-primary-dark">
        <div className="flex whitespace-nowrap gap-12 font-display font-extrabold text-xs sm:text-sm tracking-widest text-dark uppercase">
          <motion.div
            className="flex gap-12 shrink-0 justify-around min-w-full"
            animate={{ x: [0, -1000] }}
            transition={{ ease: "linear", duration: 18, repeat: Infinity }}
          >
            <span>🚀 LIVRAISON RAPIDE SUR 58 WILAYAS</span>
            <span>⚡ -20% SUR LA COLLECTION AVEC LE CODE : DZAIR20</span>
            <span>🔥 STYLE STREETWEAR ALGÉRIEN UNIQUE</span>
            <span>📦 COMMANDE CASH À LA LIVRAISON</span>
          </motion.div>
          <motion.div
            className="flex gap-12 shrink-0 justify-around min-w-full"
            aria-hidden="true"
            animate={{ x: [0, -1000] }}
            transition={{ ease: "linear", duration: 18, repeat: Infinity }}
          >
            <span>🚀 LIVRAISON RAPIDE SUR 58 WILAYAS</span>
            <span>⚡ -20% SUR LA COLLECTION AVEC LE CODE : DZAIR20</span>
            <span>🔥 STYLE STREETWEAR ALGÉRIEN UNIQUE</span>
            <span>📦 COMMANDE CASH À LA LIVRAISON</span>
          </motion.div>
        </div>
      </section>

      {/* SECTION 4: NOUVEAUTÉS (Grille de 8 produits) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-end justify-between border-b border-dark-border pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-display font-extrabold text-white">
              Nouveautés
            </h2>
            <p className="text-xs text-gray-500 font-light mt-1">Les dernières coupes fraichement sorties</p>
          </div>
          <Link
            to="/catalogue?tri=nouveautes"
            className="hidden sm:inline-flex items-center gap-2 text-xs font-display font-medium text-primary hover:text-white uppercase tracking-wider transition-colors"
          >
            Voir tout
            <ArrowRight size={14} />
          </Link>
        </div>

        <ProductGrid produits={nouveautes} />

        <div className="text-center sm:hidden pt-4">
          <Link
            to="/catalogue?tri=nouveautes"
            className="inline-flex items-center justify-center gap-2 w-full py-3 bg-dark-surface border border-dark-border text-xs font-display font-medium text-white uppercase tracking-wider"
          >
            Voir toutes les nouveautés
            <ArrowRight size={12} />
          </Link>
        </div>
      </section>

      {/* SECTION 5: MEILLEURES VENTES (Carousel horizontal) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-dark-border pb-4">
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-white">
            Meilleures Ventes
          </h2>
          <p className="text-xs text-gray-500 font-light mt-1">Les articles les plus prisés de notre communauté</p>
        </div>

        <ProductCarousel produits={meilleuresVentes} />
      </section>

      {/* SECTION 6: LOGOS MARQUES / PARTENAIRES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-t border-b border-dark-border/40">
        <div className="text-center mb-8">
          <span className="text-[10px] text-gray-500 uppercase tracking-widest font-display font-bold block">
            Nos Partenaires & Créateurs
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 items-center justify-items-center opacity-40 hover:opacity-60 transition-opacity duration-300">
          {marquesPartenaires.map((marque, idx) => (
            <div
              key={idx}
              className="text-white font-display font-black tracking-widest text-sm sm:text-base border border-dashed border-gray-700 px-4 py-2 hover:border-primary hover:text-primary transition-all duration-200"
            >
              {marque.logo}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default HomePage;
