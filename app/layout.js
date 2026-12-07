import { Inter } from 'next/font/google';
import './globals.css';
import DotGrid from '../components/DotGrid.js';
import BackToTop from '../components/BackToTop.js';

const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'] });

export const metadata = {
  title: 'Priyanka Silveri · AI shipper & Business analyst',
  description: 'Portfolio of Priyanka Silveri: BI, analytics and AI products. Ask PriBot anything about her work.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}><DotGrid />{children}<BackToTop /></body>
    </html>
  );
}
