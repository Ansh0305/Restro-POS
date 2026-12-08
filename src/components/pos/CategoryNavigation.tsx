import React from 'react';
import { ProductCategory } from '@/types/pos';
import { POS_CATEGORIES } from '@/data/mockPosData';

interface CategoryNavigationProps {
  selectedCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
  categoryCounts: Record<ProductCategory, number>;
}

export default function CategoryNavigation({
  selectedCategory,
  onSelectCategory,
  categoryCounts,
}: CategoryNavigationProps) {
  return (
    <div className="w-full overflow-x-auto scrollbar-none py-1">
      <div className="flex items-center gap-2 min-w-max pb-1">
        {POS_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          const count = categoryCounts[category] ?? 0;

          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer shadow-2xs ${
                isActive
                  ? 'bg-orange-500 text-white shadow-orange-500/20 scale-[1.02]'
                  : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200/80'
              }`}
            >
              <span>{category}</span>
              <span
                className={`text-[11px] px-1.5 py-0.5 rounded-full font-bold transition-colors ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
