import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {  XaminModule } from "../xamin/xamin.module";
import { LandingPage13RoutingModule } from './landing-page13-routing.module';
import { Manufacturing1Module } from './components/manufacturing1/manufacturing1.module';
import { IndexComponent } from './index/index.component';
import { Work2Component } from './components/work2/work2.component';
import { AboutUsComponent } from './components/about-us/about-us.component';
import { OurServicesComponent } from './components/our-services/our-services.component';
import { OurTeamComponent } from './components/our-team/our-team.component';
import { PartnerComponent } from './components/partner/partner.component';
import { BlogComponent } from './components/blog/blog.component';
import { OurClientComponent } from './components/our-client/our-client.component';

@NgModule({
  declarations: [
    IndexComponent,
    Work2Component,
    AboutUsComponent,
    OurServicesComponent,
    OurTeamComponent,
    PartnerComponent,
    BlogComponent,
    OurClientComponent

  ],
  imports: [
    CommonModule,
    LandingPage13RoutingModule,
    XaminModule,
    Manufacturing1Module,
  ]
})
export class LandingPage13Module { }
