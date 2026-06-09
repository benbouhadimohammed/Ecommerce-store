/**
 * Service API pour DzairWear
 * Prêt à être connecté à un backend PERN (PostgreSQL, Express, React, Node.js).
 * Les appels réels sont commentés et utilisent pour le moment les données fictives (mock data).
 */

import axios from 'axios';
import { PRODUITS, CATEGORIES } from '../data/mockData';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Configuration de base d'axios
const clientApi = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Ajouter le token d'authentification aux requêtes si présent
clientApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/**
 * =========================================================================
 * SERVICES PRODUITS & CATÉGORIES
 * =========================================================================
 */

// Récupérer tous les produits (avec filtres optionnels)
export const obtenirProduits = async (filtres = {}) => {
  /*
  // Code futur pour le backend PERN :
  try {
    const reponse = await clientApi.get('/produits', { params: filtres });
    return reponse.data;
  } catch (erreur) {
    console.error('Erreur lors de la récupération des produits', erreur);
    throw erreur;
  }
  */
  
  // Simulation avec mock data
  let produitsFiltres = [...PRODUITS];
  
  if (filtres.categorie && filtres.categorie !== 'tous') {
    produitsFiltres = produitsFiltres.filter(p => p.categorie === filtres.categorie);
  }
  if (filtres.taille) {
    produitsFiltres = produitsFiltres.filter(p => p.tailles.includes(filtres.taille));
  }
  if (filtres.couleur) {
    produitsFiltres = produitsFiltres.filter(p => p.couleurs.some(c => c.nom === filtres.couleur));
  }
  if (filtres.prixMin) {
    produitsFiltres = produitsFiltres.filter(p => (p.enSolde ? p.prixSolde : p.prix) >= filtres.prixMin);
  }
  if (filtres.prixMax) {
    produitsFiltres = produitsFiltres.filter(p => (p.enSolde ? p.prixSolde : p.prix) <= filtres.prixMax);
  }
  
  return Promise.resolve(produitsFiltres);
};

// Récupérer un produit par son ID
export const obtenirProduitParId = async (id) => {
  /*
  try {
    const reponse = await clientApi.get(`/produits/${id}`);
    return reponse.data;
  } catch (erreur) {
    console.error(`Erreur lors de la récupération du produit ${id}`, erreur);
    throw erreur;
  }
  */
  
  const produit = PRODUITS.find(p => p.id === parseInt(id));
  return Promise.resolve(produit || null);
};

// Récupérer les catégories
export const obtenirCategories = async () => {
  /*
  try {
    const reponse = await clientApi.get('/categories');
    return reponse.data;
  } catch (erreur) {
    console.error('Erreur lors de la récupération des catégories', erreur);
    throw erreur;
  }
  */
  return Promise.resolve(CATEGORIES);
};

/**
 * =========================================================================
 * SERVICES PANIER & COMMANDES
 * =========================================================================
 */

// Créer une commande (Checkout)
export const creerCommande = async (donneesCommande) => {
  /*
  try {
    const reponse = await clientApi.post('/commandes', donneesCommande);
    return reponse.data;
  } catch (erreur) {
    console.error('Erreur lors de la création de la commande', erreur);
    throw erreur;
  }
  */
  
  // Simulation de succès
  console.log('Commande créée avec succès (Simulation Backend):', donneesCommande);
  return Promise.resolve({
    succes: true,
    commandeId: Math.floor(Math.random() * 90000) + 10000,
    message: 'Commande enregistrée avec succès.'
  });
};

/**
 * =========================================================================
 * SERVICES AUTHENTIFICATION & COMPTE
 * =========================================================================
 */

// Connexion de l'utilisateur
export const connecterUtilisateur = async (email, motDePasse) => {
  /*
  try {
    const reponse = await clientApi.post('/auth/connexion', { email, motDePasse });
    if (reponse.data.token) {
      localStorage.setItem('token', reponse.data.token);
    }
    return reponse.data;
  } catch (erreur) {
    console.error('Erreur de connexion', erreur);
    throw erreur;
  }
  */
  
  // Simulation connexion
  if (email && motDePasse) {
    const mockUser = {
      id: 1,
      prenom: 'Yacine',
      nom: 'Brahimi',
      email: email,
      telephone: '0550123456',
      adresse: '12 Rue Didouche Mourad',
      wilaya: '16' // Alger
    };
    localStorage.setItem('token', 'mock-jwt-token');
    localStorage.setItem('user', JSON.stringify(mockUser));
    return Promise.resolve({ succes: true, utilisateur: mockUser, token: 'mock-jwt-token' });
  }
  return Promise.reject(new Error('Email ou mot de passe requis.'));
};

// Inscription de l'utilisateur
export const inscrireUtilisateur = async (prenom, email, motDePasse) => {
  /*
  try {
    const reponse = await clientApi.post('/auth/inscription', { prenom, email, motDePasse });
    if (reponse.data.token) {
      localStorage.setItem('token', reponse.data.token);
    }
    return reponse.data;
  } catch (erreur) {
    console.error('Erreur d\'inscription', erreur);
    throw erreur;
  }
  */
  
  // Simulation inscription
  const mockUser = {
    id: Math.floor(Math.random() * 1000) + 2,
    prenom: prenom,
    nom: '',
    email: email,
    telephone: '',
    adresse: '',
    wilaya: '16'
  };
  localStorage.setItem('token', 'mock-jwt-token');
  localStorage.setItem('user', JSON.stringify(mockUser));
  return Promise.resolve({ succes: true, utilisateur: mockUser, token: 'mock-jwt-token' });
};

// Récupérer le profil utilisateur
export const obtenirProfil = async () => {
  /*
  try {
    const reponse = await clientApi.get('/auth/profil');
    return reponse.data;
  } catch (erreur) {
    console.error('Erreur de récupération du profil', erreur);
    throw erreur;
  }
  */
  
  const user = localStorage.getItem('user');
  return Promise.resolve(user ? JSON.parse(user) : null);
};

// Mettre à jour le profil utilisateur
export const mettreAJourProfil = async (donneesProfil) => {
  /*
  try {
    const reponse = await clientApi.put('/auth/profil', donneesProfil);
    localStorage.setItem('user', JSON.stringify(reponse.data.utilisateur));
    return reponse.data;
  } catch (erreur) {
    console.error('Erreur de mise à jour du profil', erreur);
    throw erreur;
  }
  */
  
  const user = localStorage.getItem('user');
  if (user) {
    const currentUser = JSON.parse(user);
    const updatedUser = { ...currentUser, ...donneesProfil };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    return Promise.resolve({ succes: true, utilisateur: updatedUser });
  }
  return Promise.reject(new Error('Utilisateur non connecté.'));
};

// Récupérer l'historique des commandes
export const obtenirCommandesUtilisateur = async () => {
  /*
  try {
    const reponse = await clientApi.get('/commandes/mon-historique');
    return reponse.data;
  } catch (erreur) {
    console.error('Erreur lors de la récupération de l\'historique', erreur);
    throw erreur;
  }
  */
  
  // Simulation de l'historique des commandes
  const mockCommandes = [
    {
      id: 'CMD-8794',
      date: '2026-05-15',
      statut: 'livre', // en_attente, expedie, livre, annule
      total: 11300,
      articles: [
        { nom: 'Hoodie Oversize "Makam 99"', quantite: 1, taille: 'L', couleur: 'Vert Algérie', prix: 5200 },
        { nom: 'Cargo Jogger "El-Bahdja" Noir', quantite: 1, taille: 'M', couleur: 'Noir Tactique', prix: 4800 }
      ],
      livraison: {
        mode: 'domicile',
        adresse: '12 Rue Didouche Mourad, Alger',
        frais: 400
      }
    },
    {
      id: 'CMD-3402',
      date: '2026-06-02',
      statut: 'expedie',
      total: 5700,
      articles: [
        { nom: 'T-Shirt Heavyweight "Casbah Culture"', quantite: 1, taille: 'XL', couleur: 'Blanc Pur', prix: 3200 },
        { nom: 'Casquette Trucker "Oran la Radieuse"', quantite: 1, taille: 'Taille Unique', couleur: 'Noir / Blanc', prix: 2500 }
      ],
      livraison: {
        mode: 'relais',
        adresse: 'Point Relais Sidi M\'hamed, Alger',
        frais: 200
      }
    }
  ];
  
  return Promise.resolve(mockCommandes);
};
