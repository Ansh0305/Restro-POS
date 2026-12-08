'use client';

import React, { useState, useMemo } from 'react';
import { ShoppingBag } from 'lucide-react';
import {
  Product,
  ProductCategory,
  CartItemType,
  OrderType,
  DeliveryDetails,
  PaymentMethod,
  CompletedOrder,
} from '@/types/pos';
import { MOCK_PRODUCTS, POS_CATEGORIES, MOCK_TABLES } from '@/data/mockPosData';
import POSHeader from '@/components/pos/POSHeader';
import CategoryNavigation from '@/components/pos/CategoryNavigation';
import ProductGrid from '@/components/pos/ProductGrid';
import OrderCart from '@/components/pos/OrderCart';
import PaymentModal from '@/components/pos/PaymentModal';
import OrderReceipt from '@/components/pos/OrderReceipt';
import { useOrderStore } from '@/context/OrderStoreContext';

export default function POSPage() {
  const { addOrderFromPOS } = useOrderStore();

  // Navigation & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('All Items');

  // Cart State
  const [cartItems, setCartItems] = useState<CartItemType[]>([]);

  // Order Details State
  const [orderType, setOrderType] = useState<OrderType>('dine-in');
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);
  const [deliveryDetails, setDeliveryDetails] = useState<DeliveryDetails>({
    customerName: '',
    phoneNumber: '',
    address: '',
  });

  // Validation Errors
  const [tableError, setTableError] = useState<string | null>(null);
  const [deliveryError, setDeliveryError] = useState<string | null>(null);

  // Discount State
  const [discountType, setDiscountType] = useState<'percentage' | 'fixed'>('percentage');
  const [discountValue, setDiscountValue] = useState<number>(0);

  // Modals State
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(null);

  // Mobile cart drawer open toggle
  const [isMobileCartOpen, setIsMobileCartOpen] = useState(false);

  // --- Filtering Products ---
  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All Items' || product.category === selectedCategory;

      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Category counts based on active search
  const categoryCounts = useMemo(() => {
    const counts: Record<ProductCategory, number> = {
      'All Items': 0,
      Pizza: 0,
      Burgers: 0,
      Pasta: 0,
      Drinks: 0,
      Desserts: 0,
      Starters: 0,
    };

    MOCK_PRODUCTS.forEach((product) => {
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);

      if (matchesSearch) {
        counts['All Items'] += 1;
        if (counts[product.category] !== undefined) {
          counts[product.category] += 1;
        }
      }
    });

    return counts;
  }, [searchQuery]);

  // Map of cart quantities by product id
  const cartQuantities = useMemo(() => {
    const map: Record<string, number> = {};
    cartItems.forEach((item) => {
      map[item.product.id] = item.quantity;
    });
    return map;
  }, [cartItems]);

  // --- Cart Operations ---
  const handleAddToCart = (product: Product) => {
    if (!product.isAvailable) return;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleIncreaseQuantity = (productId: string) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const handleDecreaseQuantity = (productId: string) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.product.id === productId) {
          return { ...item, quantity: Math.max(1, item.quantity - 1) };
        }
        return item;
      })
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
    setDiscountValue(0);
  };

  // --- Bill Calculations ---
  const subtotal = useMemo(() => {
    return cartItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
  }, [cartItems]);

  const discountAmount = useMemo(() => {
    if (subtotal <= 0 || discountValue <= 0) return 0;
    if (discountType === 'percentage') {
      return (subtotal * discountValue) / 100;
    }
    return Math.min(subtotal, discountValue);
  }, [subtotal, discountType, discountValue]);

  const taxRate = 0.05; // 5% mock demonstration tax rate
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = taxableAmount * taxRate;
  const finalTotal = taxableAmount + taxAmount;

  // --- Checkout Validation & Modal Triggers ---
  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    let hasError = false;

    if (orderType === 'dine-in') {
      if (!selectedTableId) {
        setTableError('Please select a dining table');
        hasError = true;
      } else {
        setTableError(null);
      }
    } else {
      setTableError(null);
    }

    if (orderType === 'delivery') {
      if (!deliveryDetails.customerName.trim() || !deliveryDetails.phoneNumber.trim()) {
        setDeliveryError('Customer name and phone number are required');
        hasError = true;
      } else {
        setDeliveryError(null);
      }
    } else {
      setDeliveryError(null);
    }

    if (!hasError) {
      setIsPaymentModalOpen(true);
    }
  };

  const handleConfirmPayment = (method: PaymentMethod) => {
    const selectedTable = MOCK_TABLES.find((t) => t.id === selectedTableId);

    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const newOrder: CompletedOrder = {
      orderId: `#FT-${Math.floor(1000 + Math.random() * 9000)}`,
      items: [...cartItems],
      orderType,
      tableNumber: selectedTable?.tableNumber,
      deliveryDetails: orderType === 'delivery' ? { ...deliveryDetails } : undefined,
      subtotal,
      discount: discountAmount,
      tax: taxAmount,
      taxRate,
      total: finalTotal,
      paymentMethod: method,
      createdAt: formattedDate,
    };

    setIsPaymentModalOpen(false);
    setCompletedOrder(newOrder);
    addOrderFromPOS(newOrder);
  };

  const handleNewOrder = () => {
    setCompletedOrder(null);
    setCartItems([]);
    setSelectedTableId(null);
    setDeliveryDetails({ customerName: '', phoneNumber: '', address: '' });
    setDiscountValue(0);
    setTableError(null);
    setDeliveryError(null);
    setIsMobileCartOpen(false);
  };

  const selectedTable = MOCK_TABLES.find((t) => t.id === selectedTableId);
  const totalItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="space-y-5 max-w-[1700px] mx-auto w-full min-w-0 pb-16 lg:pb-0">
      {/* Top POS Header */}
      <POSHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onClearSearch={() => setSearchQuery('')}
        totalProductsCount={MOCK_PRODUCTS.length}
      />

      {/* Main Layout Grid: Left Menu & Right Cart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT / MAIN SECTION: Categories & Product Grid */}
        <div className="lg:col-span-7 xl:col-span-8 min-w-0 space-y-4">
          {/* Category Navigation Bar */}
          <CategoryNavigation
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            categoryCounts={categoryCounts}
          />

          {/* Product Cards Grid */}
          <ProductGrid
            products={filteredProducts}
            cartQuantities={cartQuantities}
            onAddToCart={handleAddToCart}
            onResetFilters={() => {
              setSelectedCategory('All Items');
              setSearchQuery('');
            }}
            searchQuery={searchQuery}
          />
        </div>

        {/* RIGHT SECTION: Cart Sidebar (Desktop Sticky) */}
        <div className="hidden lg:block lg:col-span-5 xl:col-span-4 min-w-0 sticky top-20">
          <OrderCart
            cartItems={cartItems}
            orderType={orderType}
            onSelectOrderType={(type) => {
              setOrderType(type);
              setTableError(null);
              setDeliveryError(null);
            }}
            selectedTableId={selectedTableId}
            onSelectTable={(tableId) => {
              setSelectedTableId(tableId);
              setTableError(null);
            }}
            deliveryDetails={deliveryDetails}
            onUpdateDeliveryDetails={(details) => {
              setDeliveryDetails((prev) => ({ ...prev, ...details }));
              setDeliveryError(null);
            }}
            tableError={tableError}
            deliveryError={deliveryError}
            onIncreaseQuantity={handleIncreaseQuantity}
            onDecreaseQuantity={handleDecreaseQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            subtotal={subtotal}
            discount={discountAmount}
            discountType={discountType}
            discountValue={discountValue}
            onApplyDiscount={(type, val) => {
              setDiscountType(type);
              setDiscountValue(val);
            }}
            tax={taxAmount}
            taxRate={taxRate}
            total={finalTotal}
            onCheckout={handleCheckout}
          />
        </div>
      </div>

      {/* Mobile Floating Cart Summary Button */}
      <div className="lg:hidden fixed bottom-4 left-4 right-4 z-40">
        <button
          type="button"
          onClick={() => setIsMobileCartOpen(true)}
          className="w-full py-3.5 px-5 bg-slate-900 text-white rounded-2xl shadow-xl flex items-center justify-between border border-slate-700 active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <ShoppingBag className="w-5 h-5 text-orange-400" />
              {totalItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalItemCount}
                </span>
              )}
            </div>
            <span className="font-bold text-sm">View Current Order</span>
          </div>
          <span className="font-extrabold text-orange-400 text-base">
            ₹{finalTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </span>
        </button>
      </div>

      {/* Mobile Cart Drawer Modal */}
      {isMobileCartOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileCartOpen(false)}
            aria-hidden="true"
          />
          <div className="relative bg-white rounded-t-3xl max-h-[90vh] overflow-y-auto p-4 z-10 shadow-2xl border-t border-slate-200">
            <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto mb-3" />
            <OrderCart
              cartItems={cartItems}
              orderType={orderType}
              onSelectOrderType={(type) => {
                setOrderType(type);
                setTableError(null);
                setDeliveryError(null);
              }}
              selectedTableId={selectedTableId}
              onSelectTable={(tableId) => {
                setSelectedTableId(tableId);
                setTableError(null);
              }}
              deliveryDetails={deliveryDetails}
              onUpdateDeliveryDetails={(details) => {
                setDeliveryDetails((prev) => ({ ...prev, ...details }));
                setDeliveryError(null);
              }}
              tableError={tableError}
              deliveryError={deliveryError}
              onIncreaseQuantity={handleIncreaseQuantity}
              onDecreaseQuantity={handleDecreaseQuantity}
              onRemoveItem={handleRemoveItem}
              onClearCart={handleClearCart}
              subtotal={subtotal}
              discount={discountAmount}
              discountType={discountType}
              discountValue={discountValue}
              onApplyDiscount={(type, val) => {
                setDiscountType(type);
                setDiscountValue(val);
              }}
              tax={taxAmount}
              taxRate={taxRate}
              total={finalTotal}
              onCheckout={handleCheckout}
            />
          </div>
        </div>
      )}

      {/* Payment Checkout Modal */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        total={finalTotal}
        subtotal={subtotal}
        discount={discountAmount}
        tax={taxAmount}
        cartItems={cartItems}
        orderType={orderType}
        tableNumber={selectedTable?.tableNumber}
        onConfirmPayment={handleConfirmPayment}
      />

      {/* Order Confirmation Receipt Modal */}
      <OrderReceipt
        order={completedOrder}
        onClose={() => setCompletedOrder(null)}
        onNewOrder={handleNewOrder}
      />
    </div>
  );
}
