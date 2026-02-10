import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-awards',
  templateUrl: './awards.component.html',
  styleUrls: ['./awards.component.css']
})
export class AwardsComponent implements OnInit{

  titleSectionProp: any = {
      class: 'text-center',
      title: 'CERTIFICATIONS',
      subTitle: 'Validated expertise through accredited programs',
    };
  
  List: any[] = [
    {
      img: './assets/images/awards/1.png',
      title: 'Microsoft Partner of the Year Award'
    },
    {
      img: './assets/images/awards/2.png',
      title: 'Global Sourcing Awards 2018 Finalist'
    },
    {
      img: './assets/images/awards/3.png',
      title: 'Gold Winner of 2013 Horizon Awards'
    },
    {
      img: './assets/images/awards/4.png',
      title: 'European Software Testing Awards Finalist'
    },
  ];

  // List2: any[] = [
  //   {
  //     img: './assets/images/awards/5.png',
  //     title: 'Microsoft Partner of the Year Award'
  //   },
  //   {
  //     img: './assets/images/awards/1.png',
  //     title: 'Global Sourcing Awards 2018 Finalist'
  //   },
  //   {
  //     img: './assets/images/awards/2.png',
  //     title: 'Gold Winner of 2013 Horizon Awards'
  //   }
  // ];
  
    constructor() { }
  
    ngOnInit() {
    }
  
}

