import React from 'react';
import { Store, ShoppingBag, Bike, Eye, ChevronLeft, ChevronRight, Inbox } from 'lucide-react';
import { ManagementOrder, ManagementOrderStatus } from '@/types/orders';
import { OrderType } from '@/types/pos';

interface OrdersTableProps {
  orders: ManagementOrder[];
  onViewOrder: (order: ManagementOrder) => void;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  totalOrders: number;
}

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

const STATUS_BADGES: Record<
  ManagementOrderStatus,
  { bg: string; text: string; border: string }
> = {
  pending: {
    bg: 'bg-slate-500/10',
    text: 'text-slate-600',
    border: 'border-slate-500/20',
  },
  preparing: {
    bg: 'bg-amber-500/10',
    text: 'text-amber-600',
    border: 'border-amber-500/20',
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

export default function OrdersTable({
  orders,
  onViewOrder,
  currentPage,
  pageSize,
  onPageChange,
  totalOrders,
}: OrdersTableProps) {
  const totalPages = Math.max(1, Math.ceil(totalOrders / pageSize));
  const startIndex = (currentPage - 1) * pageSize;
  const currentOrders = orders.slice(startIndex, startIndex + pageSize);

  if (totalOrders === 0) {
    return (
      <div className="py-16 text-center flex flex-col items-center justify-center">
        <div className="w-14 h-14 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center mb-3">
          <Inbox className="w-7 h-7" />
        </div>
        <h3 className="text-base font-bold text-slate-800">No matching orders found</h3>
        <p className="text-xs sm:text-sm text-slate-500 max-w-sm mt-1">
          Try clearing your search query or switching status filters to view more records.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Table Container with Internal Horizontal Scroll */}
      <div className="overflow-x-auto w-full min-w-0">
        <table className="w-full text-left text-xs sm:text-sm whitespace-nowrap">
          <thead>
            <tr className="border-b border-slate-100 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              <th className="py-3 px-3 font-medium">Order ID</th>
              <th className="py-3 px-3 font-medium">Customer</th>
              <th className="py-3 px-3 font-medium">Items</th>
              <th className="py-3 px-3 font-medium">Type</th>
              <th className="py-3 px-3 font-medium">Amount</th>
              <th className="py-3 px-3 font-medium">Status</th>
              <th className="py-3 px-3 font-medium">Time</th>
              <th className="py-3 px-3 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {currentOrders.map((order) => {
              const TypeIcon = TYPE_ICONS[order.orderType] || Store;
              const badge = STATUS_BADGES[order.status];

              return (
                <tr
                  key={order.id}
                  className="hover:bg-slate-50/80 transition-colors duration-150 group"
                >
                  {/* Order ID */}
                  <td className="py-3.5 px-3 font-semibold text-orange-500 group-hover:text-orange-600 transition-colors">
                    <button
                      type="button"
                      onClick={() => onViewOrder(order)}
                      className="cursor-pointer hover:underline text-left"
                    >
                      {order.orderNumber}
                    </button>
                  </td>

                  {/* Customer */}
                  <td className="py-3.5 px-3">
                    <div className="flex flex-col">
                      <span className="font-semibold text-slate-900 group-hover:text-slate-950">
                        {order.customer.name}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {order.customer.phoneNumber}
                      </span>
                    </div>
                  </td>

                  {/* Items */}
                  <td className="py-3.5 px-3 text-slate-500 font-medium">
                    {order.itemCount} {order.itemCount === 1 ? 'item' : 'items'}
                  </td>

                  {/* Type */}
                  <td className="py-3.5 px-3">
                    <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                      <TypeIcon className="w-4 h-4 text-slate-400" />
                      <span>{TYPE_LABELS[order.orderType]}</span>
                      {order.tableNumber && (
                        <span className="text-[11px] font-semibold text-orange-600 bg-orange-50 px-1.5 py-0.2 rounded">
                          {order.tableNumber}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Amount */}
                  <td className="py-3.5 px-3 font-bold text-slate-900">
                    ₹{order.total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </td>

                  {/* Status Badge */}
                  <td className="py-3.5 px-3">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize border ${badge.bg} ${badge.text} ${badge.border}`}
                    >
                      {order.status}
                    </span>
                  </td>

                  {/* Time */}
                  <td className="py-3.5 px-3 text-slate-400 font-medium">
                    {order.timeAgo}
                  </td>

                  {/* Action */}
                  <td className="py-3.5 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => onViewOrder(order)}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-orange-600 hover:bg-orange-50 transition-colors cursor-pointer"
                      title="View order details"
                      aria-label={`View order ${order.orderNumber}`}
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-100 text-xs text-slate-500">
        <div>
          Showing{' '}
          <span className="font-semibold text-slate-800">
            {totalOrders > 0 ? startIndex + 1 : 0}
          </span>{' '}
          to{' '}
          <span className="font-semibold text-slate-800">
            {Math.min(startIndex + pageSize, totalOrders)}
          </span>{' '}
          of <span className="font-semibold text-slate-800">{totalOrders}</span> orders
        </div>

        {/* Page Switcher Buttons */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(currentPage - 1)}
            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              className={`w-7 h-7 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                currentPage === page
                  ? 'bg-orange-500 text-white shadow-2xs font-bold'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {page}
            </button>
          ))}

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            aria-label="Next page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
