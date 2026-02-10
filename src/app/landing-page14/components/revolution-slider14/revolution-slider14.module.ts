import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevolutionSlider14Component } from './revolution-slider14.component';



@NgModule({
  declarations: [RevolutionSlider14Component],
  imports: [
    CommonModule
  ],
  exports: [
    RevolutionSlider14Component
  ],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
})
export class  RevolutionSlider14Module { }
