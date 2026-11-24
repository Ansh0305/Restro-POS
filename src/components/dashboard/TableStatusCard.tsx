import React from 'react';
import Link from 'next/link';
import { tableStatusSummary } from '@/data/mockDashboardData';

export default function TableStatusCard() {
  const { available, occupied, reserved, cleaning, total } = tableStatusSummary;

  const pctAvailable = (available / total) * 100;
  const pctOccupied = (occupied / total) * 100;
  const pctReserved = (reserved / total) * 100;
  const pctCleaning = (cleaning / total) * 100;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <h2 className="text-base font-bold text-slate-900 tracking-tight">Table Status</h2>
        <Link
          href="/tables"
          className="text-xs font-semibold text-orange-500 hover:text-orange-600 transition-colors cursor-pointer"
        >
          Manage
        </Link>
      </div>

      {/* Progress Distribution Bar */}
      <div className="my-5">
        <div className="flex h-3 w-full rounded-full overflow-hidden bg-slate-100 p-0.5">
          <div
            style={{ width: `${pctAvailable}%` }}
            className="bg-emerald-500 rounded-l-full transition-all duration-500"
            title={`Available: ${available}`}
          />
          <div
            style={{ width: `${pctOccupied}%` }}
            className="bg-rose-500 transition-all duration-500"
            title={`Occupied: ${occupied}`}
          />
          <div
            style={{ width: `${pctReserved}%` }}
            className="bg-amber-400 transition-all duration-500"
            title={`Reserved: ${reserved}`}
          />
          <div
            style={{ width: `${pctCleaning}%` }}
            className="bg-cyan-400 rounded-r-full transition-all duration-500"
            title={`Cleaning: ${cleaning}`}
          />
        </div>
      </div>

      {/* Status Counters Grid */}
      <div className="grid grid-cols-2 gap-3 pt-1">
        {/* Available */}
        <div className="p-3.5 bg-slate-50/70 border border-slate-100 rounded-xl">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Available</span>
          </div>
          <p className="text-2xl font-bold text-slate-900 leading-tight">{available}</p>
        </div>

        {/* Occupied */}
        <div className="p-3.5 bg-slate-50/70 border border-slate-100 rounded-xl">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600 mb-1">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            <span>Occupied</span>
          </div>
          <p className="text-2xl font-bold text-slate-900 leading-tight">{occupied}</p>
        </div>

        {/* Reserved */}
        <div className="p-3.5 bg-slate-50/70 border border-slate-100 rounded-xl">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600 mb-1">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>Reserved</span>
          </div>
          <p className="text-2xl font-bold text-slate-900 leading-tight">{reserved}</p>
        </div>

        {/* Cleaning */}
        <div className="p-3.5 bg-slate-50/70 border border-slate-100 rounded-xl">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600 mb-1">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span>Cleaning</span>
          </div>
          <p className="text-2xl font-bold text-slate-900 leading-tight">{cleaning}</p>
        </div>
      </div>
    </div>
  );
}
