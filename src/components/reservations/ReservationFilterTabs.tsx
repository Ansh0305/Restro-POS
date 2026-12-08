'use client';

import React from 'react';
import { Search } from 'lucide-react';
import { ReservationStatus } from '@/types/reservations';

export type FilterStatus = 'all' | ReservationStatus;

interface ReservationFilterTabsProps {
  activeTab: FilterStatus;
  onTabChange: (tab: FilterStatus) => void;
  counts: Record<FilterStatus, number>;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function ReservationFilterTabs({
  activeTab,
  onTabChange,
  counts,
  searchQuery,
  onSearchChange,
}: ReservationFilterTabsProps) {
  const tabs: { key: FilterStatus; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'confirmed', label: 'Confirmed' },
    { key: 'pending', label: 'Pending' },
    { key: 'seated', label: 'Seated' },
    { key: 'cancelled', label: 'Cancelled' },
  ];

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 border-b border-slate-100">
      {/* Status Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          const count = counts[tab.key] || 0;

          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onTabChange(tab.key)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs transition-all whitespace-nowrap cursor-pointer select-none ${
                isActive
                  ? 'bg-orange-500 text-white font-medium shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold leading-none ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search Input */}
      <div className="relative w-full sm:w-64 shrink-0">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search guest or phone..."
          className="w-full pl-3.5 pr-8 py-1.5 bg-white border border-slate-200 rounded-lg text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20 transition-all"
        />
        {searchQuery ? (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
          >
            ×
          </button>
        ) : (
          <Search className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        )}
      </div>
    </div>
  );
}
