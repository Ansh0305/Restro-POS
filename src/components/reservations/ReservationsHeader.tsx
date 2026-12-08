'use client';

import React from 'react';
import { Calendar, Plus } from 'lucide-react';

interface ReservationsHeaderProps {
  onNewReservation: () => void;
  onToggleCalendar?: () => void;
  isCalendarView?: boolean;
}

export default function ReservationsHeader({
  onNewReservation,
  onToggleCalendar,
  isCalendarView = false,
}: ReservationsHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
      <div>
        <h1 className="text-2xl sm:text-[26px] font-bold text-slate-800 tracking-tight leading-tight">
          Reservations
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Manage bookings, guest counts and table assignments.
        </p>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={onToggleCalendar}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium border transition-colors shadow-2xs ${
            isCalendarView
              ? 'bg-orange-50 border-orange-300 text-orange-600'
              : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Calendar className="w-4 h-4 text-slate-500 stroke-[1.8]" />
          <span>Calendar</span>
        </button>

        <button
          type="button"
          onClick={onNewReservation}
          className="flex items-center gap-1.5 px-4 py-2 bg-[#f97316] hover:bg-[#ea580c] active:bg-[#c2410c] text-white text-sm font-semibold rounded-xl transition-colors shadow-xs shadow-orange-500/20"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>New Reservation</span>
        </button>
      </div>
    </div>
  );
}

