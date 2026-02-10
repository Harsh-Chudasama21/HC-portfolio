import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevolutionSwiper20Component  } from './revolution-swiper20.component';

@NgModule({
  declarations: [ RevolutionSwiper20Component ],
  imports: [
    CommonModule
  ],
  exports: [
    RevolutionSwiper20Component
  ],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
})
export class  RevolutionSwiper20Module { }
