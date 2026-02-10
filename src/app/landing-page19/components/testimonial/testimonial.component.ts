import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-testimonial',
  templateUrl: './testimonial.component.html',
})
export class TestimonialComponent implements OnInit{

   titleSectionProp: any = {
    title: 'TESTIMONIAL',
    subTitle: '100+ Companies are using Xamin',
   };
  
  List: any[] = [
    {
      img: './assets/images/testimonials/1.jpg',
      title: 'Jack White',
      subtitle: 'CEO',
      desc: 'Richard McClintock, a Latin professor at Hampden-Sydney consectetur adip isicing elit, sed dolore magna aliqua hampden. Latin professor at Hampden-Sydney consectetur.'
    },
    {
      img: './assets/images/testimonials/2.jpg',
      title: 'Walhan Bobe',
      subtitle: 'Business Advisor',
      desc: `"Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium incididunt ut labore et dolore Sed ut perspiciatis error. Perspiciatis unde omnis iste."`
    },
    {
      img: './assets/images/testimonials/3.jpg',
      title: 'Mark McManus',
      subtitle: 'COO',
      desc: `“Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.”`
    },
  ];
  
  constructor() {
    
  }
  ngOnInit(): void {
      
  }

}
