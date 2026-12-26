import { DM_Sans, Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import Nav from './nav';
import './globals.css';

const head = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-head' });
const serif = Playfair_Display({ subsets: ['latin'], style: ['italic'], weight: ['400', '600'], variable: '--font-serif' });
const body = DM_Sans({ subsets: ['latin'], weight: ['400', '500', '700'] });

export const metadata = { title: 'CaterPro — Culinary Catering', description: 'Discover culinary excellence with CaterPro. Book curated catering for your event.' };

export default function Layout({ children }) {
  return (
    <html lang="en" className={`${head.variable} ${serif.variable}`} suppressHydrationWarning>
      <body className={`${body.className} min-h-screen flex flex-col bg-cream text-ink`} suppressHydrationWarning>
        <Nav />
        <main className="flex-1">{children}</main>
        <footer className="bg-olive text-white mt-20">
          <div className="wrap py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm">
            <div>
              <p className="font-head text-lg font-extrabold tracking-tight uppercase">CaterPro</p>
              <p className="text-white/80 mt-1">Curated catering for weddings, offices, and family gatherings in Bangladesh.</p>
            </div>
            <p className="text-white/75">© 2026 CaterPro. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
