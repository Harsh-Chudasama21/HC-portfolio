import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevolutionSlider19Component } from './revolution-slider19.component';



@NgModule({
  declarations: [RevolutionSlider19Component],
  imports: [
    CommonModule
  ],
  exports: [
    RevolutionSlider19Component
  ],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
})
export class  RevolutionSlider19Module { }
