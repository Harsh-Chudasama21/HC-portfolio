import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-our-partner',
  templateUrl: './our-partner.component.html'
})
export class OurPartnerComponent implements OnInit {

  titleSectionProp: any = {
    class: 'text-center',
    title: 'PARTNERS',
    subTitle: 'They are working as Partner',
    description: 'Distracted by the readable content of a page when looking at its layout.It is a long established.'
  };

  @Input() List1: any[];
  @Input() List2: any[];

  constructor() { }

  ngOnInit() {
  }

}
