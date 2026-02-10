import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-our-counter',
  templateUrl: './our-counter.component.html'
})

export class OurCounterComponent implements OnInit {


  List: any[] = [
    {
      value: 72,
      title: 'CHARGES DROPPED',
    },
    {
      value: 87,
      title: 'CHARGES DROPPED',
    },
    {
      value: 36,
      title: 'CHARGES DROPPED',
    },
    {
      value: 24,
      title: 'CHARGES DROPPED',
    }
  ];

  constructor() { }

  ngOnInit() {
  }

}
