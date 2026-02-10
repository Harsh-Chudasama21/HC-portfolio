import { Component } from '@angular/core';

@Component({
  selector: 'app-counter20',
  templateUrl: './counter20.component.html',
})
export class Counter20Component {

  List: any[] = [
    {
      value: '2025',
      title: 'Published'
    },
    {
      value: '1300',
      title: 'Pages'
    },
    {
      value: '203',
      title: 'New Books'
    },
    {
      value: '305',
      title: 'New Books'
    }
  ];
  
  constructor(){
  }
  ngOnInit(){
  }
}
