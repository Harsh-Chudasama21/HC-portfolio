import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {  XaminModule } from "../xamin/xamin.module";
import { LandingPage12RoutingModule } from './landing-page12-routing.module';
import { BankingGraphModule } from './components/banking-graph/banking-graph.module';
import { IndexComponent } from './index/index.component';
import { OurClientComponent } from './components/our-client/our-client.component';
import { AboutUsComponent } from './components/about-us/about-us.component';
import { SpecializingInComponent } from './components/specializing-in/specializing-in.component';
import { IndustryExpertiseComponent } from './components/industry-expertise/industry-expertise.component';
import { CaseStudiesComponent } from './components/case-studies/case-studies.component';
import { BlogComponent } from './components/blog/blog.component';

@NgModule({
  declarations: [
    IndexComponent,
    OurClientComponent,
    AboutUsComponent,
    SpecializingInComponent,
    IndustryExpertiseComponent,
    CaseStudiesComponent,
    BlogComponent,
  ],
  imports: [
    CommonModule,
    LandingPage12RoutingModule,
    XaminModule,
    BankingGraphModule,
  ]
})
export class LandingPage12Module { }
