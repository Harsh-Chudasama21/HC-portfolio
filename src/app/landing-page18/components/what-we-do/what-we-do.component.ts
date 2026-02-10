import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-what-we-do',
  templateUrl: './what-we-do.component.html',
})
export class WhatWeDoComponent implements OnInit{

  titleSectionProp: any = {
    subTitle: 'What we do',
  };
  

  List: any[] = [
    {
      img: './assets/images/services/27.png',
      title: 'iPad app and Cloud Platform',
      desc: 'Specializing in microservices architecting resilient, modular, production-grade systems with emphasis on maintainability, robust engineering practices & adherence to software engineering best practices.'
    },
    {
      img: './assets/images/services/28.png',
      title: 'Analysis Training Courses',
      desc: 'Specializing in microservices architecting resilient, modular, production-grade systems with emphasis on maintainability, robust engineering practices & adherence to software engineering best practices.'
    },
    {
      img: './assets/images/services/29.png',
      title: 'First Pass - Analysis Services',
      desc: 'Specializing in microservices architecting resilient, modular, production-grade systems with emphasis on maintainability, robust engineering practices & adherence to software engineering best practices.'
    }
  ];

  constructor() {
    
  }
  ngOnInit(): void {
      
  }

}
