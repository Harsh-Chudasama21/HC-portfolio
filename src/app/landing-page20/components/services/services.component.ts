import { Component } from '@angular/core';

@Component({
  selector: 'app-service20',
  templateUrl: './services.component.html',
})
export class ServicesComponent {
  List1: any[] = [
    {
      title: 'Whats Inside Our E-book',
      desc: 'More then 50+ Chapters in a ebooks a reader will be distracted by the readable content of a page when looking at its layout.It is a long established fact that a reader will be distracted many desktop.',
    },
  ];
  List2: any[] = [
    {
      title: 'Machine Learning',
      desc: 'It is a long established fact that a',
    },
    {
      title: 'Important notes',
      desc: 'It is a long established fact that a',
    },
    {
      title: 'Additional Resources',
      desc: 'It is a long established fact that a',
    },
    {
      title: 'Udemy Reviews',
      desc: 'It is a long established fact that a',
    },
  ]
  constructor(){
  }
  ngOnInit(){
  }
}
