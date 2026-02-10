import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-our-services',
  templateUrl: './our-services.component.html',
})
export class OurServicesComponent implements OnInit {

  Lists: any[] = [
    {
      title: 'Availability',
      img: './assets/images/services/03.png',
      desc: 'There are many variations of passages of readable content page looking',
    },
    {
      title: 'Performance',
      img: './assets/images/services/02.png',
      desc: 'There are many variations of passages of readable content page looking',
    },
    {
      title: 'Quality',
      img: './assets/images/services/04.png',
      desc: 'There are many variations of passages of readable content page looking',
    },
    {
      title: 'Maintenance',
      img: './assets/images/services/20.png',
      desc: 'There are many variations of passages of readable content page looking',
    },
    {
      title: 'Operation',
      img: './assets/images/services/21.png',
      desc: 'There are many variations of passages of readable content page looking',
    },
    {
      title: 'Safety',
      img: './assets/images/services/22.png',
      desc: 'There are many variations of passages of readable content page looking',
    },
  ];
  
  constructor() { }

  ngOnInit() {
  }

}
