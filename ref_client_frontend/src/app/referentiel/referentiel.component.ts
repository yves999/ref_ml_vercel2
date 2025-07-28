import { Component, OnInit } from '@angular/core';
import {  Router } from '@angular/router';

@Component({
  selector: 'app-referentiel',
  templateUrl: './referentiel.component.html',
  styleUrls: ['./referentiel.component.scss']
})
export class ReferentielComponent implements OnInit {
  // editPositionArbo: number | null | undefined;

  editPositionArbo: any;

  location: any;

 

  constructor(private router: Router) {
    
    // window.location.reload()

   }


  ngOnInit(): void {

    // this.editPositionArbo = parseInt(localStorage.getItem('positionArbo')!,10); 
    

     console.log ('editPositionArb_referentiel: ', parseInt(localStorage.getItem('positionArbo')!,10));
     
    // this.router.navigate(['/referentiel']);

    // this.ngOnInit();

    


    // referentiel.location.reload;


    // location.reload();

    // this.router.navigateByUrl("/reload");

    // this.editPositionArbo = parseInt(localStorage.getItem('positionArbo')!,10); 
    
    this.editPositionArbo = parseInt(localStorage.getItem('positionArbo')!,10); 


    // this.editPositionArbo = localStorage.getItem('positionArbo'); 

    console.log ('editPositionArb2: ', this.editPositionArbo);

  }


  
  

}



