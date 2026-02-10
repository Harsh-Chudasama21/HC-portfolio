import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevolutionSlider17Component } from './revolution-slider17.component';



@NgModule({
  declarations: [RevolutionSlider17Component],
  imports: [
    CommonModule
  ],
  exports: [
    RevolutionSlider17Component
  ],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
})
export class  RevolutionSlider17Module { }
