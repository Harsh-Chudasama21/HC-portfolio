import { Component, OnInit } from '@angular/core';
import { PluginsService } from "../../xamin/plugins.service";
import { topMenuBarItems } from '../../../constants/menu';

@Component({
  selector: 'app-index',
  templateUrl: './index.component.html'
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
  
  List1 : any[] = [
    {
      img:  '07.png',
    },
    {
      img:  '08.png',
    },
    {
      img:  '09.png',
    },
    {
      img:  '10.png',
    },
    {
      img:  '11.png',
    },
    {
      img:  '12.png',
    }
  ];
  
  List2 : any[] = [
    {
      img:  '13.png',
    },
    {
      img:  '14.png',
    },
    {
      img:  '08.png',
    },
    {
      img:  '12.png',
    }
  ];
  
  logoImage = './assets/images/logo.png';
  footerLogoImage = './assets/images/logo.png';
  contactInfo: any = {
    contactNumber: '+91 7678024298',
    email: 'harshchudasama7678@gmail.com'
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
