import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-education',
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.css']
})
export class EducationComponent implements OnInit {

  titleSectionProp: any = {
    class: 'text-center',
    title: 'Education',
    subTitle: 'Highest level of education I have completed'
  };

  List: any[] = [
    {
      title: 'Bachleor of Engineering : IT',
      subtitle: 'Universal college of engineering, Mumbai University',
      year: '2021-2025',
      grade: 'GPA',
      gpa: '7.04/10.00',
      image: './assets/images/fancybox/9-1.png'
    },
    {
      title: 'HSC : Junior college',
      subtitle: 'Shree T.P Bhatia College of Science, Mumbai University',
      year: '2019-2021',
      grade: '78 %',
      // gpa: '77',
      image: './assets/images/fancybox/9-1.png'
    },

  ]
  constructor() { }

  ngOnInit() {
  }

}
