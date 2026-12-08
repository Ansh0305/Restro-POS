'use client';

import React, { useState, useMemo } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import ReservationsHeader from '@/components/reservations/ReservationsHeader';
import ReservationSummaryCards from '@/components/reservations/ReservationSummaryCards';
import ReservationFilterTabs, { FilterStatus } from '@/components/reservations/ReservationFilterTabs';
import ReservationsTable from '@/components/reservations/ReservationsTable';
import NewReservationModal from '@/components/reservations/NewReservationModal';
import ReservationDetailsModal from '@/components/reservations/ReservationDetailsModal';
import { mockReservations, initialReservationStats } from '@/data/mockReservationsData';
import { Reservation, ReservationStatus, ReservationStats } from '@/types/reservations';

export default function ReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>(mockReservations);
  const [stats, setStats] = useState<ReservationStats>(initialReservationStats);
  const [activeTab, setActiveTab] = useState<FilterStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

  // Dynamic filter counts
  const counts = useMemo(() => {
    return {
      all: reservations.length,
      confirmed: reservations.filter((r) => r.status === 'confirmed').length,
      pending: reservations.filter((r) => r.status === 'pending').length,
      seated: reservations.filter((r) => r.status === 'seated').length,
      cancelled: reservations.filter((r) => r.status === 'cancelled').length,
    };
  }, [reservations]);

  // Filter & Search logic
  const filteredReservations = useMemo(() => {
    return reservations.filter((res) => {
      // Status Tab filter
      if (activeTab !== 'all' && res.status !== activeTab) {
        return false;
      }

      // Search query filter (matches ID, guest name, phone)
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = res.guestName.toLowerCase().includes(query);
        const matchesPhone = res.phone.toLowerCase().includes(query);
        const matchesId = res.id.toLowerCase().includes(query);
        const matchesTable = res.table.toLowerCase().includes(query);

        if (!matchesName && !matchesPhone && !matchesId && !matchesTable) {
          return false;
        }
      }

      return true;
    });
  }, [reservations, activeTab, searchQuery]);

  // Handle adding new reservation
  const handleAddReservation = (newRes: Reservation) => {
    setReservations((prev) => [newRes, ...prev]);

    // Update KPI stats
    setStats((prev) => ({
      ...prev,
      todayReservations: newRes.date === 'Today' ? prev.todayReservations + 1 : prev.todayReservations,
      guestsExpected: prev.guestsExpected + newRes.guestCount,
      seatedNow: newRes.status === 'seated' ? prev.seatedNow + 1 : prev.seatedNow,
    }));
  };

  // Handle status update
  const handleUpdateStatus = (id: string, newStatus: ReservationStatus) => {
    setReservations((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          // Adjust stats
          if (r.status !== 'seated' && newStatus === 'seated') {
            setStats((s) => ({ ...s, seatedNow: s.seatedNow + 1 }));
          } else if (r.status === 'seated' && newStatus !== 'seated') {
            setStats((s) => ({ ...s, seatedNow: Math.max(0, s.seatedNow - 1) }));
          }

          if (r.status !== 'cancelled' && newStatus === 'cancelled') {
            setStats((s) => ({ ...s, cancelled: s.cancelled + 1 }));
          } else if (r.status === 'cancelled' && newStatus !== 'cancelled') {
            setStats((s) => ({ ...s, cancelled: Math.max(0, s.cancelled - 1) }));
          }

          return { ...r, status: newStatus };
        }
        return r;
      })
    );

    if (selectedReservation && selectedReservation.id === id) {
      setSelectedReservation((prev) => (prev ? { ...prev, status: newStatus } : null));
    }
  };

  const handleRowClick = (res: Reservation) => {
    setSelectedReservation(res);
    setIsDetailsModalOpen(true);
  };

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <ReservationsHeader
          onNewReservation={() => setIsNewModalOpen(true)}
          onToggleCalendar={() => {}}
        />

        {/* 4 Summary Cards */}
        <ReservationSummaryCards stats={stats} />

        {/* Main Table Card */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
          {/* Tabs & Search */}
          <ReservationFilterTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
            counts={counts}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          {/* Table */}
          <ReservationsTable
            reservations={filteredReservations}
            onSelectReservation={handleRowClick}
            onUpdateStatus={handleUpdateStatus}
          />
        </div>

        {/* New Reservation Modal */}
        <NewReservationModal
          isOpen={isNewModalOpen}
          onClose={() => setIsNewModalOpen(false)}
          onAddReservation={handleAddReservation}
          existingCount={reservations.length}
        />

        {/* Reservation Details Modal */}
        <ReservationDetailsModal
          isOpen={isDetailsModalOpen}
          reservation={selectedReservation}
          onClose={() => {
            setIsDetailsModalOpen(false);
            setSelectedReservation(null);
          }}
          onUpdateStatus={handleUpdateStatus}
        />
      </div>
    </MainLayout>
  );
}
