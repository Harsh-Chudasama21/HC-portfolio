import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-our-services',
  templateUrl: './our-services.component.html',
})
export class OurServicesComponent implements OnInit{

  titleSectionProp: any = {
    title: 'OUR SERVICES',
    subTitle: 'Streamline your workflow.',
  };

  constructor() {

  }
  ngOnInit(): void {

  }

}
