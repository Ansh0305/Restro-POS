'use client';

import React, { useState, useMemo } from 'react';
import { useOrderStore } from '@/context/OrderStoreContext';
import {
  ManagementOrder,
  OrderStatusFilter,
  OrderTypeFilter,
  ManagementOrderStatus,
} from '@/types/orders';
import OrdersHeader from '@/components/orders/OrdersHeader';
import StatusFilterTabs from '@/components/orders/StatusFilterTabs';
import OrdersFilterBar from '@/components/orders/OrdersFilterBar';
import OrdersTable from '@/components/orders/OrdersTable';
import OrderDetailsModal from '@/components/orders/OrderDetailsModal';

export default function OrdersPage() {
  const { orders, updateOrderStatus, cancelOrder } = useOrderStore();

  // Filters State
  const [activeStatus, setActiveStatus] = useState<OrderStatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [orderTypeFilter, setOrderTypeFilter] = useState<OrderTypeFilter>('all');
  const [dateFilter, setDateFilter] = useState('all');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  // Selected Order for Details Modal
  const [selectedOrder, setSelectedOrder] = useState<ManagementOrder | null>(null);

  // Dynamic Status Counts (calculated across all orders)
  const statusCounts = useMemo(() => {
    const counts: Record<OrderStatusFilter, number> = {
      all: orders.length,
      pending: 0,
      preparing: 0,
      completed: 0,
      cancelled: 0,
    };

    orders.forEach((ord) => {
      if (counts[ord.status] !== undefined) {
        counts[ord.status] += 1;
      }
    });

    return counts;
  }, [orders]);

  // Filtered Orders
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      // Status filter
      if (activeStatus !== 'all' && order.status !== activeStatus) {
        return false;
      }

      // Order type filter
      if (orderTypeFilter !== 'all' && order.orderType !== orderTypeFilter) {
        return false;
      }

      // Date filter (mock filtering demonstration)
      if (dateFilter !== 'all') {
        if (dateFilter === 'today' && !order.timeAgo.includes('min') && !order.timeAgo.includes('hr') && !order.timeAgo.includes('Just now')) {
          return false;
        }
        if (dateFilter === 'yesterday' && !order.timeAgo.includes('day')) {
          return false;
        }
      }

      // Search query filter (Order ID, customer name, phone number)
      const q = searchQuery.trim().toLowerCase();
      if (q) {
        const matchesId =
          order.id.toLowerCase().includes(q) ||
          order.orderNumber.toLowerCase().includes(q);
        const matchesName = order.customer.name.toLowerCase().includes(q);
        const matchesPhone = order.customer.phoneNumber.toLowerCase().includes(q);

        if (!matchesId && !matchesName && !matchesPhone) {
          return false;
        }
      }

      return true;
    });
  }, [orders, activeStatus, orderTypeFilter, dateFilter, searchQuery]);

  // Reset to page 1 whenever filters change
  const handleSelectStatus = (status: OrderStatusFilter) => {
    setActiveStatus(status);
    setCurrentPage(1);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleOrderTypeChange = (type: OrderTypeFilter) => {
    setOrderTypeFilter(type);
    setCurrentPage(1);
  };

  const handleDateFilterChange = (date: string) => {
    setDateFilter(date);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setOrderTypeFilter('all');
    setDateFilter('all');
    setActiveStatus('all');
    setCurrentPage(1);
  };

  const isFiltered =
    activeStatus !== 'all' ||
    searchQuery.trim() !== '' ||
    orderTypeFilter !== 'all' ||
    dateFilter !== 'all';

  // Handle Status Update
  const handleUpdateStatus = (orderId: string, newStatus: ManagementOrderStatus) => {
    updateOrderStatus(orderId, newStatus);
    // Refresh open modal state
    setSelectedOrder((prev) => (prev ? { ...prev, status: newStatus } : null));
  };

  // Handle Order Cancellation
  const handleCancelOrder = (orderId: string, reason?: string) => {
    cancelOrder(orderId, reason);
    // Refresh open modal state
    setSelectedOrder((prev) =>
      prev
        ? {
            ...prev,
            status: 'cancelled',
            paymentStatus: prev.paymentStatus === 'paid' ? 'refunded' : 'pending',
            notes: reason ? `${prev.notes ? `${prev.notes} • ` : ''}Cancelled: ${reason}` : prev.notes,
          }
        : null
    );
  };

  return (
    <div className="space-y-5 max-w-[1600px] mx-auto w-full min-w-0">
      {/* Page Heading & Action */}
      <OrdersHeader />

      {/* Main Content White Container */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-6 shadow-2xs space-y-4">
        {/* Status Filter Tabs */}
        <StatusFilterTabs
          activeStatus={activeStatus}
          onSelectStatus={handleSelectStatus}
          statusCounts={statusCounts}
        />

        {/* Search & Filter Bar */}
        <OrdersFilterBar
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          orderTypeFilter={orderTypeFilter}
          onOrderTypeChange={handleOrderTypeChange}
          dateFilter={dateFilter}
          onDateFilterChange={handleDateFilterChange}
          onClearFilters={handleClearFilters}
          isFiltered={isFiltered}
        />

        {/* Orders Table & Pagination */}
        <OrdersTable
          orders={filteredOrders}
          onViewOrder={setSelectedOrder}
          currentPage={currentPage}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          totalOrders={filteredOrders.length}
        />
      </div>

      {/* Order Details & Status Transition Modal */}
      <OrderDetailsModal
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
        onUpdateStatus={handleUpdateStatus}
        onCancelOrder={handleCancelOrder}
      />
    </div>
  );
}
