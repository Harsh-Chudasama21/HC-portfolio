import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgApexchartsModule } from "ng-apexcharts";
import {  XaminModule } from "../xamin/xamin.module";
import { LandingPage15RoutingModule } from './landing-page15-routing.module';
import { RevolutionSlider15Module } from './components/revolution-slider15/revolution-slider15.module';
import { IndexComponent } from './index/index.component';
import { GraphComponent } from './components/graph/graph.component';
import { OurServicesComponent } from './components/our-services/our-services.component';
import { AboutUsComponent } from './components/about-us/about-us.component';
import { OurServices2Component } from './components/our-services2/our-services2.component';
import { PartnerComponent } from './components/partner/partner.component';
import { ContactUsComponent } from './components/contact-us/contact-us.component';
import { BlogComponent } from './components/blog/blog.component';


@NgModule({
  declarations: [
    IndexComponent,
    GraphComponent,
    OurServicesComponent,
    AboutUsComponent,
    OurServices2Component,
    PartnerComponent,
    ContactUsComponent,
    BlogComponent
  ],
  imports: [
    CommonModule,
    LandingPage15RoutingModule,
    XaminModule,
    RevolutionSlider15Module,
    NgApexchartsModule
  ]
})
export class LandingPage15Module { }
