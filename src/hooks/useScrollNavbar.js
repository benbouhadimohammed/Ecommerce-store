import { useState, useEffect } from 'react';

/**
 * Hook personnalisé pour suivre le défilement (scroll) de la page.
 * Utilisé pour modifier l'apparence de la Navbar (transparente au top, opaque au scroll).
 * 
 * @param {number} threshold - Le seuil de scroll en pixels (par défaut 50)
 * @returns {boolean} - true si l'utilisateur a scrollé au-delà du seuil, sinon false
 */
export function useScrollNavbar(threshold = 50) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > threshold) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    // Vérifier l'état initial
    handleScroll();

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return isScrolled;
}

export default useScrollNavbar;
