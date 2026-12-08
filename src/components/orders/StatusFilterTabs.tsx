import React from 'react';
import { OrderStatusFilter } from '@/types/orders';

interface StatusFilterTabsProps {
  activeStatus: OrderStatusFilter;
  onSelectStatus: (status: OrderStatusFilter) => void;
  statusCounts: Record<OrderStatusFilter, number>;
}

export default function StatusFilterTabs({
  activeStatus,
  onSelectStatus,
  statusCounts,
}: StatusFilterTabsProps) {
  const tabs: { id: OrderStatusFilter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'pending', label: 'Pending' },
    { id: 'preparing', label: 'Preparing' },
    { id: 'completed', label: 'Completed' },
    { id: 'cancelled', label: 'Cancelled' },
  ];

  return (
    <div className="w-full overflow-x-auto scrollbar-none border-b border-slate-200/90">
      <div className="flex items-center gap-1 sm:gap-2 min-w-max pb-px">
        {tabs.map(({ id, label }) => {
          const isActive = activeStatus === id;
          const count = statusCounts[id] ?? 0;

          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectStatus(id)}
              className={`flex items-center gap-2 px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-all cursor-pointer ${
                isActive
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
              }`}
            >
              <span>{label}</span>
              <span
                className={`text-[11px] font-bold px-1.5 py-0.5 rounded-full transition-colors ${
                  isActive
                    ? 'bg-orange-50 text-orange-600'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
