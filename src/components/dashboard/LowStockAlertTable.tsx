import React from 'react';
import Link from 'next/link';
import { lowStockIngredients } from '@/data/mockDashboardData';
import { LowStockIngredient } from '@/types/dashboard';

export default function LowStockAlertTable() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <h2 className="text-base font-bold text-slate-900 tracking-tight">Low Stock Alert</h2>
        <Link
          href="/inventory"
          className="inline-flex items-center px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-orange-500 hover:bg-orange-600 text-white shadow-2xs transition-colors cursor-pointer"
        >
          View Inventory
        </Link>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              <th className="py-3.5 px-3 font-medium">Ingredient</th>
              <th className="py-3.5 px-3 font-medium">Current</th>
              <th className="py-3.5 px-3 font-medium">Minimum</th>
              <th className="py-3.5 px-3 font-medium text-right sm:text-left">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {lowStockIngredients.map((item: LowStockIngredient) => {
              const isCritical = item.status === 'critical';

              return (
                <tr
                  key={item.id}
                  className="hover:bg-slate-50/80 transition-colors duration-150 group"
                >
                  {/* Ingredient */}
                  <td className="py-3.5 px-3 font-semibold text-slate-900 group-hover:text-orange-600 transition-colors">
                    {item.ingredient}
                  </td>

                  {/* Current */}
                  <td className="py-3.5 px-3 font-semibold text-slate-800">
                    {item.currentAmount} {item.unit}
                  </td>

                  {/* Minimum */}
                  <td className="py-3.5 px-3 text-slate-500 font-medium">
                    {item.minimumAmount} {item.unit}
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-3 text-right sm:text-left">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize border ${
                        isCritical
                          ? 'bg-rose-50 text-rose-600 border-rose-200'
                          : 'bg-amber-50 text-amber-600 border-amber-200'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
