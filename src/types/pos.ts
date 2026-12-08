export type ProductCategory =
  | 'All Items'
  | 'Pizza'
  | 'Burgers'
  | 'Pasta'
  | 'Drinks'
  | 'Desserts'
  | 'Starters';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // in INR (₹)
  category: Exclude<ProductCategory, 'All Items'>;
  image: string;
  isAvailable: boolean;
  prepTime: string;
}

export interface CartItemType {
  product: Product;
  quantity: number;
}

export type OrderType = 'dine-in' | 'takeaway' | 'delivery';

export interface TableInfo {
  id: string;
  tableNumber: string;
  capacity: number;
  isOccupied: boolean;
}

export interface DeliveryDetails {
  customerName: string;
  phoneNumber: string;
  address?: string;
}

export type PaymentMethod = 'cash' | 'card' | 'upi';

export interface CompletedOrder {
  orderId: string;
  items: CartItemType[];
  orderType: OrderType;
  tableNumber?: string;
  deliveryDetails?: DeliveryDetails;
  subtotal: number;
  discount: number;
  tax: number;
  taxRate: number;
  total: number;
  paymentMethod: PaymentMethod;
  createdAt: string;
}
