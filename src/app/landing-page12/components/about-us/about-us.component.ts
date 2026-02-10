import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html'
})
export class AboutUsComponent implements OnInit {

  titleSectionProp1: any = {
    title: 'About US',
    subTitle: 'Compliance and customer',
    description: `Established fact that a reader will be distracted by the readable content of a page when looking at its page when looking at its layout.
    Banking and financial institutions face more challenges then ever before from disruptive Click edit button to change this text. Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,
    class: 'text-left'
  };

  checkList1: any[] = ['Advance Advisory Team', '24/7 Support Help Center'];

  checkList2: any[] = ['Professional Consulting Services', 'Customer Service & Operations'];
  constructor() { }

  ngOnInit() {
  }

}
