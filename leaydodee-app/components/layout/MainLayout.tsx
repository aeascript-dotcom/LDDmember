"use client";

import React, { useState } from 'react';
import TopBar from './TopBar';
import NavCards from './NavCards';
import AuthModal from '../auth/AuthModal';

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-gray-100 font-sans selection:bg-pink-500 selection:text-white">
      <TopBar onAuthClick={() => setIsAuthModalOpen(true)} />

      <main className="max-w-7xl mx-auto w-full">
        <NavCards />
        <div className="p-4">
          {children}
        </div>
      </main>

      {/* Auth Modal */}
      {isAuthModalOpen && (
          <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
      )}
    </div>
  );
};

export default MainLayout;
