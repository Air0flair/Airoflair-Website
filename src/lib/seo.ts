import type { Metadata } from 'next';

/** Canonical marketing website; signup and portals remain on their own domains. */
export const SITE_URL = 'https://airoflair.com';
export const SITE_NAME = 'Airoflair';

type PageSEO = {
  title: string;
  description: string;
  path: '/' | '/inspect' | '/connect' | '/digital-products' | '/pricing' | '/contact' | '/privacy-policy' | '/terms-of-service';
  image?: string;
  imageAlt?: string;
};

/** Shared metadata builder: a unique title, description, canonical and social preview per page. */
export function pageMetadata({ title, description, path, image = '/images/airoflair-home-hero-restored.webp', imageAlt = 'Airoflair inspection and asset integrity software' }: PageSEO): Metadata {
  const canonical = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      locale: 'en_ZA',
      siteName: SITE_NAME,
      title,
      description,
      url: canonical,
      images: [{ url: image, alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}
