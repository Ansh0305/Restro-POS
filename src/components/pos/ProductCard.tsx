import React from 'react';
import { Plus, Clock, Ban } from 'lucide-react';
import { Product } from '@/types/pos';

interface ProductCardProps {
  product: Product;
  cartQuantity: number;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({
  product,
  cartQuantity,
  onAddToCart,
}: ProductCardProps) {
  const { name, description, price, category, image, isAvailable, prepTime } = product;

  return (
    <div
      className={`group relative bg-white rounded-2xl border transition-all duration-200 overflow-hidden flex flex-col justify-between ${
        isAvailable
          ? 'border-slate-200/80 hover:border-orange-300 hover:shadow-md'
          : 'border-slate-200/50 bg-slate-50/50 opacity-70'
      }`}
    >
      {/* Top Image Section */}
      <div className="relative aspect-4/3 w-full overflow-hidden bg-slate-100">
        <img
          src={image}
          alt={name}
          className={`w-full h-full object-cover transition-transform duration-300 ${
            isAvailable ? 'group-hover:scale-105' : 'grayscale'
          }`}
          loading="lazy"
        />

        {/* Availability Badge */}
        <div className="absolute top-2.5 left-2.5">
          {isAvailable ? (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/90 text-white backdrop-blur-xs shadow-xs">
              Available
            </span>
          ) : (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-500/90 text-white backdrop-blur-xs shadow-xs flex items-center gap-1">
              <Ban className="w-2.5 h-2.5" />
              Out of Stock
            </span>
          )}
        </div>

        {/* Prep Time Badge */}
        <div className="absolute bottom-2.5 right-2.5 bg-slate-900/70 text-white text-[10px] font-medium px-2 py-0.5 rounded-full backdrop-blur-xs flex items-center gap-1">
          <Clock className="w-2.5 h-2.5" />
          <span>{prepTime}</span>
        </div>

        {/* Cart Count Badge if already added */}
        {cartQuantity > 0 && (
          <div className="absolute top-2.5 right-2.5 bg-orange-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shadow-md ring-2 ring-white">
            {cartQuantity}
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          <div className="text-[11px] font-semibold text-orange-500 uppercase tracking-wider mb-1">
            {category}
          </div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug line-clamp-1 group-hover:text-orange-600 transition-colors">
            {name}
          </h3>
          <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Price & Add Action */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <span className="text-xs font-medium text-slate-400">Price</span>
            <p className="text-base sm:text-lg font-bold text-slate-900 leading-none">
              ₹{price.toLocaleString('en-IN')}
            </p>
          </div>

          <button
            type="button"
            disabled={!isAvailable}
            onClick={() => onAddToCart(product)}
            className={`flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs font-semibold transition-all shadow-xs cursor-pointer ${
              isAvailable
                ? 'bg-orange-500 hover:bg-orange-600 text-white active:scale-95'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}
