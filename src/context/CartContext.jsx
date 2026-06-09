import React, { createContext, useState, useEffect, useContext } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [panier, setPanier] = useState([]);
  const [codePromo, setCodePromo] = useState('');
  const [reduction, setReduction] = useState(0); // Pourcentage de réduction, ex: 0.2 pour 20%
  const [erreurCodePromo, setErreurCodePromo] = useState('');
  const [wilayaLivraison, setWilayaLivraison] = useState(null); // Wilaya selectionnée pour les frais
  const [typeLivraison, setTypeLivraison] = useState('domicile'); // 'domicile' ou 'relais'
  const [panierOuvert, setPanierOuvert] = useState(false); // État du drawer panier
  
  // Système de Toast intégré
  const [toast, setToast] = useState({ visible: false, message: '' });

  // Charger le panier depuis le localStorage au démarrage
  useEffect(() => {
    const panierStocke = localStorage.getItem('dzairwear_panier');
    if (panierStocke) {
      try {
        setPanier(JSON.parse(panierStocke));
      } catch (e) {
        console.error('Erreur lors du chargement du panier', e);
      }
    }

    const codePromoStocke = localStorage.getItem('dzairwear_codepromo');
    const reductionStockee = localStorage.getItem('dzairwear_reduction');
    if (codePromoStocke && reductionStockee) {
      setCodePromo(codePromoStocke);
      setReduction(parseFloat(reductionStockee));
    }
  }, []);

  // Sauvegarder le panier dans le localStorage à chaque modification
  useEffect(() => {
    localStorage.setItem('dzairwear_panier', JSON.stringify(panier));
  }, [panier]);

  // Déclencher une notification toast
  const afficherToast = (message) => {
    setToast({ visible: true, message });
    setTimeout(() => {
      setToast({ visible: false, message: '' });
    }, 3000);
  };

  // Ajouter un article au panier
  const ajouterAuPanier = (produit, quantite = 1, taille, couleur) => {
    if (!taille || !couleur) {
      afficherToast("Veuillez sélectionner une taille et une couleur.");
      return false;
    }

    setPanier((panierActuel) => {
      // Générer une clé unique pour l'article basée sur l'id, la taille et le code couleur
      const idCle = `${produit.id}-${taille}-${couleur.code}`;
      
      const indexArticleExistant = panierActuel.findIndex(
        (item) => item.idCle === idCle
      );

      if (indexArticleExistant > -1) {
        // L'article existe déjà avec les mêmes options, on incrémente la quantité
        const nouveauPanier = [...panierActuel];
        nouveauPanier[indexArticleExistant].quantite += quantite;
        afficherToast(`Quantité mise à jour : ${produit.nom} (${taille}) ✓`);
        return nouveauPanier;
      } else {
        // Nouvel article
        const nouvelArticle = {
          idCle,
          id: produit.id,
          nom: produit.nom,
          prix: produit.enSolde ? produit.prixSolde : produit.prix,
          prixInitial: produit.prix,
          enSolde: produit.enSolde,
          image: produit.imagePrincipale,
          taille,
          couleur,
          quantite,
          stockMax: produit.stock
        };
        afficherToast(`${produit.nom} ajouté au panier ✓`);
        return [...panierActuel, nouvelArticle];
      }
    });
    return true;
  };

  // Modifier la quantité d'un article
  const modifierQuantite = (idCle, nouvelleQuantite) => {
    if (nouvelleQuantite < 1) return;
    
    setPanier((panierActuel) =>
      panierActuel.map((item) => {
        if (item.idCle === idCle) {
          // Vérification du stock max
          const quantiteValide = Math.min(nouvelleQuantite, item.stockMax);
          if (quantiteValide !== nouvelleQuantite) {
            afficherToast(`Stock maximal atteint (${item.stockMax} articles disponibles)`);
          }
          return { ...item, quantite: quantiteValide };
        }
        return item;
      })
    );
  };

  // Supprimer un article
  const retirerDuPanier = (idCle) => {
    setPanier((panierActuel) => {
      const article = panierActuel.find(item => item.idCle === idCle);
      if (article) {
        afficherToast(`${article.nom} retiré du panier`);
      }
      return panierActuel.filter((item) => item.idCle !== idCle);
    });
  };

  // Vider complètement le panier
  const viderPanier = () => {
    setPanier([]);
    setCodePromo('');
    setReduction(0);
    localStorage.removeItem('dzairwear_panier');
    localStorage.removeItem('dzairwear_codepromo');
    localStorage.removeItem('dzairwear_reduction');
    afficherToast("Panier vidé");
  };

  // Appliquer le code promo
  const appliquerCodePromo = (code) => {
    setErreurCodePromo('');
    const codeNettoye = code.trim().toUpperCase();
    
    if (codeNettoye === 'DZAIR20') {
      setReduction(0.2); // 20% de réduction
      setCodePromo(codeNettoye);
      localStorage.setItem('dzairwear_codepromo', codeNettoye);
      localStorage.setItem('dzairwear_reduction', '0.2');
      afficherToast("Code promo DZAIR20 (-20%) appliqué !");
      return true;
    } else if (codeNettoye === 'LIVRAISON58') {
      afficherToast("Ce code sera calculé lors du checkout.");
      return true;
    } else if (codeNettoye === '') {
      setReduction(0);
      setCodePromo('');
      localStorage.removeItem('dzairwear_codepromo');
      localStorage.removeItem('dzairwear_reduction');
      return true;
    } else {
      setErreurCodePromo('Code promo invalide');
      return false;
    }
  };

  // Calculer les montants
  const obtenirRecapitulatif = () => {
    const sousTotal = panier.reduce((acc, item) => acc + item.prix * item.quantite, 0);
    const reductionMontant = Math.round(sousTotal * reduction);
    
    // Calcul de la livraison
    let fraisLivraison = 0;
    if (panier.length > 0 && wilayaLivraison) {
      // Si sous-total >= 8000 DA et le panier n'est pas vide -> livraison gratuite (offre dans BANNIERES_PROMO)
      if (sousTotal >= 8000) {
        fraisLivraison = 0;
      } else {
        fraisLivraison = typeLivraison === 'domicile' 
          ? wilayaLivraison.tarifAdom 
          : wilayaLivraison.tarifRelais;
      }
    } else if (panier.length > 0 && !wilayaLivraison) {
      // Par défaut si pas encore de wilaya, on met un tarif de base moyen (Alger domicile)
      fraisLivraison = typeLivraison === 'domicile' ? 400 : 200;
    }

    const total = Math.max(0, sousTotal - reductionMontant + fraisLivraison);
    const nombreArticles = panier.reduce((acc, item) => acc + item.quantite, 0);

    return {
      sousTotal,
      reductionMontant,
      fraisLivraison,
      total,
      nombreArticles
    };
  };

  return (
    <CartContext.Provider
      value={{
        panier,
        codePromo,
        reduction,
        erreurCodePromo,
        wilayaLivraison,
        typeLivraison,
        panierOuvert,
        setPanierOuvert,
        toast,
        ajouterAuPanier,
        modifierQuantite,
        retirerDuPanier,
        viderPanier,
        appliquerCodePromo,
        setWilayaLivraison,
        setTypeLivraison,
        obtenirRecapitulatif,
        afficherToast
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
