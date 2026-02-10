import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevolutionSlider15Component } from './revolution-slider15.component';



@NgModule({
  declarations: [RevolutionSlider15Component],
  imports: [
    CommonModule
  ],
  exports: [
    RevolutionSlider15Component
  ],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
})
export class  RevolutionSlider15Module { }
