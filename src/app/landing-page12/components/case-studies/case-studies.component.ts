import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-case-studies',
  templateUrl: './case-studies.component.html',
})
export class CaseStudiesComponent implements OnInit{

   titleSectionProp: any = {
    class: 'text-center',
    title: 'CASE STUDIES',
    subTitle: 'We have Completed Thousand of Projects'
  };

  portfolioList1: any[] = [
    {
      class: 'video',
      href: 'portfolio-details.html',
      img: '01.png',
      title: 'Business Growth',
      type: 'Video'
    },
    {
      class: 'html',
      href: 'portfolio-details.html',
      img: '03.png',
      title: 'Business Growth',
      type: 'HTML'
    },
    {
      class: 'html',
      href: 'portfolio-details.html',
      img: '04.png',
      title: 'Business Growth',
      type: 'HTML'
    },
    {
      class: 'design',
      href: 'portfolio-details.html',
      img: '05.png',
      title: 'Business Growth',
      type: 'Design'
    },
    {
      class: 'photography',
      href: 'portfolio-details.html',
      img: '04.png',
      title: 'Business Growth',
      type: 'Photography'
    },
    {
      class: 'photography',
      href: 'portfolio-details.html',
      img: '03.png',
      title: 'Business Growth',
      type: 'Photography'
    },
    {
      class: 'design photography',
      href: 'portfolio-details.html',
      img: '02.png',
      title: 'Business Growth',
      type: 'Photography'
    },
    {
      class: 'design',
      href: 'portfolio-details.html',
      img: '01.png',
      title: 'Business Growth',
      type: 'Design'
    }
  ];
  constructor() {
    
  }
  ngOnInit(): void {
      
  }
}
