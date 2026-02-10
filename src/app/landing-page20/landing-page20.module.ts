import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { XaminModule } from "../xamin/xamin.module";
import { CountUpModule } from 'ngx-countup';
import { LandingPage20RoutingModule } from './landing-page20-routing.module';
import { RevolutionSwiper20Module } from './components/revolution-swiper20/revolution-swiper20.module';
import { IndexComponent } from './index/index.component';
import { AboutBooksComponent } from './components/about-books/about-books.component';
import { BenefitsComponent } from './components/benefits/benefits.component';
import { ServicesComponent } from './components/services/services.component';
import { Counter20Component } from './components/counter20/counter20.component';
import { OurTestimonialComponent } from './components/our-testimonial/our-testimonial.component';
import { ReadyComponent } from './components/ready/ready.component';

@NgModule({
  declarations: [
    IndexComponent,
    AboutBooksComponent,
    BenefitsComponent,
    ServicesComponent,
    Counter20Component,
    OurTestimonialComponent,
    ReadyComponent
  ],
  imports: [
    CommonModule,
    LandingPage20RoutingModule,
    XaminModule,
    CountUpModule,
    RevolutionSwiper20Module,
  ]
})
export class LandingPage20Module { }
