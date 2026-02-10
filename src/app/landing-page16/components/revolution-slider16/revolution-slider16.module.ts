import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevolutionSlider16Component } from './revolution-slider16.component';



@NgModule({
  declarations: [RevolutionSlider16Component],
  imports: [
    CommonModule
  ],
  exports: [
    RevolutionSlider16Component
  ],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
})
export class  RevolutionSlider16Module { }
