
import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { SuiviActionsInfomation, SuiviActionsOfTable } from '@sharedModels/suiviActions2.models';
import { map, Observable, switchMap } from 'rxjs';
import { ReferentielInternalService } from '../../referentiel-internal.service';
import { SuiviActions2ApiService } from './suivi-actions2-api.service';

@Component({
  selector: 'app-suivi-actions2',
  templateUrl: './suivi-actions2.component.html',
  styleUrls: ['./suivi-actions2.component.scss']
})
export class SuiviActions2Component implements OnInit {

  Chaine_T: string = "";
  Chaine_T2: string = " ";
  Chaine_U: string = "";

  I: number = 0;
  J: number = 0;

  identifiantEdit:  any;
  statutBackendData: any[] =[];
  
T_flux: string = "";
T_descriptionFlux: string = "";
T_typeEchange: string = "";
T_aPreciser2: string = "";
T_aPreciser: string = "";
T_aPreciser3: string = "";

editPositionOng: string | null | undefined;


  selectedSocieteId: number = Infinity;
  selectedSocieteName$: Observable<string>;
  selectedFamilleName$: Observable<string>;
  selectedSuiviActionsId: number = Infinity;

  suiviActionsFormAttributes: string[];
  displayedColumns: string[];
  suiviActionsData: SuiviActionsOfTable[];
  editingSuiviActionsForm: UntypedFormGroup   ;
  suiviactionsService: any;
  suiviActions: any;
  activitiesBackendData: any;
  activitiesBackendData_2: any;
  activitiesBackendData_3: any;
  activitiesBackendData_4: any;
  indicateurBackendData_4: any;
  activitiesBackendData_5: any;

  constructor(private suiviActionsApiService: SuiviActions2ApiService,
    private referentielInternalService: ReferentielInternalService,
    private formBuilder: UntypedFormBuilder,private router: Router) {

      this.referentielInternalService.selectedSocieteId$.subscribe(
        (selectedSocieteId: number) => this.selectedSocieteId = selectedSocieteId
      )
      this.selectedSocieteName$ = this.referentielInternalService.selectedSocieteName$;
      this.selectedFamilleName$ = this.referentielInternalService.selectedFamilleName$;

      this.suiviActionsFormAttributes = [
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

      this.displayedColumns = [... this.suiviActionsFormAttributes];
      this.displayedColumns.push("buttons");

      this.suiviActionsData = [];

      // this.contratSigneClientData = [];


      this.editingSuiviActionsForm = this.formBuilder.group({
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


  ngOnInit(): void {


    this.identifiantEdit = localStorage.getItem('identifiantEdit');
    console.log ('identifiantEdit: ', this.identifiantEdit);

    this.suiviActionsApiService.getStatut(this.identifiantEdit).subscribe((res: any) => {
      this.statutBackendData = res.data;

      console.log ('res.data[0].statut: ', (res.data[0].statut));

      console.log ('statutBackendData[0].statut: ', (this.statutBackendData[0].statut));

    })
  
    let suiviActionsData$ = this.referentielInternalService.selectedSocieteId$.pipe(
      switchMap((selectedSocieteId: number) =>
        this.suiviActionsApiService.getSuiviActionsInfomation(selectedSocieteId).pipe(
          map((suiviActions: SuiviActionsInfomation[]) =>
            // Add a isInDatabaseParam
            suiviActions.map((suiviActions: SuiviActionsInfomation): SuiviActionsOfTable => {
              let suiviActionsTable = {} as SuiviActionsOfTable;
              suiviActionsTable = { ...suiviActions, isInDatabase: true }
               
               console.log ("suiviActions: ", suiviActionsTable)

              return suiviActionsTable;
             })
          )
        )
      )
    )

    


    suiviActionsData$.subscribe((suiviActionsData: SuiviActionsOfTable[]) => {
      this.suiviActionsData = suiviActionsData;      

       console.log ("suiviActionsData$: ", suiviActionsData$)
    });

    this.suiviActionsApiService.getAllDataFrequence().subscribe((res: any) => {
          this.activitiesBackendData = res.data;
            console.log('this.activitiesBackendData: ',   this.activitiesBackendData);
     })


     this.suiviActionsApiService.getAllDataSensEchanges().subscribe((res: any) => {
      this.activitiesBackendData_2 = res.data;
     })

     this.suiviActionsApiService.getAllDataCommunicationDISI().subscribe((res: any) => {
      this.activitiesBackendData_3 = res.data;
     })

     
     this.suiviActionsApiService.getAllDataTypeEchange().subscribe((res: any) => {
      this.activitiesBackendData_4 = res.data;
      console.log('this.activitiesBackendData_4: ',   this.activitiesBackendData_4);
     })

     this.suiviActionsApiService.getAllDataCircuitIncident().subscribe((res: any) => {
      this.activitiesBackendData_5 = res.data;
         console.log('this.activitiesBackendData_5: ',   this.activitiesBackendData_5);
     })


    
    
  }


  getSelectedActivity(event:any){
    this.editingSuiviActionsForm.controls['frequenceEchange'].setValue(event.target.value);
  }

  getSelectedActivity_2(event:any){
    this.editingSuiviActionsForm.controls['sensEchange'].setValue(event.target.value);
    console.log (event.target.value)
  }

  getSelectedActivity_3(event:any){
    this.editingSuiviActionsForm.controls['communicationDISI'].setValue(event.target.value);
  }

  getSelectedActivity_4(event:any){
    this.editingSuiviActionsForm.controls['typeEchange'].setValue(event.target.value);
  }

  getSelectedActivity_5(event:any){
    this.editingSuiviActionsForm.controls['circuitIncident'].setValue(event.target.value);
  }

   addNewEmptyRowToTable(): void {
    alert( " Bouton 'Créer un enregistrement' Inactif ");
   }

   addNewEmptyRowToTable2(): void {
 
      let newEmptySuiviActions: SuiviActionsOfTable = {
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
        "id": this.getMaxSuiviActionsId() + 1,
        "indicateurId": Number(this.selectedSocieteId),
        "isInDatabase": false,
      }
    
      this.suiviActionsData = [... this.suiviActionsData, newEmptySuiviActions];
      this.selectedSuiviActionsId = newEmptySuiviActions.id;
      this.bondValuesOfSuiviActionsToForm(newEmptySuiviActions);
    
      // console.log(`newEmptySuiviActions.id: `, newEmptySuiviActions.id);
    
    }  

    

    bondValuesOfSuiviActionsToForm(suiviActions: SuiviActionsOfTable): void {
      this.suiviActionsFormAttributes.forEach((attribute: string) => {
        let value2 = suiviActions[attribute];
        // if (attribute === "typeEchange" || attribute === "sensEchange" || attribute === "circuitIncident" ) {
        //          value = suiviActions[attribute].split(",");
        // }

        if (attribute === "typeEchange" ) {
          value2 = suiviActions[attribute].split(",");
        }

        if ( attribute === "sensEchange"  ) {
          value2 = suiviActions[attribute].split(",");
        }

        if ( attribute === "circuitIncident" ) {
          value2 = suiviActions[attribute].split(",");
        }


        // this.editingSuiviActionsForm.controls[attribute].setValue(value2);

        //  this.editingSuiviActionsForm.controls[attribute].setValue(suiviActions[attribute]);

         this.editingSuiviActionsForm.controls[attribute].setValue(value2);

        console.log("attribute2: ",this.editingSuiviActionsForm.controls[attribute].value)
           
          // this.editingSuiviActionsForm.controls['sensEchange'].setValue(this.suiviactions.sensEchange.value);
          
      });




      // bondValuesOfContratSigneClientToForm(contratSigneClient: ContratSigneClientOfTable): void {
      //   this.contratSigneClientFormAttributes.forEach((attribute: string) => {
  
      //     this.editingContratSigneClientForm.controls[attribute].setValue(contratSigneClient[attribute]);
  
      //      console.log("attribute2: ",this.editingContratSigneClientForm.controls[attribute].value)
  
            
  
  
      //   });
      // }







      // this.suiviActionsApiService.getAllDataSensEchanges().subscribe((res: any) => {
      //   this.activitiesBackendData_2 = res.data;
      //  })
  

      //   this.suiviActionsApiService.getSensEchange(this.selectedSuiviActionsId).subscribe((res: any) => {
      //     this.indicateurBackendData_4 = res.data;
      //   console.log ('res.data: ', this.indicateurBackendData_4[0].sensEchange);

      //     this.editingSuiviActionsForm.controls['sensEchange'].setValue(this.indicateurBackendData_4[0].sensEchange);
        
      // })

      // this.suiviActionsApiService.getAllDataSensEchanges().subscribe((res: any) => {
      //   this.activitiesBackendData_2 = res.data;
      //  })
  

      
    }






    getMaxSuiviActionsId(): number {
      if (!this.suiviActionsData.length) {
        return 1
      }
      let maxSuiviActionsId: number = this.suiviActionsData.reduce(
        (previousSuiviActions: SuiviActionsOfTable, currentSuiviActions: SuiviActionsOfTable) => {
          return previousSuiviActions.id < currentSuiviActions.id ?
          currentSuiviActions : previousSuiviActions;
        }
      ).id
      return maxSuiviActionsId;
    }

    onClickDeleteSuiviActions() {
      alert( " Bouton 'Supprimer l'enregistrement' Inactif ");
    } 

    onClickDeleteSuiviActions2(clickedSuiviActions: SuiviActionsOfTable): void {
  
      if (confirm("Confirmez-vous la suppression ?")) {
    
        console.log("clickedSuiviActions: ", clickedSuiviActions);
        // Remove the suiviActions from the UI
        this.suiviActionsData = this.suiviActionsData.filter((suiviActions: SuiviActionsOfTable) =>
          suiviActions.id !== clickedSuiviActions.id
        );
    
        // If the suiviActions has previously been stored in database, then call the API
        if (clickedSuiviActions.isInDatabase) {
  
          console.log(`clickedSuiviActions.id: `, clickedSuiviActions.id);
  
          this.suiviActionsApiService.deleteSuiviActions(clickedSuiviActions.id).subscribe();
        }
      }
    }


    onClickCancelChanges(): void {
      this.selectedSuiviActionsId = Infinity;
    }
    

    onClickEditSuiviActions() {
      alert( " Bouton 'Editer l'enregistrement' Inactif ");
    } 

  
    onClickEditSuiviActions2(clickedSuiviActions: SuiviActionsOfTable): void {
      this.selectedSuiviActionsId = clickedSuiviActions.id;
      this.bondValuesOfSuiviActionsToForm(clickedSuiviActions);  

      console.log (clickedSuiviActions)

      console.log ('this.selectedSuiviActionsId: ', this.selectedSuiviActionsId);

      // this.suiviActionsApiService.getSensEchange(this.selectedSuiviActionsId).subscribe((res: any) => {
      //   this.indicateurBackendData_4 = res.data;
      //  console.log ('res.data: ', this.indicateurBackendData_4[0].sensEchange);

        // this.editingSuiviActionsForm.controls['sensEchange'].setValue(this.indicateurBackendData_4[0].sensEchange);
      // })
    }


  
    onClickSaveChanges(clickedSuiviActions: SuiviActionsOfTable): void {
      if (clickedSuiviActions.isInDatabase) {
        this.saveUpdatedSuiviActions(clickedSuiviActions);

        localStorage.setItem('positionOng', 'Synthèse des services');  
        this.editPositionOng = localStorage.getItem('positionOng'); 
        this.router.navigate(['/referentiel/onglets/suivi-actions2']).then(() => { window.location.reload(); });
      } else {
        this.saveNewSuiviActions(clickedSuiviActions);

        localStorage.setItem('positionOng', 'Synthèse des services');  
        this.editPositionOng = localStorage.getItem('positionOng');        
        this.router.navigate(['/referentiel/onglets/suivi-actions2']).then(() => { window.location.reload(); });
      }
      localStorage.setItem('positionOng', 'Synthèse des services');  
      this.editPositionOng = localStorage.getItem('positionOng');       
      this.router.navigate(['/referentiel/onglets/suivi-actions2']).then(() => { window.location.reload(); });
    }




    


    


    

    

    saveUpdatedSuiviActions(clickedSuiviActions: SuiviActionsOfTable): void {
      let updatedSuiviActions = this.buildSuiviActionsWithForm();
      updatedSuiviActions.id = clickedSuiviActions.id;


      this.T_flux = updatedSuiviActions.flux;


      this.VerifNul(updatedSuiviActions.flux);
      updatedSuiviActions.flux  = this.Chaine_U;
      this.Apostrophe(updatedSuiviActions.flux);  
      updatedSuiviActions.flux  = this.Chaine_T;

      this.T_descriptionFlux = updatedSuiviActions.descriptionFlux;
  
      this.VerifNul(updatedSuiviActions.descriptionFlux);
      updatedSuiviActions.descriptionFlux  = this.Chaine_U;
      this.Apostrophe(updatedSuiviActions.descriptionFlux);  
      updatedSuiviActions.descriptionFlux  = this.Chaine_T;

      // this.T_typeEchange = updatedSuiviActions.typeEchange;


      // this.VerifNul(updatedSuiviActions.typeEchange);
      // updatedSuiviActions.typeEchange  = this.Chaine_U;
      // this.Apostrophe(updatedSuiviActions.typeEchange);  
      // updatedSuiviActions.typeEchange  = this.Chaine_T;

    

      this.T_aPreciser2 = updatedSuiviActions.aPreciser2;

      this.VerifNul(updatedSuiviActions.aPreciser2);
      updatedSuiviActions.aPreciser2  = this.Chaine_U;
      this.Apostrophe(updatedSuiviActions.aPreciser2);  
      updatedSuiviActions.aPreciser2  = this.Chaine_T;

      this.T_aPreciser = updatedSuiviActions.aPreciser;
  
      this.VerifNul(updatedSuiviActions.aPreciser);
      updatedSuiviActions.aPreciser  = this.Chaine_U;
      this.Apostrophe(updatedSuiviActions.aPreciser);  
      updatedSuiviActions.aPreciser  = this.Chaine_T;


      this.T_aPreciser3 = updatedSuiviActions.aPreciser3;

      this.VerifNul(updatedSuiviActions.aPreciser3);
      updatedSuiviActions.aPreciser3  = this.Chaine_U;
      this.Apostrophe(updatedSuiviActions.aPreciser3);  
      updatedSuiviActions.aPreciser3  = this.Chaine_T;

      updatedSuiviActions.isInDatabase = true;
      this.suiviActionsApiService.updateSuiviActions(clickedSuiviActions.id, updatedSuiviActions).subscribe(() => {


        updatedSuiviActions.flux   = this.T_flux
        updatedSuiviActions.descriptionFlux   = this.T_descriptionFlux
        updatedSuiviActions.aPreciser2   = this.T_aPreciser2
        updatedSuiviActions.aPreciser   = this.T_aPreciser
        updatedSuiviActions.aPreciser3   = this.T_aPreciser3

        this.updateInterfaceSuiviActionsWith(clickedSuiviActions.id, updatedSuiviActions);
        this.selectedSuiviActionsId = Infinity;
      });
    }
  
    buildSuiviActionsWithForm(): SuiviActionsOfTable {
      let newSuiviActions= {} as SuiviActionsOfTable;
      this.suiviActionsFormAttributes.forEach((attribute: string) => {

        // let value = newSuiviActions[attribute];
        // if (attribute === "typeEchange" || attribute === "sensEchange" || attribute === "circuitIncident" ) {
        //          value = newSuiviActions[attribute].split(",");
        // }

        // this.editingSuiviActionsForm.controls[attribute].setValue(value);

      

        newSuiviActions[attribute] = this.editingSuiviActionsForm.get(attribute)?.value;

        console.log("attribute4: ",this.editingSuiviActionsForm.get(attribute)?.value)

      })
      return newSuiviActions
    }
    


    updateInterfaceSuiviActionsWith(
      interfaceSuiviActionsId: number,
      newSuiviActions: SuiviActionsOfTable): void {
      this.suiviActionsData = this.suiviActionsData.map((suiviActions: SuiviActionsOfTable) => {
        if (suiviActions.id !== interfaceSuiviActionsId) {
          return suiviActions;
        }
        else
        return newSuiviActions;
      });
    }
  

    // updateInterfaceSuiviActionsWith(
    //   interfaceSuiviActionsId: number,
    //   newSuiviActions: SuiviActionsOfTable): void {
    //   this.suiviActionsData = this.suiviActionsData.map((suiviActions: SuiviActionsOfTable) => {
    //     if (suiviActions.id !== interfaceSuiviActionsId) {
    //       return suiviActions;
    //     }
    //     else {
    //       return newSuiviActions;
    //     }  
    //   });
    // }





    // "flux",
    // "descriptionFlux",
    // "typeEchange",
    // "frequenceEchange",
    // "aPreciser",
    // "sensEchange",
    // "communicationDISI",
    // "nColibri",
    // "nColibri_2",        


    saveNewSuiviActions(clickedSuiviActions: SuiviActionsOfTable): void {
      let newSuiviActions = this.buildSuiviActionsWithForm();
      this.referentielInternalService.selectedSocieteId$.subscribe(
        (selectedSocieteId: number) => newSuiviActions.indicateurId = selectedSocieteId
      );


      this.T_flux = newSuiviActions.flux;


      this.VerifNul(newSuiviActions.flux);
      newSuiviActions.flux  = this.Chaine_U;
      this.Apostrophe(newSuiviActions.flux);  
      newSuiviActions.flux  = this.Chaine_T;

      this.T_descriptionFlux = newSuiviActions.descriptionFlux;
  
      this.VerifNul(newSuiviActions.descriptionFlux);
      newSuiviActions.descriptionFlux  = this.Chaine_U;
      this.Apostrophe(newSuiviActions.descriptionFlux);  
      newSuiviActions.descriptionFlux  = this.Chaine_T;

      this.T_aPreciser2 = newSuiviActions.aPreciser2;

      this.VerifNul(newSuiviActions.aPreciser2);
      newSuiviActions.aPreciser2  = this.Chaine_U;
      this.Apostrophe(newSuiviActions.aPreciser2);  
      newSuiviActions.aPreciser2  = this.Chaine_T;

      this.T_aPreciser = newSuiviActions.aPreciser;
  
      this.VerifNul(newSuiviActions.aPreciser);
      newSuiviActions.aPreciser  = this.Chaine_U;
      this.Apostrophe(newSuiviActions.aPreciser);  
      newSuiviActions.aPreciser  = this.Chaine_T;


      this.T_aPreciser3 = newSuiviActions.aPreciser3;

      this.VerifNul(newSuiviActions.aPreciser3);
      newSuiviActions.aPreciser3  = this.Chaine_U;
      this.Apostrophe(newSuiviActions.aPreciser3);  
      newSuiviActions.aPreciser3  = this.Chaine_T;





      newSuiviActions.isInDatabase = true;
      this.suiviActionsApiService.createSuiviActions(newSuiviActions).subscribe((createdSuiviId: number) => {
        newSuiviActions.id = createdSuiviId;


        newSuiviActions.flux   = this.T_flux
        newSuiviActions.descriptionFlux   = this.T_descriptionFlux
        newSuiviActions.aPreciser2   = this.T_aPreciser2
        newSuiviActions.aPreciser   = this.T_aPreciser
        newSuiviActions.aPreciser3   = this.T_aPreciser3


        this.updateInterfaceSuiviActionsWith(clickedSuiviActions.id, newSuiviActions);
        this.selectedSuiviActionsId = Infinity;
      });
    }
  

    Apostrophe(Chaine_T: any) {

      console.log (' Chaine_T: ', Chaine_T);
  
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

}


















// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-suivi-actions',
//   templateUrl: './suivi-actions.component.html',
//   styleUrls: ['./suivi-actions.component.scss']
// })
// export class SuiviActionsComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }







// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-suivi-actions2',
//   templateUrl: './suivi-actions2.component.html',
//   styleUrls: ['./suivi-actions2.component.scss']
// })
// export class SuiviActions2Component implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
