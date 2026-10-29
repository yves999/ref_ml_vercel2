import { Component, OnInit } from '@angular/core';

import { ActivatedRoute } from '@angular/router';
import {  Router } from '@angular/router';
import { OngletsApiService } from './onglets-api.service';
import { MatButton } from '@angular/material/button';



@Component({
  selector: 'app-onglets',
  templateUrl: './onglets.component.html',
  styleUrls: ['./onglets.component.scss']
})
export class OngletsComponent implements OnInit {
  editPositionOng: string | null | undefined;
  edit: any;


  constructor(private service: OngletsApiService , private router: Router) { }

  ngOnInit(): void {   

      // this.editPositionOng = localStorage.getItem('positionOng'); // arborescence.ts

          this.editPositionOng = localStorage.getItem('positionOng'); 

          this.editPositionOng = this.editPositionOng?.trim();

          console.log ('editPositionOng_onglets2: ', this.editPositionOng);



          

        //    let btn = document.querySelector('MatButton');

        //    this.btn.addEventListener('oncchange',start);

          // location.reload()

          // this.router.navigate(['/referentiel']).then(() => { window.location.reload(); });
                  
          switch(this.editPositionOng) { 
              case "Partenaire": { 


// /mat-tab-group

                    

                    // let btn = document.querySelector('button');

                    // let interval;

                    // let secondes = 10;


                    // btn.addEventListener('click',start);


                  // console.log ("resRemplissageHistoriquePage_Onglet Partenaire"); 

                  // // remplissageHistoriquePage 
                  
                  // this.service.remplissageHistoriquePage("Onglet Partenaire").subscribe
                  // ((res0: any) => {
                  //     console.log ('resRemplissageHistoriquePage: ' + res0);                        
                  // })  //remplissageHistoriquePage          

                  this.edit = 0;
                //  location.reload()
                  break; 
              } 
              case "Contacts Partenaires": { 

                console.log ("resRemplissageHistoriquePage_Onglet Contacts partenaires"); 

                // remplissageHistoriquePage 

                this.service.remplissageHistoriquePage("Onglet Contacts partenaires").subscribe
                ((res: any) => {
                    console.log ('resRemplissageHistoriquePage: ' + res);                        
                })  //remplissageHistoriquePage    


                this.edit = 1;

                console.log ('this.edit: ' + this.edit); 

                if  (this.edit = 1) {

                    this.service.remplissageHistoriquePage("Onglet Contacts partenaires").subscribe
                    ((res: any) => {
                        console.log ('resRemplissageHistoriquePage: ' + res);                        
                    })  

                }


                break; 
              } 
            case "Contacts DGA-Tech/DG": { 

                
                console.log ("resRemplissageHistoriquePage_Onglet Contacts DGA-Tech/DG"); 

                // remplissageHistoriquePage 

                this.service.remplissageHistoriquePage("Onglet Contacts DGA-Tech/DG").subscribe
                ((res2: any) => {
                    console.log ('resRemplissageHistoriquePage: ' + res2);                        
                })  //remplissageHistoriquePage    


                this.edit = 2;

                console.log ('this.edit: ' + this.edit); 



                if  (this.edit = 2) {

                    this.service.remplissageHistoriquePage("Onglet Contacts DGA-Tech/DG").subscribe
                    ((res: any) => {
                        console.log ('resRemplissageHistoriquePage: ' + res);                        
                    })  

                }

                break; 
            } 

        
            // case "Suivi des contacts": { 
            //     this.edit = 3;
            //     break; 
            // } 

            case "Suivi de la relation partenariale": { 

        
              console.log ("resRemplissageHistoriquePage_Onglet Suivi de la relation partenariale"); 

              // remplissageHistoriquePage 

              this.service.remplissageHistoriquePage("Onglet Suivi de la relation partenariale").subscribe
              ((res3: any) => {
                  console.log ('resRemplissageHistoriquePage: ' + res3);                        
              })  //remplissageHistoriquePage    

              this.edit = 3;

              console.log ('this.edit: ' + this.edit); 

              if  (this.edit = 3) {

                this.service.remplissageHistoriquePage("Onglet Suivi de la relation partenariale").subscribe
                ((res: any) => {
                    console.log ('resRemplissageHistoriquePage: ' + res);                        
                })  

             }

              break; 
            } 


            case "Contrats signés": { 

                
                console.log ("resRemplissageHistoriquePage_Onglet Contrats signés"); 

                // remplissageHistoriquePage 

                this.service.remplissageHistoriquePage("Onglet Contrats signés").subscribe
                ((res4: any) => {
                    console.log ('resRemplissageHistoriquePage: ' + res4);                        
                })  //remplissageHistoriquePage   

                this.edit = 4;

                console.log ('this.edit: ' + this.edit); 

                if  (this.edit = 4) {

                    this.service.remplissageHistoriquePage("Onglet Contrats signés").subscribe
                    ((res: any) => {
                        console.log ('resRemplissageHistoriquePage: ' + res);                        
                    })  
    
                }

                break; 
            } 
            case "Suivi des actions": { 

                  console.log ("resRemplissageHistoriquePage_Onglet Suivi des actions"); 

                  // remplissageHistoriquePage 

                  this.service.remplissageHistoriquePage("Onglet Suivi des actions").subscribe
                  ((res5: any) => {
                      console.log ('resRemplissageHistoriquePage: ' + res5);                        
                  })  //
                

                this.edit = 5;

                console.log ('this.edit: ' + this.edit); 


                if  (this.edit = 5) {

                    this.service.remplissageHistoriquePage("Onglet Suivi des actions").subscribe
                    ((res: any) => {
                        console.log ('resRemplissageHistoriquePage: ' + res);                        
                    })  
    
                }

                break; 
            } 
            case "Synthèse des services": { 

                console.log ("resRemplissageHistoriquePage_Onglet Synthèse des services"); 

                // remplissageHistoriquePage 

                this.service.remplissageHistoriquePage("Onglet Synthèse des services").subscribe
                ((res6: any) => {
                    console.log ('resRemplissageHistoriquePage: ' + res6);                        
                })  //


                this.edit = 6;

                console.log ('this.edit: ' + this.edit); 

                if  (this.edit = 6) {

                    this.service.remplissageHistoriquePage("Onglet Synthèse des services").subscribe
                    ((res: any) => {
                        console.log ('resRemplissageHistoriquePage: ' + res);                        
                    })  
    
                }

                break; 
            } 
            default: { 
                console.log ('Aucun onglet ne correspond ');
                break; 
            } 
        } // switch


//  location.reload()

//  this.editPositionOng = 'Partenaire';
//  this.edit = 1;

 } // ngOnInit

 


}
