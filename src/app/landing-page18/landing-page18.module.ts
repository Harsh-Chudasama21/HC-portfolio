import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {  XaminModule } from "../xamin/xamin.module";
import { LandingPage18RoutingModule } from './landing-page18-routing.module';
import { IndexComponent } from './index/index.component';
import { RevolutionSlider18Module } from './components/revolution-slider18/revolution-slider18.module';
import { GraphComponent } from './components/graph/graph.component';
import { WhatWeDoComponent } from './components/what-we-do/what-we-do.component';
import { AboutUsComponent } from './components/about-us/about-us.component';
import { OurServicesComponent } from './components/our-services/our-services.component';
import { CaseStudiesComponent } from './components/case-studies/case-studies.component';
import { SectionSevenComponent } from './components/section-seven/section-seven.component';
import { BlogComponent } from './components/blog/blog.component';


@NgModule({
  declarations: [
    IndexComponent,
    GraphComponent,
    WhatWeDoComponent,
    AboutUsComponent,
    OurServicesComponent,
    CaseStudiesComponent,
    SectionSevenComponent,
    BlogComponent

  ],
  imports: [
    CommonModule,
    LandingPage18RoutingModule,
    XaminModule,
    RevolutionSlider18Module
  ]
})
export class LandingPage18Module { }
