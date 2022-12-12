

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SyntheseServicesInfomation, SyntheseServicesOfTable } from '@sharedModels/syntheseServices.models';
import { map, Observable, switchMap } from 'rxjs';
import { ReferentielInternalService } from '../../referentiel-internal.service';
import { SyntheseServicesApiService } from './synthese-services-api.service';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';


@Component({
  selector: 'app-synthese-services',
  templateUrl: './synthese-services.component.html',
  styleUrls: ['./synthese-services.component.scss']
})



export class SyntheseServicesComponent implements OnInit {

  selectedSocieteId: number = Infinity;
  selectedSocieteName$: Observable<string>;
  selectedFamilleName$: Observable<string>;
  selectedSyntheseServicesId: number = Infinity;

  syntheseServicesFormAttributes: string[];
  displayedColumns: string[];
  syntheseServicesData: SyntheseServicesOfTable[];
  editingSyntheseServicesForm: FormGroup ;
  syntheseServicesService: any;
  syntheseServices: any;
  activitiesBackendData: any;

  

  constructor(private syntheseServicesApiService: SyntheseServicesApiService,
    private referentielInternalService: ReferentielInternalService,
    private formBuilder: FormBuilder,) {

      this.referentielInternalService.selectedSocieteId$.subscribe(
        (selectedSocieteId: number) => this.selectedSocieteId = selectedSocieteId
      )
      this.selectedSocieteName$ = this.referentielInternalService.selectedSocieteName$;
      this.selectedFamilleName$ = this.referentielInternalService.selectedFamilleName$;

      this.syntheseServicesFormAttributes = [
        "flux",
        "descriptionFlux",
        "typeEchange",
        "frequenceEchange",
        "aPreciser",
        "sensEchange",
        "communicationDISI",
        "nColibri",
        "nColibri_2",
      ];

      this.displayedColumns = [... this.syntheseServicesFormAttributes];
      this.displayedColumns.push("buttons");

      this.syntheseServicesData = [];

  

      this.editingSyntheseServicesForm = this.formBuilder.group({
        flux: "",
        descriptionFlux: "",
        typeEchange: "",
        frequenceEchange: "",
        aPreciser: "",
        sensEchange: "",
        communicationDISI: "",
        nColibri: "",
        nColibri_2: "",
      })
  }



  ngOnInit(): void {
  
    let syntheseServicesData$ = this.referentielInternalService.selectedSocieteId$.pipe(
      switchMap((selectedSocieteId: number) =>
        this.syntheseServicesApiService.getSyntheseServicesInfomation(selectedSocieteId).pipe(
          map((syntheseServices: SyntheseServicesInfomation[]) =>
            // Add a isInDatabaseParam
            syntheseServices.map((syntheseServices: SyntheseServicesInfomation): SyntheseServicesOfTable => {
              let syntheseServicesTable = {} as SyntheseServicesOfTable;
              syntheseServicesTable = { ...syntheseServices, isInDatabase: true }
               
               console.log ("syntheseServices: ", syntheseServicesTable)

              return syntheseServicesTable;
             })
          )
        )
      )
    )

      syntheseServicesData$.subscribe((syntheseServicesData: SyntheseServicesOfTable[]) => {
          this.syntheseServicesData = syntheseServicesData;      

          console.log ("syntheseServicesData$: ", syntheseServicesData$)
        });

        this.syntheseServicesApiService.getAllDataFrequence().subscribe((res: any) => {
          this.activitiesBackendData = res.data;
          //  console.log('this.activitiesBackendData: ',   this.activitiesBackendData);
        })

  }


  getSelectedActivity(event:any){
    this.editingSyntheseServicesForm.controls['frequenceEchange'].setValue(event.target.value);
    //let activityToDelete: string = this.activityForm.value;
  }



  addNewEmptyRowToTable(): void {
 

    let newEmptySyntheseServices: SyntheseServicesOfTable = {
      "flux": "",
      "descriptionFlux": "",
      "typeEchange": "",
      "frequenceEchange": "",
      "aPreciser": "",
      "sensEchange": "",
      "communicationDISI": "",
      "nColibri": "",
      "id": this.getMaxSyntheseServicesId() + 1,
      "indicateurId": Number(this.selectedSocieteId),
      "isInDatabase": false
     
      // this.syntheseServicesApiService.getAllDataFrequence().subscribe((res: any) => {
      //   this.activitiesBackendData = res.data;
      //   //  console.log('this.activitiesBackendData: ',   this.activitiesBackendData);
      // })

    }
  
    this.syntheseServicesData = [... this.syntheseServicesData, newEmptySyntheseServices];
    this.selectedSyntheseServicesId = newEmptySyntheseServices.id;
    this.bondValuesOfSyntheseServiceToForm(newEmptySyntheseServices);
  
    // console.log(`newEmptySyntheseService.id: `, newEmptySyntheseService.id);
  
  }  


  // bondValuesOfSyntheseServiceToForm(newEmptySyntheseService: any) {
  //   throw new Error('Method not implemented.');
  // }


  bondValuesOfSyntheseServiceToForm(syntheseServices: SyntheseServicesOfTable): void {
    this.syntheseServicesFormAttributes.forEach((attribute: string) => {
      this.editingSyntheseServicesForm.controls[attribute]
        .setValue(syntheseServices[attribute]);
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



  onClickDeleteSyntheseServices(clickedSyntheseServices: SyntheseServicesOfTable): void {

   
    if (confirm("Confirmez-vous la suppression ?")) {


      console.log("clickedSyntheseServices: ", clickedSyntheseServices);
      // Remove the syntheseServices from the UI
      this.syntheseServicesData = this.syntheseServicesData.filter((syntheseServices: SyntheseServicesOfTable) =>
        syntheseServices.id !== clickedSyntheseServices.id
      );


      // If the syntheseServices has previously been stored in database, then call the API
      if (clickedSyntheseServices.isInDatabase) {

        console.log(`clickedSyntheseServices.id_Delete: `, clickedSyntheseServices.id);

        this.syntheseServicesApiService.deleteSyntheseServices(clickedSyntheseServices.id).subscribe;
      }
    }
  }


  onClickCancelChanges(): void {
    this.selectedSyntheseServicesId = Infinity;
  }


  onClickEditSyntheseService(clickedSyntheseService: SyntheseServicesOfTable): void {
    this.selectedSyntheseServicesId = clickedSyntheseService.id;
    this.bondValuesOfSyntheseServiceToForm(clickedSyntheseService);  
  }


  onClickSaveChanges(clickedSyntheseService: SyntheseServicesOfTable): void {
    if (clickedSyntheseService.isInDatabase) {
      this.saveUpdatedSyntheseServices(clickedSyntheseService);
    } else {
      this.saveNewSyntheseServices(clickedSyntheseService);
    }
  }


  saveUpdatedSyntheseServices(clickedSyntheseServices: SyntheseServicesOfTable): void {
    let updatedSyntheseServices = this.buildSyntheseServicesWithForm();
    updatedSyntheseServices.id = clickedSyntheseServices.id;
    updatedSyntheseServices.isInDatabase = true;

    console.log(`clickedSyntheseServices.id_Update: `, clickedSyntheseServices.id);

    this.syntheseServicesApiService.updateSyntheseServices(clickedSyntheseServices.id, updatedSyntheseServices).subscribe(() => {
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
    newSyntheseServices.isInDatabase = true;
    this.syntheseServicesApiService.createSyntheseServices(newSyntheseServices).subscribe((createdSuiviId: number) => {
      newSyntheseServices.id = createdSuiviId;
      this.updateInterfaceSyntheseServicesWith(clickedSyntheseServices.id, newSyntheseServices);
      this.selectedSyntheseServicesId = Infinity;
    });
  }



}


























// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-synthese-services',
//   templateUrl: './synthese-services.component.html',
//   styleUrls: ['./synthese-services.component.scss']
// })
// export class SyntheseServicesComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
