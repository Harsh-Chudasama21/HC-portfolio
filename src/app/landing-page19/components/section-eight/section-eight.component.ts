import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-section-eight',
  templateUrl: './section-eight.component.html',
})
export class SectionEightComponent implements OnInit{

  titleSectionProp: any = {
    class: 'text-white',
    subTitle: 'Get 35% discount for new member course',
    description: 'Fast track your career with our comprehensive courses in AI and Machine Learning at a special discount now.'
   };
  
  constructor() {
    
  }
  ngOnInit(): void {
      
  }

}
