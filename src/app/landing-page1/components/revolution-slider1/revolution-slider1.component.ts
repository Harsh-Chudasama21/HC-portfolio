import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-revolution-slider1',
  templateUrl: './revolution-slider1.component.html',
  styleUrls: ['./revolution-slider1.component.css']
})
export class RevolutionSlider1Component implements OnInit {
  imgSrc = './assets/revslider/assets';

   private sliderInitialized = false;

  constructor() { }

  ngOnInit() {
  }

}
