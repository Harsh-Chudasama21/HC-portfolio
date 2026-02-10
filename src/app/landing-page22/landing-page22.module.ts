import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {  XaminModule } from "../xamin/xamin.module";
import { LandingPage22RoutingModule } from './landing-page22-routing.module';
import { ResolutionSlider22Module } from './components/resolution-slider22/resolution-slider22.module';
import { IndexComponent } from './index/index.component';
import { CaseStudiesComponent } from './components/case-studies/case-studies.component';
import { GetStartedComponent } from './components/get-started/get-started.component';
import { RequestDemoComponent } from './components/request-demo/request-demo.component';

@NgModule({
  declarations: [
    IndexComponent,
    CaseStudiesComponent,
    GetStartedComponent,
    RequestDemoComponent
  ],
  imports: [
    CommonModule,
    LandingPage22RoutingModule,
    XaminModule,
    ResolutionSlider22Module,

  ]
})
export class LandingPage22Module { }
