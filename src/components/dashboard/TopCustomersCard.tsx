import React from 'react';
import Link from 'next/link';
import { topCustomers } from '@/data/mockDashboardData';
import { TopCustomer } from '@/types/dashboard';

export default function TopCustomersCard() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <h2 className="text-base font-bold text-slate-900 tracking-tight">Top Customers</h2>
        <Link
          href="/customers"
          className="text-xs font-semibold text-orange-500 hover:text-orange-600 transition-colors cursor-pointer"
        >
          View all
        </Link>
      </div>

      {/* Customer List */}
      <div className="divide-y divide-slate-100 my-auto">
        {topCustomers.map((customer: TopCustomer) => (
          <div
            key={customer.id}
            className="flex items-center justify-between py-3 hover:bg-slate-50/60 -mx-2 px-2 rounded-xl transition-colors group cursor-pointer"
          >
            {/* Avatar & Details */}
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-orange-100/90 border border-orange-200/60 flex items-center justify-center text-orange-600 font-bold text-xs tracking-wider shrink-0 group-hover:scale-105 transition-transform">
                {customer.initials}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-900 group-hover:text-orange-600 transition-colors truncate leading-snug">
                  {customer.name}
                </p>
                <p className="text-xs text-slate-400 font-normal">
                  {customer.ordersCount} orders
                </p>
              </div>
            </div>

            {/* Total Spend */}
            <div className="text-right shrink-0">
              <p className="text-sm font-bold text-slate-900 leading-snug">
                ${customer.totalSpent.toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
