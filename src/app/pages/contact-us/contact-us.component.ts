import { Component, OnInit } from '@angular/core';
import { PluginsService } from "../../xamin/plugins.service";
import { topMenuBarItems } from '../../../constants/menu';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
})
export class ContactUsComponent implements OnInit{

  logoImage = './assets/images/logo.png';
  contactInfo: any = {
    contactNumber: '+91 7678024298',
    email: 'harshchudasama7678@gmail.com'
  };
  public navItems: any = topMenuBarItems;

   data : any = {
    title:"Contact us",
    img:"04.png"
   };
  
  List: any[] = [
    {
      landmark: 'USA Office',
      location: 'Michael I. Days 3756 Preston Street Wichita, KS 67213 Phone:857-778-1265'
    },
    {
      landmark: 'Australia Office',
      location: 'Michael I. Days 3756 Preston Street Wichita, KS 67213 Phone:857-778-1265'
    },
    {
      landmark: 'New zealand Office',
      location: 'Michael I. Days 3756 Preston Street Wichita, KS 67213 Phone:857-778-1265'
    }
  ];

  constructor(private plugins: PluginsService) {
    
  }
  ngOnInit() {
    const current = this;
    setTimeout(function() {
      current.plugins.index();
    }, 200);
  }

}
