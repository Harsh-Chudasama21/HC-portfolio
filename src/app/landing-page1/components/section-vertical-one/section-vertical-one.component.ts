import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-section-vertical-one',
  templateUrl: './section-vertical-one.component.html'
})

export class SectionVerticalOneComponent implements OnInit {

  titleSectionProp: any = {
    class: 'text-left',
    title: 'About Me',
    subTitle: 'Building Digital Experiences with Purpose',
    description: `I’m a passionate Web Developer focused on creating modern, responsive,
    and user-centric web applications. With strong hands-on experience in Angular,
    UI development, and performance-driven design, I love turning ideas into
    scalable digital products that deliver real value.`
  };

  lists: any[] = [
    'Strong expertise in Angular & modern JavaScript',
    'Clean, responsive & pixel-perfect UI development',
    'Performance-optimized and SEO-friendly websites',
    'End-to-end project ownership & continuous learning'
  ];

  constructor() {}

  ngOnInit() {}
}
