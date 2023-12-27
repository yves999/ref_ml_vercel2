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

  identifiantEdit:  any;


  pdfSrc: string | undefined;

  // statutBackendData: any;


 
 statutBackendData: any[] =[];


 editNbFichesCommNonTraitee :any;

  constructor(private service: MenuApiService,private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {

          this.identifiantEdit = localStorage.getItem('identifiantEdit');
          console.log ('identifiantEdit: ', this.identifiantEdit);

          this.editNbFichesCommNonTraitee = localStorage.getItem('nbFichesCommNonTraitee'); 
          console.log (' editNbFichesCommNonTraitee: ',  this.editNbFichesCommNonTraitee);

          this.service.getStatut(this.identifiantEdit).subscribe((res: any) => {
              this.statutBackendData = res.data;
  
              console.log ('res.data[0].statut: ', (res.data[0].statut));
  
              console.log ('statutBackendData[0].statut: ', (this.statutBackendData[0].statut));


            // this.statutBackendData = res.data[0].statut;

            // console.log ('res.data[0].statut: ', (res.data[0].statut));

            // console.log ('statutBackendData: ', (this.statutBackendData));
              
            // this.utilisateursForm.controls['selectedMotPasse'].setValue(res.data[0].motDePasse);

          })

          this.route.url.subscribe(url => {
               this.pdfSrc = '/assets/Manuel_Ref_Client_Web'  + '.pdf';
          });
          
   }
   

   onDeclarer() {
        alert( " Bouton 'Déclarer un contrat de service' Inactif ");
        // return;
   }

  
   onGerer() {
    alert( " Bouton 'Gérer le référentiel des activités' Inactif  ");
   }


   onCommentaire() {
    alert( " Bouton 'Gérer les commentaires' Inactif  ");
   }





}
