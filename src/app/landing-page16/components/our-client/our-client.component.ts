import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-our-client',
  templateUrl: './our-client.component.html'
})
export class OurClientComponent implements OnInit {


 @Input() List: any[];

  constructor() { }

  ngOnInit() {
  }

}
