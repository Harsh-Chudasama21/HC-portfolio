import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-our-partner',
  templateUrl: './our-partner.component.html',
})
export class OurPartnerComponent implements OnInit {

  @Input() List: any[];

  hover : boolean = false;

  constructor() { }

  ngOnInit() {
  }
}
