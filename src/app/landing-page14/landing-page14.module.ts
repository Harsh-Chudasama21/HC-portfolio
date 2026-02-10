import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { XaminModule } from "../xamin/xamin.module";
import { CountUpModule } from 'ngx-countup';
import { LandingPage14RoutingModule } from './landing-page14-routing.module';
import { RevolutionSlider14Module } from './components/revolution-slider14/revolution-slider14.module';
import { IndexComponent } from './index/index.component';
import { OurClientComponent } from './components/ourclient/ourclient.component';
import { OurServicesComponent } from './components/our-services/our-services.component';
import { AboutUsComponent } from './components/about-us/about-us.component'
import { OurServices2Component } from './components/our-services2/our-services2.component';
import { OurCounterComponent } from './components/our-counter/our-counter.component';
import { OurPartnerComponent } from './components/our-partner/our-partner.component';
import { BlogComponent } from './components/blog/blog.component';

@NgModule({
  declarations: [
    IndexComponent,
    OurClientComponent,
    OurServicesComponent,
    AboutUsComponent,
    OurServices2Component,
    OurCounterComponent,
    OurPartnerComponent,
    BlogComponent
  ],
  imports: [
    CommonModule,
    LandingPage14RoutingModule,
    XaminModule,
    CountUpModule,
    RevolutionSlider14Module,
  ]
})
export class LandingPage14Module { }
