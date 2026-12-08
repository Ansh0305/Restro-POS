'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  Search,
  Calendar,
  Languages,
  Maximize2,
  Minimize2,
  MessageSquare,
  Bell,
  Palette,
} from 'lucide-react';
import { currentUser } from '@/data/mockDashboardData';

interface HeaderProps {
  onToggleSidebar: () => void;
  onToggleMobile: () => void;
}

export default function Header({ onToggleSidebar, onToggleMobile }: HeaderProps) {
  const pathname = usePathname();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const getPageTitle = (path: string) => {
    if (path === '/pos') return 'POS / Order Taking';
    if (path === '/orders') return 'Orders';
    if (path.startsWith('/reservations')) return 'Reservations';
    return 'Restaurant Overview';
  };
  const pageTitle = getPageTitle(pathname);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200/90 flex items-center justify-between px-4 sm:px-6">
      {/* Left: Sidebar Toggle & Breadcrumb */}
      <div className="flex items-center gap-2 sm:gap-4 min-w-0">
        {/* Desktop Toggle */}
        <button
          type="button"
          onClick={onToggleSidebar}
          className="hidden lg:flex p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0"
          aria-label="Toggle sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={onToggleMobile}
          className="flex lg:hidden p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0"
          aria-label="Open mobile menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Breadcrumb Navigation */}
        <nav className="flex items-center text-xs sm:text-sm font-medium truncate min-w-0">
          <Link
            href="/"
            className="hidden sm:inline text-slate-500 hover:text-slate-700 transition-colors shrink-0"
          >
            Dashboard
          </Link>
          <span className="hidden sm:inline mx-2 text-slate-300 shrink-0">/</span>
          <span className="text-slate-800 font-semibold truncate">{pageTitle}</span>
        </nav>
      </div>

      {/* Right: Search, Date, Utilities & Avatar */}
      <div className="flex items-center gap-1 sm:gap-3 shrink-0">
        {/* Global Search Bar */}
        <div className="relative hidden md:block">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search orders, menu, customers..."
            className="w-56 lg:w-72 pl-9 pr-4 py-2 text-xs lg:text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
          />
        </div>

        {/* Current Date Display */}
        <div className="hidden xl:flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-600">
          <Calendar className="w-4 h-4 text-slate-500" />
          <span>Nov 16, 2026</span>
        </div>

        {/* Action Icon Buttons */}
        <div className="flex items-center gap-0.5 sm:gap-1 text-slate-600">
          {/* Language Switcher */}
          <button
            type="button"
            className="p-2 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors"
            title="Language"
            aria-label="Language selector"
          >
            <Languages className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Fullscreen Toggle */}
          <button
            type="button"
            onClick={toggleFullscreen}
            className="hidden sm:flex p-2 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors"
            title="Fullscreen"
            aria-label="Toggle fullscreen"
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4 sm:w-5 sm:h-5" />
            ) : (
              <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5" />
            )}
          </button>

          {/* Messages with Badge */}
          <button
            type="button"
            className="relative p-2 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors"
            title="Messages"
            aria-label="Messages"
          >
            <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white" />
          </button>

          {/* Notifications with Badge */}
          <button
            type="button"
            className="relative p-2 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors"
            title="Notifications"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white" />
          </button>

          {/* Theme Palette */}
          <button
            type="button"
            className="p-2 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors"
            title="Theme Palette"
            aria-label="Theme palette"
          >
            <Palette className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* User Avatar Pill */}
        <div className="relative ml-1 cursor-pointer">
          <div className="w-9 h-9 rounded-full bg-orange-100 border border-orange-200 flex items-center justify-center text-orange-600 font-bold text-xs tracking-wide">
            {currentUser.initials}
          </div>
          {currentUser.isOnline && (
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
          )}
        </div>
      </div>
    </header>
  );
}
