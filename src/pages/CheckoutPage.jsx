import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, CreditCard, DollarSign, MapPin, Truck, ChevronRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { WILAYAS } from '../data/mockData';
import { formatPrice } from '../utils/formatPrice';
import { creerCommande } from '../services/api';
import Button from '../components/ui/Button';
import CartSummary from '../components/cart/CartSummary';

export function CheckoutPage() {
  const navigate = useNavigate();
  const {
    panier,
    wilayaLivraison,
    setWilayaLivraison,
    typeLivraison,
    setTypeLivraison,
    obtenirRecapitulatif,
    viderPanier,
    afficherToast
  } = useCart();

  // Rediriger si le panier est vide (sauf si commande validée)
  useEffect(() => {
    if (panier.length === 0 && !commandeValidee) {
      navigate('/panier');
    }
  }, [panier, navigate]);

  // État des étapes : 1 = Infos, 2 = Livraison, 3 = Paiement/Confirmation
  const [etapeActuelle, setEtapeActuelle] = useState(1);

  // État du formulaire
  const [formulaire, setFormulaire] = useState({
    prenom: '',
    nom: '',
    telephone: '',
    adresse: '',
    codeWilaya: ''
  });

  const [erreurs, setErreurs] = useState({});
  const [modePaiement, setModePaiement] = useState('cash'); // 'cash' (à la livraison) | 'cib' (CIB/Edahabia)
  const [commandeValidee, setCommandeValidee] = useState(false);
  const [recapCommande, setRecapCommande] = useState(null);
  const [soumissionEnCours, setSoumissionEnCours] = useState(false);

  const { sousTotal, reductionMontant, fraisLivraison, total } = obtenirRecapitulatif();

  // Mettre à jour la wilaya de livraison en fonction de la sélection du formulaire
  const gererChangementWilaya = (e) => {
    const code = e.target.value;
    setFormulaire({ ...formulaire, codeWilaya: code });
    
    const wilayaSelectionnee = WILAYAS.find(w => w.code === code);
    if (wilayaSelectionnee) {
      setWilayaLivraison(wilayaSelectionnee);
    } else {
      setWilayaLivraison(null);
    }
  };

  // Validation des étapes
  const validerInfos = () => {
    const nouvellesErreurs = {};
    if (!formulaire.prenom.trim()) nouvellesErreurs.prenom = 'Prénom requis';
    if (!formulaire.nom.trim()) nouvellesErreurs.nom = 'Nom requis';
    
    // Validation téléphone algérien rudimentaire (05, 06, 07 suivi de 8 chiffres)
    const telRegex = /^(05|06|07)[0-9]{8}$/;
    if (!formulaire.telephone.trim()) {
      nouvellesErreurs.telephone = 'Téléphone requis';
    } else if (!telRegex.test(formulaire.telephone.replace(/\s+/g, ''))) {
      nouvellesErreurs.telephone = 'Numéro de téléphone invalide (ex: 0550123456)';
    }

    if (!formulaire.adresse.trim()) nouvellesErreurs.adresse = 'Adresse requise';
    if (!formulaire.codeWilaya) nouvellesErreurs.codeWilaya = 'Veuillez choisir une wilaya';

    setErreurs(nouvellesErreurs);
    return Object.keys(nouvellesErreurs).length === 0;
  };

  const passerAEtape2 = (e) => {
    e.preventDefault();
    if (validerInfos()) {
      setEtapeActuelle(2);
    } else {
      afficherToast("Veuillez remplir correctement les champs requis.");
    }
  };

  const passerAEtape3 = () => {
    setEtapeActuelle(3);
  };

  // Traiter la commande finale
  const gererValidationCommande = async () => {
    setSoumissionEnCours(true);
    
    const donneesCommande = {
      client: {
        prenom: formulaire.prenom,
        nom: formulaire.nom,
        telephone: formulaire.telephone,
        adresse: formulaire.adresse,
        wilaya: wilayaLivraison?.nom
      },
      articles: panier.map(item => ({
        produit_id: item.id,
        nom: item.nom,
        taille: item.taille,
        couleur: item.couleur.nom,
        quantite: item.quantite,
        prix: item.prix
      })),
      recap: {
        sousTotal,
        reduction: reductionMontant,
        livraison: fraisLivraison,
        total,
        modeLivraison: typeLivraison,
        modePaiement: modePaiement
      }
    };

    try {
      const reponse = await creerCommande(donneesCommande);
      if (reponse.succes) {
        setRecapCommande({
          id: reponse.commandeId,
          total: total,
          client: donneesCommande.client,
          recap: donneesCommande.recap
        });
        setCommandeValidee(true);
        viderPanier(); // Vider le panier après validation
      }
    } catch (err) {
      console.error(err);
      afficherToast("Erreur lors de la validation. Réessayez.");
    } finally {
      setSoumissionEnCours(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* 1. ÉCRAN DE VALIDATION DE COMMANDE AVEC SUCCÈS */}
      {commandeValidee && recapCommande ? (
        <motion.div
          className="max-w-xl mx-auto py-16 px-6 text-center space-y-8 bg-dark-surface border border-dark-border rounded-sm"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <div className="w-16 h-16 bg-accent-success/10 text-accent-success border border-accent-success/20 rounded-full flex items-center justify-center mx-auto">
            <Check size={32} className="animate-pulse" />
          </div>

          <div className="space-y-2">
            <h1 className="text-xl sm:text-2xl font-display font-extrabold text-white uppercase">
              Commande Confirmée !
            </h1>
            <p className="text-xs text-gray-500">
              Référence de votre commande : <strong className="text-white">{recapCommande.id}</strong>
            </p>
          </div>

          <p className="text-xs text-gray-400 font-sans font-light max-w-sm mx-auto leading-relaxed">
            Merci <strong className="text-white">{recapCommande.client.prenom}</strong> pour votre commande. Notre équipe vous appellera par téléphone au <strong className="text-white">{recapCommande.client.telephone}</strong> pour confirmer la livraison.
          </p>

          {/* Récapitulatif rapide */}
          <div className="border-t border-b border-dark-border py-4 font-sans text-xs text-left max-w-md mx-auto space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-500">Destinataire:</span>
              <span className="text-white font-medium">{recapCommande.client.prenom} {recapCommande.client.nom}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Wilaya de livraison:</span>
              <span className="text-white font-medium">{recapCommande.client.wilaya}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Livraison:</span>
              <span className="text-white font-medium capitalize">{recapCommande.recap.modeLivraison === 'domicile' ? 'À domicile' : 'Point relais'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Mode de paiement:</span>
              <span className="text-white font-medium">{recapCommande.recap.modePaiement === 'cash' ? 'Cash à la livraison' : 'Carte CIB / Edahabia'}</span>
            </div>
            <div className="flex justify-between border-t border-dark-border/40 pt-2 font-display font-bold text-white">
              <span>Total à payer:</span>
              <span className="text-primary">{formatPrice(recapCommande.total)}</span>
            </div>
          </div>

          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-primary text-dark font-display font-bold text-xs uppercase tracking-wider rounded-sm hover:bg-primary-light transition-colors"
          >
            Retourner à l'accueil
          </Link>
        </motion.div>
      ) : (
        /* 2. FORMULAIRE DE CHECKOUT MULTI-ÉTAPES */
        <div className="space-y-8">
          
          {/* Fil d'Ariane / Étapes */}
          <div className="flex items-center justify-center gap-2 sm:gap-6 font-display font-bold text-[10px] sm:text-xs uppercase tracking-wider text-gray-500">
            <span className={etapeActuelle >= 1 ? 'text-primary' : 'text-gray-600'}>
              1. Informations
            </span>
            <ChevronRight size={14} className="text-gray-700" />
            <span className={etapeActuelle >= 2 ? 'text-primary' : 'text-gray-600'}>
              2. Livraison
            </span>
            <ChevronRight size={14} className="text-gray-700" />
            <span className={etapeActuelle >= 3 ? 'text-primary' : 'text-gray-600'}>
              3. Paiement
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Formulaires Étapes (Gauche) */}
            <div className="lg:col-span-2 bg-dark-surface border border-dark-border p-6 rounded-sm space-y-8">
              
              <AnimatePresence mode="wait">
                
                {/* ÉTAPE 1: INFORMATIONS CLIENT */}
                {etapeActuelle === 1 && (
                  <motion.div
                    key="etape1"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <h2 className="text-sm font-display font-bold uppercase tracking-wider text-white border-b border-dark-border pb-3">
                      Informations de livraison
                    </h2>

                    <form onSubmit={passerAEtape2} className="space-y-4 font-sans text-xs">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label htmlFor="prenom" className="text-[10px] font-display font-bold uppercase tracking-wider text-gray-400">Prénom *</label>
                          <input
                            type="text"
                            id="prenom"
                            value={formulaire.prenom}
                            onChange={(e) => setFormulaire({ ...formulaire, prenom: e.target.value })}
                            className={`w-full bg-dark border ${erreurs.prenom ? 'border-accent-error' : 'border-dark-border'} px-3 py-2.5 text-white focus:outline-none focus:border-primary rounded-sm`}
                            placeholder="Yacine"
                          />
                          {erreurs.prenom && <p className="text-accent-error text-[10px] font-light mt-1">{erreurs.prenom}</p>}
                        </div>
                        <div className="space-y-1.5">
                          <label htmlFor="nom" className="text-[10px] font-display font-bold uppercase tracking-wider text-gray-400">Nom *</label>
                          <input
                            type="text"
                            id="nom"
                            value={formulaire.nom}
                            onChange={(e) => setFormulaire({ ...formulaire, nom: e.target.value })}
                            className={`w-full bg-dark border ${erreurs.nom ? 'border-accent-error' : 'border-dark-border'} px-3 py-2.5 text-white focus:outline-none focus:border-primary rounded-sm`}
                            placeholder="Brahimi"
                          />
                          {erreurs.nom && <p className="text-accent-error text-[10px] font-light mt-1">{erreurs.nom}</p>}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="telephone" className="text-[10px] font-display font-bold uppercase tracking-wider text-gray-400">N° de téléphone (Algérie) *</label>
                        <input
                          type="tel"
                          id="telephone"
                          value={formulaire.telephone}
                          onChange={(e) => setFormulaire({ ...formulaire, telephone: e.target.value })}
                          className={`w-full bg-dark border ${erreurs.telephone ? 'border-accent-error' : 'border-dark-border'} px-3 py-2.5 text-white focus:outline-none focus:border-primary rounded-sm`}
                          placeholder="Ex: 0550123456"
                        />
                        <span className="text-[9px] text-gray-500 block font-light">Nous vous appellerons sur ce numéro pour confirmer l'expédition.</span>
                        {erreurs.telephone && <p className="text-accent-error text-[10px] font-light mt-1">{erreurs.telephone}</p>}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="md:col-span-1 space-y-1.5">
                          <label htmlFor="wilaya" className="text-[10px] font-display font-bold uppercase tracking-wider text-gray-400">Wilaya *</label>
                          <div className="relative">
                            <select
                              id="wilaya"
                              value={formulaire.codeWilaya}
                              onChange={gererChangementWilaya}
                              className={`w-full appearance-none bg-dark border ${erreurs.codeWilaya ? 'border-accent-error' : 'border-dark-border'} px-3 py-2.5 pr-10 text-white focus:outline-none focus:border-primary rounded-sm cursor-pointer`}
                            >
                              <option value="">Sélectionnez</option>
                              {WILAYAS.map((wil) => (
                                <option key={wil.code} value={wil.code}>
                                  {wil.code} - {wil.nom}
                                </option>
                              ))}
                            </select>
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">▼</span>
                          </div>
                          {erreurs.codeWilaya && <p className="text-accent-error text-[10px] font-light mt-1">{erreurs.codeWilaya}</p>}
                        </div>

                        <div className="md:col-span-2 space-y-1.5">
                          <label htmlFor="adresse" className="text-[10px] font-display font-bold uppercase tracking-wider text-gray-400">Adresse Complète *</label>
                          <input
                            type="text"
                            id="adresse"
                            value={formulaire.adresse}
                            onChange={(e) => setFormulaire({ ...formulaire, adresse: e.target.value })}
                            className={`w-full bg-dark border ${erreurs.adresse ? 'border-accent-error' : 'border-dark-border'} px-3 py-2.5 text-white focus:outline-none focus:border-primary rounded-sm`}
                            placeholder="N° de rue, quartier, bâtiment..."
                          />
                          {erreurs.adresse && <p className="text-accent-error text-[10px] font-light mt-1">{erreurs.adresse}</p>}
                        </div>
                      </div>

                      <div className="pt-6 border-t border-dark-border/40 flex justify-end">
                        <Button
                          type="submit"
                          variant="primary"
                          size="md"
                        >
                          Continuer vers Livraison
                        </Button>
                      </div>
                    </form>
                  </motion.div>
                )}

                {/* ÉTAPE 2: MODE DE LIVRAISON */}
                {etapeActuelle === 2 && (
                  <motion.div
                    key="etape2"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <h2 className="text-sm font-display font-bold uppercase tracking-wider text-white border-b border-dark-border pb-3">
                      Mode de livraison
                    </h2>

                    <div className="space-y-4">
                      {/* Livraison à domicile */}
                      <div
                        onClick={() => setTypeLivraison('domicile')}
                        className={`flex items-start gap-4 p-4 border rounded-sm cursor-pointer transition-colors ${
                          typeLivraison === 'domicile'
                            ? 'bg-dark border-primary'
                            : 'bg-dark-surface border-dark-border hover:border-gray-500'
                        }`}
                      >
                        <input
                          type="radio"
                          name="livraison"
                          checked={typeLivraison === 'domicile'}
                          onChange={() => setTypeLivraison('domicile')}
                          className="accent-primary mt-1"
                        />
                        <div className="flex-grow space-y-1 font-sans text-xs">
                          <div className="flex justify-between items-baseline">
                            <h4 className="font-display font-bold text-white uppercase flex items-center gap-1.5">
                              <Truck size={14} className="text-primary" />
                              À Domicile (Yalidine)
                            </h4>
                            <span className="font-semibold text-primary">
                              {fraisLivraison === 0 ? 'Gratuit' : formatPrice(wilayaLivraison?.tarifAdom)}
                            </span>
                          </div>
                          <p className="text-gray-400 font-light">Livraison directement à votre adresse fournie sous 3 à 5 jours.</p>
                        </div>
                      </div>

                      {/* Livraison en point relais */}
                      <div
                        onClick={() => setTypeLivraison('relais')}
                        className={`flex items-start gap-4 p-4 border rounded-sm cursor-pointer transition-colors ${
                          typeLivraison === 'relais'
                            ? 'bg-dark border-primary'
                            : 'bg-dark-surface border-dark-border hover:border-gray-500'
                        }`}
                      >
                        <input
                          type="radio"
                          name="livraison"
                          checked={typeLivraison === 'relais'}
                          onChange={() => setTypeLivraison('relais')}
                          className="accent-primary mt-1"
                        />
                        <div className="flex-grow space-y-1 font-sans text-xs">
                          <div className="flex justify-between items-baseline">
                            <h4 className="font-display font-bold text-white uppercase flex items-center gap-1.5">
                              <MapPin size={14} className="text-primary" />
                              Point Relais Bureau Yalidine
                            </h4>
                            <span className="font-semibold text-primary">
                              {fraisLivraison === 0 ? 'Gratuit' : formatPrice(wilayaLivraison?.tarifRelais)}
                            </span>
                          </div>
                          <p className="text-gray-400 font-light">Récupérez votre colis dans le bureau Yalidine de votre wilaya.</p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-dark-border/40 flex justify-between">
                      <Button
                        onClick={() => setEtapeActuelle(1)}
                        variant="secondary"
                        size="md"
                      >
                        Retour aux infos
                      </Button>
                      <Button
                        onClick={passerAEtape3}
                        variant="primary"
                        size="md"
                      >
                        Passer au paiement
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* ÉTAPE 3: MODE DE PAIEMENT & CONFIRMATION */}
                {etapeActuelle === 3 && (
                  <motion.div
                    key="etape3"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <h2 className="text-sm font-display font-bold uppercase tracking-wider text-white border-b border-dark-border pb-3">
                      Méthode de paiement
                    </h2>

                    <div className="space-y-4">
                      {/* Paiement Cash à la livraison */}
                      <div
                        onClick={() => setModePaiement('cash')}
                        className={`flex items-start gap-4 p-4 border rounded-sm cursor-pointer transition-colors ${
                          modePaiement === 'cash'
                            ? 'bg-dark border-primary'
                            : 'bg-dark-surface border-dark-border hover:border-gray-500'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paiement"
                          checked={modePaiement === 'cash'}
                          onChange={() => setModePaiement('cash')}
                          className="accent-primary mt-1"
                        />
                        <div className="flex-grow space-y-1 font-sans text-xs">
                          <h4 className="font-display font-bold text-white uppercase flex items-center gap-1.5">
                            <DollarSign size={14} className="text-primary" />
                            Paiement cash à la livraison
                          </h4>
                          <p className="text-gray-400 font-light">Réglez le montant en liquide directement au livreur lors de la réception de votre colis.</p>
                        </div>
                      </div>

                      {/* Paiement par Carte CIB / Edahabia */}
                      <div
                        onClick={() => setModePaiement('cib')}
                        className={`flex items-start gap-4 p-4 border rounded-sm cursor-pointer transition-colors ${
                          modePaiement === 'cib'
                            ? 'bg-dark border-primary'
                            : 'bg-dark-surface border-dark-border hover:border-gray-500'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paiement"
                          checked={modePaiement === 'cib'}
                          onChange={() => setModePaiement('cib')}
                          className="accent-primary mt-1"
                        />
                        <div className="flex-grow space-y-1 font-sans text-xs">
                          <h4 className="font-display font-bold text-white uppercase flex items-center gap-1.5 text-gray-500">
                            <CreditCard size={14} className="text-gray-600" />
                            Carte CIB / Edahabia (Bientôt disponible)
                          </h4>
                          <p className="text-gray-500 font-light">Service de paiement électronique direct en cours d'intégration avec la Satim.</p>
                        </div>
                      </div>
                    </div>

                    {/* Récap final d'adresse */}
                    <div className="bg-dark p-4 border border-dark-border rounded-sm font-sans text-xs text-gray-400 space-y-2">
                      <h4 className="font-display font-bold text-[10px] text-white uppercase tracking-wider">Récapitulatif de la livraison</h4>
                      <p><strong>Destinataire:</strong> {formulaire.prenom} {formulaire.nom}</p>
                      <p><strong>Adresse:</strong> {formulaire.adresse}, {wilayaLivraison?.nom} ({wilayaLivraison?.code})</p>
                      <p><strong>Téléphone:</strong> {formulaire.telephone}</p>
                    </div>

                    <div className="pt-6 border-t border-dark-border/40 flex justify-between">
                      <Button
                        onClick={() => setEtapeActuelle(2)}
                        variant="secondary"
                        size="md"
                        disabled={soumissionEnCours}
                      >
                        Retour
                      </Button>
                      <Button
                        onClick={gererValidationCommande}
                        variant="primary"
                        size="md"
                        isLoading={soumissionEnCours}
                      >
                        Confirmer la commande ({formatPrice(total)})
                      </Button>
                    </div>
                  </motion.div>
                )}
                
              </AnimatePresence>

            </div>

            {/* Récapitulatif commande droit (Desktop) */}
            <div className="space-y-6">
              
              {/* Mini-liste des articles commandés */}
              <div className="bg-dark-surface border border-dark-border p-6 rounded-sm">
                <h3 className="text-xs font-display font-bold uppercase tracking-wider text-white border-b border-dark-border pb-3 mb-4">
                  Articles commandés
                </h3>
                <div className="divide-y divide-dark-border/50 max-h-[200px] overflow-y-auto pr-2 no-scrollbar">
                  {panier.map((item) => (
                    <div key={item.idCle} className="flex gap-3 py-3 items-center">
                      <img src={item.image} alt={item.nom} className="w-10 h-13 object-cover bg-neutral-900" />
                      <div className="flex-grow font-sans text-xs">
                        <h4 className="text-white line-clamp-1">{item.nom}</h4>
                        <p className="text-gray-500 text-[10px] mt-0.5">Qte: {item.quantite} | T: {item.taille}</p>
                      </div>
                      <span className="font-sans text-xs text-white font-medium">{formatPrice(item.prix * item.quantite)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Résumé des totaux */}
              <CartSummary afficherCodePromoForm={false} />
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default CheckoutPage;
