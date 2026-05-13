import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BookingIdComponent } from './booking-id.component';
import { BookingsComponent } from './bookings.component';

const routes: Routes = [
  {
    path: '',
    component: BookingsComponent
  },
  {
    path: ':id',
    component: BookingIdComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BookingsRoutingModule {}
