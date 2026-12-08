export type ReservationStatus = 'confirmed' | 'pending' | 'seated' | 'cancelled';

export interface Reservation {
  id: string; // e.g. '#RSV-318'
  guestName: string;
  phone: string;
  date: string; // 'Today', 'Tomorrow', '2026-11-26'
  time: string; // '7:30 PM'
  dateTimeDisplay: string; // 'Today · 7:30 PM'
  guestCount: number;
  table: string; // 'T-12', 'Private 2'
  status: ReservationStatus;
  specialRequests?: string;
  email?: string;
  createdAt: string;
}

export interface ReservationStats {
  todayReservations: number;
  guestsExpected: number;
  seatedNow: number;
  cancelled: number;
}
