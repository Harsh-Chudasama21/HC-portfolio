import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevolutionSwiper21Component } from './revolution-swiper21.component';



@NgModule({
  declarations: [RevolutionSwiper21Component],
  imports: [
    CommonModule
  ],
  exports: [
    RevolutionSwiper21Component
  ],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
})
export class  RevolutionSlider21Module { }
