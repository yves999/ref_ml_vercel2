import { Component, OnInit } from '@angular/core';
<<<<<<< HEAD
import { MenuApiService } from './menu-api.service';
=======
>>>>>>> backup

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent implements OnInit {

<<<<<<< HEAD
  num = 1

  identifiantEdit:  any;

  // statutBackendData: any;


  statutBackendData: any[] =[];


 


  constructor(private service: MenuApiService) {}

  ngOnInit(): void {

          this.identifiantEdit = localStorage.getItem('identifiantEdit');
          console.log ('identifiantEdit: ', this.identifiantEdit);

          this.service.getStatut(this.identifiantEdit).subscribe((res: any) => {
              this.statutBackendData = res.data;
  
              console.log ('res.data[0].statut: ', (res.data[0].statut));
  
              console.log ('statutBackendData[0].statut: ', (this.statutBackendData[0].statut));



            // this.statutBackendData = res.data[0].statut;

            // console.log ('res.data[0].statut: ', (res.data[0].statut));

            // console.log ('statutBackendData: ', (this.statutBackendData));
              
            // this.utilisateursForm.controls['selectedMotPasse'].setValue(res.data[0].motDePasse);

          })
  
   }
   

   onDeclarer() {
        alert( " Bouton 'Déclarer un contrat de service' Inactif ");
        // return;
   }

  
   onGerer() {
    alert( " Bouton 'Gérer le référentiel des activités' Inactif  ");
   }

=======
  constructor() { }

  ngOnInit(): void {
  }
>>>>>>> backup

}
