import { Component } from '@angular/core';

@Component({
  selector: 'app-benefits',
  templateUrl: './benefits.component.html',
})
export class BenefitsComponent {
  List1: any[] = [
    {
      img: './assets/images/security/03.png',
      title: 'Make predictions',
      desc: 'Learn about tried and true strategies our team has been implementing and improving over years of cooperation',
    },
    {
      img: './assets/images/security/04.png',
      title: 'Robust Machine',
      desc: 'Learn about tried and true strategies our team has been implementing and improving over years of cooperation',
    },
    {
      img: './assets/images/security/01.png',
      title: 'Powerful Analysis',
      desc: 'Learn about tried and true strategies our team has been implementing and improving over years of cooperation',
    },
    {
      img: './assets/images/security/06.png',
      title: 'Handle techniques',
      desc: 'Learn about tried and true strategies our team has been implementing and improving over years of cooperation',
    },

  ]
  List2: any[] = [
    {
      title: 'BENEFITS',
      desc: 'Make predictions',
      desc2: 'Learn about tried and true strategies our team has been implementing and improving over years of cooperation',
    },
  ]
  constructor(){
  }
  ngOnInit(){
  }
}
