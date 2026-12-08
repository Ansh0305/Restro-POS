'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { ManagementOrder, ManagementOrderStatus } from '@/types/orders';
import { CompletedOrder } from '@/types/pos';
import { INITIAL_MOCK_ORDERS } from '@/data/mockOrdersData';

interface OrderStoreContextType {
  orders: ManagementOrder[];
  addOrderFromPOS: (order: CompletedOrder) => ManagementOrder;
  updateOrderStatus: (orderId: string, newStatus: ManagementOrderStatus) => boolean;
  cancelOrder: (orderId: string, reason?: string) => boolean;
}

const OrderStoreContext = createContext<OrderStoreContextType | undefined>(undefined);

const STORAGE_KEY = 'foodtown_pos_orders';

export function OrderStoreProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<ManagementOrder[]>(INITIAL_MOCK_ORDERS);
  const [isInitialized, setIsInitialized] = useState(false);

  // Restore from sessionStorage if available in same session
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setOrders(parsed);
        }
      }
    } catch {
      // Fallback to initial mock orders
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // Save changes to sessionStorage
  useEffect(() => {
    if (isInitialized) {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
      } catch {
        // Ignore quota errors
      }
    }
  }, [orders, isInitialized]);

  const addOrderFromPOS = (completed: CompletedOrder): ManagementOrder => {
    const rawId = completed.orderId.replace('#', '');
    const newOrder: ManagementOrder = {
      id: rawId,
      orderNumber: completed.orderId,
      customer: {
        name: completed.deliveryDetails?.customerName || 'Walk-in Guest',
        phoneNumber: completed.deliveryDetails?.phoneNumber || '+91 98000 00000',
        address: completed.deliveryDetails?.address,
      },
      items: completed.items.map((it) => ({
        id: it.product.id,
        name: it.product.name,
        quantity: it.quantity,
        unitPrice: it.product.price,
        totalPrice: it.product.price * it.quantity,
      })),
      itemCount: completed.items.reduce((sum, it) => sum + it.quantity, 0),
      orderType: completed.orderType,
      tableNumber: completed.tableNumber,
      subtotal: completed.subtotal,
      discount: completed.discount,
      tax: completed.tax,
      total: completed.total,
      paymentMethod: completed.paymentMethod,
      paymentStatus: 'paid',
      status: completed.orderType === 'dine-in' ? 'preparing' : 'pending',
      createdAt: completed.createdAt,
      timeAgo: 'Just now',
      notes: completed.orderType === 'delivery' ? 'POS Delivery Order' : 'POS Counter Order',
    };

    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, newStatus: ManagementOrderStatus): boolean => {
    let success = false;
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId || ord.orderNumber === orderId) {
          // Validate transition rules
          if (ord.status === 'cancelled') {
            return ord; // Cancelled orders cannot be moved
          }
          if (ord.status === 'pending' && newStatus === 'preparing') {
            success = true;
            return { ...ord, status: 'preparing' };
          }
          if (ord.status === 'preparing' && newStatus === 'completed') {
            success = true;
            return { ...ord, status: 'completed' };
          }
          // Allow setting directly if within valid state
          if (newStatus === 'completed' || newStatus === 'preparing') {
            success = true;
            return { ...ord, status: newStatus };
          }
        }
        return ord;
      })
    );
    return success;
  };

  const cancelOrder = (orderId: string, reason?: string): boolean => {
    let success = false;
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId || ord.orderNumber === orderId) {
          if (ord.status !== 'cancelled') {
            success = true;
            return {
              ...ord,
              status: 'cancelled',
              paymentStatus: ord.paymentStatus === 'paid' ? 'refunded' : 'pending',
              notes: reason ? `${ord.notes ? `${ord.notes} • ` : ''}Cancelled: ${reason}` : ord.notes,
            };
          }
        }
        return ord;
      })
    );
    return success;
  };

  return (
    <OrderStoreContext.Provider
      value={{
        orders,
        addOrderFromPOS,
        updateOrderStatus,
        cancelOrder,
      }}
    >
      {children}
    </OrderStoreContext.Provider>
  );
}

export function useOrderStore() {
  const context = useContext(OrderStoreContext);
  if (!context) {
    throw new Error('useOrderStore must be used within an OrderStoreProvider');
  }
  return context;
}
