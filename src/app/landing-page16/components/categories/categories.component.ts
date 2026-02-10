import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html'
})
export class CategoriesComponent implements OnInit{

  List: any[] = [
    {
      img: './assets/images/others/04.png',
      title: 'Design'
    },
    {
      img: './assets/images/others/05.png',
      title: 'Development'
    },
        {
      img: './assets/images/others/06.png',
      title: 'Marketing'
    },
    {
      img: './assets/images/others/07.png',
      title: 'Music'
    },
    {
      img: './assets/images/others/08.png',
      title: 'Photography'
    },
    {
      img: './assets/images/others/09.png',
      title: 'IT & Software'
    },
    {
      img: './assets/images/others/10.png',
      title: 'Business'
    },
    {
      img: './assets/images/others/11.png',
      title: 'Health & Fitness'
    },
  ];
  constructor() {

  }
  ngOnInit(): void {
      
  }

}
