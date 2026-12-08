import { OrderType, PaymentMethod } from '@/types/pos';

export type ManagementOrderStatus = 'pending' | 'preparing' | 'completed' | 'cancelled';
export type PaymentStatus = 'paid' | 'pending' | 'refunded';

export interface OrderItemDetail {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number; // in INR (₹)
  totalPrice: number; // in INR (₹)
}

export interface CustomerInfo {
  name: string;
  phoneNumber: string;
  email?: string;
  address?: string;
}

export interface ManagementOrder {
  id: string; // e.g. 'ORD-1248'
  orderNumber: string; // e.g. '#ORD-1248'
  customer: CustomerInfo;
  items: OrderItemDetail[];
  itemCount: number;
  orderType: OrderType;
  tableNumber?: string;
  subtotal: number;
  discount: number;
  tax: number;
  total: number; // in INR (₹)
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  status: ManagementOrderStatus;
  createdAt: string; // ISO string or formatted date
  timeAgo: string; // e.g. '2 min ago'
  notes?: string;
}

export type OrderStatusFilter = 'all' | ManagementOrderStatus;
export type OrderTypeFilter = 'all' | OrderType;
