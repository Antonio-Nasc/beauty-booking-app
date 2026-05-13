import { NgModule } from '@angular/core';
import { BookingModule } from '../../features/booking/booking.module';
import { SharedModule } from '../../shared/shared.module';
import { BookingIdComponent } from './booking-id.component';
import { BookingsRoutingModule } from './bookings-routing.module';
import { BookingsComponent } from './bookings.component';

@NgModule({
  declarations: [BookingsComponent, BookingIdComponent],
  imports: [SharedModule, BookingModule, BookingsRoutingModule]
})
export class BookingsModule {}
