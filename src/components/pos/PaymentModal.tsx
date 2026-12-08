import React, { useState } from 'react';
import { X, Banknote, CreditCard, QrCode, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import { PaymentMethod, CartItemType, OrderType } from '@/types/pos';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  subtotal: number;
  discount: number;
  tax: number;
  cartItems: CartItemType[];
  orderType: OrderType;
  tableNumber?: string;
  onConfirmPayment: (method: PaymentMethod) => void;
}

export default function PaymentModal({
  isOpen,
  onClose,
  total,
  subtotal,
  discount,
  tax,
  cartItems,
  orderType,
  tableNumber,
  onConfirmPayment,
}: PaymentModalProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('cash');
  const [isProcessing, setIsProcessing] = useState(false);
  const [cashTendered, setCashTendered] = useState<string>(Math.ceil(total).toString());

  if (!isOpen) return null;

  const handleProcessPayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onConfirmPayment(selectedMethod);
    }, 700);
  };

  const cashAmount = parseFloat(cashTendered) || 0;
  const changeDue = Math.max(0, cashAmount - total);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 overflow-hidden z-10 border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Payment Checkout</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Select payment method to complete this order
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Amount Payable Banner */}
        <div className="my-4 p-4 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 text-white flex items-center justify-between shadow-md shadow-orange-500/20">
          <div>
            <span className="text-xs text-orange-100 font-medium uppercase tracking-wider">
              Total Amount Payable
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight mt-0.5">
              ₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </h2>
          </div>
          <div className="text-right text-xs text-orange-100">
            <p className="capitalize font-semibold">{orderType}</p>
            {tableNumber && <p className="font-bold text-white text-sm">Table {tableNumber}</p>}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
            Select Payment Method
          </label>
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { id: 'cash' as const, label: 'Cash', icon: Banknote },
              { id: 'card' as const, label: 'Card / POS', icon: CreditCard },
              { id: 'upi' as const, label: 'UPI / QR', icon: QrCode },
            ].map(({ id, label, icon: Icon }) => {
              const isSelected = selectedMethod === id;

              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedMethod(id)}
                  className={`p-3 rounded-2xl border flex flex-col items-center justify-center gap-2 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-orange-50/70 border-orange-500 text-orange-600 font-bold shadow-xs scale-[1.02]'
                      : 'bg-white border-slate-200/90 hover:border-slate-300 text-slate-600'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs">{label}</span>
                </button>
              );
            })}
          </div>

          {/* Method Specific UI */}
          <div className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl text-xs space-y-2">
            {selectedMethod === 'cash' && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-slate-600 font-medium">Cash Tendered</span>
                  <div className="flex items-center gap-1.5">
                    {[Math.ceil(total), Math.ceil(total / 500) * 500, Math.ceil(total / 1000) * 1000].map((amt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCashTendered(amt.toString())}
                        className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 text-[10px] font-semibold"
                      >
                        ₹{amt}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-slate-400 font-bold">₹</span>
                  <input
                    type="number"
                    value={cashTendered}
                    onChange={(e) => setCashTendered(e.target.value)}
                    className="w-full pl-7 pr-3 py-1.5 bg-white border border-slate-200 rounded-xl font-bold text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-500"
                  />
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-200/70 mt-2 font-semibold">
                  <span className="text-slate-500">Change Due to Customer</span>
                  <span className={`text-sm ${changeDue >= 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
                    ₹{changeDue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            )}

            {selectedMethod === 'card' && (
              <div className="text-center py-2 space-y-1">
                <CreditCard className="w-7 h-7 text-orange-500 mx-auto" />
                <p className="font-semibold text-slate-800">Swipe, Dip or Tap Card on Terminal</p>
                <p className="text-[11px] text-slate-400">Card payment simulated instantly for demonstration.</p>
              </div>
            )}

            {selectedMethod === 'upi' && (
              <div className="text-center py-2 space-y-2">
                <div className="w-24 h-24 bg-white border border-slate-200 rounded-xl mx-auto flex items-center justify-center p-2 shadow-xs">
                  <QrCode className="w-full h-full text-slate-800" />
                </div>
                <p className="font-semibold text-slate-800 text-[11px]">Scan Dynamic UPI QR Code to Pay</p>
                <p className="text-[10px] text-slate-400">Accepts Google Pay, PhonePe, Paytm and all UPI apps.</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-100 flex items-center gap-3 mt-4">
          <button
            type="button"
            onClick={onClose}
            disabled={isProcessing}
            className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold text-xs transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={isProcessing || (selectedMethod === 'cash' && cashAmount < total)}
            onClick={handleProcessPayment}
            className={`flex-2 py-2.5 px-4 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer ${
              isProcessing || (selectedMethod === 'cash' && cashAmount < total)
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                : 'bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/20 active:scale-[0.99]'
            }`}
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Simulating Payment...</span>
              </>
            ) : (
              <>
                <span>Confirm & Print Ticket</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
