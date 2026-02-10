import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-our-team',
  templateUrl: './our-team.component.html'
})
export class OurTeamComponent implements OnInit{
   titleSectionProp: any = {
    class: 'text-center',
    title: 'TEAM',
    subTitle: 'Management Team',
  };

  Lists: any[] = [
    {
      img: './assets/images/team/2.jpg',
      name:  'Anna Mull',
      position: 'COO ',
    },
    {
      img: './assets/images/team/4.jpg',
      name:  'Petey Cruiser',
      position: 'Project Manager',
    },
    {
      img: './assets/images/team/3.jpg',
      name:  'Greta Life',
      position: 'Greta Life',
    },
    // {
    //   img: './assets/images/team/1.jpg',
    //   name:  'Marcash Dane',
    //   position: 'Project Manager',
    // },
    // {
    //   img: './assets/images/team/5.jpg',
    //   name:  'Handry White',
    //   position: 'Project Manager',
    // },

  ];
  constructor() { }

  ngOnInit() {
  }
}
