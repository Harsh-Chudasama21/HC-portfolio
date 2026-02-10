import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-loader-logo',
  templateUrl: './loader-logo.component.html',
  styleUrls: ['./loader-logo.component.scss']
})
export class LoaderLogoComponent implements OnInit {

  constructor(private router: Router) {
    router.events.subscribe((val) => {
      // see also
      if (val instanceof NavigationEnd) {
        // @ts-ignore
        window.$('#loading').show()
      }
    });
  }

  ngOnInit() {
  }

}
