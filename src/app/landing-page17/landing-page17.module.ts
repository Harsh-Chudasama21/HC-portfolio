import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {  XaminModule } from "../xamin/xamin.module";
import { LandingPage17RoutingModule } from './landing-page17-routing.module';
import { IndexComponent } from './index/index.component';
import { RevolutionSlider17Module } from './components/revolution-slider17/revolution-slider17.module';
import { OurClientComponent } from './components/ourclient/ourclient.component';
import { CaseStudiesComponent } from './components/case-studies/case-studies.component';
import { AboutUsComponent } from './components/about-us/about-us.component';  
import { OurServicesComponent } from './components/our-services/our-services.component';
import { AwardsComponent } from './components/awards/awards.component';
import { OurTestimonialComponent } from './components/our-testimonial/our-testimonial.component';

@NgModule({
  declarations: [
    IndexComponent,
    OurClientComponent,
    CaseStudiesComponent,
    AboutUsComponent,
    OurServicesComponent,
    AwardsComponent,
    OurTestimonialComponent
    

  ],
  imports: [
    CommonModule,
    LandingPage17RoutingModule,
    XaminModule,
    RevolutionSlider17Module
  ]
})
export class LandingPage17Module { }
