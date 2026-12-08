'use client';

import React, { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingSettings from '@/components/layout/FloatingSettings';
import { OrderStoreProvider } from '@/context/OrderStoreContext';

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleSidebar = () => {
    setIsCollapsed((prev) => !prev);
  };

  const toggleMobile = () => {
    setIsMobileOpen((prev) => !prev);
  };

  const closeMobile = () => {
    setIsMobileOpen(false);
  };

  return (
    <OrderStoreProvider>
      <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-800 antialiased overflow-x-hidden w-full">
        {/* Sidebar Navigation */}
        <Sidebar
          isCollapsed={isCollapsed}
          isMobileOpen={isMobileOpen}
          onCloseMobile={closeMobile}
        />

        {/* Main Content Area (offset by sidebar width) */}
        <div
          className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ease-in-out w-full max-w-full overflow-x-hidden
            ${isCollapsed ? 'lg:pl-20' : 'lg:pl-64'}
          `}
        >
          {/* Sticky Header */}
          <Header
            onToggleSidebar={toggleSidebar}
            onToggleMobile={toggleMobile}
          />

          {/* Dynamic Page Content */}
          <main className="flex-1 p-3.5 sm:p-5 lg:p-6 xl:p-8 overflow-y-auto w-full max-w-full min-w-0">
            {children}
          </main>

          {/* Persistent Footer */}
          <Footer />
        </div>

        {/* Floating Theme Customizer Button */}
        <FloatingSettings />
      </div>
    </OrderStoreProvider>
  );
}
