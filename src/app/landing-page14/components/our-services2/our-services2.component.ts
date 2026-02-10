import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-our-services2',
  templateUrl: './our-services2.component.html',
})
export class OurServices2Component implements OnInit {

  titleSectionProp: any = {
    class: 'text-center',
    title: 'OUR SERVICES',
    subTitle: 'How it helps you succeed',
  };

  Lists: any[] = [
    {
      title: 'PIC Compliance',
      img: './assets/images/security/01.png',
      desc: 'Variations of passages of available, but the majority have suffered.',
    },
    {
      title: 'Privacy Compliance',
      img: './assets/images/security/02.png',
      desc: 'Variations of passages of available, but the majority have suffered.',
    },
    {
      title: 'Payment Solutions',
      img: './assets/images/security/03.png',
      desc: 'Variations of passages of available, but the majority have suffered.',
    },
    {
      title: 'Call Centers',
      img: './assets/images/security/04.png',
      desc: 'Variations of passages of available, but the majority have suffered.',
    },
    {
      title: 'Powerful Risk Reduction',
      img: './assets/images/security/05.png',
      desc: 'Variations of passages of available, but the majority have suffered.',
    },
    {
      title: 'Data Security',
      img: './assets/images/security/06.png',
      desc: 'Variations of passages of available, but the majority have suffered.',
    }
  ];
  
  constructor() { }

  ngOnInit() {
  }

}
