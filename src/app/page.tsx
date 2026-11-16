import React from 'react';

export default function HomePage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Restaurant Overview
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Monitor your restaurant performance, orders, sales and daily operations.
          </p>
        </div>
      </div>

      {/* Placeholder container awaiting Phase 3 */}
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 p-12 text-center">
        <p className="text-base font-semibold text-slate-700">
          Core Layout & Shell Ready
        </p>
        <p className="text-sm text-slate-500 mt-1">
          Sidebar, Header, Footer, and Floating Settings are active. Awaiting Phase 3 (KPI Cards, Charts & Operational Tables).
        </p>
      </div>
    </div>
  );
}
