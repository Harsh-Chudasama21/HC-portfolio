import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-ourclient',
  templateUrl: './ourclient.component.html'
})
export class OurClientComponent implements OnInit {

  @Input() List: any[];
  
  constructor() { }

  ngOnInit() {
  }

}
