import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Manufacturing1Component } from './manufacturing1.component';



@NgModule({
  declarations: [Manufacturing1Component],
  imports: [
    CommonModule
  ],
  exports: [
    Manufacturing1Component
  ],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
})
export class  Manufacturing1Module { }
