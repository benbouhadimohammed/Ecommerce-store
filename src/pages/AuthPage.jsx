import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion as motionFramer, AnimatePresence } from 'framer-motion';
import { Lock, Mail, User, Eye, EyeOff, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { connecterUtilisateur, inscrireUtilisateur } from '../services/api';
import Button from '../components/ui/Button';

export function AuthPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { afficherToast } = useCart();

  // Mode: 'connexion' ou 'inscription'
  // Si le chemin se termine par /inscription, on ouvre l'inscription par défaut
  const estPageInscription = location.pathname.includes('/inscription');
  const [mode, setMode] = useState(estPageInscription ? 'inscription' : 'connexion');

  // Formulaire
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  
  // UI States
  const [voirMotDePasse, setVoirMotDePasse] = useState(false);
  const [chargement, setChargement] = useState(false);
  const [erreurs, setErreurs] = useState({});

  // Validation des champs en temps réel
  const validerChamps = () => {
    const nouvellesErreurs = {};
    
    if (mode === 'inscription' && !prenom.trim()) {
      nouvellesErreurs.prenom = 'Le prénom est requis';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      nouvellesErreurs.email = "L'adresse email est requise";
    } else if (!emailRegex.test(email)) {
      nouvellesErreurs.email = "Format d'adresse email invalide";
    }

    if (!motDePasse) {
      nouvellesErreurs.motDePasse = 'Le mot de passe est requis';
    } else if (motDePasse.length < 6) {
      nouvellesErreurs.motDePasse = 'Le mot de passe doit faire au moins 6 caractères';
    }

    setErreurs(nouvellesErreurs);
    return Object.keys(nouvellesErreurs).length === 0;
  };

  const gererSoumission = async (e) => {
    e.preventDefault();
    if (!validerChamps()) return;

    setChargement(true);
    try {
      if (mode === 'connexion') {
        const reponse = await connecterUtilisateur(email, motDePasse);
        if (reponse.succes) {
          afficherToast(`Ravi de vous revoir, ${reponse.utilisateur.prenom} ! ✓`);
          setTimeout(() => {
            navigate('/compte');
          }, 1000);
        }
      } else {
        const reponse = await inscrireUtilisateur(prenom, email, motDePasse);
        if (reponse.succes) {
          afficherToast(`Bienvenue chez DzairWear, ${reponse.utilisateur.prenom} ! ✓`);
          setTimeout(() => {
            navigate('/compte');
          }, 1000);
        }
      }
    } catch (erreur) {
      console.error(erreur);
      setErreurs({ general: erreur.message || "Une erreur s'est produite lors de l'authentification." });
    } finally {
      setChargement(false);
    }
  };

  const alternerMode = (nouveauMode) => {
    setMode(nouveauMode);
    setErreurs({});
    setPrenom('');
    setEmail('');
    setMotDePasse('');
    // Mettre à jour l'URL sans recharger la page
    window.history.pushState(null, '', nouveauMode === 'inscription' ? '/inscription' : '/connexion');
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      
      <motionFramer.div
        className="max-w-md w-full bg-dark-surface border border-dark-border p-8 rounded-sm shadow-2xl relative"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* En-tête / Toggle Onglets */}
        <div className="flex border-b border-dark-border mb-8">
          <button
            onClick={() => alternerMode('connexion')}
            className={`flex-1 py-4 text-center text-xs font-display font-bold uppercase tracking-wider relative transition-colors ${
              mode === 'connexion' ? 'text-primary' : 'text-gray-500 hover:text-white'
            }`}
          >
            Se Connecter
            {mode === 'connexion' && (
              <motionFramer.div
                layoutId="authTabIndicator"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
              />
            )}
          </button>
          <button
            onClick={() => alternerMode('inscription')}
            className={`flex-1 py-4 text-center text-xs font-display font-bold uppercase tracking-wider relative transition-colors ${
              mode === 'inscription' ? 'text-primary' : 'text-gray-500 hover:text-white'
            }`}
          >
            Créer un compte
            {mode === 'inscription' && (
              <motionFramer.div
                layoutId="authTabIndicator"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
              />
            )}
          </button>
        </div>

        {/* Message d'erreur général */}
        {erreurs.general && (
          <div className="bg-accent-error/10 border border-accent-error/20 text-accent-error px-4 py-3 text-xs rounded-sm mb-6 font-sans">
            {erreurs.general}
          </div>
        )}

        {/* Formulaire coulissant */}
        <form onSubmit={gererSoumission} className="space-y-5 font-sans text-xs">
          
          <AnimatePresence mode="wait">
            {mode === 'inscription' && (
              <motionFramer.div
                key="prenom-input"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-1.5 overflow-hidden"
              >
                <label htmlFor="prenom" className="text-[10px] font-display font-bold uppercase tracking-wider text-gray-400">Prénom *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500 pointer-events-none">
                    <User size={16} />
                  </span>
                  <input
                    type="text"
                    id="prenom"
                    value={prenom}
                    onChange={(e) => setPrenom(e.target.value)}
                    className={`w-full bg-dark border ${erreurs.prenom ? 'border-accent-error' : 'border-dark-border'} pl-10 pr-3 py-2.5 text-white focus:outline-none focus:border-primary rounded-sm`}
                    placeholder="Yacine"
                  />
                </div>
                {erreurs.prenom && <p className="text-accent-error text-[10px] font-light mt-1">{erreurs.prenom}</p>}
              </motionFramer.div>
            )}
          </AnimatePresence>

          {/* Email */}
          <div className="space-y-1.5">
            <label htmlFor="email" className="text-[10px] font-display font-bold uppercase tracking-wider text-gray-400">Adresse Email *</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500 pointer-events-none">
                <Mail size={16} />
              </span>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full bg-dark border ${erreurs.email ? 'border-accent-error' : 'border-dark-border'} pl-10 pr-3 py-2.5 text-white focus:outline-none focus:border-primary rounded-sm`}
                placeholder="adresse@mail.com"
              />
            </div>
            {erreurs.email && <p className="text-accent-error text-[10px] font-light mt-1">{erreurs.email}</p>}
          </div>

          {/* Mot de passe */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label htmlFor="mdp" className="text-[10px] font-display font-bold uppercase tracking-wider text-gray-400">Mot de passe *</label>
              {mode === 'connexion' && (
                <span className="text-gray-500 hover:text-white transition-colors cursor-pointer text-[10px] font-light">
                  Mot de passe oublié ?
                </span>
              )}
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500 pointer-events-none">
                <Lock size={16} />
              </span>
              <input
                type={voirMotDePasse ? 'text' : 'password'}
                id="mdp"
                value={motDePasse}
                onChange={(e) => setMotDePasse(e.target.value)}
                className={`w-full bg-dark border ${erreurs.motDePasse ? 'border-accent-error' : 'border-dark-border'} pl-10 pr-10 py-2.5 text-white focus:outline-none focus:border-primary rounded-sm`}
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setVoirMotDePasse(!voirMotDePasse)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-white"
                aria-label="Afficher le mot de passe"
              >
                {voirMotDePasse ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {erreurs.motDePasse && <p className="text-accent-error text-[10px] font-light mt-1">{erreurs.motDePasse}</p>}
          </div>

          {/* Bouton de Soumission */}
          <Button
            type="submit"
            variant="primary"
            size="md"
            className="w-full mt-6 h-12"
            isLoading={chargement}
          >
            {mode === 'connexion' ? 'Se connecter' : 'Créer un compte'}
          </Button>

          {/* Information complémentaire */}
          <p className="text-[11px] text-gray-500 text-center font-light mt-4 leading-relaxed">
            En continuant, vous acceptez les conditions générales de DzairWear et notre politique de confidentialité.
          </p>

        </form>

      </motionFramer.div>
      
    </div>
  );
}

export default AuthPage;
