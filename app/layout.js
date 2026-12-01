import './globals.css';
import { Bricolage_Grotesque, Figtree } from 'next/font/google';
import Header from './components/Header';
import Footer from './components/Footer';

const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-display' });
const body = Figtree({ subsets: ['latin'], variable: '--font-body' });

export const metadata = {
  title: { default: 'Cultre Boat', template: '%s | Cultre Boat' },
  description: 'Cultre Boat is a creative studio for brand strategy, PR, social media and digital creation.',
  openGraph: { title: 'Cultre Boat', siteName: 'Cultre Boat', locale: 'en_IN', type: 'website' },
};
export const viewport = { themeColor: '#2a4862' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-2">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
