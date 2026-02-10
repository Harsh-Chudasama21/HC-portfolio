import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-our-counter',
  templateUrl: './our-counter.component.html'
})
export class OurCounterComponent implements OnInit {

  List: any[] = [
    { title: 'Trading Volume(USD)', value: '50', icon: 'flaticon flaticon-cost'},
    { title: 'Data Transactions', value: '20', icon: 'flaticon flaticon-planning'},
    { title: 'Our Happy Users', value: '10', icon: 'flaticon flaticon-customer'},
    { title: 'Custom Portfolios Created', value: '200', icon: 'flaticon flaticon-cost'}
  ];

  constructor() { }

  ngOnInit() {
  }

}
