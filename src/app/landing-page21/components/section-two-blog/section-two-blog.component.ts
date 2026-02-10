import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-section-two-blog',
  templateUrl: './section-two-blog.component.html',
})
export class SectionTwoBlogComponent implements OnInit {
  titleSectionProp: any = {
    class: 'text-center',
    title: 'BLOG',
    subTitle: 'Recent Blog',
  };

  List1: any[] = [
    {
      img: './assets/images/about-us/02.png',
      name:  'HTML',
      time: 'September 26, 2019 ',
      title: 'Build Construction',
      btn: 'Read More',
      desc: '“They bring to you a host of beautifully created infographics that contain the latest digital marketing ',
    },
    {
      img: './assets/images/about-us/03.png',
      name:  'Design',
      time: 'September 26, 2019 ',
      title: 'Life Lack Meaning',
      btn: 'Read More',
      desc: 'They bring to you a host of beautifully created infographics that contain the latest digital marketing.',
    },
    {
      img: './assets/images/about-us/04.png',
      name:  'HTML',
      time: 'September 26, 2019 ',
      title: 'Construction industry',
      btn: 'Read More',
      desc: 'They bring to you a host of beautifully created infographics that contain the latest digital marketing',
    },
    {
      img: './assets/images/about-us/05.png',
      name:  'CSS',
      time: 'September 26, 2019 ',
      title: 'Content Marketing',
      btn: 'Read More',
      desc: 'They bring to you a host of beautifully created infographics that contain the latest digital marketing.',
    },
  ];

  List2: any[] = [
  {
    img: './assets/images/about-us/02.png',
    name:  'HTML',
    time: 'September 26, 2019 ',
    title: 'Build Construction',
    btn: 'Read More',
    desc: '“They bring to you a host of beautifully created infographics that contain the latest digital marketing ',
  },
  {
    img: './assets/images/about-us/03.png',
    name:  'Design',
    time: 'September 26, 2019 ',
    title: 'Life Lack Meaning',
    btn: 'Read More',
    desc: 'They bring to you a host of beautifully created infographics that contain the latest digital marketing.',
  },
  {
    img: './assets/images/about-us/04.png',
    name:  'HTML',
    time: 'September 26, 2019 ',
    title: 'Construction industry',
    btn: 'Read More',
    desc: 'They bring to you a host of beautifully created infographics that contain the latest digital marketing',
  },
  {
    img: './assets/images/about-us/05.png',
    name:  'CSS',
    time: 'September 26, 2019 ',
    title: 'Content Marketing',
    btn: 'Read More',
    desc: 'They bring to you a host of beautifully created infographics that contain the latest digital marketing.',
  },
];
constructor(){}
ngOnInit(): void {

}
}

