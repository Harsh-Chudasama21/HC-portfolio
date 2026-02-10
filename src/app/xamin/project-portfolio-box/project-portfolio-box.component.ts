import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-project-portfolio-box',
  templateUrl: './project-portfolio-box.component.html',
  styleUrls: ['./project-portfolio-box.component.css']
})
export class ProjectPortfolioBoxComponent implements OnInit {

  portfolioList: any[] = [
    {
      class : 'video',
      href: '#',
      img: './assets/images/about-us/01.png',
      title: 'Memory Statistics',
      type: 'Photography'
    },
    {
      class: 'html',
      href: '#',
      img: './assets/images/about-us/03.png',
      title: 'Text Analytics',
      type: 'HTML'
    },
    {
      class : 'design video',
      href: '#',
      img: './assets/images/about-us/04.png',
      title: 'Statistical Analytics',
      type: 'HTML'
    },
    {
      class : 'photography',
      href: '#',
      img: './assets/images/about-us/05.png',
      title: 'Forcasting',
      type: 'Design'
    },
    {
      class : 'design photography',
      href: '#',
      img: './assets/images/about-us/04.png',
      title: 'Predictive Modeling',
      type: 'Photography'
    },
    {
      class : 'design photography',
      href: '#',
      img: './assets/images/about-us/03.png',
      title: 'Forcasting',
      type: 'Photography'
    },
    {
      class : 'design',
      href: '#',
      img: './assets/images/about-us/02.png',
      title: 'Optimization',
      type: 'Photography'
    }
  ];

  constructor() { }

  ngOnInit() {
  }

}
