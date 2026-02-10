import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-our-services2',
  templateUrl: './our-services2.component.html',
})
export class OurServices2Component implements OnInit {

  titleSectionProp1: any = {
    title: 'OUR SERVICES',
    subTitle: 'How it helps you succeed',
    description: `It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.`,
    class: 'text-left'
  };

  List: any[] = [
    {
      img: './assets/images/services/23.png',
      title: 'Identify Process behavior',
      decs: 'It is a long established fact that a reader will be'
    },
    {
      img: './assets/images/services/24.png',
      title: 'Zero-trust Model',
      decs: 'It is a long established fact that a reader will be'
    },
    {
      img: './assets/images/services/25.png',
      title: 'Automated Whitelisting',
      decs: 'It is a long established fact that a reader will be'
    },
    {
      img: './assets/images/services/26.png',
      title: 'Detect Vulnerabilities',
      decs: 'It is a long established fact that a reader will be'
    }
  ];

  checkList1: any[] = ['Advance Advisory Team', 'Professional Consulting Services', '24/7 Support Help Center', 'Customer Service & Operations'];
  
  constructor() { }

  ngOnInit() {
  }

}
