import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, Mail, Phone, MapPin } from 'lucide-react';
import { useCart } from '../../context/CartContext';

/**
 * Footer global du site avec newsletter et liens utiles
 */
export function Footer() {
  const [emailNewsletter, setEmailNewsletter] = useState('');
  const { afficherToast } = useCart();

  const handleInscriptionNewsletter = (e) => {
    e.preventDefault();
    if (emailNewsletter.trim()) {
      afficherToast("Inscription à la newsletter validée ! ✓");
      setEmailNewsletter('');
    }
  };

  return (
    <footer className="bg-black border-t border-dark-border text-gray-400 font-sans font-light">
      {/* Section Principale */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Colonne 1: A propos */}
        <div className="space-y-4">
          <Link to="/" className="inline-block focus:outline-none">
            <span className="font-display font-extrabold text-xl uppercase tracking-widest text-white">
              DZAIR<span className="text-primary">WEAR</span>
            </span>
          </Link>
          <p className="text-xs leading-relaxed max-w-[280px]">
            Marque de streetwear algérienne premium inspirée du style de vie urbain d'Alger. Des coupes oversize modernes, des finitions parfaites et des designs inspirés de notre culture locale.
          </p>
          <div className="flex gap-4 pt-2">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer" 
              className="text-gray-500 hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className="w-[18px] h-[18px]">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noreferrer" 
              className="text-gray-500 hover:text-primary transition-colors"
              aria-label="Facebook"
            >
              <svg fill="currentColor" viewBox="0 0 24 24" className="w-[18px] h-[18px]">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.8z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Colonne 2: Boutique */}
        <div>
          <h4 className="font-display font-bold text-xs uppercase tracking-wider text-white mb-4">
            Boutique
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li>
              <Link to="/catalogue?categorie=homme" className="hover:text-white transition-colors">Homme</Link>
            </li>
            <li>
              <Link to="/catalogue?categorie=femme" className="hover:text-white transition-colors">Femme</Link>
            </li>
            <li>
              <Link to="/catalogue?categorie=enfant" className="hover:text-white transition-colors">Enfant</Link>
            </li>
            <li>
              <Link to="/catalogue?categorie=accessoires" className="hover:text-white transition-colors">Accessoires</Link>
            </li>
            <li>
              <Link to="/catalogue" className="hover:text-white transition-colors text-primary">Tous les produits</Link>
            </li>
          </ul>
        </div>

        {/* Colonne 3: Service Client */}
        <div>
          <h4 className="font-display font-bold text-xs uppercase tracking-wider text-white mb-4">
            Service Client
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li>
              <span className="hover:text-white transition-colors cursor-pointer">Guide des tailles</span>
            </li>
            <li>
              <span className="hover:text-white transition-colors cursor-pointer">Livraison & Retours (58 Wilayas)</span>
            </li>
            <li>
              <span className="hover:text-white transition-colors cursor-pointer">FAQ</span>
            </li>
            <li>
              <Link to="/compte" className="hover:text-white transition-colors">Suivi de commande</Link>
            </li>
            <li>
              <span className="hover:text-white transition-colors cursor-pointer">Conditions Générales de Vente</span>
            </li>
          </ul>
        </div>

        {/* Colonne 4: Newsletter & Contact */}
        <div className="space-y-4">
          <h4 className="font-display font-bold text-xs uppercase tracking-wider text-white mb-4">
            Newsletter & Contact
          </h4>
          <p className="text-xs">
            Abonnez-vous pour recevoir les nouveautés et les codes promotionnels exclusifs.
          </p>
          <form onSubmit={handleInscriptionNewsletter} className="flex border-b border-dark-border focus-within:border-primary pb-1">
            <input
              type="email"
              placeholder="Votre email"
              value={emailNewsletter}
              onChange={(e) => setEmailNewsletter(e.target.value)}
              className="bg-transparent text-xs text-white placeholder-gray-600 focus:outline-none w-full py-1.5"
              required
            />
            <button
              type="submit"
              className="text-gray-400 hover:text-primary p-1.5"
              aria-label="S'inscrire"
            >
              <Send size={14} />
            </button>
          </form>

          {/* Coordonnées de contact */}
          <div className="pt-3 space-y-2 text-xs text-gray-500">
            <div className="flex items-center gap-2">
              <Phone size={14} className="text-gray-600" />
              <span>0799 86 87 66 (10h - 18h)</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={14} className="text-gray-600" />
              <span>contact@dzairwear.dz</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin size={14} className="text-gray-600 mt-0.5" />
              <span> Alger, Algérie</span>
            </div>
          </div>
        </div>

      </div>

      {/* Barre copyright */}
      <div className="border-t border-dark-border/40 py-6 bg-dark-surface/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px]">
          <p>© {new Date().getFullYear()} DZAIRWEAR. Tous droits réservés.</p>
          <div className="flex items-center gap-4 text-gray-500">
            <span></span>
            <span>|</span>
            <span className="flex items-center gap-1">
              
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
