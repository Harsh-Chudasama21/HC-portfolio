import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-our-partner',
  templateUrl: './our-partner.component.html',
  styleUrls: ['./our-partner.component.css']
})
export class OurPartnerComponent implements OnInit {

  titleSectionProp: any = {
  class: 'text-center',
  title: 'TOOLS & TECHNOLOGIES',
  subTitle: 'My Development Ecosystem',
};


  List : any[] = [
    { img: 'Bootstrap.png'  },
    { img: 'angular.png'  },
    { img: 'css.png'  },
    { img: 'javascript.png'  },
    { img: 'html.png'  },
    { img: 'nodejs.png'  },
    { img: 'react.png'  },
    { img: 'nextjs.png'  },  
    { img: 'tailwind.png'  },
    { img: 'expressjs.png'  },
    { img: 'mongodb.png'  },
    { img: 'mysql.png'  },
  ];

  constructor() { }

  ngOnInit() {
  }

}
