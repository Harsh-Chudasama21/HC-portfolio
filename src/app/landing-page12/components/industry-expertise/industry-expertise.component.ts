import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-industry-expertise',
  templateUrl: './industry-expertise.component.html',
})
export class IndustryExpertiseComponent implements OnInit {
  //  titleSectionProp: any = {
  //   class: 'text-center',
  //   title: 'Industry Expertise',
  //   subTitle: 'Readable content of a page when looking at its layout. The point of using Lorem.',
  // };

  Lists: any[] = [
    {
      title: 'Digital',
      desc: 'There are many variations of passages of readable content page looking',
      image: './assets/images/clients/01.png',
    },
    {
      title: 'Analytics',
      desc: 'There are many variations of passages of readable content page looking',
      image: './assets/images/clients/02.png',
    },
    {
      title: 'Consulting',
      desc: 'There are many variations of passages of readable content page looking',
      image: './assets/images/clients/03.png',
    },
    {
      title: 'Data',
      desc: 'There are many variations of passages of readable content page looking',
      image: './assets/images/clients/04.png',
    },
    {
      title: 'Finance & Accounting',
      desc: 'There are many variations of passages of readable content page looking',
      image: './assets/images/clients/05.png',
    },
    {
      title: 'Operations Management',
      desc: 'There are many variations of passages of readable content page looking',
      image: './assets/images/clients/06.png',
    }

  ];

   constructor() { }

  ngOnInit() {
  }
}
