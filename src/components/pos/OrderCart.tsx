import React from 'react';
import { ShoppingBag, Trash2, User, Phone, MapPin } from 'lucide-react';
import { CartItemType, OrderType, DeliveryDetails } from '@/types/pos';
import OrderTypeSelector from '@/components/pos/OrderTypeSelector';
import TableSelector from '@/components/pos/TableSelector';
import CartItem from '@/components/pos/CartItem';
import BillSummary from '@/components/pos/BillSummary';

interface OrderCartProps {
  cartItems: CartItemType[];
  orderType: OrderType;
  onSelectOrderType: (type: OrderType) => void;
  selectedTableId: string | null;
  onSelectTable: (tableId: string) => void;
  deliveryDetails: DeliveryDetails;
  onUpdateDeliveryDetails: (details: Partial<DeliveryDetails>) => void;
  tableError?: string | null;
  deliveryError?: string | null;
  onIncreaseQuantity: (productId: string) => void;
  onDecreaseQuantity: (productId: string) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  subtotal: number;
  discount: number;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  onApplyDiscount: (type: 'percentage' | 'fixed', value: number) => void;
  tax: number;
  taxRate: number;
  total: number;
  onCheckout: () => void;
}

export default function OrderCart({
  cartItems,
  orderType,
  onSelectOrderType,
  selectedTableId,
  onSelectTable,
  deliveryDetails,
  onUpdateDeliveryDetails,
  tableError,
  deliveryError,
  onIncreaseQuantity,
  onDecreaseQuantity,
  onRemoveItem,
  onClearCart,
  subtotal,
  discount,
  discountType,
  discountValue,
  onApplyDiscount,
  tax,
  taxRate,
  total,
  onCheckout,
}: OrderCartProps) {
  const totalItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs flex flex-col h-full justify-between gap-4">
      {/* Top Header of Cart */}
      <div>
        <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-slate-900 tracking-tight">Current Order</h2>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-orange-100 text-orange-600">
              {totalItemCount} {totalItemCount === 1 ? 'item' : 'items'}
            </span>
          </div>

          {cartItems.length > 0 && (
            <button
              type="button"
              onClick={onClearCart}
              className="flex items-center gap-1 text-xs font-semibold text-rose-500 hover:text-rose-600 hover:bg-rose-50 py-1 px-2 rounded-lg transition-colors cursor-pointer"
              title="Clear all items"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>

        {/* Order Type Selector */}
        <div className="mt-3.5">
          <OrderTypeSelector
            orderType={orderType}
            onSelectOrderType={onSelectOrderType}
          />
        </div>

        {/* Conditional Order Type Details */}
        <div className="mt-3.5">
          {orderType === 'dine-in' && (
            <TableSelector
              selectedTableId={selectedTableId}
              onSelectTable={onSelectTable}
              validationError={tableError}
            />
          )}

          {orderType === 'delivery' && (
            <div className="space-y-2 p-3 bg-slate-50/70 border border-slate-200/70 rounded-xl text-xs">
              <span className="font-semibold text-slate-700 block mb-1">
                Customer Delivery Info
              </span>

              <div className="relative">
                <User className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  placeholder="Customer Name *"
                  value={deliveryDetails.customerName}
                  onChange={(e) =>
                    onUpdateDeliveryDetails({ customerName: e.target.value })
                  }
                  className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500"
                />
              </div>

              <div className="relative">
                <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                <input
                  type="tel"
                  placeholder="Phone Number *"
                  value={deliveryDetails.phoneNumber}
                  onChange={(e) =>
                    onUpdateDeliveryDetails({ phoneNumber: e.target.value })
                  }
                  className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500"
                />
              </div>

              <div className="relative">
                <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  placeholder="Delivery Address (Optional)"
                  value={deliveryDetails.address || ''}
                  onChange={(e) =>
                    onUpdateDeliveryDetails({ address: e.target.value })
                  }
                  className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500"
                />
              </div>

              {deliveryError && (
                <p className="text-rose-500 font-medium text-[11px] mt-1">
                  {deliveryError}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Cart Items List (Scrollable) */}
      <div className="flex-1 overflow-y-auto max-h-[340px] space-y-2.5 pr-1 scrollbar-thin">
        {cartItems.length === 0 ? (
          <div className="py-12 px-4 text-center flex flex-col items-center justify-center">
            <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center mb-3">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-slate-700">Order is empty</p>
            <p className="text-xs text-slate-400 max-w-[200px] mt-1 leading-relaxed">
              Select dishes from the menu to add them to this ticket.
            </p>
          </div>
        ) : (
          cartItems.map((item) => (
            <CartItem
              key={item.product.id}
              item={item}
              onIncrease={onIncreaseQuantity}
              onDecrease={onDecreaseQuantity}
              onRemove={onRemoveItem}
            />
          ))
        )}
      </div>

      {/* Bill Summary & Checkout Button */}
      <BillSummary
        subtotal={subtotal}
        discount={discount}
        discountType={discountType}
        discountValue={discountValue}
        onApplyDiscount={onApplyDiscount}
        tax={tax}
        taxRate={taxRate}
        total={total}
        onCheckout={onCheckout}
        isCartEmpty={cartItems.length === 0}
      />
    </div>
  );
}
