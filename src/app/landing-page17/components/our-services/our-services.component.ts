import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-our-services',
  templateUrl: './our-services.component.html',
})
export class OurServicesComponent implements OnInit {

  titleSectionProp: any = {
    class: 'text-center',
    title: 'SERVICES',
    subTitle: 'Services Expertise',
    description: 'It is a long established fact that a reader will be distracted by the readable'
  };

  List: any[] = [
    {
      title: 'Closed-Loop Analytics',
      desc: 'It is a long established fact that a reader will be distracted by the readable content of a page .',
    },
    {
      title: 'Advisory Group',
      desc: 'It is a long established fact that a reader will be distracted by the readable content of a page .',
    },
    {
      title: 'Opportunity Analysis',
      desc: 'It is a long established fact that a reader will be distracted by the readable content of a page .',
    },
    {
      title: 'Population Health',
      desc: 'It is a long established fact that a reader will be distracted by the readable content of a page .',
    },
    {
      title: 'Readiness Assessment',
      desc: 'It is a long established fact that a reader will be distracted by the readable content of a page .',
    },
    {
      title: 'Life Sciences',
      desc: 'It is a long established fact that a reader will be distracted by the readable content of a page .',
    }, 
  ];
  
  constructor() { }

  ngOnInit() {
  }

}
