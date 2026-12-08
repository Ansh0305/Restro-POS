'use client';

import React from 'react';
import { Reservation, ReservationStatus } from '@/types/reservations';
import { MoreHorizontal, Check, UserCheck, X } from 'lucide-react';

interface ReservationsTableProps {
  reservations: Reservation[];
  onSelectReservation: (reservation: Reservation) => void;
  onUpdateStatus: (id: string, newStatus: ReservationStatus) => void;
}

export default function ReservationsTable({
  reservations,
  onSelectReservation,
  onUpdateStatus,
}: ReservationsTableProps) {
  const getStatusBadge = (status: ReservationStatus) => {
    switch (status) {
      case 'confirmed':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#059669] text-white shadow-xs">
            Confirmed
          </span>
        );
      case 'seated':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#0284c7] text-white shadow-xs">
            Seated
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#f59e0b] text-white shadow-xs">
            Pending
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#ef4444] text-white shadow-xs">
            Cancelled
          </span>
        );
      default:
        return null;
    }
  };

  if (reservations.length === 0) {
    return (
      <div className="py-16 text-center">
        <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3 text-slate-400">
          <MoreHorizontal className="w-6 h-6" />
        </div>
        <h3 className="text-sm font-semibold text-slate-700">No reservations found</h3>
        <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
          No bookings match your current filter or search criteria.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-100 bg-white">
            <th className="py-3.5 px-6 text-xs font-medium text-slate-500">ID</th>
            <th className="py-3.5 px-6 text-xs font-medium text-slate-500">Guest</th>
            <th className="py-3.5 px-6 text-xs font-medium text-slate-500">Phone</th>
            <th className="py-3.5 px-6 text-xs font-medium text-slate-500">Date & Time</th>
            <th className="py-3.5 px-6 text-xs font-medium text-slate-500">Guests</th>
            <th className="py-3.5 px-6 text-xs font-medium text-slate-500">Table</th>
            <th className="py-3.5 px-6 text-xs font-medium text-slate-500">Status</th>
            <th className="py-3.5 px-4 text-xs font-medium text-slate-500 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm">
          {reservations.map((res, index) => {
            // First item has subtle highlight matching reference screenshot
            const isFirst = index === 0;

            return (
              <tr
                key={res.id}
                onClick={() => onSelectReservation(res)}
                className={`cursor-pointer transition-colors ${
                  isFirst ? 'bg-slate-50/80 hover:bg-slate-100/80' : 'bg-white hover:bg-slate-50/80'
                }`}
              >
                {/* ID */}
                <td className="py-4 px-6 font-semibold text-slate-900 whitespace-nowrap">
                  {res.id}
                </td>

                {/* Guest */}
                <td className="py-4 px-6 font-medium text-slate-800 whitespace-nowrap">
                  {res.guestName}
                </td>

                {/* Phone */}
                <td className="py-4 px-6 text-slate-600 whitespace-nowrap font-normal">
                  {res.phone}
                </td>

                {/* Date & Time */}
                <td className="py-4 px-6 text-slate-700 whitespace-nowrap">
                  {res.dateTimeDisplay}
                </td>

                {/* Guests */}
                <td className="py-4 px-6 text-slate-700 whitespace-nowrap font-medium">
                  {res.guestCount}
                </td>

                {/* Table */}
                <td className="py-4 px-6 text-slate-700 whitespace-nowrap">
                  {res.table}
                </td>

                {/* Status */}
                <td className="py-4 px-6 whitespace-nowrap">
                  {getStatusBadge(res.status)}
                </td>

                {/* Actions */}
                <td
                  className="py-4 px-4 text-right whitespace-nowrap"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-end gap-1">
                    {res.status === 'pending' && (
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(res.id, 'confirmed')}
                        title="Confirm reservation"
                        className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 transition-colors"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    )}
                    {(res.status === 'confirmed' || res.status === 'pending') && (
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(res.id, 'seated')}
                        title="Mark as seated"
                        className="p-1.5 rounded-lg text-cyan-600 hover:bg-cyan-50 transition-colors"
                      >
                        <UserCheck className="w-4 h-4" />
                      </button>
                    )}
                    {res.status !== 'cancelled' && (
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(res.id, 'cancelled')}
                        title="Cancel reservation"
                        className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectReservation(res)}
                      title="View Details"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
