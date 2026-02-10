import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-section-three',
  templateUrl: './section-three.component.html'
})
export class SectionThreeComponent implements OnInit {

  titleSectionProp: any = {
    class: 'text-center',
    title: 'My approach of Software Development',
    subTitle: 'Engineering methodology for production-grade software'
  };

  circle1Data: any = {
    img: '25.png',
    title: 'Requirements Gathering',
    description: 'Translating business goals into clear technical requirements',
    delay: '0.6s',
    positionClass: 'right',
    type: 'consult-services'
  };

  circle2Data: any = {
    class: 'mt-4 mt-md-0',
    img: '26.png',
    title: 'Designing & Development',
    description: 'Designing scalable systems with clean, efficient code',
    delay: '1s',
    positionClass: 'engg-method right',
    type: 'consult-services'
  };

  circle3Data: any = {
    class: 'mt-4 mt-md-0',
    img: '24.png',
    title: 'Testing',
    description: 'Ensuring quality, performance, security across all environments',
    delay: '1.4s',
    positionClass: 'engg-method right',
    type: 'consult-services'
  };

  circle4Data: any = {
    class: 'mt-4 mt-md-0',
    img: '23.png',
    title: 'Deployment',
    description: 'Delivering reliable releases through automated deployment pipelines',
    delay: '1.8s',
    positionClass: 'engg-method',
    type: 'consult-services'
  };


  constructor() { }

  ngOnInit() {
  }

}
