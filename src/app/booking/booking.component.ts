import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReservationService, Reservation } from '../services/reservation.service';

interface CalendarDay {
  date: string;
  events: Reservation[];
}

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.css']
})
export class BookingComponent implements OnInit {

  calendar: CalendarDay[][] = [];
  reservations: Reservation[] = [];
  shownMonth = { year: 0, month: 0 };

  constructor(private reservationService: ReservationService) {}

  ngOnInit(): void {
    this.shownMonth = this.lastReservationMonth();
    this.initCalendar();
    this.loadReservations();
  }

  /** Semaines complètes (lundi à dimanche) du mois affiché. */
  initCalendar(): void {
    const { year, month } = this.shownMonth;
    const day = new Date(year, month, 1);
    day.setDate(1 - (day.getDay() + 6) % 7);
    this.calendar = [];
    do {
      const week: CalendarDay[] = [];
      for (let i = 0; i < 7; i++) {
        week.push({ date: this.toIsoDate(day), events: [] });
        day.setDate(day.getDate() + 1);
      }
      this.calendar.push(week);
    } while (day.getMonth() === month);
  }

  /** Mois de la dernière réservation, ou mois en cours. */
  private lastReservationMonth(): { year: number; month: number } {
    const last = this.reservationService.getReservations().at(-1);
    const date = last ? new Date(last.date + 'T00:00') : new Date();
    return { year: date.getFullYear(), month: date.getMonth() };
  }

  get monthLabel(): Date {
    return new Date(this.shownMonth.year, this.shownMonth.month, 1);
  }

  changeMonth(step: number): void {
    const date = new Date(this.shownMonth.year, this.shownMonth.month + step, 1);
    this.shownMonth = { year: date.getFullYear(), month: date.getMonth() };
    this.initCalendar();
    this.loadReservations();
  }

  private toIsoDate(date: Date): string {
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }

  loadReservations(): void {
    // récupérer toutes les réservations du service
    this.reservations = this.reservationService.getReservations();

    // vider les events avant de recharger
    this.calendar.forEach(week =>
      week.forEach(day => day.events = [])
    );

    // placer chaque réservation dans le bon jour
    this.reservations.forEach(res => {
      this.calendar.forEach(week => {
        const day = week.find(d => d.date === res.date);
        if (day) day.events.push(res);
      });
    });
  }

  pay(index: number): void {
    this.reservationService.payReservation(index);
    this.loadReservations();
  }

  cancel(index: number): void {
    this.reservationService.cancelReservation(index);
    this.loadReservations();
  }

  remove(index: number): void {
    this.reservationService.removeReservation(index);
    this.loadReservations();
  }
}
