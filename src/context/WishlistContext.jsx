import React, { createContext, useState, useEffect, useContext } from 'react';

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider = ({ children }) => {
  const [favoris, setFavoris] = useState([]);

  // Charger la wishlist depuis le localStorage au démarrage
  useEffect(() => {
    const favorisStockes = localStorage.getItem('dzairwear_favoris');
    if (favorisStockes) {
      try {
        setFavoris(JSON.parse(favorisStockes));
      } catch (e) {
        console.error('Erreur lors du chargement de la wishlist', e);
      }
    }
  }, []);

  // Sauvegarder la wishlist dans le localStorage
  useEffect(() => {
    localStorage.setItem('dzairwear_favoris', JSON.stringify(favoris));
  }, [favoris]);

  // Ajouter ou retirer un produit des favoris
  const basculerFavori = (produit) => {
    setFavoris((favorisActuels) => {
      const existe = favorisActuels.some((item) => item.id === produit.id);
      if (existe) {
        return favorisActuels.filter((item) => item.id !== produit.id);
      } else {
        return [...favorisActuels, {
          id: produit.id,
          nom: produit.nom,
          prix: produit.prix,
          prixSolde: produit.prixSolde,
          enSolde: produit.enSolde,
          imagePrincipale: produit.imagePrincipale,
          categorie: produit.categorie
        }];
      }
    });
  };

  // Vérifier si un produit est dans la wishlist
  const estFavori = (produitId) => {
    return favoris.some((item) => item.id === produitId);
  };

  // Vider les favoris
  const viderFavoris = () => {
    setFavoris([]);
    localStorage.removeItem('dzairwear_favoris');
  };

  return (
    <WishlistContext.Provider
      value={{
        favoris,
        basculerFavori,
        estFavori,
        viderFavoris
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};
