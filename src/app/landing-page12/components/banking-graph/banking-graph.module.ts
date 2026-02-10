import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BankingGraphComponent } from './banking-graph.component';



@NgModule({
  declarations: [BankingGraphComponent],
  imports: [
    CommonModule
  ],
  exports: [
    BankingGraphComponent
  ],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
})
export class  BankingGraphModule { }
