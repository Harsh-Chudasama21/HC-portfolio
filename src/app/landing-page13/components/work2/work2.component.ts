import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-work2',
  templateUrl: './work2.component.html',
})
export class Work2Component implements OnInit{

  titleSectionProp: any = {
    title: `HOW IT'S WORK`,
    subTitle: 'How Does Xamin Works'
  }

   Lists: any[] = [
    {
      title: 'Key capabilities',
      image: './assets/images/services/03.png',
      desc: 'It is a long established fact that a reader will be distracted by the of readable content Deploy at scale on the.',
      number: '01',
    },
    {
      title: 'Connections',
      image: './assets/images/services/04.png',
      desc: 'It is a long established fact that a reader will be distracted by the of readable content Deploy at scale on the.',
      number: '02',
    }, 
    {
      title: 'Industries served',
      image: './assets/images/services/02.png',
      desc: 'It is a long established fact that a reader will be distracted by the of readable content Deploy at scale on the.',
      number: '03'
     },
   ];
  
  constructor() {

  }
  ngOnInit(): void {
      
  }
}
