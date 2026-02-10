import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {  XaminModule } from "../xamin/xamin.module";
import { LandingPage16RoutingModule } from './landing-page16-routing.module';
import { IndexComponent } from './index/index.component';
import { RevolutionSlider16Module } from './components/revolution-slider16/revolution-slider16.module';
import { VideoSectionComponent } from './components/video-section/video-section.component';
import { SpecializingInComponent } from './components/specializing-in/specializing-in.component';
import { AboutMeComponent } from './components/about-me/about-me.component';
import { CategoriesComponent } from './components/categories/categories.component';
import { OurTeamComponent } from './components/our-team/our-team.component';
import { OurClientComponent } from './components/our-client/our-client.component';
import { BlogComponent } from './components/blog/blog.component';
import { OurTestimonialComponent } from './components/our-testimonial/our-testimonial.component';

@NgModule({
  declarations: [
    IndexComponent,
    VideoSectionComponent,
    SpecializingInComponent,
    AboutMeComponent,
    CategoriesComponent,
    OurTeamComponent,
    OurClientComponent,
    OurTestimonialComponent,
    BlogComponent
  ],
  imports: [
    CommonModule,
    LandingPage16RoutingModule,
    XaminModule,
    RevolutionSlider16Module
  ]
})
export class LandingPage16Module { }
