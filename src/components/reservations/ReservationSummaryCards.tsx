'use client';

import React from 'react';
import { CalendarCheck, Users, CheckCircle2, XCircle } from 'lucide-react';
import { ReservationStats } from '@/types/reservations';

interface ReservationSummaryCardsProps {
  stats: ReservationStats;
}

export default function ReservationSummaryCards({ stats }: ReservationSummaryCardsProps) {
  const cards = [
    {
      id: 'today',
      title: "Today's Reservations",
      value: stats.todayReservations,
      icon: CalendarCheck,
    },
    {
      id: 'guests',
      title: 'Guests Expected',
      value: stats.guestsExpected,
      icon: Users,
    },
    {
      id: 'seated',
      title: 'Seated Now',
      value: stats.seatedNow,
      icon: CheckCircle2,
    },
    {
      id: 'cancelled',
      title: 'Cancelled',
      value: stats.cancelled,
      icon: XCircle,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-6">
      {cards.map((card) => {
        const IconComponent = card.icon;
        return (
          <div
            key={card.id}
            className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs flex items-center gap-4 transition-all hover:shadow-xs"
          >
            <div className="w-12 h-12 rounded-xl bg-[#fff2e8] flex items-center justify-center text-[#f97316] shrink-0">
              <IconComponent className="w-5 h-5 text-[#f97316] stroke-[1.8]" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500 mb-0.5 truncate">{card.title}</p>
              <p className="text-2xl font-bold text-slate-900 tracking-tight leading-none">
                {card.value}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

