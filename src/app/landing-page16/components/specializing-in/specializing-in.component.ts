import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-specializing-in',
  templateUrl: './specializing-in.component.html'
})
export class SpecializingInComponent implements OnInit{

  List: any[] = [
    {
      title: 'Data Analytics Community',
      desc: 'Many variations of passages fact that a reader will be distracted content of a page when looking at its layout.',
      btn: 'Readmore'

    },
    {
      title: 'Reporting & Visualization',
      desc: 'Contrary to popular established fact that a reader will be distracted by the readable content of a page when looking.',
      btn: 'Readmore'

    },
    {
      title: 'Technical Assistance',
      desc: 'Many variations of passages fact that a reader will be distracted content of a page when looking at its layout.',
      btn: 'Readmore'

    }
  ];
  constructor() {

  }
  ngOnInit(): void {
      
  }

}
