import { DM_Sans, Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import Nav from './nav';
import Footer from '@/components/Footer';
import { ToastProvider } from '@/components/ToastProvider';
import AiAssistant from '@/components/AiAssistant';
import './globals.css';

const head = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-head' });
const serif = Playfair_Display({ subsets: ['latin'], style: ['italic'], weight: ['400', '600'], variable: '--font-serif' });
const body = DM_Sans({ subsets: ['latin'], weight: ['400', '500', '700'] });

export const metadata = { title: 'CaterPro — Culinary Catering', description: 'Discover culinary excellence with CaterPro. Book curated catering for your event.' };

export default function Layout({ children }) {
  return (
    <html lang="en" className={`${head.variable} ${serif.variable}`} suppressHydrationWarning>
      <body className={`${body.className} min-h-screen flex flex-col bg-cream text-ink`} suppressHydrationWarning>
        <ToastProvider>
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
          <AiAssistant />
        </ToastProvider>
      </body>
    </html>
  );
}
