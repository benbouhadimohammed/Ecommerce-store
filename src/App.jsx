import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import CataloguePage from './pages/CataloguePage';
import FicheProduitPage from './pages/FicheProduitPage';
import PanierPage from './pages/PanierPage';
import CheckoutPage from './pages/CheckoutPage';
import AuthPage from './pages/AuthPage';
import ComptePage from './pages/FavorisPage';

function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="catalogue" element={<CataloguePage />} />
              <Route path="produit/:id" element={<FicheProduitPage />} />
              <Route path="panier" element={<PanierPage />} />
              <Route path="checkout" element={<CheckoutPage />} />
              <Route path="connexion" element={<AuthPage />} />
              <Route path="inscription" element={<AuthPage />} />
              <Route path="compte" element={<ComptePage />} />
              <Route path="*" element={
                <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 space-y-4">
                  <h2 className="text-xl font-display font-bold text-white uppercase">Page Non Trouvée</h2>
                  <p className="text-xs text-gray-500 font-sans font-light">La page que vous recherchez n'existe pas ou a été déplacée.</p>
                  <Link to="/" className="px-6 py-2.5 bg-primary text-dark font-display font-bold text-xs uppercase tracking-wider">
                    Retour à l'accueil
                  </Link>
                </div>
              } />
            </Route>
          </Routes>
        </BrowserRouter>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;
