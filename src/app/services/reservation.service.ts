import { Injectable } from '@angular/core';

export interface Reservation {
  id: number;
  titre: string;
  date: string;
  participants: number;
  nom: string;
  email: string;
  telephone : string;
  adresse : string;
  statut: 'Réservé' | 'Payé' | 'Annulé' | 'En attente';
}


@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private readonly storageKey = 'planifyBookings';
  private reservations: Reservation[] = JSON.parse(localStorage.getItem(this.storageKey) || '[]');

  /** Garde les réservations après un rechargement et met à jour le compteur du menu. */
  private save() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.reservations));
    window.dispatchEvent(new Event('planify-update'));
  }

  addReservation(reservation: Reservation) {
    reservation.statut = 'Réservé';
    this.reservations.push(reservation);
    this.save();
  }

  getReservations(): Reservation[] {
    return this.reservations;
  }

  cancelReservation(index: number) {
    if(this.reservations[index]) this.reservations[index].statut = 'Annulé';
    this.save();
  }

  payReservation(index: number) {
    if(this.reservations[index]) this.reservations[index].statut = 'Payé';
    this.save();
  }

  removeReservation(index: number) {
    this.reservations.splice(index, 1);
    this.save();
  }
}
