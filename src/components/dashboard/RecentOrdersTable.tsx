import React from 'react';
import Link from 'next/link';
import { Store, ShoppingBag, Bike } from 'lucide-react';
import { recentOrders } from '@/data/mockDashboardData';
import { RecentOrder, OrderType, OrderStatus } from '@/types/dashboard';

const TYPE_ICONS: Record<OrderType, React.ElementType> = {
  'dine-in': Store,
  takeaway: ShoppingBag,
  delivery: Bike,
};

const TYPE_LABELS: Record<OrderType, string> = {
  'dine-in': 'Dine-in',
  takeaway: 'Takeaway',
  delivery: 'Delivery',
};

const STATUS_STYLES: Record<OrderStatus, { bg: string; text: string; border: string }> = {
  preparing: {
    bg: 'bg-amber-500/10',
    text: 'text-amber-600',
    border: 'border-amber-500/20',
  },
  pending: {
    bg: 'bg-slate-500/10',
    text: 'text-slate-600',
    border: 'border-slate-500/20',
  },
  completed: {
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-600',
    border: 'border-emerald-500/20',
  },
  cancelled: {
    bg: 'bg-rose-500/10',
    text: 'text-rose-600',
    border: 'border-rose-500/20',
  },
};

export default function RecentOrdersTable() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <h2 className="text-base font-bold text-slate-900 tracking-tight">Recent Orders</h2>
        <Link
          href="/orders"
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
              <th className="py-3.5 px-3 font-medium">Order ID</th>
              <th className="py-3.5 px-3 font-medium">Customer</th>
              <th className="py-3.5 px-3 font-medium">Items</th>
              <th className="py-3.5 px-3 font-medium">Type</th>
              <th className="py-3.5 px-3 font-medium">Amount</th>
              <th className="py-3.5 px-3 font-medium">Status</th>
              <th className="py-3.5 px-3 font-medium text-right sm:text-left">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {recentOrders.map((order: RecentOrder) => {
              const TypeIcon = TYPE_ICONS[order.orderType] || Store;
              const statusStyle = STATUS_STYLES[order.status];

              return (
                <tr
                  key={order.id}
                  className="hover:bg-slate-50/80 transition-colors duration-150 group"
                >
                  {/* Order ID */}
                  <td className="py-3.5 px-3 font-semibold text-orange-500 group-hover:text-orange-600 transition-colors">
                    <Link href={`/orders/${order.id}`}>{order.orderNumber}</Link>
                  </td>

                  {/* Customer */}
                  <td className="py-3.5 px-3 font-medium text-slate-800">
                    {order.customerName}
                  </td>

                  {/* Items */}
                  <td className="py-3.5 px-3 text-slate-500 font-medium">
                    {order.itemsCount} {order.itemsCount === 1 ? 'item' : 'items'}
                  </td>

                  {/* Type with Icon */}
                  <td className="py-3.5 px-3">
                    <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                      <TypeIcon className="w-4 h-4 text-slate-400" />
                      <span>{TYPE_LABELS[order.orderType]}</span>
                    </div>
                  </td>

                  {/* Amount */}
                  <td className="py-3.5 px-3 font-semibold text-slate-900">
                    ${order.amount.toFixed(2)}
                  </td>

                  {/* Status Pill */}
                  <td className="py-3.5 px-3">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize border ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}`}
                    >
                      {order.status}
                    </span>
                  </td>

                  {/* Time */}
                  <td className="py-3.5 px-3 text-slate-400 font-medium text-right sm:text-left">
                    {order.timeAgo}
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
