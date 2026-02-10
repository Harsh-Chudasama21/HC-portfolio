import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-benefits',
  templateUrl: './benefits.component.html',
  styleUrls: ['./benefits.component.css']
})
export class BenefitsComponent implements OnInit {

  titleSectionProp: any = {
    class: 'text-center',
    title: 'VOLUNTEERING & COMMUNITY ENGAGEMENT',
   subTitle: 'Giving Back to Society Through Meaningful Action',
  };

  List: any[] = [
    {
      title: 'Bhumi NGO',
      desc: `Host | Volunteer | Team Lead (Aug 2022 – Present)
Actively involved in social and environmental initiatives including bird feeder and flowerpot projects.
Organized and hosted blood donation camps, contributing to community well-being and sustainability.`,
      image: './assets/images/cariature/bird-feeder.png',
      bg_img: './assets/images/fancybox/bg-7-2.png',
    },
    
    {
      title: 'Team Everest',
      desc: `Volunteer | Event Host (Sep 2025 – Present)
      Collaborated on inclusive activities for society members and the visually impaired.
      Hosted events including Blind Ludo, Braille card activities, chart learning, New Year card making, and Diya Painting.`,
      image: './assets/images/cariature/diya-painting.png',
      bg_img: './assets/images/fancybox/bg-7-2.png',
    },
    {
      title: 'Unnati Balgram NGO',
      desc: `Host | Volunteer | Team Lead (Oct 2024 – Present)
Organized and hosted events such as Bala Painting, Diya Painting, and Beach Cleanups.
Mentored underprivileged students, supporting their academic and personal development.`,
      image: './assets/images/cariature/beach-cleanup.png',
      bg_img: './assets/images/fancybox/bg-7-2.png',
    },
    {
      title: 'Computer Society of India (CSI)',
      desc: `Community Volunteer (Mar 2022 – 2024)
Active member of CSI focused on advancing technical knowledge.
Delivered career-oriented guidance and supported engineering students in skill development.`,
      image: './assets/images/cariature/Csi.png',
      bg_img: './assets/images/fancybox/bg-7-2.png',
    },
  ];

  constructor() { }

  ngOnInit() { }

}
