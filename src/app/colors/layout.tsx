import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://paintfactory.lk';

export const metadata: Metadata = {
  title: 'Colours',
  description:
    'Explore Goldlac Paints colours. Pick a colour family, choose a shade and see it on the wall of a real room before you paint.',
  openGraph: {
    title: 'Colour Visualiser - Goldlac Paints',
    description:
      'Pick a colour family, choose a shade and see it on the wall of a real room before you paint.',
    url: `${siteUrl}/colors`,
    images: [
      {
        url: `${siteUrl}/hero.jpg`,
        width: 1200,
        height: 628,
        alt: 'Goldlac Paints Colours',
      },
    ],
  },
  alternates: {
    canonical: `${siteUrl}/colors`,
  },
};

export default function ColorsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
