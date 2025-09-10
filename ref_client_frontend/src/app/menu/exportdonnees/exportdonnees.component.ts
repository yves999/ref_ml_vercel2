import { Component, OnInit } from '@angular/core';
import { ExportdonneesApiService } from './exportdonnees-api.service';

@Component({
  selector: 'app-exportdonnees',
  templateUrl: './exportdonnees.component.html',
  styleUrls: ['./exportdonnees.component.scss']
})
export class ExportdonneesComponent implements OnInit {

  // constructor() { }

  constructor(private service: ExportdonneesApiService) {}

  ngOnInit(): void {


    
    this.service.remplissageHistoriquePage("Exportation des données").subscribe
    ((res: any) => {
        console.log ('resRemplissageHistoriquePage: ' + res);                        
    })  //remplissageHistoriquePage  

    
  }

}
