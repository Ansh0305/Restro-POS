import React from 'react';
import OverviewHeader from '@/components/dashboard/OverviewHeader';
import KpiCards from '@/components/dashboard/KpiCards';
import SalesOverviewChart from '@/components/dashboard/SalesOverviewChart';
import CategoryRevenueChart from '@/components/dashboard/CategoryRevenueChart';
import PopularMenuItemsTable from '@/components/dashboard/PopularMenuItemsTable';
import TableStatusCard from '@/components/dashboard/TableStatusCard';
import RecentOrdersTable from '@/components/dashboard/RecentOrdersTable';
import LowStockAlertTable from '@/components/dashboard/LowStockAlertTable';
import TopCustomersCard from '@/components/dashboard/TopCustomersCard';

export default function DashboardPage() {
  return (
    <div className="space-y-6 max-w-[1600px] mx-auto w-full min-w-0">
      {/* Part 1: Dashboard Heading & Date Range Dropdown */}
      <OverviewHeader />

      {/* Part 2: Six KPI Cards Grid */}
      <KpiCards />

      {/* Parts 3 & 4: Analytics Row (Sales Overview & Revenue by Category) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 min-w-0">
          <SalesOverviewChart />
        </div>
        <div className="lg:col-span-4 min-w-0">
          <CategoryRevenueChart />
        </div>
      </div>

      {/* Parts 5 & 6: Operations Row (Popular Menu Items & Table Status) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 min-w-0">
          <PopularMenuItemsTable />
        </div>
        <div className="lg:col-span-4 min-w-0">
          <TableStatusCard />
        </div>
      </div>

      {/* Part 7: Recent Orders Operations Table */}
      <div className="w-full min-w-0">
        <RecentOrdersTable />
      </div>

      {/* Parts 8 & 9: Inventory & Patron Row (Low Stock Alert & Top Customers) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 min-w-0">
          <LowStockAlertTable />
        </div>
        <div className="lg:col-span-4 min-w-0">
          <TopCustomersCard />
        </div>
      </div>
    </div>
  );
}
