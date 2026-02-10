import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-features',
  templateUrl: './features.component.html'
})
export class FeaturesComponent implements OnInit {

  titleSectionProp: any = {
    class: 'pr-lg-5 text-left',
    title: 'My Development Workflow',
    subTitle: 'How I Build Scalable & User-Focused Web Applications',
    description:
      'A practical, hands-on approach I follow to design, develop, test, and deliver high-quality web applications using modern frontend technologies.'
  };


  List: any[] = [
    { title: 'Requirements Gathering', image: './assets/images/fancybox/6-1.png' },
    { title: 'System Analysis', image: './assets/images/fancybox/6-2.png' },
    { title: 'System Design', image: './assets/images/fancybox/6-3.png' },
    { title: 'Development', image: './assets/images/fancybox/6-4.png' },
    { title: 'Testing', image: './assets/images/fancybox/6-5.png' },
    { title: 'Deployment', image: './assets/images/fancybox/6-6.png' },
    { title: 'Delivery', image: './assets/images/fancybox/6-7.png' },
    { title: 'Maintenance & Support', image: './assets/images/fancybox/6-8.png' }
  ];

  constructor() { }

  ngOnInit(): void { }
}
