import React, { useState } from 'react';
import { Tag, Percent } from 'lucide-react';

interface BillSummaryProps {
  subtotal: number;
  discount: number;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  onApplyDiscount: (type: 'percentage' | 'fixed', value: number) => void;
  tax: number;
  taxRate: number; // e.g. 0.05
  total: number;
  onCheckout: () => void;
  isCartEmpty: boolean;
}

export default function BillSummary({
  subtotal,
  discount,
  discountType,
  discountValue,
  onApplyDiscount,
  tax,
  taxRate,
  total,
  onCheckout,
  isCartEmpty,
}: BillSummaryProps) {
  const [showDiscountInput, setShowDiscountInput] = useState(false);
  const [customValue, setCustomValue] = useState('');
  const [customType, setCustomType] = useState<'percentage' | 'fixed'>('percentage');

  const handleApplyPreset = (type: 'percentage' | 'fixed', val: number) => {
    if (discountType === type && discountValue === val) {
      // Toggle off if already active
      onApplyDiscount('percentage', 0);
    } else {
      onApplyDiscount(type, val);
    }
  };

  const handleApplyCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(customValue);
    if (!isNaN(parsed) && parsed >= 0) {
      onApplyDiscount(customType, parsed);
      setShowDiscountInput(false);
      setCustomValue('');
    }
  };

  return (
    <div className="pt-4 border-t border-slate-200/90 space-y-3">
      {/* Discount Presets & Custom Toggle */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-700 flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-orange-500" />
            Quick Discounts
          </span>
          <button
            type="button"
            onClick={() => setShowDiscountInput(!showDiscountInput)}
            className="text-[11px] font-semibold text-orange-600 hover:text-orange-700 transition-colors cursor-pointer"
          >
            {showDiscountInput ? 'Cancel' : 'Custom'}
          </button>
        </div>

        {/* Preset buttons */}
        <div className="grid grid-cols-4 gap-1.5">
          {[
            { label: '5%', type: 'percentage' as const, val: 5 },
            { label: '10%', type: 'percentage' as const, val: 10 },
            { label: '₹50', type: 'fixed' as const, val: 50 },
            { label: '₹100', type: 'fixed' as const, val: 100 },
          ].map((preset) => {
            const isApplied = discountType === preset.type && discountValue === preset.val;
            return (
              <button
                key={preset.label}
                type="button"
                disabled={isCartEmpty}
                onClick={() => handleApplyPreset(preset.type, preset.val)}
                className={`py-1.5 px-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                  isApplied
                    ? 'bg-orange-500 border-orange-500 text-white shadow-2xs'
                    : 'bg-white border-slate-200/80 text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        {/* Custom Discount Input Box */}
        {showDiscountInput && (
          <form onSubmit={handleApplyCustom} className="flex items-center gap-1.5 pt-1.5 animate-in fade-in duration-150">
            <select
              value={customType}
              onChange={(e) => setCustomType(e.target.value as 'percentage' | 'fixed')}
              className="text-xs bg-white border border-slate-200 rounded-lg py-1 px-2 text-slate-700 focus:outline-none focus:ring-1 focus:ring-orange-500"
            >
              <option value="percentage">%</option>
              <option value="fixed">₹</option>
            </select>
            <input
              type="number"
              min="0"
              max={customType === 'percentage' ? 100 : subtotal}
              placeholder={customType === 'percentage' ? 'e.g. 15' : 'e.g. 150'}
              value={customValue}
              onChange={(e) => setCustomValue(e.target.value)}
              className="flex-1 text-xs bg-white border border-slate-200 rounded-lg py-1 px-2.5 text-slate-800 focus:outline-none focus:ring-1 focus:ring-orange-500"
            />
            <button
              type="submit"
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Apply
            </button>
          </form>
        )}
      </div>

      {/* Numerical Line Items */}
      <div className="space-y-1.5 pt-2 text-xs">
        <div className="flex items-center justify-between text-slate-600 font-medium">
          <span>Subtotal</span>
          <span className="text-slate-900 font-semibold">₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
        </div>

        {discount > 0 && (
          <div className="flex items-center justify-between text-emerald-600 font-medium">
            <span>
              Discount {discountType === 'percentage' ? `(${discountValue}%)` : `(₹${discountValue})`}
            </span>
            <span className="font-semibold">-₹{discount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
          </div>
        )}

        <div className="flex items-center justify-between text-slate-600 font-medium">
          <span>Tax ({taxRate * 100}%)</span>
          <span className="text-slate-900 font-semibold">₹{tax.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
        </div>

        <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-base font-bold text-slate-900">
          <span>Final Total</span>
          <span className="text-xl text-orange-600 font-extrabold">
            ₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </span>
        </div>
      </div>

      {/* Checkout Button */}
      <button
        type="button"
        disabled={isCartEmpty}
        onClick={onCheckout}
        className={`w-full py-3 px-4 rounded-xl font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${
          isCartEmpty
            ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
            : 'bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/20 active:scale-[0.99]'
        }`}
      >
        <span>Proceed to Checkout</span>
        <span className="text-xs font-semibold opacity-90">
          (₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2 })})
        </span>
      </button>
    </div>
  );
}
