import React from 'react';
import { CheckCircle2, Printer, PlusCircle, X, Store, Receipt as ReceiptIcon } from 'lucide-react';
import { CompletedOrder } from '@/types/pos';

interface OrderReceiptProps {
  order: CompletedOrder | null;
  onClose: () => void;
  onNewOrder: () => void;
}

export default function OrderReceipt({
  order,
  onClose,
  onNewOrder,
}: OrderReceiptProps) {
  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Dialog */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden z-10 border border-slate-200 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
        {/* Top Success Banner */}
        <div className="bg-emerald-500 text-white p-5 text-center relative shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 p-1 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2 shadow-inner">
            <CheckCircle2 className="w-7 h-7 text-white" />
          </div>
          <h3 className="text-xl font-bold tracking-tight">Order Placed Successfully!</h3>
          <p className="text-xs text-emerald-100 mt-0.5">
            Ticket generated and sent to kitchen display
          </p>
        </div>

        {/* Printable Receipt Paper Container */}
        <div id="pos-printable-receipt" className="p-6 overflow-y-auto flex-1 font-mono text-xs text-slate-700 bg-slate-50/50 space-y-4">
          {/* Receipt Brand */}
          <div className="text-center pb-3 border-b border-dashed border-slate-300">
            <div className="flex items-center justify-center gap-1.5 font-sans font-bold text-base text-slate-900">
              <span className="w-5 h-5 rounded-md bg-orange-500 flex items-center justify-center text-white text-[10px]">
                FT
              </span>
              FoodTown Restaurant
            </div>
            <p className="text-[11px] text-slate-400 font-sans mt-0.5">
              124 Culinary Boulevard, Gourmet City
            </p>
            <p className="text-[10px] text-slate-400 font-sans">
              Tel: +91 98765 43210 • GSTIN: 27AABCF1234F1Z9
            </p>
          </div>

          {/* Meta Info */}
          <div className="flex justify-between text-[11px] pb-2 border-b border-dashed border-slate-300 text-slate-600">
            <div>
              <p>
                <span className="font-semibold text-slate-800">Order:</span> {order.orderId}
              </p>
              <p>
                <span className="font-semibold text-slate-800">Type:</span>{' '}
                <span className="capitalize">{order.orderType}</span>
                {order.tableNumber && ` (Table ${order.tableNumber})`}
              </p>
            </div>
            <div className="text-right">
              <p>{order.createdAt}</p>
              <p>
                <span className="font-semibold text-slate-800">Payment:</span>{' '}
                <span className="uppercase">{order.paymentMethod}</span>
              </p>
            </div>
          </div>

          {/* Delivery Details if applicable */}
          {order.orderType === 'delivery' && order.deliveryDetails && (
            <div className="p-2 bg-white rounded-lg border border-slate-200 text-[11px] text-slate-600 space-y-0.5">
              <p>
                <span className="font-semibold text-slate-800">Customer:</span>{' '}
                {order.deliveryDetails.customerName}
              </p>
              <p>
                <span className="font-semibold text-slate-800">Phone:</span>{' '}
                {order.deliveryDetails.phoneNumber}
              </p>
              {order.deliveryDetails.address && (
                <p>
                  <span className="font-semibold text-slate-800">Address:</span>{' '}
                  {order.deliveryDetails.address}
                </p>
              )}
            </div>
          )}

          {/* Items Table */}
          <div className="space-y-2 py-1">
            <div className="grid grid-cols-12 font-bold text-slate-800 pb-1 border-b border-slate-200 text-[11px]">
              <span className="col-span-6">Item</span>
              <span className="col-span-2 text-center">Qty</span>
              <span className="col-span-2 text-right">Price</span>
              <span className="col-span-2 text-right">Total</span>
            </div>

            {order.items.map((item) => (
              <div key={item.product.id} className="grid grid-cols-12 text-[11px] py-0.5">
                <span className="col-span-6 truncate font-medium text-slate-800">
                  {item.product.name}
                </span>
                <span className="col-span-2 text-center text-slate-600">
                  {item.quantity}
                </span>
                <span className="col-span-2 text-right text-slate-500">
                  ₹{item.product.price}
                </span>
                <span className="col-span-2 text-right font-semibold text-slate-800">
                  ₹{item.product.price * item.quantity}
                </span>
              </div>
            ))}
          </div>

          {/* Totals Breakdown */}
          <div className="pt-2 border-t border-dashed border-slate-300 space-y-1 text-[11px]">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal:</span>
              <span>₹{order.subtotal.toFixed(2)}</span>
            </div>

            {order.discount > 0 && (
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>Discount:</span>
                <span>-₹{order.discount.toFixed(2)}</span>
              </div>
            )}

            <div className="flex justify-between text-slate-600">
              <span>Tax ({order.taxRate * 100}%):</span>
              <span>₹{order.tax.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-sm font-bold text-slate-900 pt-1.5 border-t border-slate-300 font-sans">
              <span>Total Paid:</span>
              <span className="text-orange-600 font-extrabold">
                ₹{order.total.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Footer Note */}
          <div className="text-center pt-3 border-t border-dashed border-slate-300 text-[10px] text-slate-400 font-sans space-y-0.5">
            <p>Thank you for dining at FoodTown!</p>
            <p>Please visit again soon.</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-4 bg-white border-t border-slate-100 flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handlePrint}
            className="flex-1 py-2.5 px-3 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4 text-slate-500" />
            <span>Print Receipt</span>
          </button>

          <button
            type="button"
            onClick={onNewOrder}
            className="flex-1 py-2.5 px-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>New Order</span>
          </button>
        </div>
      </div>
    </div>
  );
}
