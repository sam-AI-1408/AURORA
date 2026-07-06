import '@/styles/globals.css';
import type { Metadata } from 'next';
import { Inter, Orbitron, Rajdhani } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const orbitron = Orbitron({ subsets: ['latin'], variable: '--font-orbitron', weight: ['400','500','700'] });
const rajdhani = Rajdhani({ subsets: ['latin'], variable: '--font-rajdhani', weight: ['400','500','700'] });

export const metadata: Metadata = {
  title: 'Aurora | AI Cyber Defense Platform',
  description: 'Detect. Analyze. Protect. Aurora is an AI-powered autonomous cyber defense platform.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${orbitron.variable} ${rajdhani.variable}`}>
      <body className="min-h-screen bg-[#050816] text-slate-100 antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
