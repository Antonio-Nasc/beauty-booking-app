import { NgModule, Optional, SkipSelf } from '@angular/core';

/**
 * CoreModule concentra serviços singleton globais da aplicação.
 * Este módulo deve ser importado apenas no AppModule.
 */
@NgModule({})
export class CoreModule {
  constructor(@Optional() @SkipSelf() parentModule: CoreModule | null) {
    if (parentModule) {
      throw new Error('CoreModule já foi carregado. Importe apenas no AppModule.');
    }
  }
}
