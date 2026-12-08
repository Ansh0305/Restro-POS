import React from 'react';
import { Store, ShoppingBag, Bike } from 'lucide-react';
import { OrderType } from '@/types/pos';

interface OrderTypeSelectorProps {
  orderType: OrderType;
  onSelectOrderType: (type: OrderType) => void;
}

export default function OrderTypeSelector({
  orderType,
  onSelectOrderType,
}: OrderTypeSelectorProps) {
  const options: { type: OrderType; label: string; icon: React.ElementType }[] = [
    { type: 'dine-in', label: 'Dine-in', icon: Store },
    { type: 'takeaway', label: 'Takeaway', icon: ShoppingBag },
    { type: 'delivery', label: 'Delivery', icon: Bike },
  ];

  return (
    <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200/60">
      {options.map(({ type, label, icon: Icon }) => {
        const isActive = orderType === type;

        return (
          <button
            key={type}
            type="button"
            onClick={() => onSelectOrderType(type)}
            className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              isActive
                ? 'bg-orange-500 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <Icon className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
