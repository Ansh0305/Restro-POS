import React from 'react';
import { SearchX } from 'lucide-react';
import { Product } from '@/types/pos';
import ProductCard from '@/components/pos/ProductCard';

interface ProductGridProps {
  products: Product[];
  cartQuantities: Record<string, number>;
  onAddToCart: (product: Product) => void;
  onResetFilters: () => void;
  searchQuery: string;
}

export default function ProductGrid({
  products,
  cartQuantities,
  onAddToCart,
  onResetFilters,
  searchQuery,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center flex flex-col items-center justify-center my-6">
        <div className="w-14 h-14 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center mb-4">
          <SearchX className="w-7 h-7" />
        </div>
        <h3 className="text-base font-bold text-slate-800">No dishes found</h3>
        <p className="text-xs sm:text-sm text-slate-500 max-w-sm mt-1">
          {searchQuery
            ? `We couldn't find any items matching "${searchQuery}". Try adjusting your keywords or clearing the filter.`
            : 'No menu items available in this category.'}
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-4 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors cursor-pointer"
        >
          Reset Filters
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          cartQuantity={cartQuantities[product.id] || 0}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}
