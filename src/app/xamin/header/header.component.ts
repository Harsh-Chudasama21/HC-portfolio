import { Component, Input, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Modal } from 'bootstrap';


declare var $: any;

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {

  @Input() logoId: boolean;
  @Input() logoImg: string;
  @Input() navItemList: any[];
  @Input() contactInfo: any;
  @Input() headeClass: string;

  resumeUrl: string = 'assets/pdf/Harsh_Chudasama-Web_Developer.pdf';

  resumeSafeUrl!: SafeResourceUrl;

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit() {
    this.resumeSafeUrl =
      this.sanitizer.bypassSecurityTrustResourceUrl(this.resumeUrl);
  }

  openResumeModal(event: Event) {
    event.preventDefault();

    const modalEl = document.getElementById('resumeModal');
    if (!modalEl) return;

    const modal = new Modal(modalEl, {
      backdrop: true,
      focus: true
    });

    modal.show();
  }
}