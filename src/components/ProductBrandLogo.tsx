'use client';

import { useState } from 'react';

type ProductBrandLogoProps = {
  product: 'inspect' | 'connect';
  onDark?: boolean;
  centered?: boolean;
};

/**
 * Loads the product's true local brand asset first. Connect falls back to a
 * wordmark recovered from the customer-supplied portal screenshot if the
 * optional /public/images/Connect.png artwork has not yet been provided.
 */
export default function ProductBrandLogo({ product, onDark = false, centered = false }: ProductBrandLogoProps) {
  const [useFallback, setUseFallback] = useState(false);
  const src = product === 'inspect'
    ? '/images/inspectlogo.png'
    : useFallback ? '/images/connect-wordmark-fallback.png' : '/images/Connect.png';
  const classes = [
    'product-brand-image',
    `product-brand-${product}`,
    onDark ? 'product-brand-on-dark' : '',
    centered ? 'product-brand-centered' : '',
  ].filter(Boolean).join(' ');

  return <img
    src={src}
    alt={product === 'inspect' ? 'Airoflair Inspect' : 'Airoflair Connect'}
    className={classes}
    onError={() => {
      if (product === 'connect' && !useFallback) setUseFallback(true);
    }}
  />;
}
