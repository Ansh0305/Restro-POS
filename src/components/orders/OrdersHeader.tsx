import React from 'react';
import Link from 'next/link';
import { Plus, ReceiptText } from 'lucide-react';

export default function OrdersHeader() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-1">
      <div>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-600">
            <ReceiptText className="w-4 h-4" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Orders
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 font-normal">
          Track and manage every dine-in, takeaway and delivery order.
        </p>
      </div>

      <div className="self-start sm:self-auto">
        <Link
          href="/pos"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-xs sm:text-sm font-bold rounded-xl shadow-xs hover:shadow-md transition-all active:scale-[0.98] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Order</span>
        </Link>
      </div>
    </div>
  );
}
