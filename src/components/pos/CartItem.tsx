import React from 'react';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { CartItemType } from '@/types/pos';

interface CartItemProps {
  item: CartItemType;
  onIncrease: (productId: string) => void;
  onDecrease: (productId: string) => void;
  onRemove: (productId: string) => void;
}

export default function CartItem({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}: CartItemProps) {
  const { product, quantity } = item;
  const lineTotal = product.price * quantity;

  return (
    <div className="flex items-center justify-between gap-3 p-3 bg-slate-50/80 hover:bg-slate-50 border border-slate-200/70 rounded-xl transition-colors">
      {/* Product Image & Details */}
      <div className="flex items-center gap-2.5 min-w-0 flex-1">
        <img
          src={product.image}
          alt={product.name}
          className="w-11 h-11 rounded-lg object-cover bg-slate-200 shrink-0 border border-slate-200/80"
          loading="lazy"
        />
        <div className="min-w-0 flex-1">
          <h4 className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
            {product.name}
          </h4>
          <p className="text-[11px] text-slate-500 font-medium">
            ₹{product.price.toLocaleString('en-IN')} each
          </p>
        </div>
      </div>

      {/* Quantity Stepper */}
      <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg p-1 shrink-0">
        <button
          type="button"
          onClick={() => onDecrease(product.id)}
          className="w-6 h-6 rounded flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label={`Decrease ${product.name} quantity`}
        >
          <Minus className="w-3 h-3" />
        </button>
        <span className="w-6 text-center text-xs font-bold text-slate-900 select-none">
          {quantity}
        </span>
        <button
          type="button"
          onClick={() => onIncrease(product.id)}
          className="w-6 h-6 rounded flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label={`Increase ${product.name} quantity`}
        >
          <Plus className="w-3 h-3" />
        </button>
      </div>

      {/* Line Total & Remove Button */}
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-xs sm:text-sm font-bold text-slate-900 text-right min-w-[50px]">
          ₹{lineTotal.toLocaleString('en-IN')}
        </span>
        <button
          type="button"
          onClick={() => onRemove(product.id)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
          title="Remove item"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
