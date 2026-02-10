import { Component,  OnInit } from '@angular/core';

@Component({
  selector: 'app-specializing-in',
  templateUrl: './specializing-in.component.html'
})
export class SpecializingInComponent implements OnInit {

  Lists: any[] = [
    {
      title: 'Banking Solutions',
      image: './assets/images/services/16.png',
    },
    {
      title: 'Marketing analytics',
      image: './assets/images/services/17.png',
    }, 
    {
      title: 'Risk analytics',
      image: './assets/images/services/18.png',
    },
    {
      title: 'Regulatory analytics',
      image: './assets/images/services/19.png',
    },
  ];

  checkList1: any[] = ['Prepaid card portfolio', 'Crediy card analytics', 'Auto loan porrtfolio'];

  constructor() { }

  ngOnInit() {
  }

}