import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-onglets',
  templateUrl: './onglets.component.html',
  styleUrls: ['./onglets.component.scss']
})
export class OngletsComponent implements OnInit {
  editPositionOng: string | null | undefined;
  edit: any;


  constructor() { }

  ngOnInit(): void {

    this.editPositionOng = localStorage.getItem('positionOng'); 

    console.log ('editPositionOng_onglets: ', this.editPositionOng);

    
    switch(this.editPositionOng) { 
      case "Partenaire": { 
        this.edit = 0;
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



 }




}
