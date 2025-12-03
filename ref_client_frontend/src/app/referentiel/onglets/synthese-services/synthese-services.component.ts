import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SyntheseServicesInfomation, SyntheseServicesOfTable } from '@sharedModels/syntheseServices.models';
import { map, Observable, switchMap } from 'rxjs';
import { ReferentielInternalService } from '../../referentiel-internal.service';
import { SyntheseServicesApiService } from './synthese-services-api.service';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
import * as Excel from 'exceljs';
import  { saveAs } from 'file-saver';

@Component({
  selector: 'app-synthese-services',
  templateUrl: './synthese-services.component.html',
  styleUrls: ['./synthese-services.component.scss']
})

export class SyntheseServicesComponent implements OnInit {  

//  identifiantEdit:  any;
 nom: string | undefined;
 prenom : string | undefined;

  Chaine_T: string = "";
  Chaine_T2: string = " ";
  Chaine_U: string = "";

  familleEdit:  any;
  societeEdit:  any;

  I: number = 0;
  J: number = 0;

  identifiantEdit:  any;
  statutBackendData: any[] =[];

  T_flux: string = "";
  T_descriptionFlux: string = "";
  T_typeEchange: string = "";
  T_aPreciser: string = "";
  T_aPreciser2: string = "";
  T_aPreciser3: string = "";

  editPositionOng: string | null | undefined;

  selectedSocieteId: number = Infinity;
  selectedSocieteName$: Observable<string>;
  selectedFamilleName$: Observable<string>;
  selectedSyntheseServicesId: number = Infinity;

  syntheseServicesFormAttributes: string[];
  displayedColumns: string[];
  syntheseServicesData: SyntheseServicesOfTable[];
  editingSyntheseServicesForm: UntypedFormGroup ;
  syntheseServicesService: any;
  syntheseServices: any;
  activitiesBackendData: any;
  activitiesBackendData_2: any;
  activitiesBackendData_3: any;
  activitiesBackendData_4: any;
  indicateurBackendData_4: any;
  activitiesBackendData_5: any;
  activitiesBackendData_6: any;

  rechercheBackendData: any[] =[];  

  constructor(private syntheseServicesApiService: SyntheseServicesApiService,
    private referentielInternalService: ReferentielInternalService,
    private formBuilder: UntypedFormBuilder,private router: Router) {

      this.referentielInternalService.selectedSocieteId$.subscribe(
        (selectedSocieteId: number) => this.selectedSocieteId = selectedSocieteId
      )
      this.selectedSocieteName$ = this.referentielInternalService.selectedSocieteName$;
      this.selectedFamilleName$ = this.referentielInternalService.selectedFamilleName$;

      // this.syntheseServicesFormAttributes = [
      //   "flux",
      //   "descriptionFlux",
      //   "typeEchange",
      //   "frequenceEchange",
      //   "aPreciser",
      //   "sensEchange",
      //   "communicationDISI",
      //   "nColibri",
      //   "nColibri_2",
      // ];

      this.syntheseServicesFormAttributes = [
        "flux",
        "descriptionFlux",
        "typeEchange",
        "aPreciser2",
        "frequenceEchange",
        "aPreciser",
        "sensEchange",
        "circuitIncident",
        "aPreciser3",
        "communicationDISI",
        "nColibri",
        "nColibri_2"        
      ];

      this.displayedColumns = [... this.syntheseServicesFormAttributes];
      this.displayedColumns.push("buttons");

      this.syntheseServicesData = [];  

      // this.editingSyntheseServicesForm = this.formBuilder.group({
      //   flux: "",
      //   descriptionFlux: "",
      //   typeEchange: "",
      //   frequenceEchange: "",
      //   aPreciser: "",
      //   sensEchange: "",
      //   communicationDISI: "",
      //   nColibri: "",
      //   nColibri_2: "",
      // })

      this.editingSyntheseServicesForm = this.formBuilder.group({
        flux: "",
        descriptionFlux: "",
        typeEchange: "",
        aPreciser2: "",
        frequenceEchange: "",
        aPreciser: "",
        sensEchange: "",
        circuitIncident: "",
        aPreciser3: "",
        communicationDISI: "",
        nColibri: "",
        nColibri_2: ""
      })

  }  
    
// ngOnInit()
// permet d'initialiser le programme

  ngOnInit(): void {


    

         this.identifiantEdit = localStorage.getItem('identifiantEdit');

          //  getNomPrenom  

          this.syntheseServicesApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                    this.nom = (res.data[0].nom);          
                    this.prenom = (res.data[0].prenom);                                    
                    const now = new Date();
                    const dateFr = now.toLocaleString('fr-FR', {
                      dateStyle: 'short',
                      timeStyle: 'short'
                    });                   
                    console.log ("Page principale de l'onglet 'Synthèse des services': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   
                    
                    // remplissageJournalLog

                    this.syntheseServicesApiService.remplissageJournalLog("Page principale de l'onglet 'Synthèse des services': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('remplissageJournalLog: ' , res); 
                                               
                    })  // remplissageJournalLog                      
                    
            })    //  getNomPrenom  


    
      // remplissageHistoriquePage      
  
      this.syntheseServicesApiService.remplissageHistoriquePage("Onglet Synthèse des services").subscribe
      ((res: any) => {
          // console.log ('resRemplissageHistoriquePage: ' + res);                        
      })  //remplissageHistoriquePage  

    this.identifiantEdit = localStorage.getItem('identifiantEdit');
    // console.log ('identifiantEdit: ', this.identifiantEdit);

    this.syntheseServicesApiService.getStatut(this.identifiantEdit).subscribe((res: any) => {
      this.statutBackendData = res.data;

      // console.log ('res.data[0].statut: ', (res.data[0].statut));

      // console.log ('statutBackendData[0].statut: ', (this.statutBackendData[0].statut));

    })


    this.syntheseServicesApiService.getFamille(this.selectedSocieteId).subscribe((res: any) => {
      this.activitiesBackendData = res.data;
  
      this.familleEdit = res.data[0].famille;
  
      // console.log ('res.data[0].famille: ', (res.data[0].famille));
  
      // console.log ('societeBackendData[0].famille: ', (this.activitiesBackendData[0].famille));
  
    })

    this.syntheseServicesApiService.getSociete(this.selectedSocieteId).subscribe((res: any) => {
      this.activitiesBackendData = res.data;
  
      this.societeEdit = res.data[0].societe;
  
      // console.log ('res.data[0].societe: ', (res.data[0].societe));
  
      // console.log ('societeBackendData[0].societe: ', (this.activitiesBackendData[0].societe));
  
    })
  
  
    let syntheseServicesData$ = this.referentielInternalService.selectedSocieteId$.pipe(
      switchMap((selectedSocieteId: number) =>
        this.syntheseServicesApiService.getSyntheseServicesInfomation(selectedSocieteId).pipe(
          map((syntheseServices: SyntheseServicesInfomation[]) =>
            // Add a isInDatabaseParam
            syntheseServices.map((syntheseServices: SyntheseServicesInfomation): SyntheseServicesOfTable => {
              let syntheseServicesTable = {} as SyntheseServicesOfTable;
              syntheseServicesTable = { ...syntheseServices, isInDatabase: true }
               
              //  console.log ("syntheseServices: ", syntheseServicesTable)

              return syntheseServicesTable;
             })
          )
        )
      )
    )

      syntheseServicesData$.subscribe((syntheseServicesData: SyntheseServicesOfTable[]) => {
          this.syntheseServicesData = syntheseServicesData;      

          // console.log ("syntheseServicesData$: ", syntheseServicesData$)

        });

        this.syntheseServicesApiService.getAllDataFrequence().subscribe((res: any) => {
          this.activitiesBackendData_6 = res.data;
          //  console.log('this.activitiesBackendData: ',   this.activitiesBackendData);
        })

        this.syntheseServicesApiService.getAllDataSensEchanges().subscribe((res: any) => {
          this.activitiesBackendData_2 = res.data;
         })

         this.syntheseServicesApiService.getAllDataCommunicationDISI().subscribe((res: any) => {
          this.activitiesBackendData_3 = res.data;
         })
    

         this.syntheseServicesApiService.getAllDataTypeEchange().subscribe((res: any) => {
          this.activitiesBackendData_4 = res.data;
          // console.log('this.activitiesBackendData_4: ',   this.activitiesBackendData_4);
         })  

        this.syntheseServicesApiService.getAllDataCircuitIncident().subscribe((res: any) => {
          this.activitiesBackendData_5 = res.data;
            // console.log('this.activitiesBackendData_5: ',   this.activitiesBackendData_5);
        })

  }  // ngOnInit()


  getSelectedActivity(event:any){
    this.editingSyntheseServicesForm.controls['frequenceEchange'].setValue(event.target.value);   
  }

  getSelectedActivity_2(event:any){
    this.editingSyntheseServicesForm.controls['sensEchange'].setValue(event.target.value);
    console.log (event.target.value)
  }

  getSelectedActivity_3(event:any){
    this.editingSyntheseServicesForm.controls['communicationDISI'].setValue(event.target.value);
  }

  getSelectedActivity_4(event:any){
    this.editingSyntheseServicesForm.controls['typeEchange'].setValue(event.target.value); }

  getSelectedActivity_5(event:any){
    this.editingSyntheseServicesForm.controls['circuitIncident'].setValue(event.target.value);
  }

  addNewEmptyRowToTable(): void {
    alert( " Bouton 'Créer un enregistrement' Inactif ");
   }


   // addNewEmptyRowToTable2()
  // permet de créer un enregistrement concernant l'onglet 'Synthèse des services'

  addNewEmptyRowToTable2(): void {


    
     //  getNomPrenom    

        this.syntheseServicesApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
            
                        this.nom = (res.data[0].nom);          
                        this.prenom = (res.data[0].prenom);                                    
                        const now = new Date();
                        const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
                        });    
                        console.log ("Création d'un enregistrement, concernant l'onglet 'Synthèse des services': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                        // remplissageJournalLog

                        this.syntheseServicesApiService.remplissageJournalLog("Création d'un enregistrement, concernant l'onglet 'Synthèse des services': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res); 

                        })  // remplissageJournalLog
                        
        })    //  getNomPrenom  


 

    // let newEmptySyntheseServices: SyntheseServicesOfTable = {
    //   "flux": "",
    //   "descriptionFlux": "",
    //   "typeEchange": "",
    //   "frequenceEchange": "",
    //   "aPreciser": "",
    //   "sensEchange": "",
    //   "communicationDISI": "",
    //   "nColibri": "",
    //   "id": this.getMaxSyntheseServicesId() + 1,
    //   "indicateurId": Number(this.selectedSocieteId),
    //   "isInDatabase": false       
    // }

    let newEmptySyntheseServices: SyntheseServicesOfTable = {
      "flux": "",
      "descriptionFlux": "",
      "typeEchange": "",
      "aPreciser2": "",
      "frequenceEchange": "",
      "aPreciser": "",
      "sensEchange": "",
      "circuitIncident": "",
      "aPreciser3": "",
      "communicationDISI": "",
      "nColibri": "",
      "id": this.getMaxSyntheseServicesId() + 1,
      "indicateurId": Number(this.selectedSocieteId),
      "isInDatabase": false,
    }




  
    this.syntheseServicesData = [... this.syntheseServicesData, newEmptySyntheseServices];
    this.selectedSyntheseServicesId = newEmptySyntheseServices.id;
    this.bondValuesOfSyntheseServiceToForm(newEmptySyntheseServices);
  
    // console.log(`newEmptySyntheseService.id: `, newEmptySyntheseService.id);



    let updatedSyntheseServices = this.buildSyntheseServicesWithForm();

    this.syntheseServicesApiService.updatePartenaireInfomation(this.selectedSocieteId,updatedSyntheseServices).subscribe(() => {
      // console.log ("this.selectedSocieteId_updatePartenaireInfomation : "  + this.selectedSocieteId);
    });
    
  // location.reload();

  
  }  // addNewEmptyRowToTable2()


  // bondValuesOfSyntheseServiceToForm(newEmptySyntheseService: any) {
  //   throw new Error('Method not implemented.');
  // }


  bondValuesOfSyntheseServiceToForm(syntheseServices: SyntheseServicesOfTable): void {
    this.syntheseServicesFormAttributes.forEach((attribute: string) => {

      let value2 = syntheseServices[attribute];


      if (attribute === "typeEchange" ) {
        value2 = syntheseServices[attribute].split(",");
      }

      if ( attribute === "sensEchange"  ) {
        value2 = syntheseServices[attribute].split(",");
      }

      if ( attribute === "circuitIncident" ) {
        value2 = syntheseServices[attribute].split(",");
      }

      // this.editingSyntheseServicesForm.controls[attribute]
      //   .setValue(syntheseServices[attribute]);

         this.editingSyntheseServicesForm.controls[attribute].setValue(value2);

        // console.log("attribute2: ",this.editingSyntheseServicesForm.controls[attribute].value)

    });
  }




  getMaxSyntheseServicesId(): number {
    if (!this.syntheseServicesData.length) {
      return 1
    }
    let maxSyntheseServicesId: number = this.syntheseServicesData.reduce(
      (previousSyntheseServices: SyntheseServicesOfTable, currentSyntheseServices: SyntheseServicesOfTable) => {
        return previousSyntheseServices.id < currentSyntheseServices.id ?
        currentSyntheseServices : previousSyntheseServices;
      }
    ).id
    return maxSyntheseServicesId;
  }

  onClickDeleteSyntheseServices() {
    alert( " Bouton 'Supprimer l'enregistrement' Inactif ");
  } 

  // onClickDeleteContact2
  // permet de supprimer l'enregistrement de l'onglet 'Synthèse des services'

  onClickDeleteSyntheseServices2(clickedSyntheseServices: SyntheseServicesOfTable): void {

     //  getNomPrenom    

    this.syntheseServicesApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
            
             this.nom = (res.data[0].nom);          
             this.prenom = (res.data[0].prenom);                                    
             const now = new Date();
             const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
              });    
              console.log ("Suppression de l'enregistrement de l'onglet 'Synthèse des services': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

              // remplissageJournalLog

              this.syntheseServicesApiService.remplissageJournalLog("Suppression de l'enregistrement de l'onglet 'Synthèse des services': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res); 

               })  // remplissageJournalLog
                        
    })    //  getNomPrenom     

   
    if (confirm("Confirmez-vous la suppression ?")) {

            // console.log("clickedSyntheseServices: ", clickedSyntheseServices);

      // Remove the syntheseServices from the UI
      this.syntheseServicesData = this.syntheseServicesData.filter((syntheseServices: SyntheseServicesOfTable) =>
        syntheseServices.id !== clickedSyntheseServices.id
      );


      // If the syntheseServices has previously been stored in database, then call the API
      if (clickedSyntheseServices.isInDatabase) {

        // console.log(`clickedSyntheseServices.id_Delete: `, clickedSyntheseServices.id);

        this.syntheseServicesApiService.deleteSyntheseServices(clickedSyntheseServices.id).subscribe();

        let updatedSyntheseServices = this.buildSyntheseServicesWithForm();

        this.syntheseServicesApiService.updatePartenaireInfomation(this.selectedSocieteId,updatedSyntheseServices).subscribe(() => {
          // console.log ("this.selectedSocieteId_updatePartenaireInfomation : "  + this.selectedSocieteId);
        });
        
         // location.reload();

      }
    }

  } // onClickDeleteContact2

  
// onClickCancelChanges
// permet d'annuler la mise à jour des données de l'enregistrement
//  de l'onglet 'Synthèse des services'

  onClickCancelChanges(): void {

      this.syntheseServicesApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
            
                        this.nom = (res.data[0].nom);          
                        this.prenom = (res.data[0].prenom);                                    
                        const now = new Date();
                        const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
                        });    
                        console.log ("Annulation de la mise à jour les données de l'enregistrement de l'onglet 'Synthèse des services': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                        // remplissageJournalLog

                        this.syntheseServicesApiService.remplissageJournalLog("Annulation de la mise à jour les données de l'enregistrement de l'onglet 'Synthèse des services': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res); 

                        })  // remplissageJournalLog
                        
    })    //  getNomPrenom  

    this.selectedSyntheseServicesId = Infinity;

  } // onClickCancelChanges



  onClickEditSyntheseService() {
    alert( " Bouton 'Editer l'enregistrement' Inactif ");
  } 

  // onClickEditContratSigneClient2
  // permet d'éditer l'enregistrement de l'onglet 'Synthèse des services'


  onClickEditSyntheseService2(clickedSyntheseService: SyntheseServicesOfTable): void {

     //  getNomPrenom    

    this.syntheseServicesApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
            
             this.nom = (res.data[0].nom);          
             this.prenom = (res.data[0].prenom);                                    
             const now = new Date();
             const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
              });    
              console.log ("Edition de l'enregistrement de l'onglet 'Synthèse des services': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

              // remplissageJournalLog

              this.syntheseServicesApiService.remplissageJournalLog("Edition de l'enregistrement de l'onglet 'Synthèse des services': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res); 

               })  // remplissageJournalLog
                        
    })  //  getNomPrenom

    this.selectedSyntheseServicesId = clickedSyntheseService.id;
    this.bondValuesOfSyntheseServiceToForm(clickedSyntheseService);  


  } // onClickEditContratSigneClient2



 // onClickSaveChanges
 // permet de mettre à jour les données de l'enregistrement
 //  de l'onglet 'Synthèse des services'



 
  onClickSaveChanges(clickedSyntheseService: SyntheseServicesOfTable): void {
      
    //  getNomPrenom    

          this.syntheseServicesApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
              
                          this.nom = (res.data[0].nom);          
                          this.prenom = (res.data[0].prenom);                                    
                          const now = new Date();
                          const dateFr = now.toLocaleString('fr-FR', {
                            dateStyle: 'short',
                            timeStyle: 'short'
                          });    
                          console.log ("Mise à jour les données de l'enregistrement de l'onglet 'Synthèse des services': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                          // remplissageJournalLog

                          this.syntheseServicesApiService.remplissageJournalLog("Mise à jour les données de l'enregistrement de l'onglet 'Synthèse des services': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                              ((res: any) => {
                              // console.log ('resRemplissageHistoriquePage: ' , res); 

                          })  // remplissageJournalLog
                          
          })    //  getNomPrenom     
   
    // if (clickedSyntheseService.isInDatabase) {     
    //   this.saveUpdatedSyntheseServices(clickedSyntheseService);
    // } else {
    //   this.saveNewSyntheseServices(clickedSyntheseService);
    // }


          if (clickedSyntheseService.isInDatabase) {
                this.saveUpdatedSyntheseServices(clickedSyntheseService);

                localStorage.setItem('positionOng', 'Synthèse des services');  
                this.editPositionOng = localStorage.getItem('positionOng'); 
                // this.router.navigate(['/referentiel/onglets/synthese-services']).then(() => { window.location.reload(); });
          } else {
                this.saveNewSyntheseServices(clickedSyntheseService);

                localStorage.setItem('positionOng', 'Synthèse des services');  
                this.editPositionOng = localStorage.getItem('positionOng');        
                // this.router.navigate(['/referentiel/onglets/synthese-services']).then(() => { window.location.reload(); });
          }

          localStorage.setItem('positionOng', 'Synthèse des services');  
          this.editPositionOng = localStorage.getItem('positionOng');        
          // this.router.navigate(['/referentiel/onglets/synthese-services']).then(() => { window.location.reload(); });


          let updatedSyntheseServices = this.buildSyntheseServicesWithForm();

          this.syntheseServicesApiService.updatePartenaireInfomation(this.selectedSocieteId,updatedSyntheseServices).subscribe(() => {
            // console.log ("this.selectedSocieteId_updatePartenaireInfomation : "  + this.selectedSocieteId);
          });
          
        // location.reload();    

  }  // onClickSaveChanges


  saveUpdatedSyntheseServices(clickedSyntheseServices: SyntheseServicesOfTable): void {
    let updatedSyntheseServices = this.buildSyntheseServicesWithForm();
    updatedSyntheseServices.id = clickedSyntheseServices.id;  

    // console.log("clickedSyntheseServices: ", clickedSyntheseServices);
    // console.log(`clickedSyntheseServices.id_Update: `, clickedSyntheseServices.id);

    this.T_flux = updatedSyntheseServices.flux;

    this.VerifNul(updatedSyntheseServices.flux);
    updatedSyntheseServices.flux  = this.Chaine_U;
    this.Apostrophe(updatedSyntheseServices.flux);  
    updatedSyntheseServices.flux  = this.Chaine_T;

    this.T_descriptionFlux = updatedSyntheseServices.descriptionFlux;
  
    this.VerifNul(updatedSyntheseServices.descriptionFlux);
    updatedSyntheseServices.descriptionFlux  = this.Chaine_U;
    this.Apostrophe(updatedSyntheseServices.descriptionFlux);  
    updatedSyntheseServices.descriptionFlux  = this.Chaine_T;


    this.T_aPreciser2 = updatedSyntheseServices.aPreciser2;

    this.VerifNul(updatedSyntheseServices.aPreciser2);
    updatedSyntheseServices.aPreciser2  = this.Chaine_U;
    this.Apostrophe(updatedSyntheseServices.aPreciser2);  
    updatedSyntheseServices.aPreciser2  = this.Chaine_T;

    this.T_aPreciser = updatedSyntheseServices.aPreciser;
  
    this.VerifNul(updatedSyntheseServices.aPreciser);
    updatedSyntheseServices.aPreciser  = this.Chaine_U;
    this.Apostrophe(updatedSyntheseServices.aPreciser);  
    updatedSyntheseServices.aPreciser  = this.Chaine_T;


    this.T_aPreciser3 = updatedSyntheseServices.aPreciser3;

    this.VerifNul(updatedSyntheseServices.aPreciser3);
    updatedSyntheseServices.aPreciser3  = this.Chaine_U;
    this.Apostrophe(updatedSyntheseServices.aPreciser3);  
    updatedSyntheseServices.aPreciser3  = this.Chaine_T;

    updatedSyntheseServices.isInDatabase = true;
    this.syntheseServicesApiService.updateSyntheseServices(clickedSyntheseServices.id, updatedSyntheseServices).subscribe(() => {


      updatedSyntheseServices.flux   = this.T_flux
      updatedSyntheseServices.descriptionFlux   = this.T_descriptionFlux
      updatedSyntheseServices.aPreciser2   = this.T_aPreciser2
      updatedSyntheseServices.aPreciser   = this.T_aPreciser
      updatedSyntheseServices.aPreciser3   = this.T_aPreciser3



      this.updateInterfaceSyntheseServicesWith(clickedSyntheseServices.id, updatedSyntheseServices);
      this.selectedSyntheseServicesId = Infinity;
    });
  }



  buildSyntheseServicesWithForm(): SyntheseServicesOfTable {
    let newSyntheseServices= {} as SyntheseServicesOfTable;
    this.syntheseServicesFormAttributes.forEach((attribute: string) => {
      newSyntheseServices[attribute] = this.editingSyntheseServicesForm.get(attribute)?.value;
    })
    return newSyntheseServices
  }
  


  
  updateInterfaceSyntheseServicesWith(
    interfaceSyntheseServicesId: number,
    newSyntheseServices: SyntheseServicesOfTable): void {
    this.syntheseServicesData = this.syntheseServicesData.map((syntheseServices: SyntheseServicesOfTable) => {
      if (syntheseServices.id !== interfaceSyntheseServicesId) {
        return syntheseServices;
      }
      return newSyntheseServices;
    });
  }

  saveNewSyntheseServices(clickedSyntheseServices: SyntheseServicesOfTable): void {
    let newSyntheseServices = this.buildSyntheseServicesWithForm();
    this.referentielInternalService.selectedSocieteId$.subscribe(
      (selectedSocieteId: number) => newSyntheseServices.indicateurId = selectedSocieteId
    );


    this.T_flux = newSyntheseServices.flux;

    this.VerifNul(newSyntheseServices.flux);
    newSyntheseServices.flux  = this.Chaine_U;
    this.Apostrophe(newSyntheseServices.flux);  
    newSyntheseServices.flux  = this.Chaine_T;

    this.T_descriptionFlux = newSyntheseServices.descriptionFlux;

    this.VerifNul(newSyntheseServices.descriptionFlux);
    newSyntheseServices.descriptionFlux  = this.Chaine_U;
    this.Apostrophe(newSyntheseServices.descriptionFlux);  
    newSyntheseServices.descriptionFlux  = this.Chaine_T;

    this.T_aPreciser2 = newSyntheseServices.aPreciser2;

    this.VerifNul(newSyntheseServices.aPreciser2);
    newSyntheseServices.aPreciser2  = this.Chaine_U;
    this.Apostrophe(newSyntheseServices.aPreciser2);  
    newSyntheseServices.aPreciser2  = this.Chaine_T;

    this.T_aPreciser = newSyntheseServices.aPreciser;

    this.VerifNul(newSyntheseServices.aPreciser);
    newSyntheseServices.aPreciser  = this.Chaine_U;
    this.Apostrophe(newSyntheseServices.aPreciser);  
    newSyntheseServices.aPreciser  = this.Chaine_T;


    this.T_aPreciser3 = newSyntheseServices.aPreciser3;

    this.VerifNul(newSyntheseServices.aPreciser3);
    newSyntheseServices.aPreciser3  = this.Chaine_U;
    this.Apostrophe(newSyntheseServices.aPreciser3);  
    newSyntheseServices.aPreciser3  = this.Chaine_T;







    newSyntheseServices.isInDatabase = true;
    this.syntheseServicesApiService.createSyntheseServices(newSyntheseServices).subscribe((createdSuiviId: number) => {
      newSyntheseServices.id = createdSuiviId;
      this.updateInterfaceSyntheseServicesWith(clickedSyntheseServices.id, newSyntheseServices);
      this.selectedSyntheseServicesId = Infinity;
    });
  }



  onExcel() {


    
 //  getNomPrenom

   this.syntheseServicesApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Création d'un fichier 'Excel' contenant la description complète de l'onglet 'Synthèse des services' du contrat sélectionné': ",
                  this.nom + ' ' + this.prenom + ' ' +   dateFr );   
               
                // remplissageJournalLog   

               this.syntheseServicesApiService.remplissageJournalLog("Création d'un fichier 'Excel' contenant la description complète de l'onglet 'Synthèse des services' du contrat sélectionné': "
                 +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('remplissageJournalLog: ' , res);    
                    
               })  // remplissageJournalLog 

    })    //  getNomPrenom


        
    // console.log ("onExcel()");

    // console.log ("this.selectedSocieteId :" + this.selectedSocieteId);
        
    this.syntheseServicesApiService.getRecherche(this.selectedSocieteId).subscribe((res: any) => {
      this.rechercheBackendData = res.data;
      // console.log ('res.data: ', res.data);            
        
     
   // Création du workbook Excel

   const workbook = new Excel.Workbook();

  //  const worksheet = workbook.addWorksheet(sheetName);

   const usagers  = workbook.addWorksheet('Usagers');
   const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
   const EXCEL_EXTENSION = '.xlsx';

  let excelFileName: string = "FichierSyntheseServices";
  //  let ligne = 0;

  //  worksheet.addRow([]);

 //  usagers.addRow([]);

  
   usagers.getColumn("A").width = 40;
   usagers.getColumn("B").width = 40;
   usagers.getColumn("C").width = 30;
   usagers.getColumn("D").width = 60;
   usagers.getColumn("E").width = 30;
   usagers.getColumn("F").width = 30;
   usagers.getColumn("G").width = 30;
   usagers.getColumn("H").width = 30;
   usagers.getColumn("I").width = 30;
   usagers.getColumn("J").width = 30;
   usagers.getColumn("K").width = 30;
   usagers.getColumn("L").width = 30;
   usagers.getColumn("M").width = 30;    



   usagers.getCell('A1').value = "Nom du partenaire";
   usagers.getCell('B1').value = "Contrat de service";
   usagers.getCell('C1').value = "Services délivrés";
   usagers.getCell('D1').value = "Description du service";
   usagers.getCell('E1').value = "Type d'échange";
   usagers.getCell('F1').value = "à préciser";
   usagers.getCell('G1').value = "Fréquence des échanges";
   usagers.getCell('H1').value = "à préciser";
   usagers.getCell('I1').value = "Sens des échanges";
   usagers.getCell('J1').value = "Circuit incidents";
   usagers.getCell('K1').value = "à préciser";
   usagers.getCell('L1').value = "Communication DISI";
   usagers.getCell('M1').value = "N° Colibri";


     usagers.getCell('A1').font = {bold:true};
     usagers.getCell('B1').font = {bold:true};
     usagers.getCell('C1').font = {bold:true};
     usagers.getCell('D1').font = {bold:true};
     usagers.getCell('E1').font = {bold:true};
     usagers.getCell('F1').font = {bold:true};
     usagers.getCell('G1').font = {bold:true};
     usagers.getCell('H1').font = {bold:true};
     usagers.getCell('I1').font = {bold:true};
     usagers.getCell('J1').font = {bold:true};
     usagers.getCell('K1').font = {bold:true};
     usagers.getCell('L1').font = {bold:true};
     usagers.getCell('M1').font = {bold:true};
     

     usagers.getCell('A1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
     usagers.getCell('B1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
     usagers.getCell('C1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
     usagers.getCell('D1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
     usagers.getCell('E1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
     usagers.getCell('F1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
     usagers.getCell('G1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
     usagers.getCell('H1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
     usagers.getCell('I1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
     usagers.getCell('J1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
     usagers.getCell('K1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
     usagers.getCell('L1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
     usagers.getCell('M1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};


          // Driver code
        // var arr = [ 1, 2, 3, 4, 5 ];
          
        // // printing square of  element
        // arr.forEach(function (value) {
        //     console.log(value * value);
        // });

         let ligne = 2;

        //  res.data
      
        // console.log ('this.rechercheBackendData: ', this.rechercheBackendData);

        // this.rechercheBackendData.forEach(function (rechercheBackendData) {          

         this.rechercheBackendData.forEach(function (rechercheBackendData) {      
         
         
          // console.log ('rechercheBackendData: ', rechercheBackendData);

           usagers.getCell(ligne,1).value = rechercheBackendData.famille;
           usagers.getCell(ligne,2).value = rechercheBackendData.societe;
           usagers.getCell(ligne,3).value = rechercheBackendData.flux;
           usagers.getCell(ligne,4).value = rechercheBackendData.descriptionFlux;
           usagers.getCell(ligne,5).value = rechercheBackendData.typeEchange;
           usagers.getCell(ligne,6).value = rechercheBackendData.aPreciser2;
           usagers.getCell(ligne,7).value = rechercheBackendData.frequenceEchange;
           usagers.getCell(ligne,8).value = rechercheBackendData.aPreciser;
           usagers.getCell(ligne,9).value = rechercheBackendData.sensEchange;
           usagers.getCell(ligne,10).value = rechercheBackendData.circuitIncident;
           usagers.getCell(ligne,11).value = rechercheBackendData.aPreciser3;
           usagers.getCell(ligne,12).value = rechercheBackendData.communicationDISI;
           usagers.getCell(ligne,13).value = rechercheBackendData.nColibri;
           
           usagers.getCell(ligne,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
           usagers.getCell(ligne,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
           usagers.getCell(ligne,3).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
           usagers.getCell(ligne,4).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
           usagers.getCell(ligne,5).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
           usagers.getCell(ligne,6).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
           usagers.getCell(ligne,7).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
           usagers.getCell(ligne,8).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
           usagers.getCell(ligne,9).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
           usagers.getCell(ligne,10).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
           usagers.getCell(ligne,11).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
           usagers.getCell(ligne,12).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
           usagers.getCell(ligne,13).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};


           ligne ++;

        });


    /*Save Excel File*/
    workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
      const blob = new Blob([data], { type: EXCEL_TYPE });
      saveAs(blob, excelFileName + EXCEL_EXTENSION);
    });

    

  }) 

 } // onExcel()





        Apostrophe(Chaine_T: any) {

          // console.log (' Chaine_T: ', Chaine_T);
        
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
        
          // console.log (' Chaine_T: ', Chaine_T);
        
          // console.log (' J: ', this.Chaine_T);
        }
        
  

          VerifNul(Chaine_U: any) {

            //   console.log (' Chaine_U: ', Chaine_U);
        
            // if (Chaine_U.length === 0) {
        
            if (Chaine_U === null) {
        
              this.Chaine_U = " ";
        
            }
            else {
        
              this.Chaine_U = Chaine_U;
        
            }
        
          }


     } // export class SyntheseServicesComponent











