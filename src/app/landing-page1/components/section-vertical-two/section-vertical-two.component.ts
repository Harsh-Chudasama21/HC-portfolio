import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-section-vertical-two',
  templateUrl: './section-vertical-two.component.html'
})
export class SectionVerticalTwoComponent implements OnInit {

  titleSectionProp: any = {
    class: 'text-left',
    title: 'My Working Stratergy',
    subTitle: 'See Development In Action',
    // tslint:disable-next-line:max-line-length
    description: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.It is a long established fact.'
  };


  progressBar1: boolean = true;

  progressBarDetail: any[] = [
    {
      title: 'Design Templates',
      percentage: 95
    },
    {
      title: 'Frontend Development',
      percentage: 90
    },
    {
      title: 'Full Stack Development',
      percentage: 70
    }
  ];

  constructor() { }

  ngOnInit() {
  }

}
