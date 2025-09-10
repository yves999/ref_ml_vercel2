import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { DeclarerContratsApiService } from './declarer-contrats-api.service';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'




interface FamilleBackendData {
  IDIndicateur : number;
  famille:string;
}

interface IndicateurBackendData {
  alertes: any;
  principaleAction: any;
  contactsPrivilegies: any;
  Compteur: number;
  famille: any;
  familleArchive: any;
  interetASuivreLeClient: any;
  presentationDuClient: any;
  contraintesDuClient: any;
  IDIndicateur : number;
  id : number;
  societe:string;
  nomPieceJointe: any;
  typeMimePieceJointe: any;
  pieceJointe: any;


}

interface ActivityBackendData {
  Compteur: number;
  id : number;
  nom:string;
}

interface FamilleBackendData {
  IDIndicateur : number;
  famille:string;
}

interface ResultAllFamille{
  data: FamilleBackendData[];
  message: string;
}


interface ResultAllIndicateur{
  data: IndicateurBackendData[];
  message: string;
}



@Component({
  selector: 'app-declarer-contrats',
  templateUrl: './declarer-contrats.component.html',
  styleUrls: ['./declarer-contrats.component.scss']
})


export class DeclarerContratsComponent implements OnInit {



  indicateurBackendData: IndicateurBackendData[] =[];

  indicateurBackendData2: any[] =[];

  familleBackendData: FamilleBackendData[] =[];

  t_z : string = "";
  successmsg: string = "";
  errormsg: string = "";

  Chaine_T: string = "";
  Chaine_U: string = "";
  Chaine_T2: string = " ";

  T: string = "";
  T2: string = " ";

  I: number = 0;
  J: number = 0;

  rechercheBackendData: any[] =[];

  indicateurForm = new UntypedFormGroup({
    'indicateurSelect': new UntypedFormControl('', Validators.required),
    'familleSelect': new UntypedFormControl('', Validators.required),
    'selectedIndicateur': new UntypedFormControl('', Validators.required),
    'selectedFamille': new UntypedFormControl('', Validators.required),
    'selectedPresentationPartenaire': new UntypedFormControl('', Validators.required),
    'selectedPresentationContrat': new UntypedFormControl('', Validators.required),
    'selectedContraintes': new UntypedFormControl('', Validators.required),
    'selectedContacts': new UntypedFormControl('', Validators.required),
    'selectedPrincipale': new UntypedFormControl('', Validators.required),
    'selectedAlertes': new UntypedFormControl('', Validators.required),
    'selectednomPieceJointe': new UntypedFormControl('', Validators.required),
    'typeMimePieceJointe': new UntypedFormControl('', Validators.required),
    'pieceJointe': new UntypedFormControl('', Validators.required),
    'selectedFiche': new UntypedFormControl('', Validators.required),
    'selectedId': new UntypedFormControl('', Validators.required),
    
  });
  
  selectedPresentationPartenaire_T: any;
  res: any;
  readDataContact: any;




  constructor(private service: DeclarerContratsApiService  ) {}



  ngOnInit(): void {


          console.log ('resRemplissageHistoriquePage: ');   

          // let page = "Gestion des contrats de service";
          // remplissageHistoriquePage 
                          
          // this.service.remplissageHistoriquePage(page).subscribe

          
          this.service.remplissageHistoriquePage("Gestion des contrats de service").subscribe
          ((res: any) => {
              console.log ('resRemplissageHistoriquePage2: ' + res);                        
          })  //remplissageHistoriquePage  


        let familleCible = this.indicateurForm.controls['familleSelect'].value
         console.log ('familleCible: ', familleCible )



        

        console.log ('familleCible2: ', familleCible )

        // this.service.getSociete(familleCible).subscribe((res: ResultAllIndicateur) => {
        //   this.indicateurBackendData = res.data;
        // })

        familleCible = "A";

        this.Apostrophe(familleCible)

         console.log ('familleCible3: ', this.Chaine_T)

        this.service.getSociete(this.Chaine_T).subscribe((res: ResultAllIndicateur) => {
          this.indicateurBackendData = res.data;

          console.log ('this.indicateurBackendData: ', this.indicateurBackendData )

        })


        this.service.getAllDataIndicateurFamille().subscribe((res: ResultAllFamille) => {
          this.familleBackendData = res.data;

           console.log ('this.familleBackendData: ', this.familleBackendData )
        })

        // console.log ('familleCible: ', familleCible )

        // console.log ('this.indicateurBackendData: ', this.indicateurBackendData )
  }

  getSelectedFamille(event:any):void{



    let familleCible = this.indicateurForm.controls['familleSelect'].value;

    

    this.Apostrophe(this.indicateurForm.controls['familleSelect'].value);
    // this.indicateurForm.controls['familleSelect'].setValue(this.Chaine_T);


    let familleCible_2 = this.indicateurForm.controls['familleSelect'].value

    this.indicateurForm.controls['familleSelect'].setValue(familleCible);

    //  console.log ('familleCible: ', familleCible )

   
    this.Apostrophe(familleCible_2)

    console.log ('familleCible_2: ', this.Chaine_T)


    //  this.onAnnuler();
    
    // this.service.getSociete(familleCible_2).subscribe((res: ResultAllIndicateur) => {
    //   this.indicateurBackendData = res.data;
    // })


    this.service.getSociete(this.Chaine_T).subscribe((res: ResultAllIndicateur) => {
      this.indicateurBackendData = res.data;

      console.log ('this.indicateurBackendData: ', this.indicateurBackendData)

    })

    this.indicateurForm.controls['familleSelect'].setValue(familleCible);

 


  }

  getSelectedIndicateur(event:any) {
  
     this.indicateurForm.controls['selectedFamille'].setValue(this.indicateurForm.controls['familleSelect'].value);

     this.indicateurForm.controls['selectedIndicateur'].setValue(event.target.value);

    // // this.getSelectedFamille(event);

   

    // this.indicateurForm.controls['indicateurSelect'].setValue(event.target.value);

    // // console.log ('familleSelect: ', this.indicateurForm.controls['familleSelect'].value );


    // // console.log ('selectedFamille: ', this.indicateurForm.controls['selectedFamille'].value)

    // // console.log ('selectedIndicateur: ', this.indicateurForm.controls['selectedIndicateur'].value)



    this.Apostrophe(this.indicateurForm.controls['selectedIndicateur'].value);
    // this.indicateurForm.controls['selectedIndicateur'].setValue(this.Chaine_T);

     console.log (' Chaine_T_ getSelectedIndicateur: ', this.Chaine_T);

    let indicateurCible = this.Chaine_T;

    

    // this.indicateurForm.controls['indicateurSelect'].setValue(indicateurCible.value);

    // //  this.indicateurForm.controls['selectedIndicateur'].setValue(event.target.value);

    // // this.indicateurForm.controls['indicateurSelect'].setValue(indicateurCible);

    // console.log (' indicateurCible: ', indicateurCible);



    // this.service.getPresentationDuClient(indicateurCible).subscribe((res: ResultAllIndicateur) => {
    //       // this.indicateurBackendData = res.data;
    //       // console.log ('res.data: ', this.indicateurBackendData[0]);
    //       // this.indicateurForm.controls['selectedPresentationPartenaire'].setValue(res.data[0].presentationDuClient);
    // })


    this.service.getPresentationDuClient(indicateurCible).subscribe((res: any) => {
      // this.indicateurBackendData = res.data;
      // console.log ('res.data: ', res.data);
      // console.log ('this.indicateurBackendData[0]: ', this.indicateurBackendData[0]);

      this.indicateurForm.controls['selectedPresentationPartenaire'].setValue(res.data[0].presentationDuClient);
    })


    this.service.getInteretASuivreLeClient(indicateurCible).subscribe((res: ResultAllIndicateur) => {
      // this.indicateurBackendData = res.data;
      // console.log ('res.data: ', this.indicateurBackendData[0]);
      this.indicateurForm.controls['selectedPresentationContrat'].setValue(res.data[0].interetASuivreLeClient);
    });


    
    this.service.getContraintes(indicateurCible).subscribe((res: ResultAllIndicateur) => {
      // this.indicateurBackendData = res.data;
      //  console.log ('res.data_getContraintes: ', this.indicateurBackendData[0]);
      this.indicateurForm.controls['selectedContraintes'].setValue(res.data[0].contraintesDuClient);
    })

    this.service.getContacts(indicateurCible).subscribe((res: ResultAllIndicateur) => {
      // this.indicateurBackendData = res.data;
      //  console.log ('res.data_getContraintes: ', this.indicateurBackendData[0]);
      this.indicateurForm.controls['selectedContacts'].setValue(res.data[0].contactsPrivilegies);
    })

    this.service.getPrincipale(indicateurCible).subscribe((res: ResultAllIndicateur) => {
      // this.indicateurBackendData = res.data;
      //  console.log ('res.data_getContraintes: ', this.indicateurBackendData[0]);
      this.indicateurForm.controls['selectedPrincipale'].setValue(res.data[0].principaleAction);
    })
    
    this.service.getAlertes(indicateurCible).subscribe((res: ResultAllIndicateur) => {
      // this.indicateurBackendData = res.data;
      //  console.log ('res.data_getContraintes: ', this.indicateurBackendData[0]);
      this.indicateurForm.controls['selectedAlertes'].setValue(res.data[0].alertes);
    }) 



    this.service.getId(indicateurCible).subscribe((res: ResultAllIndicateur) => {
      // this.indicateurBackendData = res.data;
      //  console.log ('res.data_getContraintes: ', this.indicateurBackendData[0]);
      this.indicateurForm.controls['selectedId'].setValue(res.data[0].id);
    })

    // this.indicateurForm.controls['indicateurSelect'].setValue(indicateurCible2);

  }

  // onRecherche() {}

  onRecherche() {

    let indicateurCible_2 = this.indicateurForm.controls['selectedFiche'].value;

    this.Apostrophe(this.indicateurForm.controls['selectedFiche'].value);

    let indicateurCible = this.Chaine_T;

    console.log ('indicateurCible:  ', indicateurCible );

    this.service.compteurSociete(indicateurCible).subscribe((res: ResultAllIndicateur) => {
        this.indicateurBackendData = res.data;

        console.log ('indicateurCible2: ', indicateurCible);

        if (res.data[0].Compteur === 1 ) {

               console.log ('indicateurCible2: ', indicateurCible);

              this.service.getFamille(indicateurCible).subscribe((res: ResultAllIndicateur) => {
                this.indicateurBackendData = res.data;
                // console.log ('Famille: ', res.data[0].famille);
                this.indicateurForm.controls['selectedFamille'].setValue(res.data[0].famille);
              })

              this.indicateurForm.controls['selectedIndicateur'].setValue(indicateurCible_2);

              this.service.getPresentationClient(indicateurCible).subscribe((res: ResultAllIndicateur) => {
                this.indicateurBackendData = res.data;
                // console.log ('res.data: ', this.indicateurBackendData[0]);
                this.indicateurForm.controls['selectedPresentationPartenaire'].setValue(res.data[0].presentationDuClient);
              })

              this.service.getInteretSuivreLeClient(indicateurCible).subscribe((res: ResultAllIndicateur) => {
                this.indicateurBackendData = res.data;
                //  console.log ('res.data_getInteret_a_suivre_le_client: ', this.indicateurBackendData[0]);
                this.indicateurForm.controls['selectedPresentationContrat'].setValue(res.data[0].interetASuivreLeClient);
              })

              this.service.getContraintes(indicateurCible).subscribe((res: ResultAllIndicateur) => {
                this.indicateurBackendData = res.data;
                //  console.log ('res.data_getContraintes: ', this.indicateurBackendData[0]);
                this.indicateurForm.controls['selectedContraintes'].setValue(res.data[0].contraintesDuClient);
              })
          
              this.service.getContacts(indicateurCible).subscribe((res: ResultAllIndicateur) => {
                this.indicateurBackendData = res.data;
                //  console.log ('res.data_getContraintes: ', this.indicateurBackendData[0]);
                this.indicateurForm.controls['selectedContacts'].setValue(res.data[0].contactsPrivilegies);
              })
          
              this.service.getPrincipale(indicateurCible).subscribe((res: ResultAllIndicateur) => {
                this.indicateurBackendData = res.data;
                //  console.log ('res.data_getContraintes: ', this.indicateurBackendData[0]);
                this.indicateurForm.controls['selectedPrincipale'].setValue(res.data[0].principaleAction);
              })
              
              this.service.getAlertes(indicateurCible).subscribe((res: ResultAllIndicateur) => {
                this.indicateurBackendData = res.data;
                //  console.log ('res.data_getContraintes: ', this.indicateurBackendData[0]);
                this.indicateurForm.controls['selectedAlertes'].setValue(res.data[0].alertes);
              })


              this.service.getNomPieceJointe(indicateurCible).subscribe((res: ResultAllIndicateur) => {
                this.indicateurBackendData = res.data;
                //  console.log ('res.data_getContraintes: ', this.indicateurBackendData[0]);
                this.indicateurForm.controls['selectedNomPieceJointe'].setValue(res.data[0].nomPieceJointe);
              })


              this.service.getTypeMimePieceJointe(indicateurCible).subscribe((res: ResultAllIndicateur) => {
                this.indicateurBackendData = res.data;
                //  console.log ('res.data_getContraintes: ', this.indicateurBackendData[0]);
                this.indicateurForm.controls['selectedTypeMimePieceJointe'].setValue(res.data[0].typeMimePieceJointe);
              })

              this.service.getPieceJointe(indicateurCible).subscribe((res: ResultAllIndicateur) => {
                this.indicateurBackendData = res.data;
                //  console.log ('res.data_getContraintes: ', this.indicateurBackendData[0]);
                this.indicateurForm.controls['selectedPieceJointe'].setValue(res.data[0].pieceJointe);
              })




              this.service.getId(indicateurCible).subscribe((res: ResultAllIndicateur) => {
                this.indicateurBackendData = res.data;
                //  console.log ('res.data_getContraintes: ', this.indicateurBackendData[0]);
                this.indicateurForm.controls['selectedId'].setValue(res.data[0].id);
              })


        }
        else {
                  this.errormsg = "Aucune fiche 'Partenaire/Contrat' ne correspond";
                  this.onAnnuler();
        }
    });

  }  // onRecherche


  onDuplicate() {

    if ((this.indicateurForm.controls['selectedFamille'].value ===  null) || (this.indicateurForm.controls['selectedFamille'].value ===  '') ) {
      alert( " Partenaire  manquant");
      return;
    }

    if ((this.indicateurForm.controls['selectedIndicateur'].value ===  null) || (this.indicateurForm.controls['selectedIndicateur'].value ===  '') ) {
      alert( " Intitulé du contrat de service manquant");
      return;
    }

    if (this.indicateurForm.controls['selectedFamille'].value.includes(",")) {
      alert("Présence de la virgule interdite dans la rubrique 'Partenaire' ");
      return;
    }

    if (this.indicateurForm.controls['selectedIndicateur'].value.includes(",")) {
      alert("Présence de la virgule interdite dans la rubrique 'Intitulé du contrat de service ' ");
      return;
    }


    if (this.indicateurForm.controls['selectedFamille'].value.includes("/")) {
      alert("Présence du slash interdit dans la rubrique 'Partenaire' ");
      return;
    }

    if (this.indicateurForm.controls['selectedIndicateur'].value.includes("/")) {
      alert("Présence du slash interdit dans la rubrique 'Intitulé du contrat de service ' ");
      return;
    }


    let indicateurCible_2 = this.indicateurForm.controls['selectedIndicateur'].value;

    this.Apostrophe(this.indicateurForm.controls['selectedIndicateur'].value);

    let indicateurCible = this.Chaine_T;

    console.log ("indicateurCible_onDuplicate :" + indicateurCible);

    this.Apostrophe(this.indicateurForm.controls['selectedFamille'].value);
    this.indicateurForm.controls['selectedFamille'].setValue(this.Chaine_T);

    this.Apostrophe(this.indicateurForm.controls['selectedIndicateur'].value);
    this.indicateurForm.controls['selectedIndicateur'].setValue(this.Chaine_T);

    
    this.VerifNul(this.indicateurForm.controls['selectedPresentationPartenaire'].value);
    this.indicateurForm.controls['selectedPresentationPartenaire'].setValue(this.Chaine_U);
    this.Apostrophe(this.indicateurForm.controls['selectedPresentationPartenaire'].value);
    this.indicateurForm.controls['selectedPresentationPartenaire'].setValue(this.Chaine_T);

    this.VerifNul(this.indicateurForm.controls['selectedPresentationContrat'].value);
    this.indicateurForm.controls['selectedPresentationContrat'].setValue(this.Chaine_U);
    this.Apostrophe(this.indicateurForm.controls['selectedPresentationContrat'].value);
    this.indicateurForm.controls['selectedPresentationContrat'].setValue(this.Chaine_T);


    this.VerifNul(this.indicateurForm.controls['selectedContraintes'].value);
    this.indicateurForm.controls['selectedContraintes'].setValue(this.Chaine_U);
    this.Apostrophe(this.indicateurForm.controls['selectedContraintes'].value);
    this.indicateurForm.controls['selectedContraintes'].setValue(this.Chaine_T);

    this.VerifNul(this.indicateurForm.controls['selectedContacts'].value);
    this.indicateurForm.controls['selectedContacts'].setValue(this.Chaine_U);
    this.Apostrophe(this.indicateurForm.controls['selectedContacts'].value);
    this.indicateurForm.controls['selectedContacts'].setValue(this.Chaine_T);

    this.VerifNul(this.indicateurForm.controls['selectedPrincipale'].value);
    this.indicateurForm.controls['selectedPrincipale'].setValue(this.Chaine_U);
    this.Apostrophe(this.indicateurForm.controls['selectedPrincipale'].value);
    this.indicateurForm.controls['selectedPrincipale'].setValue(this.Chaine_T);

    this.VerifNul(this.indicateurForm.controls['selectedAlertes'].value);
    this.indicateurForm.controls['selectedAlertes'].setValue(this.Chaine_U);
    this.Apostrophe(this.indicateurForm.controls['selectedAlertes'].value);
    this.indicateurForm.controls['selectedAlertes'].setValue(this.Chaine_T);


    //  this.service.compteurIndicateurCreate(this.indicateurForm.controls['selectedIndicateur'].value + "_dup").subscribe((res: ResultAllIndicateur) => {
    this.service.compteurIndicateurCreate(indicateurCible + "_dup").subscribe((res: ResultAllIndicateur) => {
        this.indicateurBackendData = res.data;
        if (res.data[0].Compteur === 0 ) {
              this.service.duplicaData_Indicateur(this.indicateurForm.value).subscribe((res: ResultAllIndicateur) => {
                    // this.successmsg = res.message;
                    //  selectedIndicateur this.successmsg = "La fiche 'Partenaire/Contrat'  " + this.indicateurForm.controls['selectedIndicateur'].value + "_dup" + " est  créée"

                    // get indicateurs Id

                    this.successmsg = "La fiche 'Partenaire/Contrat'  " + indicateurCible_2 + "_dup" + " est  créée"
                    this.onAnnuler();
              });

 

               this.service.getIndicateursId(indicateurCible).subscribe((res: any) => {

                  console.log("indicateurCible_getindicateursId: ",indicateurCible);

                  this.indicateurBackendData = res.data;

                  console.log("idCible: ",res.data[0].id);

                  let idCible =  res.data[0].id;

                  this.service.getIndicateursId(indicateurCible + "_dup" ).subscribe((res2: any) => {

                    console.log("indicateurCible_getindicateursId: ",indicateurCible);

                    this.indicateurBackendData = res2.data;
                    let idCibleDup =  res2.data[0].id;
                    console.log("idCibleDup: ",idCibleDup);


                    // create createAllDataIndicateursPj (duplicata)
                    this.service.createAllDataIndicateursPj(this.indicateurForm.value,idCible,idCibleDup).subscribe((res3: any) => {
                          this.indicateurBackendData = res3.data;
                     });


                    // create contactsPartenaires (duplicata)
                    this.service.createAllDataContactsPartenaires(this.indicateurForm.value,idCible,idCibleDup).subscribe((res3: any) => {
                           this.indicateurBackendData = res3.data;
                          //  console.log("res3.data: ",res3.data);
                    });

                    // create contactsDsiDg (duplicata)
                    this.service.createAllDataContactsDsiDg(this.indicateurForm.value,idCible,idCibleDup).subscribe((res3: any) => {
                       this.indicateurBackendData = res3.data;
                        // console.log("res3.data: ",res3.data);
                    });

                    // create suivi (duplicata)
                    this.service.createAllDataSuivi(this.indicateurForm.value,idCible,idCibleDup).subscribe((res3: any) => {
                        this.indicateurBackendData = res3.data;
                     });


                    // create contratSigneClient (duplicata)
                    this.service.createAllDataContratSigneClient(this.indicateurForm.value,idCible,idCibleDup).subscribe((res3: any) => {
                      this.indicateurBackendData = res3.data;
                    });

                    // create suiviActions (duplicata)
                    this.service.createAllDataSuiviActions(this.indicateurForm.value,idCible,idCibleDup).subscribe((res3: any) => {
                      this.indicateurBackendData = res3.data;
                      console.log("res3.data: ",res3.data);
                    });

                    // create syntheseServices (duplicata)
                    this.service.createAllDataSyntheseServices(this.indicateurForm.value,idCible,idCibleDup).subscribe((res3: any) => {
                      this.indicateurBackendData = res3.data;
                    });

                  })
               })




                 
                  // this.service.selectContactsPartenaires(idCible).subscribe((res2: any) => {
                  //        this.indicateurBackendData = res2.data;
                  //        console.log("res2.dataSelectContactsPartenaires: ",res2.data);

                  //   // let ContactsPartenairesdata = res2.data;
                  

                  
            
                  //       this.service.getIndicateursId(indicateurCible + "_dup" ).subscribe((res3: any) => {

                  //         console.log("indicateurCible_getindicateursId: ",indicateurCible);

                  //         this.indicateurBackendData = res3.data;
                  //         let idCibleDup =  res3.data[0].id;
                  //         console.log("idCibleDup: ",idCibleDup);

                  //         this.service.createAllDataContact(this.indicateurForm.value,idCible,idCibleDup).subscribe((res4: any) => {
  
                  //                this.indicateurBackendData = res4.data;
                       
                  //                console.log("res4.data: ",res4.data);
                       
                  //         });

                  //       })
                                    
                  //   })
            

              // create contactsPartenaires
              // this.service.createContactsPartenaires(this.indicateurBackendData2,this.res.data[0].id).subscribe((res: any) => {
              //   this.indicateurBackendData = res.data;
              //   console.log("res.data_createContactsPartenaires: ",res.data);
              // })

                // select contactsPartenaires

             
          



        }
        else {
              // this.errormsg = " La fiche 'Partenaire/Contrat'  " + this.indicateurForm.controls['selectedIndicateur'].value + "_dup" + " ne peut pas être créée parce qu'elle existe déjà !";
               this.errormsg = " La fiche 'Partenaire/Contrat'  " + indicateurCible_2 + "_dup" + " ne peut pas être créée parce qu'elle existe déjà !";
               this.onAnnuler();
             }
    });
  }


  onRestore() {

    if ((this.indicateurForm.controls['selectedFamille'].value ===  null) || (this.indicateurForm.controls['selectedFamille'].value ===  '') ) {
      alert( " Partenaire  manquant");
      return;
    }

    if ((this.indicateurForm.controls['selectedIndicateur'].value ===  null) || (this.indicateurForm.controls['selectedIndicateur'].value ===  '') ) {
      alert( " Intitulé du contrat de service manquant");
      return;
    }

    if (this.indicateurForm.controls['selectedFamille'].value.includes(",")) {
      alert("Présence de la virgule interdite dans la rubrique 'Partenaire' ");
      return;
    }

    if (this.indicateurForm.controls['selectedIndicateur'].value.includes(",")) {
      alert("Présence de la virgule interdite dans la rubrique 'Intitulé du contrat de service ' ");
      return;
    }

    if (this.indicateurForm.controls['selectedFamille'].value.includes("/")) {
      alert("Présence du slash interdit dans la rubrique 'Partenaire' ");
      return;
    }

    if (this.indicateurForm.controls['selectedIndicateur'].value.includes("/")) {
      alert("Présence du slash interdit dans la rubrique 'Intitulé du contrat de service ' ");
      return;
    }

    console.log (' onRestore ');

    this.Apostrophe(this.indicateurForm.controls['selectedFamille'].value);
    this.indicateurForm.controls['selectedFamille'].setValue(this.Chaine_T);

    // this.Apostrophe(this.indicateurForm.controls['selectedPresentationPartenaire'].value);
    // this.indicateurForm.controls['selectedPresentationPartenaire'].setValue(this.Chaine_T);

    // this.Apostrophe(this.indicateurForm.controls['selectedPresentationContrat'].value);
    // this.indicateurForm.controls['selectedPresentationContrat'].setValue(this.Chaine_T);

   


    this.VerifNul(this.indicateurForm.controls['selectedPresentationPartenaire'].value);
    this.indicateurForm.controls['selectedPresentationPartenaire'].setValue(this.Chaine_U);
    this.Apostrophe(this.indicateurForm.controls['selectedPresentationPartenaire'].value);
    this.indicateurForm.controls['selectedPresentationPartenaire'].setValue(this.Chaine_T);

    this.VerifNul(this.indicateurForm.controls['selectedPresentationContrat'].value);
    this.indicateurForm.controls['selectedPresentationContrat'].setValue(this.Chaine_U);
    this.Apostrophe(this.indicateurForm.controls['selectedPresentationContrat'].value);
    this.indicateurForm.controls['selectedPresentationContrat'].setValue(this.Chaine_T);

   

    this.VerifNul(this.indicateurForm.controls['selectedContraintes'].value);
    this.indicateurForm.controls['selectedContraintes'].setValue(this.Chaine_U);
    this.Apostrophe(this.indicateurForm.controls['selectedContraintes'].value);
    this.indicateurForm.controls['selectedContraintes'].setValue(this.Chaine_T);

    this.VerifNul(this.indicateurForm.controls['selectedContacts'].value);
    this.indicateurForm.controls['selectedContacts'].setValue(this.Chaine_U);
    this.Apostrophe(this.indicateurForm.controls['selectedContacts'].value);
    this.indicateurForm.controls['selectedContacts'].setValue(this.Chaine_T);

    this.VerifNul(this.indicateurForm.controls['selectedPrincipale'].value);
    this.indicateurForm.controls['selectedPrincipale'].setValue(this.Chaine_U);
    this.Apostrophe(this.indicateurForm.controls['selectedPrincipale'].value);
    this.indicateurForm.controls['selectedPrincipale'].setValue(this.Chaine_T);

    this.VerifNul(this.indicateurForm.controls['selectedAlertes'].value);
    this.indicateurForm.controls['selectedAlertes'].setValue(this.Chaine_U);
    this.Apostrophe(this.indicateurForm.controls['selectedAlertes'].value);
    this.indicateurForm.controls['selectedAlertes'].setValue(this.Chaine_T);


    this.Apostrophe(this.indicateurForm.controls['selectedIndicateur'].value);
    this.indicateurForm.controls['selectedIndicateur'].setValue(this.Chaine_T);

    if  (this.indicateurForm.controls['selectedFamille'].value != "z_Archives") {
      alert( " Le bouton sélectionné n'est pas actif parce que le 'Partenaire/Contrat' sélectionné ne se trouve pas dans le répertoire 'z_Archives'")
    }

    // getFamille_Archive(familleCible: any): Observable<any> {
    else {

         let indicateurCible = this.indicateurForm.controls['selectedIndicateur'].value;
          console.log ('indicateurCible: ', this.indicateurForm.controls['selectedIndicateur'].value);

    //  this.service.getFamille_Archive(indicateurCible).subscribe((res: ResultAllIndicateur) => {
          this.service.getFamille_Archive(this.Chaine_T).subscribe((res: ResultAllIndicateur) => {
          this.indicateurBackendData = res.data;
          console.log ('Famille_Archive: ', res.data[0].familleArchive);

          this.indicateurForm.controls['selectedFamille'].setValue(res.data[0].familleArchive);
           this.Apostrophe(this.indicateurForm.controls['selectedFamille'].value);
           this.indicateurForm.controls['selectedFamille'].setValue(this.Chaine_T);


          let newData: any = this.indicateurForm.value;
          let familleArchive = res.data[0].familleArchive;
          console.log ('familleArchive: ', familleArchive);
          this.Apostrophe(familleArchive);

          this.service.updateData_Famille_Archive(newData,this.Chaine_T).subscribe((res: ResultAllIndicateur) => {
          // this.service.updateData_Famille_Archive(newData,familleArchive).subscribe((res: ResultAllIndicateur) => {
          // this.service.updateData_Famille_Archive(this.indicateurForm,this.Chaine_T).subscribe((res: ResultAllIndicateur) => {
                this.successmsg = res.message;
                this.onAnnuler();
          })
      });
    }
  }


  onDelete() {

    let indicateurToDelete: string = this.indicateurForm.value.selectedIndicateur;
    let indicateurCible_2 = this.indicateurForm.controls['selectedIndicateur'].value;

    this.Apostrophe(this.indicateurForm.controls['selectedIndicateur'].value);
    let indicateurCible = this.Chaine_T;

    if ((this.indicateurForm.controls['selectedFamille'].value ===  null) || (this.indicateurForm.controls['selectedFamille'].value ===  '') ) {
      alert( " Partenaire  manquant");
      return;
    }

    if ((this.indicateurForm.controls['selectedIndicateur'].value ===  null) || (this.indicateurForm.controls['selectedIndicateur'].value ===  '') ) {
      alert( " Intitulé du contrat de service manquant");
      return;
    }

    if (this.indicateurForm.controls['selectedFamille'].value.includes(",")) {
      alert("Présence de la virgule interdite dans la rubrique 'Partenaire' ");
      return;
    }

    if (this.indicateurForm.controls['selectedIndicateur'].value.includes(",")) {
      alert("Présence de la virgule interdite dans la rubrique 'Intitulé du contrat de service ' ");
      return;
    }

    if (this.indicateurForm.controls['selectedFamille'].value.includes("/")) {
      alert("Présence du slash interdit dans la rubrique 'Partenaire' ");
      return;
    }

    if (this.indicateurForm.controls['selectedIndicateur'].value.includes("/")) {
      alert("Présence du slash interdit dans la rubrique 'Intitulé du contrat de service ' ");
      return;
    }


    this.Apostrophe(this.indicateurForm.controls['selectedFamille'].value);
    this.indicateurForm.controls['selectedFamille'].setValue(this.Chaine_T);

    this.Apostrophe(this.indicateurForm.controls['selectedIndicateur'].value);
    this.indicateurForm.controls['selectedIndicateur'].setValue(this.Chaine_T);

    this.VerifNul(this.indicateurForm.controls['selectedPresentationPartenaire'].value);
    this.indicateurForm.controls['selectedPresentationPartenaire'].setValue(this.Chaine_U);
    this.Apostrophe(this.indicateurForm.controls['selectedPresentationPartenaire'].value);
    this.indicateurForm.controls['selectedPresentationPartenaire'].setValue(this.Chaine_T);

    this.VerifNul(this.indicateurForm.controls['selectedPresentationContrat'].value);
    this.indicateurForm.controls['selectedPresentationContrat'].setValue(this.Chaine_U);
    this.Apostrophe(this.indicateurForm.controls['selectedPresentationContrat'].value);
    this.indicateurForm.controls['selectedPresentationContrat'].setValue(this.Chaine_T);

    this.Apostrophe(indicateurToDelete);


    console.log ("this.indicateurForm.controls['selectedFamille'].value : ", this.indicateurForm.controls['selectedFamille'].value ) ;

    console.log ("this.indicateurForm.controls['familleSelect'].value : ", this.indicateurForm.controls['familleSelect'].value ) ;


  
    // if ( (this.indicateurForm.controls['familleSelect'].value != 'z_Archives') || (this.indicateurForm.controls['selectedFamille'].value != 'z_Archives' )) {

    //     if (confirm("Confirmez-vous la suppression de la fiche 'Partenaire/Contrat' " + indicateurCible_2 + " " + "?")) {
    //         this.service.deleteData_Indicateur_2(this.indicateurForm.value,indicateurCible).subscribe((res: ResultAllIndicateur) => {
    //         this.successmsg = "'Partenaire/Contrat' supprimé, le 'Partenaire/Contrat' '" + indicateurCible_2 + "' a été inséré dans le répertoire 'z_Archives'"
    //         this.onAnnuler();
    //       });
    //       alert( " 'Partenaire/Contrat' supprimé, le 'Partenaire/Contrat' '" + indicateurCible_2 + "' a été inséré dans le répertoire 'z_Archives'")
    //     }
    // }
    // else {

    //   if (confirm("Confirmez-vous la suppression de la fiche 'Partenaire/Contrat' " + indicateurCible_2 + " " + "?")) {
          
    //         if (confirm("Attention, la fiche 'Partenaire/Contrat' " + indicateurCible_2 + " " + "va être supprimée définitivement. Désirez-vous poursuivre l'opération ? ")) {
    //             this.service.getIndicateursId(indicateurCible).subscribe((res: any) => {

    //                 this.indicateurBackendData = res.data;

    //                 console.log("idCible: ",res.data[0].id);

    //                 let idCible =  res.data[0].id;

    //                   this.service.deleteData_Indicateur(idCible).subscribe((res: any) => {
    //                     this.service.deleteData_IndicateurContactsPartenaires(idCible).subscribe((res: any) => {})
    //                     this.service.deleteData_IndicateurContactsDsiDg(idCible).subscribe((res: any) => {})
    //                     this.service.deleteData_IndicateurSuivi(idCible).subscribe((res: any) => {})
    //                     this.service.deleteData_IndicateurContratSigneClient(idCible).subscribe((res: any) => {})
    //                     this.service.deleteData_IndicateurSuiviActions(idCible).subscribe((res: any) => {})
    //                     this.service.deleteData_IndicateurSyntheseServices(idCible).subscribe((res: any) => {})
    //                     this.successmsg = "La fiche 'Partenaire/Contrat'  " + indicateurCible_2 + " est  supprimée."
    //                     this.onAnnuler();
    //                   });
    //             })
    //         }
    //   }


    //   // if (confirm("Confirmez-vous la suppression de la fiche 'Partenaire/Contrat' " + indicateurCible_2 + " " + "?")) {
    //   //    if (confirm("Attention, la fiche 'Partenaire/Contrat' " + indicateurCible_2 + " " + "va être supprimée définitivement. Désirez-vous poursuivre l'opération ? ")) {
    //   //         this.service.deleteData_Indicateur(indicateurCible).subscribe((res: ResultAllIndicateur) => {
    //   //         this.successmsg = "La fiche 'Partenaire/Contrat'  " + indicateurCible_2 + " est  supprimée"
    //   //         this.onAnnuler();
    //   //       });
    //   //     }
    //   // }


    // }


        if ( (this.indicateurForm.controls['familleSelect'].value === 'z_Archives') || (this.indicateurForm.controls['selectedFamille'].value === 'z_Archives' )) {

          if (confirm("Confirmez-vous la suppression de la fiche 'Partenaire/Contrat' " + indicateurCible_2 + " " + "?")) {
          
            if (confirm("Attention, la fiche 'Partenaire/Contrat' " + indicateurCible_2 + " " + "va être supprimée définitivement. Désirez-vous poursuivre l'opération ? ")) {
                this.service.getIndicateursId(indicateurCible).subscribe((res: any) => {

                    this.indicateurBackendData = res.data;

                    console.log("idCible: ",res.data[0].id);

                    let idCible =  res.data[0].id;

                      // this.service.deleteIndicateur(idCible).subscribe((res: any) => {  
                      //   this.service.deleteIndicateursPj(idCible).subscribe((res: any) => {})                      
                      //   this.service.deleteData_IndicateurContactsPartenaires(idCible).subscribe((res: any) => {})
                      //   this.service.deleteData_IndicateurContactsDsiDg(idCible).subscribe((res: any) => {})
                      //   this.service.deleteData_IndicateurSuivi(idCible).subscribe((res: any) => {})
                      //   this.service.deleteData_IndicateurContratSigneClient(idCible).subscribe((res: any) => {})
                      //   this.service.deleteData_IndicateurSuiviActions(idCible).subscribe((res: any) => {})
                      //   this.service.deleteData_IndicateurSyntheseServices(idCible).subscribe((res: any) => {})
                      //   this.successmsg = "La fiche 'Partenaire/Contrat'  " + indicateurCible_2 + " est  supprimée."
                      //   this.onAnnuler();
                      // });
                      // this.service.deleteIndicateur(idCible).subscribe((res: any) => {});


                      this.service.deleteIndicateur(idCible).subscribe((res: any) => {});
                      this.service.deleteIndicateursPj(idCible).subscribe((res: any) => {});                      
                      this.service.deleteData_IndicateurContactsPartenaires(idCible).subscribe((res: any) => {});
                      this.service.deleteData_IndicateurContactsDsiDg(idCible).subscribe((res: any) => {});
                      this.service.deleteData_IndicateurSuivi(idCible).subscribe((res: any) => {});
                      this.service.deleteData_IndicateurContratSigneClient(idCible).subscribe((res: any) => {});
                      this.service.deleteData_IndicateurSuiviActions(idCible).subscribe((res: any) => {});
                      this.service.deleteData_IndicateurSyntheseServices(idCible).subscribe((res: any) => {});

                      this.successmsg = "La fiche 'Partenaire/Contrat'  " + indicateurCible_2 + " est  supprimée."

                      this.onAnnuler();                  
                  
                      
                })
            }
          }
    }
    else {

        if (confirm("Confirmez-vous la suppression de la fiche 'Partenaire/Contrat' " + indicateurCible_2 + " " + "?")) {
            this.service.deleteData_Indicateur_2(this.indicateurForm.value,indicateurCible).subscribe((res: ResultAllIndicateur) => {
            this.successmsg = "'Partenaire/Contrat' supprimé, le 'Partenaire/Contrat' '" + indicateurCible_2 + "' a été inséré dans le répertoire 'z_Archives'"
            this.onAnnuler();
          });
          alert( " 'Partenaire/Contrat' supprimé, le 'Partenaire/Contrat' '" + indicateurCible_2 + "' a été inséré dans le répertoire 'z_Archives'")
        }

    }





  }

  onUpdate() {

    let oldSociete: string = this.indicateurForm.value.indicateurSelect;
    let newData: any = this.indicateurForm.value;
    let indicateurCible_2 = this.indicateurForm.controls['selectedIndicateur'].value;

    if ((this.indicateurForm.controls['selectedFamille'].value ===  null) || (this.indicateurForm.controls['selectedFamille'].value ===  '') ) {
      alert( " Partenaire  manquant");
      return;
    }

    if ((this.indicateurForm.controls['selectedIndicateur'].value ===  null) || (this.indicateurForm.controls['selectedIndicateur'].value ===  '') ) {
      alert( " Intitulé du contrat de service manquant");
      return;
    }

    if (this.indicateurForm.controls['selectedFamille'].value.includes(",")) {
      alert("Présence de la virgule interdite dans la rubrique 'Partenaire' ");
      return;
    }

    if (this.indicateurForm.controls['selectedIndicateur'].value.includes(",")) {
      alert("Présence de la virgule interdite dans la rubrique 'Intitulé du contrat de service ' ");
      return;
    }

    // if (this.indicateurForm.controls['selectedFamille'].value.includes("/")) {
    //   alert("Présence du slash interdite dans la rubrique 'Partenaire' ");
    //   return;
    // }

    // if (this.indicateurForm.controls['selectedIndicateur'].value.includes("/")) {
    //   alert("Présence du slash interdite dans la rubrique 'Intitulé du contrat de service ' ");
    //   return;
    // }


    this.Apostrophe(this.indicateurForm.controls['selectedFamille'].value);
    this.indicateurForm.controls['selectedFamille'].setValue(this.Chaine_T);

    this.Apostrophe(this.indicateurForm.controls['selectedIndicateur'].value);
    this.indicateurForm.controls['selectedIndicateur'].setValue(this.Chaine_T);

    this.VerifNul(this.indicateurForm.controls['selectedPresentationPartenaire'].value);
    this.indicateurForm.controls['selectedPresentationPartenaire'].setValue(this.Chaine_U);
    this.Apostrophe(this.indicateurForm.controls['selectedPresentationPartenaire'].value);
    this.indicateurForm.controls['selectedPresentationPartenaire'].setValue(this.Chaine_T);

    this.VerifNul(this.indicateurForm.controls['selectedPresentationContrat'].value);
    this.indicateurForm.controls['selectedPresentationContrat'].setValue(this.Chaine_U);
    this.Apostrophe(this.indicateurForm.controls['selectedPresentationContrat'].value);
    this.indicateurForm.controls['selectedPresentationContrat'].setValue(this.Chaine_T);

    this.Apostrophe(this.indicateurForm.controls['selectedFiche'].value);

    let f =  this.Chaine_T;

    this.Apostrophe(oldSociete);

    // this.indicateurForm.value.indicateurSelect

    console.log ("this.indicateurForm.value.indicateurSelect: ", this.indicateurForm.value.indicateurSelect)


    let e =  this.indicateurForm.value.indicateurSelect;

   



    
        if  (this.indicateurForm.value.indicateurSelect != this.indicateurForm.controls['selectedIndicateur'].value)
        {
              if  (e.length != 0)
              {

                    this.service.compteurIndicateurCreate(this.indicateurForm.controls['selectedIndicateur'].value).subscribe((res: ResultAllIndicateur) => {
                        this.indicateurBackendData = res.data;

                          if (res.data[0].Compteur === 0 ) {
                                this.service.updateDataIndicateur(this.indicateurForm.value,this.Chaine_T).subscribe((res: ResultAllIndicateur) => {
                                  this.successmsg = "La fiche 'Partenaire/Contrat'  " + indicateurCible_2 + " est  modifiée"
                                    this.onAnnuler();
                                });
                          }
                          else {
                              this.errormsg = " La fiche 'Partenaire/Contrat'   " + indicateurCible_2 + "  ne peut pas être enregistrée parce qu'elle existe déjà !";
                              this.onAnnuler();
                          }

                    });
              }
              else
              {
                // console.log("A");

                  // this.service.compteurIndicateurCreate(this.indicateurForm.controls['selectedIndicateur'].value).subscribe((res: ResultAllIndicateur) => {
                  //   this.indicateurBackendData = res.data;

                  //     if (res.data[0].Compteur === 0 ) {
                  //           this.service.updateDataIndicateur(this.indicateurForm.value,f).subscribe((res: ResultAllIndicateur) => {
                  //               this.successmsg = "La fiche 'Partenaire/Contrat'  " + indicateurCible_2 + " est  modifiée"
                  //               this.onAnnuler();
                  //           });
                  //     }
                  //     else {
                  //         this.errormsg = " La fiche 'Partenaire/Contrat'   " + indicateurCible_2 + "  ne peut pas être enregistrée parce qu'elle existe déjà !";
                  //         this.onAnnuler();
                  //     }

                  // });


                  this.service.updateDataIndicateur(this.indicateurForm.value,f).subscribe((res: ResultAllIndicateur) => {
                    this.successmsg = "La fiche 'Partenaire/Contrat'  " + indicateurCible_2 + " est  modifiée"
                    this.onAnnuler();
                  });

                }





              // {
              //         this.service.updateDataIndicateur(this.indicateurForm.value,this.indicateurForm.controls['selectedIndicateur'].value).subscribe((res: ResultAllIndicateur) => {
              //                   this.successmsg = "La fiche 'Partenaire/Contrat'  " + indicateurCible_2 + " est  modifiée"
              //                   this.onAnnuler();
              //         })
              // }



        }
        else
        {
                this.service.updateDataIndicateur(this.indicateurForm.value,this.Chaine_T).subscribe((res: ResultAllIndicateur) => {
                        this.successmsg = "La fiche 'Partenaire/Contrat'  " + indicateurCible_2 + " est  modifiée"
                        this.onAnnuler();
                });
        }

 }


  onCreate() {

    if ((this.indicateurForm.controls['selectedFamille'].value ===  null) || (this.indicateurForm.controls['selectedFamille'].value ===  '') ) {
      alert( " Partenaire  manquant");
      return;
    }

    if ((this.indicateurForm.controls['selectedIndicateur'].value ===  null) || (this.indicateurForm.controls['selectedIndicateur'].value ===  '') ) {
      alert( " Intitulé du contrat de service manquant");
      return;
    }

    if (this.indicateurForm.controls['selectedFamille'].value.includes(",")) {
      alert("Présence de la virgule interdite dans la rubrique 'Partenaire' ");
      return;
    }

    if (this.indicateurForm.controls['selectedIndicateur'].value.includes(",")) {
      alert("Présence de la virgule interdite dans la rubrique 'Intitulé du contrat de service ' ");
      return;
    }

    if (this.indicateurForm.controls['selectedFamille'].value.includes("/")) {
      alert("Présence du slash interdite dans la rubrique 'Partenaire' ");
      return;
    }

    if (this.indicateurForm.controls['selectedIndicateur'].value.includes("/")) {
      alert("Présence du slash interdite dans la rubrique 'Intitulé du contrat de service ' ");
      return;
    }

    let Chaine_selectedIndicateur = this.indicateurForm.controls['selectedIndicateur'].value;


    this.Apostrophe(this.indicateurForm.controls['selectedFamille'].value);
    this.indicateurForm.controls['selectedFamille'].setValue(this.Chaine_T);

    this.Apostrophe(this.indicateurForm.controls['selectedIndicateur'].value);
    this.indicateurForm.controls['selectedIndicateur'].setValue(this.Chaine_T)

    // VerifNul(Chaine_U: any)

    this.VerifNul(this.indicateurForm.controls['selectedPresentationPartenaire'].value);
    this.indicateurForm.controls['selectedPresentationPartenaire'].setValue(this.Chaine_U);
    this.Apostrophe(this.indicateurForm.controls['selectedPresentationPartenaire'].value);
    this.indicateurForm.controls['selectedPresentationPartenaire'].setValue(this.Chaine_T);

    this.VerifNul(this.indicateurForm.controls['selectedPresentationContrat'].value);
    this.indicateurForm.controls['selectedPresentationContrat'].setValue(this.Chaine_U);
    this.Apostrophe(this.indicateurForm.controls['selectedPresentationContrat'].value);
    this.indicateurForm.controls['selectedPresentationContrat'].setValue(this.Chaine_T);

    this.service.compteurIndicateurCreate(this.indicateurForm.controls['selectedIndicateur'].value).subscribe((res: ResultAllIndicateur) => {
      this.indicateurBackendData = res.data;
      if (res.data[0].Compteur === 0 ) {
            this.successmsg = "La fiche 'Partenaire/Contrat'  " + Chaine_selectedIndicateur + " est  créée"
            this.service.createDataIndicateur(this.indicateurForm.value).subscribe((res: ResultAllIndicateur) => {
                this.onAnnuler();
            })
            this.onAnnuler();
      }
      else {
             this.errormsg = " La fiche 'Partenaire/Contrat'  " + Chaine_selectedIndicateur + " ne peut pas être créée parce qu'elle existe déjà !";
             this.onAnnuler();
      }

    });
  }


  onAnnuler():void {
    this.indicateurForm.reset();
    this.indicateurForm.controls['familleSelect'].setValue("");
    this.indicateurForm.controls['indicateurSelect'].setValue("");
    this.indicateurForm.controls['selectedFiche'].setValue("");
    this.service.getAllDataIndicateurFamille().subscribe((res: ResultAllFamille) => {
      this.familleBackendData = res.data;
    });
    this.service.getAllDataIndicateurFamille().subscribe((res: ResultAllIndicateur) => {
      this.indicateurBackendData = res.data;
    });
  }


  
 onExcel():void {


  this.service.getRecherche().subscribe((res: any) => {
          this.rechercheBackendData = res.data;
          console.log ('res.data: ', res.data);           

          // Création du workbook Excel

          const workbook = new Excel.Workbook();

          //  const worksheet = workbook.addWorksheet(sheetName);

          const usagers  = workbook.addWorksheet('Usagers');
          const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
          const EXCEL_EXTENSION = '.xlsx';

          let excelFileName: string = "FichierPartenaires";

          usagers.getColumn("A").width = 60;
          usagers.getColumn("B").width = 60;
          usagers.getColumn("C").width = 100;
          usagers.getColumn("D").width = 100;
          usagers.getColumn("E").width = 100;
          usagers.getColumn("F").width = 100;
          usagers.getColumn("G").width = 100;
          usagers.getColumn("H").width = 100;


          usagers.getCell('A1').value = "Nom du partenaire";
          usagers.getCell('B1').value = "Contrat de service";
          usagers.getCell('C1').value = "Présentation du partenaire";
          usagers.getCell('D1').value = "Présentation du contrat de service";
          usagers.getCell('E1').value = "Contraintes";
          usagers.getCell('F1').value = "Contacts privilégiés";
          usagers.getCell('G1').value = "Principale Action";
          usagers.getCell('H1').value = "Notification";
     
        
          usagers.getCell('A1').font = {bold:true};
          usagers.getCell('B1').font = {bold:true};
          usagers.getCell('C1').font = {bold:true};
          usagers.getCell('D1').font = {bold:true};
          usagers.getCell('E1').font = {bold:true};
          usagers.getCell('F1').font = {bold:true};
          usagers.getCell('G1').font = {bold:true};  
          usagers.getCell('H1').font = {bold:true};  


          usagers.getCell('A1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
          usagers.getCell('B1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
          usagers.getCell('C1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
          usagers.getCell('D1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
          usagers.getCell('E1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
          usagers.getCell('F1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
          usagers.getCell('G1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
          usagers.getCell('H1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};

           let ligne = 2;

            console.log ('this.rechercheBackendDataEXCEL2: ', this.rechercheBackendData);

     
            // this.rechercheBackendData.forEach(function (rechercheBackendData) {          
  
             this.rechercheBackendData.forEach(function (rechercheBackendData) {      
                            
                   console.log ('rechercheBackendDataEXCEL3: ', rechercheBackendData);
      
                  usagers.getCell(ligne,1).value = rechercheBackendData.famille;
                  usagers.getCell(ligne,2).value = rechercheBackendData.societe;
                  usagers.getCell(ligne,3).value = rechercheBackendData.presentationDuClient;
                  usagers.getCell(ligne,4).value = rechercheBackendData.interetASuivreLeClient;
                  usagers.getCell(ligne,5).value = rechercheBackendData.contraintesDuClient;
                  usagers.getCell(ligne,6).value = rechercheBackendData.contactsPrivilegies; 
                  usagers.getCell(ligne,7).value = rechercheBackendData.principaleAction;
                  usagers.getCell(ligne,8).value = rechercheBackendData.alertes; 
                   
                                  
                  usagers.getCell(ligne,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,3).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,4).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,5).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,6).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,7).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,8).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};                    

                  ligne ++;
      
              });

                /*Save Excel File*/

              workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
                    const blob = new Blob([data], { type: EXCEL_TYPE });
                    saveAs(blob, excelFileName + EXCEL_EXTENSION);               
             });

        })


  }  // onExcel



// Place dans une chaine de caractères deux guillemets à la place d'une

  Apostrophe(Chaine_T: any) {   
    

    this.Chaine_T2 = " ";
    this.I = 0;
    this.J = 0;

    this.J = Chaine_T.length;



    while (this.I < (this.J + 1)) {
        if (Chaine_T.substr(this.I, 1) ===  "'") {
              this.Chaine_T2 = this.Chaine_T2 + "'" + "'"
        }
        else {
              this.Chaine_T2 = this.Chaine_T2 + Chaine_T.substr(this.I, 1)
        }
        this.I++
    }


    this.Chaine_T = this.Chaine_T2.trim()


  //  console.log (' Chaine_T: ', this.Chaine_T);

  //   console.log (' J: ',  this.J);

}


// Vérifie si une chaine de caractères est vide

 VerifNul(Chaine_U: any) {

    //   console.log (' Chaine_U: ', Chaine_U);

    // if (Chaine_U.length === 0) {

    if (Chaine_U === null) {

      this.Chaine_U = " ";

    }
    else {

      this.Chaine_U = Chaine_U;

    }

    // console.log (' this.Chaine_U: ', this.Chaine_U);

 }

 
}
























// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-declarer-contrats',
//   templateUrl: './declarer-contrats.component.html',
//   styleUrls: ['./declarer-contrats.component.scss']
// })
// export class DeclarerContratsComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }





 // this.service.getAllDataContact(idCible).subscribe((res4: any) => {
                          //   console.log("res4AllDataContact: ",res4.data);
                          //   this.readDataContact = res4.data;
                          // }); 


                          // for (let i = 0; i < res2.data.length; i++ ) {
                          //   console.log( res2.data[i]);
                          //   console.log( res2.data[i].nom);
       
                          //    this.service.createAllDataContact(this.indicateurForm.value,idCibleDup,res2.data[i].nom).subscribe((res4: any) => {
                 

                          //     // this.service.createAllDataContact(this.indicateurForm.value,idCibleDup).subscribe((res4: any) => {
                 

                          //     this.indicateurBackendData = res4.data;
                       
                          //     console.log("res4.data: ",res4.data);
                       
                          //    });

                          // }
