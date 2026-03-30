import { Component, OnInit } from '@angular/core';
import { MenuApiService } from './menu-api.service';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent implements OnInit {

  num = 1

  identifiantEdit:  any | undefined;

  motDePasseEdit: any | undefined;

  pdfSrc: string | undefined;

  nom: string | undefined;

  prenom : string | undefined;

  // statutBackendData: any;

  id2:any;

  editPositionOng: string | null | undefined;
 
 statutBackendData: any[] =[];

 nomPrenomBackendData: any[] =[];


 editNbFichesCommNonTraitee :any;




  constructor(private service: MenuApiService,private route: ActivatedRoute, private router: Router) {

    this.motDePasseEdit = '';
  }


// ngOnInit()
// permet d'initialiser le programme

  ngOnInit(): void {

          this.identifiantEdit = localStorage.getItem('identifiantEdit');
          console.log ('identifiantEdit: ', this.identifiantEdit);

  
          // this.motDePasseEdit = '';

          this.motDePasseEdit = localStorage.getItem('motDePasseEdit');   
          console.log ('motDePasseEdit: ', this.motDePasseEdit);


          this.editNbFichesCommNonTraitee = localStorage.getItem('nbFichesCommNonTraitee'); 
          // console.log (' editNbFichesCommNonTraitee: ',  this.editNbFichesCommNonTraitee);

          this.service.getStatut(this.identifiantEdit).subscribe((res: any) => {
              this.statutBackendData = res.data;
  
              // console.log ('res.data[0].statut: ', (res.data[0].statut));
  
              // console.log ('statutBackendData[0].statut: ', (this.statutBackendData[0].statut));
          })

         // getNomPrenom

        //  this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {
        //     this.nomPrenomBackendData = res.data;

        //     console.log ('res.data[0].nom: ', (res.data[0].nom));
        //     this.nom = (res.data[0].nom);

        //     console.log ('res.data[0].prenom: ', (res.data[0].prenom));
        //     this.prenom = (res.data[0].prenom);   

        //   })


          
         this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                      
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Menu du site 'Ref_client': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Menu du site 'Ref_client: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
          })   


          this.route.url.subscribe(url => {
               this.pdfSrc = '/assets/Manuel_Ref_Client_Web'  + '.pdf';
          });


          this.id2 = 'Partenaire';

          localStorage.setItem('positionOng', this.id2);  

          // console.log ('this.id2: ', this.id2);
      
      
          this.editPositionOng = localStorage.getItem('positionOng'); 
      
          //  console.log ('editPositionOng_recherche: ', this.editPositionOng);

            // this.motDePasseEdit = "";

            // this.identifiantEdit = "";

          // localStorage.removeItem('motDePasseEdit');
          
          // this.motDePasseEdit = localStorage.getItem('motDePasseEdit');

          //  console.log ('motDePasseEdit2: ', this.motDePasseEdit);

   }
   

   onDeclarer() {       
        alert( " Bouton 'Gestion des contrats de service' Inactif ");
        // return;
   }

  
   onGerer() {
    alert( " Bouton 'Gérer le référentiel des activités' Inactif  ");
   }


   onCommentaire() {
    alert( " Bouton 'Gérer les commentaires' Inactif  ");
   }


}
