import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-section-four-services',
  templateUrl: './section-four-services.component.html'
})
export class SectionFourServicesComponent implements OnInit {


  titleSectionProp: any = {
    class: 'text-center',
    title: 'our Services',
    subTitle: 'Explore My Development Services'
  };

  navList: any[] = [
    {
      id: 'tab-designed-templates',
      title: 'Designed Templates',
      img: '03.png',
      link: '/services',
      active: true,
      subtitle: 'Professionally crafted UI templates for modern applications',
      desc: 'High-quality, reusable design templates built with usability, responsiveness, and brand consistency in mind, helping teams accelerate development without compromising aesthetics.',
      chkList1: ['Modern UI/UX Patterns', 'Responsive & Mobile-First Design'],
      chkList2: ['Customizable Components', 'Bootstrap Design System'],
      chkList3: ['Tailwind Css Integration', 'Performance Optimized Layouts']
    },
    {
      id: 'tab-frontend-web-app',
      title: 'Frontend Web App',
      img: '02.png',
      link: '/services',
      subtitle: 'Interactive, scalable, and performance-driven user interfaces',
      subtitle2: 'Built with modern frontend frameworks',
      desc: 'Frontend web applications engineered for speed, accessibility, and seamless user experiences using industry-standard frameworks and best practices.',
      chkList: [
        'Modern JavaScript Frameworks',
        'Component-Based Architecture',
        'Optimized Performance & SEO',
        'Accessible & Responsive UI',
        'Dynamic Data rendering',
        'Api Integration & Binding'
      ],
    },
    {
      id: 'tab-fullstack-web-app',
      title: 'Full Stack Web App',
      img: '01.png',
      link: '/services',
      subtitle: 'End-to-end web solutions from frontend to backend',
      desc: 'Robust full stack applications combining scalable backend systems with intuitive frontend interfaces, ensuring security, performance, and maintainability.',
      chkList1: ['REST & API-Driven Architecture', 'Scalable Backend Systems'],
      chkList2: ['Secure Authentication & Authorization', 'Database Optimization'],
      chkList3: ['Cloud-Ready Deployment', 'Production-Grade Architecture']
    },
    {
      id: 'tab-gen-ai',
      title: 'Gen AI',
      img: '04.png',
      link: '/services',
      subtitle: 'Intelligent AI-powered solutions for modern businesses',
      subtitle2: 'Leveraging generative models and automation',
      desc: 'AI-driven applications built using generative models to automate workflows, enhance decision-making, and deliver intelligent user experiences.',
      chkList: [
        'AI-Powered Automation',
        'Generative Models Integration',
        'Data-Driven Insights',
        'Scalable AI Solutions'
      ],
    }
  ];


  constructor() { }

  ngOnInit() {
  }

}
