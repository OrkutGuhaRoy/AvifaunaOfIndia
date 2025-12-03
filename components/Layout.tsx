import Head from 'next/head';
import Navigation from './Navigation';
import Footer from './Footer';
import { ReactNode } from 'react';

console.log('🔥 LAYOUT COMPONENT IS LOADING');

interface LayoutProps {
  children: ReactNode;
  title?: string;
  description?: string;
}

export default function Layout({ 
  children, 
  title = 'Avian India - Digital Bird Museum', 
  description = 'Explore India\'s magnificent birds through interactive 3D models' 
}: LayoutProps) {
  console.log('🔥 LAYOUT IS RENDERING - FOOTER SHOULD RENDER');
  
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
      </Head>
      
      <div className="flex flex-col min-h-screen bg-parchment">
        <Navigation />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </div>
    </>
  );
}
