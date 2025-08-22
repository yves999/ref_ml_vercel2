import { Component, OnInit } from '@angular/core';

import { ActivatedRoute } from '@angular/router';
import {  Router } from '@angular/router';


@Component({
  selector: 'app-onglets',
  templateUrl: './onglets.component.html',
  styleUrls: ['./onglets.component.scss']
})
export class OngletsComponent implements OnInit {
  editPositionOng: string | null | undefined;
  edit: any;


  constructor(private router: Router) { }

  ngOnInit(): void {

   

 // this.editPositionOng = localStorage.getItem('positionOng'); // arborescence.ts

    this.editPositionOng = localStorage.getItem('positionOng'); 

    console.log ('editPositionOng_onglets2: ', this.editPositionOng);

    // location.reload()

    // this.router.navigate(['/referentiel']).then(() => { window.location.reload(); });
    
    switch(this.editPositionOng) { 
      case "Partenaire": { 
         this.edit = 0;
        //  location.reload()
          break; 
      } 
      case "Contacts Partenaires": { 
        this.edit = 1;
        break; 
      } 
    case "Contacts DSI/DG": { 
        this.edit = 2;
        break; 
    } 

 
    // case "Suivi des contacts": { 
    //     this.edit = 3;
    //     break; 
    // } 

    case "Suivi de la relation partenariale": { 
      this.edit = 3;
      break; 
    } 


    case "Contrats signés": { 
        this.edit = 4;
        break; 
    } 
    case "Suivi des actions": { 
        this.edit = 5;
        break; 
    } 
    case "Synthèse des services": { 
        this.edit = 6;
        break; 
    } 
    default: { 
        console.log ('Aucun onglet ne correspond ');
        break; 
    } 
 } 


//  location.reload()

//  this.editPositionOng = 'Partenaire';
//  this.edit = 1;

 }




}
