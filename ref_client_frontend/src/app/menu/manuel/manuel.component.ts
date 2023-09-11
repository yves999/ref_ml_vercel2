import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';




@Component({
  selector: 'app-manuel',
  templateUrl: './manuel.component.html',
  styleUrls: ['./manuel.component.scss']
})
export class ManuelComponent implements OnInit {

  pdfSrc: string ="";

  // constructor() { }

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {

    this.route.url.subscribe(url => {
      this.pdfSrc = '/assets/Manuel_Ref_Client_Web'  + '.pdf';
    });

      

  }

}
