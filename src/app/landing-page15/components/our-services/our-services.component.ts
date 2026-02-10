import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-our-services',
  templateUrl: './our-services.component.html',
})
export class OurServicesComponent implements OnInit {

  titleSectionProp: any = {
    class: 'text-center',
    title: 'OUR SERVICES',
    subTitle: 'How it helps you succeed',
  };

  Lists: any[] = [
    {
      title: 'Analytics business',
      number: '1',
      desc: 'It is a long fact that a reader will be distracted by the of readable content of a page when looking at its layou.',
    },
    {
      title: 'Data for all your people',
      number: '2',
      desc: 'It is a long fact that a reader will be distracted by the of readable content of a page when looking at its layou.',
    },
    {
      title: 'A new breed of AI',
      number: '3',
      desc: 'It is a long fact that a reader will be distracted by the of readable content of a page when looking at its layou.',
    },
    
  ];
  
  constructor() { }

  ngOnInit() {
  }

}
