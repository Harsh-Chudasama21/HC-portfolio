import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-case-studies',
  templateUrl: './case-studies.component.html',
})
export class CaseStudiesComponent implements OnInit {

   titleSectionProp: any = {
    class: 'text-center',
    subTitle: 'Explore Our 219 Customer Success Stories'
  };

  List1: any[] = [
    {
      img: './assets/images/about-us/01.png',
      title: 'Memory Statistics',
      subtitle: 'Photography'
    },
    {
      img: './assets/images/about-us/03.png',
      title: 'Text Analytics',
      subtitle: 'HTML'
    },
    {
      img: './assets/images/about-us/04.png',
      title: 'statistical Analysis',
      subtitle: 'HTML'
    },
    {
      img: './assets/images/about-us/05.png',
      title: 'Forcasting',
      subtitle: 'Design'
    },
    {
      img: './assets/images/about-us/04.png',
      title: 'Predictive Modelling',
      subtitle: 'Photography'
    },
    {
      img: './assets/images/about-us/03.png',
      title: 'Forcasting',
      subtitle: 'Photography'
    },
    {
      img: './assets/images/about-us/02.png',
      title: 'Optimization',
      subtitle: 'Photography'
    },
    {
      img: './assets/images/about-us/01.png',
      title: 'Predictive Modelling',
      subtitle: 'Design'
    }
  ];

  List2: any[] = [
    {
      img: './assets/images/about-us/05.png',
      title: 'Business Growth',
      subtitle: 'Design'
    },
    {
      img: './assets/images/about-us/02.png',
      title: 'Business Growth',
      subtitle: 'Photography'
    },
    {
      img: './assets/images/about-us/01.png',
      title: 'Business Growth',
      subtitle: 'Design'
    }
  ];

  List3: any[] = [
    {
      img: './assets/images/about-us/03.png',
      title: 'Business Growth',
      subtitle: 'HTML'
    },
    {
      img: './assets/images/about-us/04.png',
      title: 'Business Growth',
      subtitle: 'HTML'
    }
  ];

  List4: any[] = [
    {
      img: './assets/images/about-us/04.png',
      title: 'Business Growth',
      subtitle: 'Photography'
    },
    {
      img: './assets/images/about-us/03.png',
      title: 'Business Growth',
      subtitle: 'Photography'
    },
    {
      img: './assets/images/about-us/02.png',
      title: 'Business Growth',
      subtitle: 'Photography'
    }
  ];

  List5: any[] = [
    {
      img: './assets/images/about-us/01.png',
      title: 'Business Growth',
      subtitle: 'Video'
    }
  ];

  constructor() { }

  ngOnInit() {
  }

}
