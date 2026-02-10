import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-section-vertical-two',
  templateUrl: './section-vertical-two.component.html'
})
export class SectionVerticalTwoComponent implements OnInit {

  titleSectionProp: any = {
    class: 'text-left',
    title: 'What I Do Best',
    subTitle: 'See Development In Action',
    // tslint:disable-next-line:max-line-length
    description: 'From crafting modern UI design templates to building responsive front-end interfaces, I focus on delivering smooth and intuitive user experiences. My full-stack expertise allows me to develop complete, scalable solutions with both performance and design in mind.'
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
