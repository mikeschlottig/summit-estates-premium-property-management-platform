import React from 'react';
import { Outlet, ScrollRestoration } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
export function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-sans selection:bg-sand-500 selection:text-forest-900">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
}