import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-our-services',
  templateUrl: './our-services.component.html',
})
export class OurServicesComponent implements OnInit {

  titleSectionProp: any = {
    class: 'text-center',
    title: 'OUR SERVICES',
    subTitle: 'How it helps you succeed',
  };

  Lists: any[] = [
    {
      title: 'Trace Analysis',
      img: './assets/images/services/03.png',
      desc: 'Many publishing packages and web page editors now use Lorem.',
      btnName: 'Read More'
    },
    {
      title: 'Proprietary Research',
      img: './assets/images/services/02.png',
      desc: 'Many publishing packages and web page editors now use Lorem.',
      btnName: 'Read More'
    },
    {
      title: 'Data Analysis',
      img: './assets/images/services/04.png',
      desc: 'Many publishing packages and web page editors now use Lorem.',
      btnName: 'Read More'
    },
    
  ];
  
  constructor() { }

  ngOnInit() {
  }

}
