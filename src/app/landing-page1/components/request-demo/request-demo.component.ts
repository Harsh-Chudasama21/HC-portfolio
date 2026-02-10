import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-request-demo',
  templateUrl: './request-demo.component.html',
  styleUrls: ['./request-demo.component.css']
})
export class RequestDemoComponent {

   demoTitle = 'Request a Demo';
  demoSubText = 'Let’s explore how I can elevate your technical development.';

  isOpen = false;   
  toggleCountryDropdown() {
    this.isOpen = !this.isOpen;
  }

}
