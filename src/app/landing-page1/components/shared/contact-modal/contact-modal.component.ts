import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-contact-modal',
  templateUrl: './contact-modal.component.html',
  styleUrls: ['./contact-modal.component.css']
})
export class ContactModalComponent {
 
  @Input() modalId!: string;
  @Input() title!: string;
  @Input() subText!: string;

}
