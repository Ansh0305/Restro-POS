export type OrderStatus = 'preparing' | 'pending' | 'completed' | 'cancelled';
export type OrderType = 'dine-in' | 'takeaway' | 'delivery';
export type StockStatus = 'critical' | 'low';
export type ItemStockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

export interface UserProfile {
  name: string;
  role: string;
  initials: string;
  avatarUrl?: string;
  isOnline: boolean;
}

export interface SidebarSubItem {
  id: string;
  label: string;
  href: string;
  badge?: string | number;
}

export interface SidebarItem {
  id: string;
  label: string;
  iconName: string;
  href: string;
  badge?: string | number;
  subItems?: SidebarSubItem[];
  isExpanded?: boolean;
}

export interface SidebarSection {
  id: string;
  title: string;
  items: SidebarItem[];
}

export interface KpiMetric {
  id: string;
  title: string;
  value: string;
  change?: string;
  isPositive?: boolean;
  alert?: string;
  iconName: string;
}

export interface SalesDataPoint {
  label: string;
  revenue: number;
  orders: number;
}

export type SalesPeriod = 'daily' | 'weekly' | 'monthly';

export interface CategoryRevenueItem {
  category: string;
  percentage: number;
  revenue: number;
  color: string;
}

export interface PopularMenuItem {
  id: string;
  name: string;
  category: string;
  orders: number;
  revenue: number;
  status: ItemStockStatus;
}

export interface TableStatusSummary {
  available: number;
  occupied: number;
  reserved: number;
  cleaning: number;
  total: number;
}

export interface RecentOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  itemsCount: number;
  orderType: OrderType;
  amount: number;
  status: OrderStatus;
  timeAgo: string;
}

export interface LowStockIngredient {
  id: string;
  ingredient: string;
  currentAmount: number;
  minimumAmount: number;
  unit: string;
  status: StockStatus;
}

export interface TopCustomer {
  id: string;
  name: string;
  initials: string;
  ordersCount: number;
  totalSpent: number;
}
