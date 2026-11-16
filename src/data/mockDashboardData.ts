import {
  UserProfile,
  SidebarSection,
  KpiMetric,
  SalesDataPoint,
  SalesPeriod,
  CategoryRevenueItem,
  PopularMenuItem,
  TableStatusSummary,
  RecentOrder,
  LowStockIngredient,
  TopCustomer,
} from '@/types/dashboard';

export const currentUser: UserProfile = {
  name: 'Daniel Moore',
  role: 'Restaurant Manager',
  initials: 'DM',
  isOnline: true,
};

export const sidebarNavigation: SidebarSection[] = [
  {
    id: 'main',
    title: 'MAIN',
    items: [
      { id: 'dashboard', label: 'Dashboard', iconName: 'LayoutDashboard', href: '/' },
      { id: 'pos', label: 'POS / Order Taking', iconName: 'Calculator', href: '/pos' },
      { id: 'orders', label: 'Orders', iconName: 'Receipt', href: '/orders' },
      {
        id: 'reservations',
        label: 'Reservations',
        iconName: 'CalendarCheck',
        href: '/reservations',
        subItems: [
          { id: 'res-list', label: 'All Bookings', href: '/reservations' },
          { id: 'res-calendar', label: 'Calendar View', href: '/reservations/calendar' },
        ],
      },
      { id: 'tables', label: 'Tables', iconName: 'Grid3X3', href: '/tables' },
    ],
  },
  {
    id: 'restaurant',
    title: 'RESTAURANT',
    items: [
      {
        id: 'menu-mgmt',
        label: 'Menu Management',
        iconName: 'UtensilsCrossed',
        href: '/menu',
        subItems: [
          { id: 'menu-items', label: 'Menu Items', href: '/menu/items' },
          { id: 'menu-categories', label: 'Categories', href: '/menu/categories' },
        ],
      },
      {
        id: 'kitchen',
        label: 'Kitchen',
        iconName: 'Flame',
        href: '/kitchen',
        subItems: [
          { id: 'kitchen-display', label: 'Live KDS', href: '/kitchen/kds' },
          { id: 'kitchen-queue', label: 'Prep Queue', href: '/kitchen/queue' },
        ],
      },
      { id: 'customers', label: 'Customers', iconName: 'Users', href: '/customers' },
      { id: 'staff', label: 'Staff & Employees', iconName: 'Contact', href: '/staff' },
    ],
  },
  {
    id: 'inventory',
    title: 'INVENTORY',
    items: [
      { id: 'inv-items', label: 'Inventory', iconName: 'Package', href: '/inventory' },
      { id: 'suppliers', label: 'Suppliers', iconName: 'Truck', href: '/suppliers' },
      { id: 'purchases', label: 'Purchases', iconName: 'ShoppingBag', href: '/purchases' },
      { id: 'recipes', label: 'Recipes', iconName: 'BookOpen', href: '/recipes' },
    ],
  },
  {
    id: 'finance',
    title: 'FINANCE',
    items: [
      { id: 'payments', label: 'Payments', iconName: 'CreditCard', href: '/payments' },
      { id: 'expenses', label: 'Expenses', iconName: 'Wallet', href: '/expenses' },
      {
        id: 'reports',
        label: 'Reports',
        iconName: 'BarChart3',
        href: '/reports',
        subItems: [
          { id: 'sales-report', label: 'Sales Report', href: '/reports/sales' },
          { id: 'tax-report', label: 'Tax Report', href: '/reports/tax' },
        ],
      },
    ],
  },
  {
    id: 'marketing',
    title: 'MARKETING',
    items: [
      { id: 'offers', label: 'Offers & Coupons', iconName: 'Tag', href: '/offers' },
    ],
  },
  {
    id: 'system',
    title: 'SYSTEM',
    items: [
      { id: 'settings', label: 'Settings', iconName: 'Settings', href: '/settings' },
      { id: 'user-mgmt', label: 'User Management', iconName: 'ShieldCheck', href: '/users' },
    ],
  },
];

export const kpiMetrics: KpiMetric[] = [
  {
    id: 'revenue',
    title: 'Total Revenue',
    value: '$24,580',
    change: '+12.5%',
    isPositive: true,
    iconName: 'DollarSign',
  },
  {
    id: 'orders',
    title: 'Total Orders',
    value: '1,248',
    change: '+8.4%',
    isPositive: true,
    iconName: 'Receipt',
  },
  {
    id: 'avg-order',
    title: 'Average Order Value',
    value: '$19.69',
    change: '+5.2%',
    isPositive: true,
    iconName: 'ShoppingBag',
  },
  {
    id: 'customers',
    title: 'Customers',
    value: '856',
    change: '+10.8%',
    isPositive: true,
    iconName: 'Users',
  },
  {
    id: 'pending',
    title: 'Pending Orders',
    value: '24',
    alert: 'Needs attention',
    iconName: 'Hourglass',
  },
  {
    id: 'today-sales',
    title: "Today's Sales",
    value: '$4,280',
    change: '+7.6%',
    isPositive: true,
    iconName: 'Banknote',
  },
];

export const salesOverviewData: Record<SalesPeriod, SalesDataPoint[]> = {
  daily: [
    { label: 'Mon', revenue: 3420, orders: 172 },
    { label: 'Tue', revenue: 3100, orders: 154 },
    { label: 'Wed', revenue: 3890, orders: 198 },
    { label: 'Thu', revenue: 4120, orders: 210 },
    { label: 'Fri', revenue: 5240, orders: 268 },
    { label: 'Sat', revenue: 6180, orders: 312 },
    { label: 'Sun', revenue: 4280, orders: 214 },
  ],
  weekly: [
    { label: 'Week 1', revenue: 21400, orders: 1090 },
    { label: 'Week 2', revenue: 23200, orders: 1180 },
    { label: 'Week 3', revenue: 22500, orders: 1120 },
    { label: 'Week 4', revenue: 26000, orders: 1320 },
  ],
  monthly: [
    { label: 'Jul', revenue: 88400, orders: 4490 },
    { label: 'Aug', revenue: 92300, orders: 4710 },
    { label: 'Sep', revenue: 96800, orders: 4940 },
    { label: 'Oct', revenue: 104500, orders: 5310 },
    { label: 'Nov', revenue: 112400, orders: 5720 },
    { label: 'Dec', revenue: 125600, orders: 6380 },
  ],
};

export const categoryRevenueData: CategoryRevenueItem[] = [
  { category: 'Pizza', percentage: 38, revenue: 9340, color: '#f97316' },   // Orange
  { category: 'Burger', percentage: 26, revenue: 6390, color: '#ef4444' },  // Red
  { category: 'Drinks', percentage: 14, revenue: 3441, color: '#3b82f6' },  // Blue
  { category: 'Dessert', percentage: 10, revenue: 2458, color: '#a855f7' }, // Purple
  { category: 'Pasta', percentage: 7, revenue: 1720, color: '#22c55e' },   // Green
  { category: 'Others', percentage: 5, revenue: 1231, color: '#94a3b8' },  // Slate Grey
];

export const popularMenuItems: PopularMenuItem[] = [
  {
    id: 'item-1',
    name: 'Classic Cheeseburger',
    category: 'Burger',
    orders: 312,
    revenue: 3588,
    status: 'in_stock',
  },
  {
    id: 'item-2',
    name: 'Margherita Pizza',
    category: 'Pizza',
    orders: 284,
    revenue: 3976,
    status: 'in_stock',
  },
  {
    id: 'item-3',
    name: 'Truffle Mushroom Pasta',
    category: 'Pasta',
    orders: 219,
    revenue: 3285,
    status: 'in_stock',
  },
  {
    id: 'item-4',
    name: 'Crispy Buffalo Wings',
    category: 'Appetizer',
    orders: 198,
    revenue: 2178,
    status: 'in_stock',
  },
  {
    id: 'item-5',
    name: 'Fresh Berry Mocktail',
    category: 'Drinks',
    orders: 176,
    revenue: 1232,
    status: 'in_stock',
  },
];

export const tableStatusSummary: TableStatusSummary = {
  available: 12,
  occupied: 18,
  reserved: 6,
  cleaning: 4,
  total: 40,
};

export const recentOrders: RecentOrder[] = [
  {
    id: 'ord-1248',
    orderNumber: '#ORD-1248',
    customerName: 'Emma Wilson',
    itemsCount: 3,
    orderType: 'dine-in',
    amount: 42.66,
    status: 'preparing',
    timeAgo: '2 min ago',
  },
  {
    id: 'ord-1247',
    orderNumber: '#ORD-1247',
    customerName: 'James Carter',
    itemsCount: 2,
    orderType: 'takeaway',
    amount: 18.90,
    status: 'pending',
    timeAgo: '8 min ago',
  },
  {
    id: 'ord-1246',
    orderNumber: '#ORD-1246',
    customerName: 'Olivia Brown',
    itemsCount: 5,
    orderType: 'delivery',
    amount: 67.20,
    status: 'completed',
    timeAgo: '21 min ago',
  },
  {
    id: 'ord-1245',
    orderNumber: '#ORD-1245',
    customerName: 'Liam Johnson',
    itemsCount: 1,
    orderType: 'dine-in',
    amount: 12.00,
    status: 'cancelled',
    timeAgo: '34 min ago',
  },
  {
    id: 'ord-1244',
    orderNumber: '#ORD-1244',
    customerName: 'Sophia Davis',
    itemsCount: 4,
    orderType: 'takeaway',
    amount: 86.40,
    status: 'completed',
    timeAgo: '47 min ago',
  },
];

export const lowStockIngredients: LowStockIngredient[] = [
  {
    id: 'stock-1',
    ingredient: 'Chicken Breast',
    currentAmount: 4,
    minimumAmount: 15,
    unit: 'kg',
    status: 'critical',
  },
  {
    id: 'stock-2',
    ingredient: 'Mozzarella Cheese',
    currentAmount: 6,
    minimumAmount: 12,
    unit: 'kg',
    status: 'critical',
  },
  {
    id: 'stock-3',
    ingredient: 'Tomato Sauce',
    currentAmount: 9,
    minimumAmount: 15,
    unit: 'L',
    status: 'low',
  },
  {
    id: 'stock-4',
    ingredient: 'French Fries',
    currentAmount: 11,
    minimumAmount: 20,
    unit: 'kg',
    status: 'low',
  },
  {
    id: 'stock-5',
    ingredient: 'Soft Drinks',
    currentAmount: 30,
    minimumAmount: 48,
    unit: 'cans',
    status: 'low',
  },
];

export const topCustomers: TopCustomer[] = [
  {
    id: 'cust-1',
    name: 'Emma Wilson',
    initials: 'EW',
    ordersCount: 48,
    totalSpent: 1240,
  },
  {
    id: 'cust-2',
    name: 'Michael Reyes',
    initials: 'MR',
    ordersCount: 41,
    totalSpent: 1085,
  },
  {
    id: 'cust-3',
    name: 'Sarah Collins',
    initials: 'SC',
    ordersCount: 37,
    totalSpent: 962,
  },
  {
    id: 'cust-4',
    name: 'James Carter',
    initials: 'JC',
    ordersCount: 33,
    totalSpent: 874,
  },
  {
    id: 'cust-5',
    name: 'Olivia Brown',
    initials: 'OB',
    ordersCount: 29,
    totalSpent: 798,
  },
];
