import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
})
  
export class AboutUsComponent implements OnInit {

  titleSectionProp: any = {
    title: 'What is Xamin?'
  };
 
 Lists: any[] = [
    {
      title: 'Intuitive.Visual. Innovative',
      image: './assets/images/services/03.png',
      desc: 'It is a long established fact that a reader will be distracted by the of readable content Deploy at scale on the.',
    },
    {
      title: 'Fast. Flexible. Collaborative',
      image: './assets/images/services/04.png',
      desc: 'It is a long established fact that a reader will be distracted by the of readable content Deploy at scale on the.',
    }
   ];
  
  constructor() {
    
  }
  ngOnInit(): void {
      
  }
}
