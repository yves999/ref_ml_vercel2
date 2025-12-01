

import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { ContratSigneClientInfomation, ContratSigneClientOfTable } from '@sharedModels/contratSigneClient.models';
import { map, Observable, switchMap } from 'rxjs';
import { ReferentielInternalService } from '../../referentiel-internal.service';
import { ContratSigneClientApiService } from './contrat-signe-client-api.service';

import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'

@Component({
  selector: 'app-contrat-signe-client',
  templateUrl: './contrat-signe-client.component.html',
  styleUrls: ['./contrat-signe-client.component.scss']
})
export class ContratSigneClientComponent implements OnInit {
  [x: string]: any;


  //  identifiantEdit:  any;
 nom: string | undefined;
 prenom : string | undefined;

  familleEdit:  any;
  societeEdit:  any;

  selectedSocieteId: number = Infinity;
  selectedSocieteName$: Observable<string>;
  selectedFamilleName$: Observable<string>;
  selectedContratSigneClientId: number = Infinity;

  contratSigneClientFormAttributes: string[];
  displayedColumns: string[];
  contratSigneClientData: ContratSigneClientOfTable[];
  editingContratSigneClientForm: UntypedFormGroup  ;
  contratsigneclientService: any;
  contratSigneClient: any;

  T_typeEngagement: string = "";

  Chaine_T: string = "";
  Chaine_T2: string = " ";
  Chaine_U: string = "";

  I: number = 0;
  J: number = 0;

  identifiantEdit:  any;
  statutBackendData: any[] =[];
  societeBackendData: any[] =[];
  rechercheBackendData: any[] =[];


  constructor(private contratSigneClientApiService: ContratSigneClientApiService,
    private referentielInternalService: ReferentielInternalService,
    private formBuilder: UntypedFormBuilder,private router: Router) {

      this.referentielInternalService.selectedSocieteId$.subscribe(
        (selectedSocieteId: number) => this.selectedSocieteId = selectedSocieteId
      )
      this.selectedSocieteName$ = this.referentielInternalService.selectedSocieteName$;
      this.selectedFamilleName$ = this.referentielInternalService.selectedFamilleName$;

      this.contratSigneClientFormAttributes = [
        "typeEngagement",
        "conclu",
        "echeance",
        "documentContractuel",
        "documentContractuel_2",
      ];

      this.displayedColumns = [... this.contratSigneClientFormAttributes];
      this.displayedColumns.push("buttons");

      this.contratSigneClientData = [];

      this.editingContratSigneClientForm = this.formBuilder.group({
        typeEngagement: "",
        conclu: "",
        echeance: "",
        documentContractuel: "",
        documentContractuel_2: "",
      })

  } // constructor

    
// ngOnInit()
// permet d'initialiser le programme

  ngOnInit(): void {


        this.identifiantEdit = localStorage.getItem('identifiantEdit');

          //  getNomPrenom  

          this.contratSigneClientApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                    this.nom = (res.data[0].nom);          
                    this.prenom = (res.data[0].prenom);                                    
                    const now = new Date();
                    const dateFr = now.toLocaleString('fr-FR', {
                      dateStyle: 'short',
                      timeStyle: 'short'
                    });                   
                    console.log ("Page principale de l'onglet 'Contrats signés': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   
                    
                    // remplissageJournalLog

                    this.contratSigneClientApiService.remplissageJournalLog("Page principale de l'onglet 'Contrats signés': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('remplissageJournalLog: ' , res); 
                                               
                    })  // remplissageJournalLog                      
                    
            })    //  getNomPrenom  



     // remplissageHistoriquePage    

     this.contratSigneClientApiService.remplissageHistoriquePage("Onglet Contrats signés avec le client").subscribe
     ((res: any) => {
        //  console.log ('resRemplissageHistoriquePage: ' , res);                        
     })  // remplissageHistoriquePage  


    this.identifiantEdit = localStorage.getItem('identifiantEdit');
    // console.log ('identifiantEdit: ', this.identifiantEdit);

    this.contratSigneClientApiService.getStatut(this.identifiantEdit).subscribe((res: any) => {
      this.statutBackendData = res.data;

      // console.log ('res.data[0].statut: ', (res.data[0].statut));

      // console.log ('statutBackendData[0].statut: ', (this.statutBackendData[0].statut));

    })


    this.contratSigneClientApiService.getFamille(this.selectedSocieteId).subscribe((res: any) => {
      this.societeBackendData = res.data;
  
      this.familleEdit = res.data[0].famille;
  
      // console.log ('res.data[0].famille: ', (res.data[0].famille));
  
      // console.log ('societeBackendData[0].famille: ', (this.societeBackendData[0].famille));
  
    })
    
  this.contratSigneClientApiService.getSociete(this.selectedSocieteId).subscribe((res: any) => {
    this.societeBackendData = res.data;

    this.societeEdit = res.data[0].societe;

    // console.log ('res.data[0].societe: ', (res.data[0].societe));

    // console.log ('societeBackendData[0].societe: ', (this.societeBackendData[0].societe));

  })

  
    let contratSigneClientData$ = this.referentielInternalService.selectedSocieteId$.pipe(
      switchMap((selectedSocieteId: number) =>
        this.contratSigneClientApiService.getContratSigneClientInfomation(selectedSocieteId).pipe(
          map((contratSigneClient: ContratSigneClientInfomation[]) =>
            // Add a isInDatabaseParam
            contratSigneClient.map((contratSigneClient: ContratSigneClientInfomation): ContratSigneClientOfTable => {
              let contratSigneClientTable = {} as ContratSigneClientOfTable;
              contratSigneClientTable = { ...contratSigneClient, isInDatabase: true }
               
              //  console.log ("contratSigneClientTable: ", contratSigneClientTable)

              return contratSigneClientTable;
             })
          )
        )
      )
    )

    contratSigneClientData$.subscribe((contratSigneClientData: ContratSigneClientOfTable[]) => {
      this.contratSigneClientData = contratSigneClientData;      

      //  console.log ("contratSigneClientData$: ", contratSigneClientData$)

    });

 }

 addNewEmptyRowToTable(): void {
  alert( " Bouton 'Créer un enregistrement' Inactif ");
}


  // addNewEmptyRowToTable2()
  // permet de créer un enregistrement concernant l'onglet 'Contrats signés'


 addNewEmptyRowToTable2(): void { 

   //  getNomPrenom    

   this.contratSigneClientApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
            
                        this.nom = (res.data[0].nom);          
                        this.prenom = (res.data[0].prenom);                                    
                        const now = new Date();
                        const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
                        });    
                        console.log ("Création d'un enregistrement, concernant l'onglet 'Contrats signés': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                        // remplissageJournalLog

                        this.contratSigneClientApiService.remplissageJournalLog("Création d'un enregistrement, concernant l'onglet 'Contrats signés': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res); 

                        })  // remplissageJournalLog
                        
    })    //  getNomPrenom  
    

  let newEmptyContratSigneClient: ContratSigneClientOfTable = {
    "typeEngagement": "",
    // "typeEngagement": this.Apos(),
    "conclu": "",
    "echeance": "",
    "documentContractuel": "",
    "id": this.getMaxContratSigneClientId() + 1,
    "indicateurId": Number(this.selectedSocieteId),
    "isInDatabase": false,
  }

  // this.T_principaleAction = this.partenaireForm.controls['principaleAction'].value;

  // this.Apostrophe(this.partenaireForm.controls['principaleAction'].value);
  // this.partenaireForm.controls['principaleAction'].setValue(this.Chaine_T);

  // "typeEngagement": this.Apostrophe(typeEngagement)


  this.contratSigneClientData = [... this.contratSigneClientData, newEmptyContratSigneClient];
  this.selectedContratSigneClientId = newEmptyContratSigneClient.id;
  this.bondValuesOfContratSigneClientToForm(newEmptyContratSigneClient);

  // console.log(`newEmptyContratSigneClient.id: `, newEmptyContratSigneClient.id);

  let updatedContratSigneClient = this.buildContratSigneClientWithForm();

  this.contratSigneClientApiService.updatePartenaireInfomation(this.selectedSocieteId,updatedContratSigneClient).subscribe(() => {
    // console.log ("this.selectedSocieteId_updatePartenaireInfomation : "  + this.selectedSocieteId);
  });
  
  // location.reload();


}  

// editingContratSigneClientForm

  // Apos(): string {

  //   this.Apostrophe(this.editingContratSigneClientForm.controls['typeEngagement'].value);

  //   console.log("this.Chaine_T: ",this.Chaine_T)

  //   return ( this.Chaine_T );
  //   // throw new Error('Method not implemented.');
  // }



    getMaxContratSigneClientId(): number {
      if (!this.contratSigneClientData.length) {
        return 1
      }
      let maxContratSigneClientId: number = this.contratSigneClientData.reduce(
        (previousContratSigneClient: ContratSigneClientOfTable, currentContratSigneClient: ContratSigneClientOfTable) => {
          return previousContratSigneClient.id < currentContratSigneClient.id ?
          currentContratSigneClient : previousContratSigneClient;
        }
      ).id
      return maxContratSigneClientId;
    }


    bondValuesOfContratSigneClientToForm(contratSigneClient: ContratSigneClientOfTable): void {
      this.contratSigneClientFormAttributes.forEach((attribute: string) => {

        this.editingContratSigneClientForm.controls[attribute]
        .setValue(contratSigneClient[attribute]);

        //  console.log("attribute2: ",this.editingContratSigneClientForm.controls[attribute].value)

        // if (this.editingContratSigneClientForm.controls[attribute].value === this.editingContratSigneClientForm.controls['typeEngagement'].value) {

        //   this.Apostrophe(this.editingContratSigneClientForm.controls['typeEngagement'].value);

        //   this.editingContratSigneClientForm.controls[attribute]
        //   .setValue(contratSigneClient[this.Chaine_T]);

        //   console.log("this.Chaine_T2: ",this.Chaine_T)

        // }  
        // else {
        //   this.editingContratSigneClientForm.controls[attribute]
        //     .setValue(contratSigneClient[attribute]);
        // }    
        


      });
    }

  onClickEditContratSigneClient() {
      alert( " Bouton 'Editer l'enregistrement' Inactif ");
    }  
  
  
  // onClickEditContratSigneClient2
  // permet d'éditer l'enregistrement de l'onglet 'Contrats signés' 

  onClickEditContratSigneClient2(clickedContratSigneClient: ContratSigneClientOfTable): void {

     //  getNomPrenom    

    this.contratSigneClientApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
            
             this.nom = (res.data[0].nom);          
             this.prenom = (res.data[0].prenom);                                    
             const now = new Date();
             const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
              });    
              console.log ("Edition de l'enregistrement de l'onglet 'Contrats signés': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

              // remplissageJournalLog

              this.contratSigneClientApiService.remplissageJournalLog("Edition de l'enregistrement de l'onglet 'Contrats signés': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res); 

               })  // remplissageJournalLog
                        
    })  //  getNomPrenom  

    this.selectedContratSigneClientId = clickedContratSigneClient.id;

    // console.log("this.selectedContratSigneClientId: ", this.selectedContratSigneClientId);
    this.bondValuesOfContratSigneClientToForm(clickedContratSigneClient);  

  }  // onClickEditContratSigneClient2
  
 onClickDeleteContratSigneClient() {
  alert( " Bouton 'Supprimer l'enregistrement' Inactif ");
} 

 //  onClickDeleteContratSigneClient2
  // permet de supprimer l'enregistrement de l'onglet 'Contrats signés'

  onClickDeleteContratSigneClient2(clickedContratSigneClient: ContratSigneClientOfTable): void {  
    
    
     //  getNomPrenom    

    this.contratSigneClientApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
            
             this.nom = (res.data[0].nom);          
             this.prenom = (res.data[0].prenom);                                    
             const now = new Date();
             const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
              });    
              console.log ("Suppression de l'enregistrement de l'onglet 'Contrats signés': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

              // remplissageJournalLog

              this.contratSigneClientApiService.remplissageJournalLog("Suppression de l'enregistrement de l'onglet 'Contrats signés': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res); 

               })  // remplissageJournalLog
                        
    })    //  getNomPrenom       

    if (confirm("Confirmez-vous la suppression ?")) {

      // console.log("clickedContratSigneClient: ", clickedContratSigneClient);
      // Remove the contratSigneClient from the UI

      this.contratSigneClientData = this.contratSigneClientData.filter((contratSigneClient: ContratSigneClientOfTable) =>
        contratSigneClient.id !== clickedContratSigneClient.id
      );

      // If the contratSigneClient has previously been stored in database, then call the API

      if (clickedContratSigneClient.isInDatabase) {

        // console.log(`clickedContratSigneClient.id: `, clickedContratSigneClient.id);

        this.contratSigneClientApiService.deleteContratSigneClient(clickedContratSigneClient.id).subscribe();
      }

      let updatedContratSigneClient = this.buildContratSigneClientWithForm();

      this.contratSigneClientApiService.updatePartenaireInfomation(this.selectedSocieteId,updatedContratSigneClient).subscribe(() => {
        // console.log ("this.selectedSocieteId_updatePartenaireInfomation : "  + this.selectedSocieteId);
      });
      
       // location.reload();

    }

  } // onClickDeleteContratSigneClient2


  saveUpdatedContratSigneClient(clickedContratSigneClient: ContratSigneClientOfTable): void {
    let updatedContratSigneClient = this.buildContratSigneClientWithForm();
    updatedContratSigneClient.id = clickedContratSigneClient.id;

    this.T_typeEngagement = updatedContratSigneClient.typeEngagement;

    this.VerifNul(updatedContratSigneClient.typeEngagement);
    updatedContratSigneClient.typeEngagement  = this.Chaine_U;
    this.Apostrophe(updatedContratSigneClient.typeEngagement);
    updatedContratSigneClient.typeEngagement  = this.Chaine_T;

    // console.log("this.Chaine_T24: ",this.Chaine_T)

    // console.log("this.Chaine_T26: ",this.Chaine_T)

   
    // console.log("clickedContratSigneClient.id: ",clickedContratSigneClient.id)


    // console.log("this.Chaine_T262: ",this.Chaine_T)
    
    updatedContratSigneClient.isInDatabase = true;

    // console.log("this.Chaine_T264: ",this.Chaine_T)


    this.contratSigneClientApiService.updateContratSigneClient(clickedContratSigneClient.id, updatedContratSigneClient).subscribe(() => {

          updatedContratSigneClient.typeEngagement  = this.T_typeEngagement;
          this.updateInterfaceContratSigneClientWith(clickedContratSigneClient.id, updatedContratSigneClient);
          this.selectedContratSigneClientId = Infinity;    
            
          // this.contratSigneClientApiService.updatePartenaireInfomation(this.selectedSocieteId,updatedContratSigneClient).subscribe(() => {
          //   console.log ("this.selectedSocieteId_updatePartenaireInfomation : "  + this.selectedSocieteId);
          // });
          
          // // location.reload();

    });

    // console.log("this.Chaine_T266: ",this.Chaine_T)

    // console.log("this.Chaine_T268: ",this.Chaine_T)
    
  //   updatedContact.isInDatabase = true;
  //   this.contactsPartenairesApiService.updateContact(clickedContact.id, updatedContact).subscribe(() => {
  //     this.updateInterfaceContactWith(clickedContact.id, updatedContact);
  //     this.selectedContactId = Infinity;
  //   });

    // this.router.navigate(['/referentiel']).then(() => { window.location.reload(); });
  }



  // saveUpdatedContact(clickedContact: ContactPartenaireOfTable): void {
  //   let updatedContact = this.buildContactWithForm();
  //   updatedContact.id = clickedContact.id;

  //   this.Apostrophe(updatedContact.nom);
  //   updatedContact.nom  = this.Chaine_T;
    
  //   this.Apostrophe(updatedContact.prenom);
  //   updatedContact.prenom  = this.Chaine_T;

  //   this.Apostrophe(updatedContact.fonction);
  //   updatedContact.fonction  = this.Chaine_T;

  //   this.Apostrophe(updatedContact.direction);
  //   updatedContact.direction  = this.Chaine_T;
    
  //   this.Apostrophe(updatedContact.email);
  //   updatedContact.email  = this.Chaine_T;

  //   this.Apostrophe(updatedContact.telephoneMobile);
  //   updatedContact.telephoneMobile  = this.Chaine_T;

  //   this.Apostrophe(updatedContact.telephoneFixe);
  //   updatedContact.telephoneFixe  = this.Chaine_T;

  //   this.Apostrophe(updatedContact.probleme);
  //   updatedContact.probleme  = this.Chaine_T;

  //   this.Apostrophe(updatedContact.nom);
  //   updatedContact.nom  = this.Chaine_T;



  //   updatedContact.isInDatabase = true;
  //   this.contactsPartenairesApiService.updateContact(clickedContact.id, updatedContact).subscribe(() => {
  //     this.updateInterfaceContactWith(clickedContact.id, updatedContact);
  //     this.selectedContactId = Infinity;
  //   });
  // }




  updateInterfaceContratSigneClientWith(
    interfaceContratSigneClientId: number,
    newContratSigneClient: ContratSigneClientOfTable): void {

      // console.log("T28: ")


    this.contratSigneClientData = this.contratSigneClientData.map((contratSigneClient: ContratSigneClientOfTable) => {
      if (contratSigneClient.id !== interfaceContratSigneClientId) {
        return contratSigneClient;
      }
      return newContratSigneClient;
    });

    

  }
  

  // updateInterfaceContactWith(
  //   interfaceContactId: number,
  //   newContact: ContactPartenaireOfTable): void {
  //   this.contactsData = this.contactsData.map((contact: ContactPartenaireOfTable) => {
  //     if (contact.id !== interfaceContactId) {
  //       return contact;
  //     }
  //     return newContact;
  //   });
  // }







  
 buildContratSigneClientWithForm(): ContratSigneClientOfTable {
  let newContratSigneClient= {} as ContratSigneClientOfTable;
  this.contratSigneClientFormAttributes.forEach((attribute: string) => {

    newContratSigneClient[attribute] = this.editingContratSigneClientForm.get(attribute)?.value;

    // console.log("attribute24: ",this.editingContratSigneClientForm.controls[attribute].value)

  })
  return newContratSigneClient
}


// buildContactWithForm(): ContactPartenaireOfTable {
//   let newContact= {} as ContactPartenaireOfTable;
//   this.contactFormAttributes.forEach((attribute: string) => {
//     newContact[attribute] = this.editingContractForm.get(attribute)?.value;
//   })
//   return newContact
// }

 // onClickSaveChanges
  // permet de mettre à jour les données de l'enregistrement
  //  de l'onglet 'Contrats signés'

  onClickSaveChanges(clickedContratSigneClient: ContratSigneClientOfTable): void {
    
        this.contratSigneClientApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
            
                        this.nom = (res.data[0].nom);          
                        this.prenom = (res.data[0].prenom);                                    
                        const now = new Date();
                        const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
                        });    
                        console.log ("Mise à jour les données de l'enregistrement de l'onglet 'Contrats signés': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                        // remplissageJournalLog

                        this.contratSigneClientApiService.remplissageJournalLog("Mise à jour les données de l'enregistrement de l'onglet 'Contrats signés': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res); 

                        })  // remplissageJournalLog
                        
        })    //  getNomPrenom  


    if (clickedContratSigneClient.isInDatabase) {
      this.saveUpdatedContratSigneClient(clickedContratSigneClient);
      // console.log("T29: ");
    } else {
      this.saveNewContratSigneClient(clickedContratSigneClient);
    }
    let updatedContratSigneClient = this.buildContratSigneClientWithForm();

    this.contratSigneClientApiService.updatePartenaireInfomation(this.selectedSocieteId,updatedContratSigneClient).subscribe(() => {
              // console.log ("this.selectedSocieteId_updatePartenaireInfomation : "  + this.selectedSocieteId);
            });
            
            // location.reload();

  } // onClickSaveChanges


  // onClickSaveChanges(clickedContact: ContactPartenaireOfTable): void {
  //   if (clickedContact.isInDatabase) {
  //     this.saveUpdatedContact(clickedContact);
  //   } else {
  //     this.saveNewContact(clickedContact);
  //   }
  // }

// onClickCancelChanges
  // permet d'annuler la mise à jour des données de l'enregistrement
  //  de l'onglet 'Contrats signés'

  onClickCancelChanges(): void {

       //  getNomPrenom    

    this.contratSigneClientApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
            
                        this.nom = (res.data[0].nom);          
                        this.prenom = (res.data[0].prenom);                                    
                        const now = new Date();
                        const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
                        });    
                        console.log ("Annulation de la mise à jour les données de l'enregistrement de l'onglet 'Contrats signés': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                        // remplissageJournalLog

                        this.contratSigneClientApiService.remplissageJournalLog("Annulation de la mise à jour les données de l'enregistrement de l'onglet 'Contrats signés': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res); 

                        })  // remplissageJournalLog
                        
    })    //  getNomPrenom  



       this.selectedContratSigneClientId = Infinity;

  } // onClickCancelChanges
  
  saveNewContratSigneClient(clickedContratSigneClient: ContratSigneClientOfTable): void {
    let newContratSigneClient = this.buildContratSigneClientWithForm();
    this.referentielInternalService.selectedSocieteId$.subscribe(
      (selectedSocieteId: number) => newContratSigneClient.indicateurId = selectedSocieteId
    );


    this.T_typeEngagement = newContratSigneClient.typeEngagement;

    this.VerifNul(newContratSigneClient.typeEngagement);
    newContratSigneClient.typeEngagement  = this.Chaine_U;
    this.Apostrophe(newContratSigneClient.typeEngagement);
    newContratSigneClient.typeEngagement  = this.Chaine_T;

    // console.log("typeEngagement: ",this.Chaine_T)

    newContratSigneClient.isInDatabase = true;
    this.contratSigneClientApiService.createContratSigneClient(newContratSigneClient).subscribe((createdSuiviId: number) => {
      newContratSigneClient.id = createdSuiviId;

      newContratSigneClient.typeEngagement  = this.T_typeEngagement;

      this.updateInterfaceContratSigneClientWith(clickedContratSigneClient.id, newContratSigneClient);
      this.selectedContratSigneClientId = Infinity;
    });

    // this.router.navigate(['/referentiel']).then(() => { window.location.reload(); });
  }


  
// onExcel() 
// permet de créer un fichier 'Excel' contenant la description complète 
// de l'onglet 'Contrats signés'


  onExcel() {

    //  getNomPrenom

    this.contratSigneClientApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                this.nom = (res.data[0].nom);          
                this.prenom = (res.data[0].prenom);                                    
                const now = new Date();
                const dateFr = now.toLocaleString('fr-FR', {
                  dateStyle: 'short',
                  timeStyle: 'short'
                });                   
                console.log ("Création d'un fichier 'Excel' contenant la description complète de l'onglet 'Contrats signés' du contrat sélectionné': ",
                    this.nom + ' ' + this.prenom + ' ' +   dateFr );   
                
                  // remplissageJournalLog   

                this.contratSigneClientApiService.remplissageJournalLog("Création d'un fichier 'Excel' contenant la description complète de l'onglet 'Contrats signés' du contrat sélectionné': "
                  +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                    ((res: any) => {
                    // console.log ('remplissageJournalLog: ' , res);    
                      
                })  // remplissageJournalLog 

      }) //  getNomPrenom

    
    // console.log ("onExcel()");

    // console.log ("this.selectedSocieteId :" + this.selectedSocieteId);
        
    this.contratSigneClientApiService.getRecherche(this.selectedSocieteId).subscribe((res: any) => {
      this.rechercheBackendData = res.data;
      // console.log ('res.data: ', res.data);            
        
     // Création du workbook Excel

        const workbook = new Excel.Workbook();

        //  const worksheet = workbook.addWorksheet(sheetName);

            const usagers  = workbook.addWorksheet('Usagers');
            const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
            const EXCEL_EXTENSION = '.xlsx';

        let excelFileName: string = "FichierContratSigne";

        usagers.getColumn("A").width = 60;
        usagers.getColumn("B").width = 60;
        usagers.getColumn("C").width = 100;
        usagers.getColumn("D").width = 30;
        usagers.getColumn("E").width = 30;
        usagers.getColumn("F").width = 30;

        usagers.getCell('A1').value = "Nom du partenaire";
        usagers.getCell('B1').value = "Contrat de service";
        usagers.getCell('C1').value = "Contrat/Convention";
        usagers.getCell('D1').value = "Conclu le";
        usagers.getCell('E1').value = "Echéance";
        usagers.getCell('F1').value = "N° Colibri";
    
      
        usagers.getCell('A1').font = {bold:true};
        usagers.getCell('B1').font = {bold:true};
        usagers.getCell('C1').font = {bold:true};
        usagers.getCell('D1').font = {bold:true};
        usagers.getCell('E1').font = {bold:true};
        usagers.getCell('F1').font = {bold:true};


        usagers.getCell('A1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        usagers.getCell('B1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        usagers.getCell('C1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        usagers.getCell('D1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        usagers.getCell('E1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        usagers.getCell('F1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
       

         let ligne = 2;

          // console.log ('this.rechercheBackendDataEXCEL2: ', this.rechercheBackendData);

   
          // this.rechercheBackendData.forEach(function (rechercheBackendData) {          

           this.rechercheBackendData.forEach(function (rechercheBackendData) {      
                          
                //  console.log ('rechercheBackendDataEXCEL3: ', rechercheBackendData);
    
                usagers.getCell(ligne,1).value = rechercheBackendData.famille;
                usagers.getCell(ligne,2).value = rechercheBackendData.societe;
                usagers.getCell(ligne,3).value = rechercheBackendData.typeEngagement;
                usagers.getCell(ligne,4).value = rechercheBackendData.conclu;
                // usagers.getCell(ligne,4).value = rechercheBackendData.conclu.toLocaleDateString('fr', { day: 'numeric' });
                usagers.getCell(ligne,5).value = rechercheBackendData.echeance;
                usagers.getCell(ligne,6).value = rechercheBackendData.documentContractuel;                      
                                
                usagers.getCell(ligne,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                usagers.getCell(ligne,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                usagers.getCell(ligne,3).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                usagers.getCell(ligne,4).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                usagers.getCell(ligne,5).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                usagers.getCell(ligne,6).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                
                ligne ++;
    
            });

            /*Save Excel File*/
         workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
          const blob = new Blob([data], { type: EXCEL_TYPE });
          saveAs(blob, excelFileName + EXCEL_EXTENSION);
        });

      })
}  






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

            if (Chaine_U === null) {

              this.Chaine_U = " ";

            }
            else {

              this.Chaine_U = Chaine_U;

            }
    
      }

  }
