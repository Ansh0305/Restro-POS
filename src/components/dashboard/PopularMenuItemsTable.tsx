import React from 'react';
import Link from 'next/link';
import { popularMenuItems } from '@/data/mockDashboardData';
import { PopularMenuItem } from '@/types/dashboard';

export default function PopularMenuItemsTable() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <h2 className="text-base font-bold text-slate-900 tracking-tight">Popular Menu Items</h2>
        <Link
          href="/menu/popular"
          className="text-xs font-semibold text-orange-500 hover:text-orange-600 transition-colors cursor-pointer"
        >
          View all
        </Link>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              <th className="py-3 px-2 font-medium">Item</th>
              <th className="py-3 px-2 font-medium">Category</th>
              <th className="py-3 px-2 font-medium">Orders</th>
              <th className="py-3 px-2 font-medium">Revenue</th>
              <th className="py-3 px-2 font-medium text-right sm:text-left">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {popularMenuItems.map((item: PopularMenuItem) => (
              <tr
                key={item.id}
                className="hover:bg-slate-50/80 transition-colors duration-150 group"
              >
                <td className="py-3.5 px-2 font-semibold text-slate-900 group-hover:text-orange-600 transition-colors">
                  {item.name}
                </td>
                <td className="py-3.5 px-2 text-slate-500 font-medium">{item.category}</td>
                <td className="py-3.5 px-2 text-slate-700 font-medium">{item.orders}</td>
                <td className="py-3.5 px-2 font-semibold text-slate-900">
                  ${item.revenue.toLocaleString()}
                </td>
                <td className="py-3.5 px-2 text-right sm:text-left">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                    In Stock
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
