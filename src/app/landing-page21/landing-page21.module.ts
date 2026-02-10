import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {  XaminModule } from "../xamin/xamin.module";
import { LandingPage21RoutingModule } from './landing-page21-routing.module';
import { RevolutionSlider21Module } from './components/revolution-swiper21/revolution-swiper21.module';
import { IndexComponent } from './index/index.component';
import { SectionTwoBlogComponent } from './components/section-two-blog/section-two-blog.component';


@NgModule({
  declarations: [
    IndexComponent,
    SectionTwoBlogComponent,
  ],
  imports: [
    CommonModule,
    LandingPage21RoutingModule,
    XaminModule,
    RevolutionSlider21Module,
  ]
})
export class LandingPage21Module { }
