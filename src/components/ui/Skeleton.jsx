import React from 'react';

/**
 * Composant de chargement Skeleton (Shimmer Effect)
 * 
 * @param {string} variant - 'text' | 'rect' | 'circle'
 * @param {string} width - Largeur personnalisée CSS/Tailwind (ex: 'w-full')
 * @param {string} height - Hauteur personnalisée CSS/Tailwind (ex: 'h-4')
 */
export function Skeleton({
  variant = 'rect',
  width = 'w-full',
  height = 'h-4',
  className = '',
  ...props
}) {
  const baseStyles = 'skeleton-shimmer rounded-sm';

  const variants = {
    text: 'h-4 rounded-sm',
    rect: 'rounded-sm',
    circle: 'rounded-full',
  };

  const selectedVariant = variants[variant] || '';

  return (
    <div
      className={`${baseStyles} ${selectedVariant} ${width} ${height} ${className}`}
      {...props}
    />
  );
}

export default Skeleton;
