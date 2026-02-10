import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-features',
  templateUrl: './features.component.html',
})
export class FeaturesComponent implements OnInit{

   titleSectionProp: any = {
    title: 'FEATURES',
    subTitle: 'We will hope you learn what about',
   };
  
  List: any[] = [
    {
      title: 'Discover',
      desc: 'It is a long established fact that a reader will be distracted by the of readable content of a page when looking at its layout.'
    },
    {
      title: 'Learn',
      desc: 'It is a long established fact that a reader will be distracted by the of readable content of a page when looking at its layout.'
    },
    {
      title: 'Experience',
      desc: 'It is a long established fact that a reader will be distracted by the of readable content of a page when looking at its layout.'
    },
  ];
  
  constructor() {
    
  }
  ngOnInit(): void {
      
  }

}
