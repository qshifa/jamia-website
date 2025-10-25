"use client";

import { usePathname } from 'next/navigation';
import Header from './Header';
import Footer from './Footer';

export default function ConditionalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  
  // Check if we're on ANY admin route (including login page)
  const isAdminRoute = pathname?.startsWith('/admin');
  
  // If it's an admin route, don't render Header/Footer
  if (isAdminRoute) {
    return <>{children}</>;
  }
  
  // For public routes, render with Header and Footer
  return (
    <>
      <Header />
      {/* Spacer to prevent content from being hidden behind fixed header */}
      <div className="h-[140px]"></div>
      <main>
        {children}
      </main>
      <Footer />
    </>
  );
}
