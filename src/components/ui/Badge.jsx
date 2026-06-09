import React from 'react';

/**
 * Badge de statut pour les produits (ex: NEW, -20%, RUPTURE DE STOCK)
 * 
 * @param {string} variant - 'primary' (gold) | 'danger' (red) | 'success' (green) | 'secondary' (gray)
 * @param {string} size - 'sm' | 'md'
 * @param {React.ReactNode} children - Le contenu du badge
 */
export function Badge({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center font-display font-bold uppercase tracking-wider select-none';
  
  const variants = {
    primary: 'bg-primary text-dark',
    danger: 'bg-accent-error text-white',
    success: 'bg-accent-success text-white',
    secondary: 'bg-dark-surfaceLight text-gray-400 border border-dark-border',
  };

  const sizes = {
    sm: 'text-[9px] px-2 py-0.5 rounded-sm',
    md: 'text-[11px] px-3 py-1 rounded-sm',
  };

  const selectedVariant = variants[variant] || variants.primary;
  const selectedSize = sizes[size] || sizes.md;

  return (
    <span
      className={`${baseStyles} ${selectedVariant} ${selectedSize} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}

export default Badge;
