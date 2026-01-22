import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import {  Router } from '@angular/router';
// import { HttpParams } from "@angular/common/http"
import { HttpClient, HttpParams } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { HeadderApiService } from './header-api.service';




@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {

  activityForm = new UntypedFormGroup({
    
    'selectedRecherche': new UntypedFormControl('', Validators.required),

  });

// id: any|string;


 identifiantEdit:  any;
 nom: string | undefined;
 prenom : string | undefined;


 statutBackendData: any[] =[];



  editRechercheSelected: any ;
  


constructor(private service: HeadderApiService ,private router: Router ) { }

  // ngOnInit()
  // permet d'initialiser le programme

  ngOnInit(): void {    

    this.identifiantEdit = localStorage.getItem('identifiantEdit');

    // let parametres = new HttpParams();
      // parametres = parametres.append('monPremierParametre', maPremiereValeur);
      // parametres = parametres.append('monDeuxièmeParametre', maDeuxièmeValeur);

      // location.reload();

      this.service.getStatut(this.identifiantEdit).subscribe((res: any) => {
      this.statutBackendData = res.data;

      console.log ('res.data[0].statut: ', (res.data[0].statut));      

      // console.log ('statutBackendData[0].statut: ', (this.statutBackendData[0].statut));
        
      // this.utilisateursForm.controls['selectedMotPasse'].setValue(res.data[0].motDePasse);

    })
      
  }  // ngOnInit()


  onRecherche() {

  // onRecherche(id: any): void {

    // localStorage.setItem('curID', id);   

    
 this.identifiantEdit = localStorage.getItem('identifiantEdit');

//  getNomPrenom    

        this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
            
                        this.nom = (res.data[0].nom);          
                        this.prenom = (res.data[0].prenom);                                    
                        const now = new Date();
                        const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
                        });    
                        console.log ("Recherche du mot-clé Référentiel PARTENAIRES: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                        // remplissageJournalLog

                        this.service.remplissageJournalLog("Recherche du mot-clé Référentiel PARTENAIRES: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res); 

                        })  // remplissageJournalLog
                        
        })    //  getNomPrenom  




    

    localStorage.setItem('rechercheSelected', this.activityForm.controls['selectedRecherche'].value);   



    // this.editID = parseInt(localStorage.getItem('curID')!, 10);

    this.editRechercheSelected = localStorage.getItem('rechercheSelected');


    
        // remplissageHistoriquePage 

        this.service.remplissageHistoriquePage("Recherche du mot-clé Référentiel PARTENAIRES").subscribe
        ((res: any) => {
            // console.log ('resRemplissageHistoriquePage: ' , res);                        
        })  //remplissageHistoriquePage    



    // console.log ('editID_header: ', this.editRechercheSelected);

    this.router.navigate(['/recherche']);

 } // onRecherche()

  




  
}

