import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { XaminModule } from "../xamin/xamin.module";
import { CountUpModule } from 'ngx-countup';
import { LandingPage19RoutingModule } from './landing-page19-routing.module';
import { IndexComponent } from './index/index.component';
import { RevolutionSlider19Module } from './components/revolution-slider19/revolution-slider19.module';
import { ChoiceComponent } from './components/choice/choice.component';
import { OurClientComponent } from './components/our-client/our-client.component';
import { FeaturesComponent } from './components/features/features.component';
import { TypeComponent } from './components/type/type.component';
import { CounterComponent } from './components/counter/counter.component';
import { TestimonialComponent } from './components/testimonial/testimonial.component';
import { SectionEightComponent } from './components/section-eight/section-eight.component';


@NgModule({
  declarations: [
    IndexComponent,
    ChoiceComponent,
    OurClientComponent,
    FeaturesComponent,
    TypeComponent,
    CounterComponent,
    TestimonialComponent,
    SectionEightComponent

  ],
  imports: [
    CommonModule,
    LandingPage19RoutingModule,
    XaminModule,
    CountUpModule,
    RevolutionSlider19Module
  ]
})
export class LandingPage19Module { }
