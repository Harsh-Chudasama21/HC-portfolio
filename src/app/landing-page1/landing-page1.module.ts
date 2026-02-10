import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {  XaminModule } from "../xamin/xamin.module";
import {RevolutionSlider1Module} from "./components/revolution-slider1/revolution-slider1.module";
import { LandingPage1RoutingModule } from './landing-page1-routing.module';
import { SectionFiveCustomerComponent } from './components/section-five-customer/section-five-customer.component';
import { SectionFourServicesComponent } from './components/section-four-services/section-four-services.component';
import { SectionNineBlogComponent } from './components/section-nine-blog/section-nine-blog.component';
import { SectionSevenServiceComponent } from './components/section-seven-service/section-seven-service.component';
import { SectionSixProjectsComponent } from './components/section-six-projects/section-six-projects.component';
import { SectionThreeComponent } from './components/section-three/section-three.component';
import { SectionVerticalOneComponent } from './components/section-vertical-one/section-vertical-one.component';
import { SectionVerticalTwoComponent } from './components/section-vertical-two/section-vertical-two.component';
import { AwardsComponent } from './components/awards/awards.component';
import { IndexComponent } from './index/index.component';
import { OurPartnerComponent } from './components/our-partner/our-partner.component';
import { OurCounterComponent } from './components/our-counter/our-counter.component';
import { CountUpModule } from 'ngx-countup';
import { RequestDemoComponent } from './components/request-demo/request-demo.component';
import { OurTeamComponent } from './components/our-team/our-team.component';
import { FeaturesComponent } from './components/features/features.component';
import { EducationComponent } from './components/education/education.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { BenefitsComponent } from './components/benefits/benefits.component';
import { SpecializingInComponent } from './components/specializing-in/specializing-in.component';
import { ContactModalComponent } from './components/shared/contact-modal/contact-modal.component';

@NgModule({
  declarations: [
    SectionFiveCustomerComponent,
    SectionFourServicesComponent,
    SectionNineBlogComponent,
    SectionSevenServiceComponent,
    SectionSixProjectsComponent,
    SectionThreeComponent,
    SectionVerticalOneComponent,
    SectionVerticalTwoComponent,
    AwardsComponent,
    IndexComponent,
    OurPartnerComponent,
    OurCounterComponent,
    RequestDemoComponent,
    OurTeamComponent,
    FeaturesComponent,
    EducationComponent,
    ExperienceComponent,
    BenefitsComponent,
    SpecializingInComponent,
    ContactModalComponent
  ],
  imports: [
    CommonModule,
    LandingPage1RoutingModule,
    XaminModule,
    RevolutionSlider1Module,
    CountUpModule, 
  ]
})
export class LandingPage1Module { }
