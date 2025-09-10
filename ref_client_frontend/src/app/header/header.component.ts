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


  editRechercheSelected: any ;
  


constructor(private service: HeadderApiService ,private router: Router ) { }

  ngOnInit(): void {

    


    // let parametres = new HttpParams();
      // parametres = parametres.append('monPremierParametre', maPremiereValeur);
      // parametres = parametres.append('monDeuxièmeParametre', maDeuxièmeValeur);

      // location.reload();
  }


  onRecherche() {

  // onRecherche(id: any): void {

    // localStorage.setItem('curID', id);   

    

    localStorage.setItem('rechercheSelected', this.activityForm.controls['selectedRecherche'].value);   



    // this.editID = parseInt(localStorage.getItem('curID')!, 10);

    this.editRechercheSelected = localStorage.getItem('rechercheSelected');


    
        // remplissageHistoriquePage 

        this.service.remplissageHistoriquePage("Recherche du mot-clé dens les pages des onglets").subscribe
        ((res: any) => {
            console.log ('resRemplissageHistoriquePage: ' + res);                        
        })  //remplissageHistoriquePage    



    // console.log ('editID_header: ', this.editRechercheSelected);

    this.router.navigate(['/recherche']);

 } // onRecherche()

  




  
}

