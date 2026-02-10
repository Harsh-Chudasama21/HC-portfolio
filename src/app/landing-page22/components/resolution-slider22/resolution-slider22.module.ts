import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResolutionSlider22Component } from './resolution-slider22.component';

@NgModule({
  declarations: [ResolutionSlider22Component],
  imports: [
    CommonModule
  ],
  exports: [
    ResolutionSlider22Component
  ],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
})
export class  ResolutionSlider22Module { }
