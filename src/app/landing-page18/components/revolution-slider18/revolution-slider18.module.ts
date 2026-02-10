import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevolutionSlider18Component } from './revolution-slider18.component';



@NgModule({
  declarations: [RevolutionSlider18Component],
  imports: [
    CommonModule
  ],
  exports: [
    RevolutionSlider18Component
  ],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
})
export class  RevolutionSlider18Module { }
