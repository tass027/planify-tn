import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app.component';
import { ReservationService } from './services/reservation.service';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should show the site name in the header', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.logo')?.textContent).toContain('Planify.tn');
  });

  it('should update the booking counter when a reservation is added', () => {
    localStorage.removeItem('planifyBookings');
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    TestBed.inject(ReservationService).addReservation({
      id: 1, titre: 'Test', date: '2025-10-05', participants: 1, nom: '', email: '',
      telephone: '', adresse: '', statut: 'Réservé'
    });
    expect(fixture.componentInstance.bookingCount).toBe(1);
    localStorage.removeItem('planifyBookings');
  });
});
