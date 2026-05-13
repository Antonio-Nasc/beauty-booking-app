import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { ProfessionalsRoutingModule } from './professionals-routing.module';
import { ProfessionalsComponent } from './professionals.component';

@NgModule({
  declarations: [ProfessionalsComponent],
  imports: [SharedModule, ProfessionalsRoutingModule]
})
export class ProfessionalsModule {}
