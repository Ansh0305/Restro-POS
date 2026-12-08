'use client';

import React from 'react';
import { X, Calendar, Clock, Users, Utensils, Phone, Mail, FileText, CheckCircle2, UserCheck, XCircle } from 'lucide-react';
import { Reservation, ReservationStatus } from '@/types/reservations';

interface ReservationDetailsModalProps {
  reservation: Reservation | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateStatus: (id: string, newStatus: ReservationStatus) => void;
}

export default function ReservationDetailsModal({
  reservation,
  isOpen,
  onClose,
  onUpdateStatus,
}: ReservationDetailsModalProps) {
  if (!isOpen || !reservation) return null;

  const getStatusBadge = (status: ReservationStatus) => {
    switch (status) {
      case 'confirmed':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#059669] text-white">
            Confirmed
          </span>
        );
      case 'seated':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#0284c7] text-white">
            Seated
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#f59e0b] text-white">
            Pending
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#ef4444] text-white">
            Cancelled
          </span>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <span className="text-base font-bold text-slate-800">{reservation.id}</span>
            {getStatusBadge(reservation.status)}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* Guest Information */}
          <div className="bg-slate-50/80 rounded-xl p-4 space-y-2 border border-slate-100">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Guest Details
            </h4>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Name</span>
              <span className="font-semibold text-slate-900">{reservation.guestName}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Phone</span>
              <span className="font-medium text-slate-800 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                {reservation.phone}
              </span>
            </div>
            {reservation.email && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Email</span>
                <span className="text-slate-700 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  {reservation.email}
                </span>
              </div>
            )}
          </div>

          {/* Booking Details */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-white border border-slate-200 rounded-xl">
              <span className="text-[11px] text-slate-500 block mb-1">Date & Time</span>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                <Clock className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                <span>{reservation.dateTimeDisplay}</span>
              </div>
            </div>

            <div className="p-3 bg-white border border-slate-200 rounded-xl">
              <span className="text-[11px] text-slate-500 block mb-1">Party & Table</span>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                <Utensils className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                <span>
                  {reservation.guestCount} Guests · {reservation.table}
                </span>
              </div>
            </div>
          </div>

          {/* Special Requests */}
          {reservation.specialRequests && (
            <div className="p-3 bg-amber-50/70 border border-amber-200/80 rounded-xl">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-800 mb-1">
                <FileText className="w-3.5 h-3.5 text-amber-600" />
                <span>Special Requests</span>
              </div>
              <p className="text-xs text-amber-900/90 leading-relaxed">
                {reservation.specialRequests}
              </p>
            </div>
          )}

          {/* Quick Actions */}
          <div className="pt-2 border-t border-slate-100">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2.5">
              Change Status
            </h4>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  onUpdateStatus(reservation.id, 'confirmed');
                  onClose();
                }}
                disabled={reservation.status === 'confirmed'}
                className="flex items-center justify-center gap-1 py-2 px-3 bg-emerald-50 hover:bg-emerald-100 disabled:opacity-40 text-emerald-700 text-xs font-medium rounded-xl border border-emerald-200 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Confirm</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onUpdateStatus(reservation.id, 'seated');
                  onClose();
                }}
                disabled={reservation.status === 'seated'}
                className="flex items-center justify-center gap-1 py-2 px-3 bg-cyan-50 hover:bg-cyan-100 disabled:opacity-40 text-cyan-700 text-xs font-medium rounded-xl border border-cyan-200 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Seat</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onUpdateStatus(reservation.id, 'cancelled');
                  onClose();
                }}
                disabled={reservation.status === 'cancelled'}
                className="flex items-center justify-center gap-1 py-2 px-3 bg-red-50 hover:bg-red-100 disabled:opacity-40 text-red-600 text-xs font-medium rounded-xl border border-red-200 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <XCircle className="w-3.5 h-3.5" />
                <span>Cancel</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200 rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
