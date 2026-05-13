import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { BookingDetailComponent } from './components/booking-detail/booking-detail.component';
import { BookingFormComponent } from './components/booking-form/booking-form.component';
import { BookingListComponent } from './components/booking-list/booking-list.component';

/**
 * Módulo de feature responsável por componentes e regras visuais de booking.
 */
@NgModule({
  declarations: [BookingListComponent, BookingFormComponent, BookingDetailComponent],
  imports: [SharedModule],
  exports: [BookingListComponent, BookingFormComponent, BookingDetailComponent]
})
export class BookingModule {}
