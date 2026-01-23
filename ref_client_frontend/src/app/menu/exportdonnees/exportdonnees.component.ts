import { Component, OnInit } from '@angular/core';
import { ExportdonneesApiService } from './exportdonnees-api.service';

@Component({
  selector: 'app-exportdonnees',
  templateUrl: './exportdonnees.component.html',
  styleUrls: ['./exportdonnees.component.scss']
})
export class ExportdonneesComponent implements OnInit {

  statutBackendData: any[] =[];
    
  identifiantEdit:  any;
  nom: string | undefined;
  prenom : string | undefined;

  // constructor() { }

  constructor(private service: ExportdonneesApiService) {}

// ngOnInit
// permet d'initialiser le programme

  ngOnInit(): void {
      
      this.identifiantEdit = localStorage.getItem('identifiantEdit');

      this.service.getStatut(this.identifiantEdit).subscribe((res: any) => {
            this.statutBackendData = res.data;

            // console.log ('res.data[0].statut: ', (res.data[0].statut));      

            // console.log ('statutBackendData[0].statut: ', (this.statutBackendData[0].statut));
                    
            // this.utilisateursForm.controls['selectedMotPasse'].setValue(res.data[0].motDePasse);

     })


      this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Exportation des données des Tables du site 'Ref_Client': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Exportation des données des Tables du site 'Ref_Client': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
         })    //  getNomPrenom       
    
         this.service.remplissageHistoriquePage("Exportation des données").subscribe
          ((res: any) => {
              // console.log ('resRemplissageHistoriquePage: ' + res);                        
          })  // remplissageHistoriquePage 
    
  } // ngOnInit

} // export class ExportdonneesComponent
