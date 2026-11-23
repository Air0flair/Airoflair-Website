'use client';

import { useState } from 'react';

/** Existing owner-provided screenshots are resolved first, with bundled assets as fallbacks. */
export default function ProductHeroImage({ variant }: { variant: 'portal' | 'inspect' | 'connect' }) {
  const sources = variant === 'portal'
    ? ['/images/inspect-portal.webp', '/images/inspect-overview.webp']
    : variant === 'inspect'
      ? ['/images/Inspectmain.png', '/images/Inspectloginmain.png', '/images/inspect-overview.webp']
      : ['/images/connectmain.png', '/images/connectloginmain.png', '/images/industrial-refinery.webp'];

  const [sourceIndex, setSourceIndex] = useState(0);
  const src = sources[sourceIndex];
  return <img
    src={src}
    alt={variant === 'portal'
      ? 'Airoflair Inspect inspection management portal and reporting screens'
      : variant === 'inspect'
        ? 'Airoflair Inspect application interface'
        : 'Airoflair Connect integrated asset management interface'}
    className={`software-showcase-image software-showcase-image-${variant}`}
    loading="lazy"
    onError={() => setSourceIndex(index => Math.min(index + 1, sources.length - 1))}
  />;
}
