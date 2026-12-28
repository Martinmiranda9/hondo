import '@fontsource-variable/anybody/standard.css';
import '@fontsource-variable/hanken-grotesk/wght.css';
import 'lenis/dist/lenis.css';
import './globals.css';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

const dominio = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(dominio),
  title: 'Hondo: del lote a la bolsa',
  description: 'Landing de portfolio para Hondo, una lanza con sensores ficticia que vigila el grano dentro del silobolsa.',
  openGraph: { title: 'Hondo: del lote a la bolsa', description: 'Una cosechadora, un silobolsa y miles de granos que se mueven con el scroll.', locale: 'es_AR', type: 'website' },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#14301c' };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  );
}
