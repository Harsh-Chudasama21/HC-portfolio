import { Component, OnInit } from '@angular/core';
import { PluginsService } from "../../xamin/plugins.service";
import { topMenuBarItems } from '../../../constants/menu';

@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
})
export class IndexComponent implements OnInit {

  List : any[] = [
    {
      img:  '1.png',
    },
    {
      img:  '2.png',
    },
    {
      img:  '3.png',
    },
    {
      img:  '4.png',
    },
    {
      img:  '1.png',
    },
    {
      img:  '2.png',
    }
  ];

  logoImage = './assets/images/logo.png';
  contactInfo: any = {
    contactNumber: '+91 7678024298',
    email: 'harshchudasama7678@gmail.com',
    address: '1234 North Avenue Luke Lane, South Bend, IN 360001'
  };

    footerProp: any = {
    class: 'iq-over-dark-90',
    logoImg: './assets/images/logo.png',
    email: 'harshchudasama7678@gmail.com',
    description: 'Specializing in microservices architecting resilient, modular, production-grade systems with emphasis on maintainability, robust engineering practices & adherence to software engineering best practices.',
  };
  constructor(private plugins: PluginsService) { }

  public navItems: any = topMenuBarItems;


  ngOnInit() {
    // Init all plugins...
    const current = this;
    current.plugins.revolutionSlider();
    // tslint:disable-next-line:only-arrow-functions
    setTimeout(function() {
      current.plugins.index();
    }, 200);
  }

}
