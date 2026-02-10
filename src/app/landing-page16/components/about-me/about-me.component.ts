import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-about-me',
  templateUrl: './about-me.component.html'
})
export class AboutMeComponent implements OnInit{

  List: any[] = [
    {
      img: './assets/images/others/02.png',
      desc: 'Consectetur fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters.',
      title: 'Identify ',
      properties: '– With the formalized knowledge discovery models in Data Science, it is possible to identify data with the to produce better results.'
    },
    {
      title: 'Coordinate',
      properties: '– A data platform will treat its users with a zero bias, meaning that there will not be any bias in the evaluation of student performance.'
    },
    {
      title: 'Measure',
      properties: '– A data platform will treat its users with a zero bias, meaning that there will not be any bias in the evaluation of student performance.'
    },
    {
      title: 'Unify',
      properties: '– Data science can be useful for analysing and measuring the industrial patterns and help the course creators to imbibe useful topics.'
    }
  ];
  constructor() {

  }ngOnInit(): void {
      
  }
}
