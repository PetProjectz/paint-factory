import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://paintfactory.lk';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about PAINTFACTORY.LK - the marketing and distribution arm of Goldlac Paints. Established in 2018 and IDB verified, delivering premium quality Sri Lankan paints with superior durability and professional finish.',
  openGraph: {
    title: 'About PAINTFACTORY.LK - Excellence of New Generation',
    description:
      'PAINTFACTORY.LK is the marketing and distribution arm of Goldlac Paints, delivering premium quality Sri Lankan paints. IDB verified business.',
    url: `${siteUrl}/about`,
    images: [
      {
        url: `${siteUrl}/hero.jpg`,
        width: 1200,
        height: 628,
        alt: 'About PAINTFACTORY.LK',
      },
    ],
  },
  alternates: {
    canonical: `${siteUrl}/about`,
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
