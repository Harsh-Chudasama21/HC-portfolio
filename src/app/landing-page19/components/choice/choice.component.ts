import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-choice',
  templateUrl: './choice.component.html',
})
export class ChoiceComponent implements OnInit{

  titleSectionProp: any = {
    title: `CHOICE IS YOUR'S`,
    subTitle: `The world's largest selelction of courses`,
    description: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking.'
  };

  List: any[] = [
    {
      title: 'Expert Instructors',
      desc: 'It is a long established fact that a reader will be distracted.'
    },
    {
      title: '10k Online courses',
      desc: 'It is a long established fact that a reader will be distracted.'
    },
    {
      title: 'Lifetime Access',
      desc: 'It is a long established fact that a reader will be distracted.'
    },
    {
      title: 'Industrial standard',
      desc: 'It is a long established fact that a reader will be distracted.'
    }
  ];

  constructor() {
    
  }
  ngOnInit(): void {
      
  }

}
