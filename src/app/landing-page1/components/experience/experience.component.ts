import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent implements OnInit {

  titleSectionProp: any = {
    class: 'text-center',
    title: 'PROCESS',
    subTitle: 'Experience'
  };

  List: any[] = [
    {
      align: 'timeline-article content-right-container',
      title: 'Web Developer',
      subtitle: 'Asit C Mehta Financial Services Ltd',
      year: 'Jan, 2026 - Present',
      address: 'Andheri, Mumbai',
      skills: [
        'Angular, TypeScript, REST API Integration, RxJS, React, .net, Figma, Github.', 
      ],
      contact: [
        'Built and maintained scalable Angular applications',
        'Integrated REST APIs and handled dynamic data binding',
        'Collaborated with designers and backend teams for feature delivery',
        'Improved performance and fixed production issues'
      ]
    },
    {
      align: 'content-left-container',
      title: 'Web Developer',
      subtitle: 'Goldenmace IT Solutions Pvt Ltd (Innoquad Tech)',
      year: 'Jan, 2024 - Jan, 2026',
      address: 'Malad, Mumbai',
      skills: [
        'Angular, HTML, CSS, JavaScript, TypeScript, React, Next js, Node js, express js, PHP (laravel), Bootstrap, Git, ',
      ],
      contact: [
        'Developed responsive UI using HTML, CSS, and JavaScript',
        'Worked extensively with Angular components and services',
        'Implemented reusable UI components and layouts',
        'Used Git for version control and team collaboration'
      ]
    },
    {
      align: 'content-right-container',
      title: 'Frontend Developer Intern',
      subtitle: 'Goldenmace IT Solutions Pvt Ltd (Innoquad Tech)',
      year: 'July, 2023 - Jan, 2024',
      address: 'Malad, Mumbai',
      skills: [
        'Angular, HTML, CSS, JavaScript, TypeScript, React, Git, Bootstrap, Responsive Design, Figma, UI/UX Principles',
      ],
      contact: [
        'Learned fundamentals of frontend development and Angular',
        'Converted Figma designs into responsive web pages',
        'Assisted in bug fixing and UI enhancements',
        'Gained hands-on experience with real-world projects'
      ]
    }



  ]
  constructor() { }

  ngOnInit() {
  }

}
