import React, { useState } from 'react';
import {
  X,
  Store,
  ShoppingBag,
  Bike,
  Clock,
  User,
  Phone,
  MapPin,
  CreditCard,
  Banknote,
  QrCode,
  AlertTriangle,
  Play,
  CheckCircle2,
  Ban,
  FileText,
} from 'lucide-react';
import { ManagementOrder, ManagementOrderStatus } from '@/types/orders';

interface OrderDetailsModalProps {
  order: ManagementOrder | null;
  onClose: () => void;
  onUpdateStatus: (orderId: string, status: ManagementOrderStatus) => void;
  onCancelOrder: (orderId: string, reason?: string) => void;
}

export default function OrderDetailsModal({
  order,
  onClose,
  onUpdateStatus,
  onCancelOrder,
}: OrderDetailsModalProps) {
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [cancelReason, setCancelReason] = useState('');

  if (!order) return null;

  const handleConfirmCancel = () => {
    onCancelOrder(order.id, cancelReason.trim() || 'Cancelled by manager');
    setShowCancelConfirm(false);
    setCancelReason('');
  };

  const isCancelled = order.status === 'cancelled';
  const isCompleted = order.status === 'completed';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-xl w-full max-h-[90vh] overflow-hidden z-10 border border-slate-200 animate-in fade-in zoom-in-95 duration-200 flex flex-col">
        {/* Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between shrink-0 bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-600 font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-slate-900 leading-tight">
                  {order.orderNumber}
                </h3>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${
                    order.status === 'completed'
                      ? 'bg-emerald-100 text-emerald-700'
                      : order.status === 'preparing'
                      ? 'bg-amber-100 text-amber-700'
                      : order.status === 'cancelled'
                      ? 'bg-rose-100 text-rose-700'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {order.status}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1.5">
                <Clock className="w-3 h-3" />
                <span>{order.createdAt}</span>
                <span>•</span>
                <span>{order.timeAgo}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body (Scrollable) */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1 text-xs">
          {/* Top Quick Details Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 p-3 bg-slate-50 border border-slate-200/80 rounded-2xl">
            {/* Customer */}
            <div>
              <span className="text-slate-400 text-[11px] block">Customer</span>
              <span className="font-bold text-slate-900 text-sm block truncate">
                {order.customer.name}
              </span>
              <span className="text-slate-500">{order.customer.phoneNumber}</span>
            </div>

            {/* Order Type & Table */}
            <div>
              <span className="text-slate-400 text-[11px] block">Order Type</span>
              <span className="font-bold text-slate-900 capitalize text-sm block">
                {order.orderType}
              </span>
              {order.tableNumber && (
                <span className="text-orange-600 font-semibold">Table {order.tableNumber}</span>
              )}
            </div>

            {/* Payment Info */}
            <div className="col-span-2 sm:col-span-1">
              <span className="text-slate-400 text-[11px] block">Payment</span>
              <span className="font-bold text-slate-900 uppercase text-sm block">
                {order.paymentMethod}
              </span>
              <span
                className={`font-semibold capitalize ${
                  order.paymentStatus === 'paid'
                    ? 'text-emerald-600'
                    : order.paymentStatus === 'refunded'
                    ? 'text-rose-600'
                    : 'text-amber-600'
                }`}
              >
                {order.paymentStatus}
              </span>
            </div>
          </div>

          {/* Delivery Address if applicable */}
          {order.orderType === 'delivery' && order.customer.address && (
            <div className="p-2.5 bg-white border border-slate-200 rounded-xl flex items-start gap-2 text-slate-700">
              <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-900 block">Delivery Address</span>
                <p className="text-slate-600 mt-0.5">{order.customer.address}</p>
              </div>
            </div>
          )}

          {/* Special Notes */}
          {order.notes && (
            <div className="p-2.5 bg-amber-50/60 border border-amber-200/70 rounded-xl text-amber-900">
              <span className="font-bold block text-[11px] text-amber-800">Special Notes:</span>
              <p className="mt-0.5">{order.notes}</p>
            </div>
          )}

          {/* Items Breakdown */}
          <div>
            <h4 className="font-bold text-slate-800 mb-2 uppercase tracking-wider text-[11px]">
              Order Items ({order.itemCount})
            </h4>
            <div className="border border-slate-200 rounded-2xl overflow-hidden divide-y divide-slate-100">
              {order.items.map((item) => (
                <div key={item.id} className="p-2.5 flex items-center justify-between bg-white hover:bg-slate-50/50">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-slate-100 font-bold text-slate-700 flex items-center justify-center text-[10px]">
                      {item.quantity}x
                    </span>
                    <span className="font-semibold text-slate-900">{item.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-slate-900">
                      ₹{item.totalPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                    <span className="text-[10px] text-slate-400 block">
                      ₹{item.unitPrice} each
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Financial Breakdown */}
          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1.5">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-medium text-slate-900">
                ₹{order.subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </span>
            </div>

            {order.discount > 0 && (
              <div className="flex justify-between text-emerald-600">
                <span>Discount Applied</span>
                <span className="font-semibold">
                  -₹{order.discount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
            )}

            <div className="flex justify-between text-slate-600">
              <span>Tax (5% GST)</span>
              <span className="font-medium text-slate-900">
                ₹{order.tax.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </span>
            </div>

            <div className="flex justify-between text-sm font-bold text-slate-900 pt-2 border-t border-slate-200">
              <span>Total Amount</span>
              <span className="text-base text-orange-600 font-extrabold">
                ₹{order.total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          {/* Cancellation Confirmation Box */}
          {showCancelConfirm && (
            <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-2xl space-y-2.5 animate-in fade-in duration-150">
              <div className="flex items-center gap-2 text-rose-700 font-bold">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Confirm Order Cancellation</span>
              </div>
              <p className="text-rose-600 text-[11px] leading-relaxed">
                Are you sure you want to cancel {order.orderNumber}? Once cancelled, the order
                cannot be moved to another status.
              </p>
              <input
                type="text"
                placeholder="Reason for cancellation (optional)..."
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="w-full px-3 py-1.5 bg-white border border-rose-300 rounded-xl text-xs text-slate-800 placeholder-rose-300 focus:outline-none focus:ring-1 focus:ring-rose-500"
              />
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleConfirmCancel}
                  className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer"
                >
                  Yes, Cancel Order
                </button>
                <button
                  type="button"
                  onClick={() => setShowCancelConfirm(false)}
                  className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold rounded-xl text-xs transition-colors cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Status Transition Actions Footer */}
        <div className="p-4 bg-white border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div>
            {!isCancelled && !isCompleted && !showCancelConfirm && (
              <button
                type="button"
                onClick={() => setShowCancelConfirm(true)}
                className="px-3 py-2 text-xs font-semibold text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded-xl border border-rose-200 transition-colors cursor-pointer"
              >
                Cancel Order
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
            >
              Close
            </button>

            {/* Allowed transitions */}
            {order.status === 'pending' && (
              <button
                type="button"
                onClick={() => onUpdateStatus(order.id, 'preparing')}
                className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer active:scale-95"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Start Preparing</span>
              </button>
            )}

            {order.status === 'preparing' && (
              <button
                type="button"
                onClick={() => onUpdateStatus(order.id, 'completed')}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer active:scale-95"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Mark as Completed</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
