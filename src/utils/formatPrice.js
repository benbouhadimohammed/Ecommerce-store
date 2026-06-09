/**
 * Formate un prix en Dinars Algériens (DA)
 * Exemple: 5200 -> 5 200 DA
 * 
 * @param {number} prix - Le prix à formater
 * @returns {string} - Le prix formaté
 */
export function formatPrice(prix) {
  if (prix === undefined || prix === null) return '0 DA';
  
  // Formate avec un espace comme séparateur de milliers
  return new Intl.NumberFormat('fr-DZ', {
    style: 'decimal',
    maximumFractionDigits: 0
  }).format(prix) + ' DA';
}

export default formatPrice;
