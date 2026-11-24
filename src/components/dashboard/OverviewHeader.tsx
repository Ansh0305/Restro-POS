'use client';

import React, { useState } from 'react';
import { Calendar, ChevronDown, Check } from 'lucide-react';

const DATE_OPTIONS = [
  'Today',
  'Yesterday',
  'This Week',
  'This Month',
  'Last Month',
  'This Year',
];

export default function OverviewHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedRange, setSelectedRange] = useState('This Month');

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-1">
      {/* Title & Description */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Restaurant Overview
        </h1>
        <p className="text-sm text-slate-500 mt-1 font-normal">
          Monitor your restaurant performance, orders, sales and daily operations.
        </p>
      </div>

      {/* Date Filter Dropdown */}
      <div className="relative self-start sm:self-auto">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2.5 px-4 py-2 bg-white border border-slate-200/90 rounded-xl text-sm font-medium text-slate-700 shadow-2xs hover:bg-slate-50 hover:border-slate-300 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
        >
          <Calendar className="w-4 h-4 text-slate-500" />
          <span>{selectedRange}</span>
          <ChevronDown
            className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />
            <div className="absolute right-0 mt-2 w-44 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-20 animate-in fade-in zoom-in-95 duration-150">
              {DATE_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setSelectedRange(option);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-3.5 py-2 text-xs font-medium flex items-center justify-between transition-colors ${
                    selectedRange === option
                      ? 'bg-orange-50 text-orange-600 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span>{option}</span>
                  {selectedRange === option && <Check className="w-3.5 h-3.5 text-orange-600" />}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
