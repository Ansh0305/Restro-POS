'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Calculator,
  Receipt,
  CalendarCheck,
  Grid3X3,
  UtensilsCrossed,
  Flame,
  Users,
  Contact,
  Package,
  Truck,
  ShoppingBag,
  BookOpen,
  CreditCard,
  Wallet,
  BarChart3,
  Tag,
  Settings,
  ShieldCheck,
  ChevronDown,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { sidebarNavigation, currentUser } from '@/data/mockDashboardData';
import { SidebarItem } from '@/types/dashboard';

interface SidebarProps {
  isCollapsed: boolean;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  LayoutDashboard,
  Calculator,
  Receipt,
  CalendarCheck,
  Grid3X3,
  UtensilsCrossed,
  Flame,
  Users,
  Contact,
  Package,
  Truck,
  ShoppingBag,
  BookOpen,
  CreditCard,
  Wallet,
  BarChart3,
  Tag,
  Settings,
  ShieldCheck,
};

export default function Sidebar({ isCollapsed, isMobileOpen, onCloseMobile }: SidebarProps) {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({
    reservations: true,
    'menu-mgmt': false,
    kitchen: false,
    reports: false,
  });

  const toggleExpand = (itemId: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  };

  const renderIcon = (name: string, className = 'w-5 h-5') => {
    const IconComponent = ICON_MAP[name] || Sparkles;
    return <IconComponent className={className} />;
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-40 lg:hidden transition-opacity"
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col bg-[#0f172a] text-slate-300 transition-all duration-300 ease-in-out border-r border-slate-800/80 select-none
          ${isCollapsed ? 'w-20' : 'w-64'}
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Brand Header */}
        <div className="flex items-center gap-3 h-16 px-5 border-b border-slate-800/80 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center text-white shadow-md shadow-orange-500/20 shrink-0">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-6 h-6 text-white"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="3" />
              <path d="M12 5.5v1M12 17.5v1M5.5 12h1M17.5 12h1" />
            </svg>
          </div>
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="font-bold text-xl text-white tracking-tight leading-none">
                FoodTown
              </span>
            </div>
          )}
        </div>

        {/* Navigation Items (Scrollable) */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden py-3 px-3 space-y-6 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
          {sidebarNavigation.map((section) => (
            <div key={section.id} className="space-y-1">
              {!isCollapsed ? (
                <div className="px-3 text-[11px] font-semibold tracking-wider text-slate-400 uppercase mb-2">
                  {section.title}
                </div>
              ) : (
                <div className="my-2 border-t border-slate-800/60" />
              )}

              {section.items.map((item: SidebarItem) => {
                const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                const hasSubItems = item.subItems && item.subItems.length > 0;
                const isExpanded = expandedItems[item.id];

                if (hasSubItems && !isCollapsed) {
                  const isParentOpenOrActive = pathname.startsWith(item.href);
                  return (
                    <div key={item.id} className="space-y-1">
                      <button
                        type="button"
                        onClick={() => toggleExpand(item.id)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group
                          ${
                            isParentOpenOrActive
                              ? 'text-white hover:bg-slate-800/60'
                              : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                          }
                        `}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={
                              isParentOpenOrActive
                                ? 'text-slate-300 group-hover:text-white'
                                : 'text-slate-400 group-hover:text-slate-200 transition-colors'
                            }
                          >
                            {renderIcon(item.iconName)}
                          </span>
                          <span>{item.label}</span>
                        </div>
                        <span className="text-slate-400 group-hover:text-slate-200">
                          {isExpanded ? (
                            <ChevronDown className="w-4 h-4" />
                          ) : (
                            <ChevronRight className="w-4 h-4" />
                          )}
                        </span>
                      </button>

                      {isExpanded && (
                        <div className="pl-11 pr-2 py-1 space-y-1">
                          {item.subItems?.map((sub) => {
                            const isSubActive = pathname === sub.href;
                            return (
                              <Link
                                key={sub.id}
                                href={sub.href}
                                className={`block px-3 py-1.5 rounded-lg text-xs font-medium transition-colors
                                  ${
                                    isSubActive
                                      ? 'text-orange-500 font-semibold'
                                      : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                                  }
                                `}
                              >
                                {sub.label}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    title={isCollapsed ? item.label : undefined}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group
                      ${
                        isActive
                          ? 'bg-orange-500 text-white shadow-sm font-semibold'
                          : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                      }
                      ${isCollapsed ? 'justify-center px-0' : ''}
                    `}
                  >
                    <span
                      className={
                        isActive
                          ? 'text-white'
                          : 'text-slate-400 group-hover:text-slate-200 transition-colors'
                      }
                    >
                      {renderIcon(item.iconName)}
                    </span>
                    {!isCollapsed && <span>{item.label}</span>}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        {/* User Profile Card (Fixed at Bottom) */}
        <div className="p-3 border-t border-slate-800/80 bg-[#0d131f] shrink-0">
          <div
            className={`flex items-center gap-3 p-2 rounded-xl hover:bg-slate-800/40 transition-colors cursor-pointer
              ${isCollapsed ? 'justify-center p-1' : ''}
            `}
          >
            <div className="relative shrink-0">
              <div className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-orange-400 font-bold text-xs tracking-wider">
                {currentUser.initials}
              </div>
              {currentUser.isOnline && (
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-[#0d131f]" />
              )}
            </div>

            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate leading-tight">
                  {currentUser.name}
                </p>
                <p className="text-xs text-slate-400 truncate leading-tight mt-0.5">
                  {currentUser.role}
                </p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
