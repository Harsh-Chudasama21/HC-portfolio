import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-type',
  templateUrl: './type.component.html',
})
export class TypeComponent implements OnInit{

  titleSectionProp: any = {
    title: 'TYPE',
    subTitle: 'Our Popular Courses',
  };
  
  List: any[] = [
    {
      img: './assets/images/others/15.jpg',
      title: 'Expert Instructors',
      subtitle: 'Python for Beginners',
      desc: 'Python Learning, Deep Learning, TensorFlow 2.0, Python, Regression, Classification, Clustering, NPL, Data Analysis.',
      price: '$59',
      lesson: ' | 30 lessons'
    },
    {
      img: './assets/images/others/16.jpg',
      title: 'ARTIFICIAL INTELLIGENCE',
      subtitle: 'Machine Learning',
      desc: 'Machine Learning, Deep Learning, TensorFlow 2.0, Python, Regression, Classification, Clustering, NPL, Data Analysis.',
      price: '$39',
      lesson: ' | 40 lessons'
    },
    {
      img: './assets/images/others/17.jpeg',
      title: 'NEURAL NETWORKS',
      subtitle: 'Deep Learning',
      desc: ' Deep Learning, Deep Learning, TensorFlow 2.0, Python, Regression, Classification, Clustering, NPL, Data Analysis.',
      price: '$59',
      lesson: ' | 30 lessons'
    },
  ];
  
  constructor() {
    
  }
  ngOnInit(): void {
      
  }

}
