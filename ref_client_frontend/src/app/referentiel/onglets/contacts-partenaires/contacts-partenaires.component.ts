import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { ContactPartenaire, ContactPartenaireOfTable } from '@sharedModels/contactPartenaire.models';
import { map, Observable, switchMap } from 'rxjs';
import { ReferentielInternalService } from '../../referentiel-internal.service';
import { ContactsPartenairesApiService } from './contacts-partenaires-api.service';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'

// import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-contacts-partenaires',
  templateUrl: './contacts-partenaires.component.html',
  styleUrls: ['./contacts-partenaires.component.scss']
})
export class ContactsPartenairesComponent implements OnInit {

  
//  identifiantEdit:  any;
 nom: string | undefined;
 prenom : string | undefined;

 familleEdit:  any;
 societeEdit:  any;  

T_nom: string = "";
T_prenom: string = "";
T_fonction: string = "";
T_direction: string = "";
T_email: string = "";
T_telephoneMobile: string = "";
T_telephoneFixe: string = "";
T_probleme: string = "";

 activitiesBackendData: any[] =[];  


  Chaine_T: string = "";
  Chaine_T2: string = " ";

  Chaine_U: string = "";

  I: number = 0;
  J: number = 0;

  identifiantEdit:  any;

  statutBackendData: any[] =[];
  rechercheBackendData: any[] =[];

  selectedSocieteId: number = Infinity;
  selectedSocieteName$: Observable<string>;
  selectedFamilleName$: Observable<string>;
  selectedContactId: number = Infinity;

  contactFormAttributes: string[];
  displayedColumns: string[];
  contactsData: ContactPartenaireOfTable[];
  editingContractForm: UntypedFormGroup;
  contactsPartenairesService: any;
  service: any;

  constructor(
    private contactsPartenairesApiService: ContactsPartenairesApiService,
    private referentielInternalService: ReferentielInternalService,
    private formBuilder: UntypedFormBuilder,
  ) {

    this.referentielInternalService.selectedSocieteId$.subscribe(
      (selectedSocieteId: number) => this.selectedSocieteId = selectedSocieteId
    )
    this.selectedSocieteName$ = this.referentielInternalService.selectedSocieteName$; 
    this.selectedFamilleName$ = this.referentielInternalService.selectedFamilleName$;

    this.contactFormAttributes = [
      "nom",
      "prenom",
      "fonction",
      "direction",
      "email",
      "envoiCommunication",
      "telephoneMobile",
      "telephoneFixe",
      "probleme",
    ];

    this.displayedColumns = [... this.contactFormAttributes];    
    this.displayedColumns.push("buttons");

    this.contactsData = [];

    this.editingContractForm = this.formBuilder.group({
      nom: "",
      prenom: "",
      fonction: "",
      direction: "",
      email: "",
      envoiCommunication:"",
      telephoneMobile: "",
      telephoneFixe: "",
      probleme: "",
    })

     // remplissageHistoriquePage 

    //  console.log ("resRemplissageHistoriquePage_Onglet Contacts partenaires"); 
  
    //  this.service.remplissageHistoriquePage("Onglet Contacts partenaires").subscribe
    //  ((res: any) => {
    //      console.log ('resRemplissageHistoriquePage: ' + res);                        
    //  })  //remplissageHistoriquePage  


  } // constructor


// ngOnInit()
// permet d'initialiser le programme

  ngOnInit(): void {


      this.identifiantEdit = localStorage.getItem('identifiantEdit');

          //  getNomPrenom  

          this.contactsPartenairesApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                    this.nom = (res.data[0].nom);          
                    this.prenom = (res.data[0].prenom);                                    
                    const now = new Date();
                    const dateFr = now.toLocaleString('fr-FR', {
                      dateStyle: 'short',
                      timeStyle: 'short'
                    });                   
                    console.log ("Page principale de l'onglet 'Contacts partenaires': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   
                    
                    // remplissageJournalLog

                    this.contactsPartenairesApiService.remplissageJournalLog("Page principale de l'onglet 'Contacts partenaires': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('remplissageJournalLog: ' , res); 
                                               
                    })  // remplissageJournalLog                      
                    
            })  //  getNomPrenom  




      // remplissageHistoriquePage 

      this.contactsPartenairesApiService.remplissageHistoriquePage("Onglet Contacts partenaires").subscribe
      ((res: any) => {
          // console.log ('resRemplissageHistoriquePage: ' + res);                        
      })  //remplissageHistoriquePage        

      //  console.log ('ngOnInit-contacts-partenaires.component');


      this.identifiantEdit = localStorage.getItem('identifiantEdit');
      // console.log ('identifiantEdit: ', this.identifiantEdit);

      this.contactsPartenairesApiService.getStatut(this.identifiantEdit).subscribe((res: any) => {
          this.statutBackendData = res.data;

          // console.log ('res.data[0].statut: ', (res.data[0].statut));

          // console.log ('statutBackendData[0].statut: ', (this.statutBackendData[0].statut));
        
          this.contactsPartenairesApiService.getAllDataCommunicationDISI().subscribe((res: any) => {
            this.activitiesBackendData = res.data;
          })

      })

      this.contactsPartenairesApiService.getFamille(this.selectedSocieteId).subscribe((res: any) => {
        this.activitiesBackendData = res.data;
    
        this.familleEdit = res.data[0].famille;
    
        // console.log ('res.data[0].famille: ', (res.data[0].famille));
    
        // console.log ('societeBackendData[0].famille: ', (this.activitiesBackendData[0].famille));
    
      })

      this.contactsPartenairesApiService.getSociete(this.selectedSocieteId).subscribe((res: any) => {
        this.activitiesBackendData = res.data;
    
        this.societeEdit = res.data[0].societe;
    
        // console.log ('res.data[0].societe: ', (res.data[0].societe));
    
        // console.log ('societeBackendData[0].societe: ', (this.activitiesBackendData[0].societe));
    
      })


    let contactsData$ = this.referentielInternalService.selectedSocieteId$.pipe(
      switchMap((selectedSocieteId: number) =>
        this.contactsPartenairesApiService.getContactsOfSociete(selectedSocieteId).pipe(
          map((contacts: ContactPartenaire[]) =>
            // Add a isInDatabaseParam
            contacts.map((contact: ContactPartenaire): ContactPartenaireOfTable => {
              let contactTable = {} as ContactPartenaireOfTable;
              contactTable = { ...contact, isInDatabase: true }
              // console.log(`contactTable888: `, contactTable);
              
              return contactTable;
            })
          )
        )
      )
    )

    contactsData$.subscribe((contactsData: ContactPartenaireOfTable[]) => {
      this.contactsData = contactsData;
    });

  
  }  // ngOnInit

  onClickDeleteContact() {
    alert( " Bouton 'Supprimer l'enregistrement' Inactif ");
  }  

  // onClickDeleteContact2
  // permet de supprimer l'enregistrement de l'onglet 'Contacts partenaires'

  onClickDeleteContact2(clickedContact: ContactPartenaireOfTable): void {


     //  getNomPrenom    

    this.contactsPartenairesApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
            
             this.nom = (res.data[0].nom);          
             this.prenom = (res.data[0].prenom);                                    
             const now = new Date();
             const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
              });    
              console.log ("Suppression de l'enregistrement de l'onglet 'Contacts partenaires': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

              // remplissageJournalLog

              this.contactsPartenairesApiService.remplissageJournalLog("Suppression de l'enregistrement de l'onglet 'Contacts partenaires': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res); 

               })  // remplissageJournalLog
                        
    })    //  getNomPrenom            

    if (confirm("Confirmez-vous la suppression ?")) {
      // Remove the contact from the UI

      // console.log(`clickedContact_delete: ` , clickedContact);


      this.contactsData = this.contactsData.filter((contact: ContactPartenaireOfTable) =>
        contact.id !== clickedContact.id
      );

      // console.log(`this.contactsData_delete: `, this.contactsData);

      // If the contact has previously been stored in database, then call the API
      if (clickedContact.isInDatabase) {

        // console.log(`clickedContact888.id_delete: `, clickedContact.id);

        this.contactsPartenairesApiService.deleteContact(clickedContact.id).subscribe();
      }

      let updatedContact = this.buildContactWithForm();

      
      // console.log(`updatedContact_delete: `, updatedContact);



      this.contactsPartenairesApiService.updatePartenaireInfomation(this.selectedSocieteId,updatedContact).subscribe(() => {
          // console.log ("this.selectedSocieteId_updatePartenaireInfomation : "  + this.selectedSocieteId);
        });
        
        // location.reload();
    }

  } // onClickDeleteContact2

  onClickEditContact() {
    alert( " Bouton 'Editer l'enregistrement' Inactif ");
  }  

  //  onClickEditContact2
  // permet d'éditer l'enregistrement de l'onglet 'Contacts partenaires'
  
  onClickEditContact2(clickedContact: ContactPartenaireOfTable): void {

   //  getNomPrenom    

    this.contactsPartenairesApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
            
             this.nom = (res.data[0].nom);          
             this.prenom = (res.data[0].prenom);                                    
             const now = new Date();
             const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
              });    
              console.log ("Edition de l'enregistrement de l'onglet 'Contacts partenaires': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

              // remplissageJournalLog

              this.contactsPartenairesApiService.remplissageJournalLog("Edition de l'enregistrement de l'onglet 'Contacts partenaires': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res); 

               })  // remplissageJournalLog
                        
    })    //  getNomPrenom    

    this.selectedContactId = clickedContact.id;
    this.bondValuesOfContactToForm(clickedContact); 

  } //  onClickEditContact2


  bondValuesOfContactToForm(contact: ContactPartenaireOfTable): void {
    this.contactFormAttributes.forEach((attribute: string) => {
      this.editingContractForm.controls[attribute]
        .setValue(contact[attribute]);
    });
  }

  buildContactWithForm(): ContactPartenaireOfTable {
    let newContact= {} as ContactPartenaireOfTable;
    this.contactFormAttributes.forEach((attribute: string) => {
      newContact[attribute] = this.editingContractForm.get(attribute)?.value;
    })

    // console.log(`newContact_delete: `, newContact);

    return newContact
  }

  updateInterfaceContactWith(
    interfaceContactId: number,
    newContact: ContactPartenaireOfTable): void {
    this.contactsData = this.contactsData.map((contact: ContactPartenaireOfTable) => {
      if (contact.id !== interfaceContactId) {
        return contact;
      }
      return newContact;
    });
  }

  saveNewContact(clickedContact: ContactPartenaireOfTable): void {


    // "nom": "",
    // "prenom": "",
    // "fonction": "",
    // "direction": "",
    // "email": "",
    // "telephoneMobile": "",
    // "telephoneFixe": "",
    // "probleme": "",



    let newContact = this.buildContactWithForm();
    this.referentielInternalService.selectedSocieteId$.subscribe(
      (selectedSocieteId: number) => newContact.indicateurId = selectedSocieteId
    );


    this.T_nom =  newContact.nom;
    
    this.VerifNul(newContact.nom);
    newContact.nom  = this.Chaine_U;
    this.Apostrophe( newContact.nom);
    newContact.nom  = this.Chaine_T;

    this.T_prenom =  newContact.prenom;

    this.VerifNul(newContact.prenom);
    newContact.prenom  = this.Chaine_U;
    this.Apostrophe( newContact.prenom);
    newContact.prenom  = this.Chaine_T;

    this.T_fonction =  newContact.fonction;

    this.VerifNul(newContact.fonction);
    newContact.fonction  = this.Chaine_U;
    this.Apostrophe(newContact.fonction);
    newContact.fonction  = this.Chaine_T;
    
    this.T_direction =  newContact.direction;

    this.VerifNul(newContact.direction);
    newContact.direction = this.Chaine_U;
    this.Apostrophe( newContact.direction);
    newContact.direction  = this.Chaine_T;

    this.T_email =  newContact.email;
    
    this.VerifNul(newContact.email);
    newContact.email  = this.Chaine_U;
    this.Apostrophe( newContact.email);
    newContact.email  = this.Chaine_T;

    this.T_telephoneMobile =  newContact.telephoneMobile;

    this.VerifNul(newContact.telephoneMobile);
    newContact.telephoneMobile  = this.Chaine_U;
    this.Apostrophe( newContact.telephoneMobile);
    newContact.telephoneMobile  = this.Chaine_T;

    this.T_telephoneFixe =  newContact.telephoneFixe;

    this.VerifNul(newContact.telephoneFixe);
    newContact.telephoneFixe  = this.Chaine_U;
    this.Apostrophe( newContact.telephoneFixe);
    newContact.telephoneFixe  = this.Chaine_T;

    this.T_probleme =  newContact.probleme;

    this.VerifNul(newContact.probleme);
    newContact.probleme  = this.Chaine_U;
    this.Apostrophe( newContact.probleme);
    newContact.probleme  = this.Chaine_T;
   

    newContact.isInDatabase = true;
    this.contactsPartenairesApiService.createContact(newContact).subscribe((createdContactId: number) => {
      newContact.id = createdContactId;

      newContact.nom  = this.T_nom;
      newContact.prenom  = this.T_prenom;
      newContact.fonction  = this.T_fonction;
      newContact.direction  = this.T_direction;
      newContact.email  = this.T_email;
      newContact.telephoneMobile  = this.T_telephoneMobile;
      newContact.telephoneFixe  = this.T_telephoneFixe;
      newContact.probleme  = this.T_probleme;

      this.updateInterfaceContactWith(clickedContact.id, newContact);
      this.selectedContactId = Infinity;
    });
  }

  saveUpdatedContact(clickedContact: ContactPartenaireOfTable): void {
    let updatedContact = this.buildContactWithForm();
    updatedContact.id = clickedContact.id;

    this.T_nom =  updatedContact.nom;

    this.VerifNul(updatedContact.nom);
    updatedContact.nom  = this.Chaine_U;
    this.Apostrophe( updatedContact.nom);
    updatedContact.nom  = this.Chaine_T;

    this.T_prenom =  updatedContact.prenom;

    this.VerifNul(updatedContact.prenom);
    updatedContact.prenom  = this.Chaine_U;
    this.Apostrophe( updatedContact.prenom);
    updatedContact.prenom  = this.Chaine_T;

    this.T_fonction =  updatedContact.fonction;

    this.VerifNul(updatedContact.fonction);
    updatedContact.fonction  = this.Chaine_U;
    this.Apostrophe(updatedContact.fonction);
    updatedContact.fonction  = this.Chaine_T;
    
    this.T_direction =  updatedContact.direction;

    this.VerifNul(updatedContact.direction);
    updatedContact.direction = this.Chaine_U;
    this.Apostrophe( updatedContact.direction);
    updatedContact.direction  = this.Chaine_T;

    this.T_email =  updatedContact.email;
    
    this.VerifNul(updatedContact.email);
    updatedContact.email  = this.Chaine_U;
    this.Apostrophe( updatedContact.email);
    updatedContact.email  = this.Chaine_T;

    this.T_telephoneMobile =  updatedContact.telephoneMobile;

    this.VerifNul(updatedContact.telephoneMobile);
    updatedContact.telephoneMobile  = this.Chaine_U;
    this.Apostrophe( updatedContact.telephoneMobile);
    updatedContact.telephoneMobile  = this.Chaine_T;

    this.T_telephoneFixe =  updatedContact.telephoneFixe;

    this.VerifNul(updatedContact.telephoneFixe);
    updatedContact.telephoneFixe  = this.Chaine_U;
    this.Apostrophe( updatedContact.telephoneFixe);
    updatedContact.telephoneFixe  = this.Chaine_T;

    this.T_probleme =  updatedContact.probleme;

    this.VerifNul(updatedContact.probleme);
    updatedContact.probleme  = this.Chaine_U;
    this.Apostrophe( updatedContact.probleme);
    updatedContact.probleme  = this.Chaine_T;


    updatedContact.isInDatabase = true;
    this.contactsPartenairesApiService.updateContact(clickedContact.id, updatedContact).subscribe(() => {

      updatedContact.nom  = this.T_nom;
      updatedContact.prenom  = this.T_prenom;
      updatedContact.fonction  = this.T_fonction;
      updatedContact.direction  = this.T_direction;
      updatedContact.email  = this.T_email;
      updatedContact.telephoneMobile  = this.T_telephoneMobile;
      updatedContact.telephoneFixe  = this.T_telephoneFixe;
      updatedContact.probleme  = this.T_probleme;

      this.updateInterfaceContactWith(clickedContact.id, updatedContact);
      this.selectedContactId = Infinity;
    });

    // // let updatedContact = this.buildContactWithForm();

    // this.contactsPartenairesApiService.updatePartenaireInfomation(this.selectedSocieteId,updatedContact).subscribe(() => {
    //   console.log ("this.selectedSocieteId_updatePartenaireInfomation : "  + this.selectedSocieteId);
    // });
    
    // // location.reload();
  
  

  }

  // onClickSaveChanges
  // permet de mettre à jour les données de l'enregistrement
  //  de l'onglet 'Contacts partenaires'


  onClickSaveChanges(clickedContact: ContactPartenaireOfTable): void {

     //  getNomPrenom    

     this.contactsPartenairesApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
            
                        this.nom = (res.data[0].nom);          
                        this.prenom = (res.data[0].prenom);                                    
                        const now = new Date();
                        const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
                        });    
                        console.log ("Mise à jour les données de l'enregistrement de l'onglet 'Contacts partenaires': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                        // remplissageJournalLog

                        this.contactsPartenairesApiService.remplissageJournalLog("Mise à jour les données de l'enregistrement de l'onglet 'Contacts partenaires': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res); 

                        })  // remplissageJournalLog
                        
        })    //  getNomPrenom  

    if (clickedContact.isInDatabase) {
      this.saveUpdatedContact(clickedContact);
    } else {
      this.saveNewContact(clickedContact);
    }
    
      let updatedContact = this.buildContactWithForm();

      this.contactsPartenairesApiService.updatePartenaireInfomation(this.selectedSocieteId,updatedContact).subscribe(() => {
        // console.log ("this.selectedSocieteId_updatePartenaireInfomation : "  + this.selectedSocieteId);
      });
      
      // location.reload();

  } // onClickSaveChanges

// onClickCancelChanges
  // permet d'annuler la mise à jour des données de l'enregistrement
  //  de l'onglet 'Contacts partenaires'

  onClickCancelChanges(): void {

     //  getNomPrenom    

    this.contactsPartenairesApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
            
                        this.nom = (res.data[0].nom);          
                        this.prenom = (res.data[0].prenom);                                    
                        const now = new Date();
                        const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
                        });    
                        console.log ("Annulation de la mise à jour les données de l'enregistrement de l'onglet 'Contacts partenaires': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                        // remplissageJournalLog

                        this.contactsPartenairesApiService.remplissageJournalLog("Annulation de la mise à jour les données de l'enregistrement de l'onglet 'Contacts partenaires': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res); 

                        })  // remplissageJournalLog
                        
    })    //  getNomPrenom  

    this.selectedContactId = Infinity;

  }// onClickCancelChanges

  getMaxContactId(): number {
    if (!this.contactsData.length) {
      return 1
    }
    let maxContactId: number = this.contactsData.reduce(
      (previousContact: ContactPartenaireOfTable, currentContact: ContactPartenaireOfTable) => {
        return previousContact.id < currentContact.id ?
        currentContact : previousContact;
      }
    ).id
    return maxContactId;
    
  }

  addNewEmptyRowToTable(): void {
    alert( " Bouton 'Créer un enregistrement' Inactif ");
  }

  // addNewEmptyRowToTable2()
  // permet de créer un enregistrement concernant l'onglet 'Contacts partenaires'

  addNewEmptyRowToTable2(): void {

     //  getNomPrenom    

        this.contactsPartenairesApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
            
                        this.nom = (res.data[0].nom);          
                        this.prenom = (res.data[0].prenom);                                    
                        const now = new Date();
                        const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
                        });    
                        console.log ("Création d'un enregistrement, concernant l'onglet 'Contacts partenaires': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                        // remplissageJournalLog

                        this.contactsPartenairesApiService.remplissageJournalLog("Création d'un enregistrement, concernant l'onglet 'Contacts partenaires': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res); 

                        })  // remplissageJournalLog
                        
        })    //  getNomPrenom  

    let newEmptyContact: ContactPartenaireOfTable = {
      "nom": "",
      "prenom": "",
      "fonction": "",
      "direction": "",
      "email": "",
      "envoiCommunication": "",
      "telephoneMobile": "",
      "telephoneFixe": "",
      "probleme": "",
      "id": this.getMaxContactId() + 1,
      "indicateurId": Number(this.selectedSocieteId),
      "isInDatabase": false,
    }
    this.contactsData = [... this.contactsData, newEmptyContact];
    this.selectedContactId = newEmptyContact.id;
    this.bondValuesOfContactToForm(newEmptyContact);

    let updatedContact = this.buildContactWithForm();

    this.contactsPartenairesApiService.updatePartenaireInfomation(this.selectedSocieteId,updatedContact).subscribe(() => {
      //  console.log ("this.selectedSocieteId_updatePartenaireInfomation : "  + this.selectedSocieteId);
     });
     
     // location.reload();



  }

    
  getSelectedActivity_3(event:any){
    this.editingContractForm.controls['envoiCommunication'].setValue(event.target.value);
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
   
  }

  VerifNul(Chaine_U: any) {

    if (Chaine_U === null) {

      this.Chaine_U = " ";

    }
    else {

      this.Chaine_U = Chaine_U;

    }

   }

 


   
  getContactsOfSocieteAsc2() {

    let contactsData$ = this.referentielInternalService.selectedSocieteId$.pipe(
        switchMap((selectedSocieteId: number) =>
          this.contactsPartenairesApiService.getContactsOfSocieteAsc(selectedSocieteId).pipe(
            map((contacts: ContactPartenaire[]) =>
              // Add a isInDatabaseParam
              contacts.map((contact: ContactPartenaire): ContactPartenaireOfTable => {
                let contactTable = {} as ContactPartenaireOfTable;
                contactTable = { ...contact, isInDatabase: true }
                return contactTable;
              })
            )
          )
        )
      )

      contactsData$.subscribe((contactsData: ContactPartenaireOfTable[]) => {
        this.contactsData = contactsData;
      });
  }


  getContactsOfSocieteDesc2() {

    let contactsData$ = this.referentielInternalService.selectedSocieteId$.pipe(
        switchMap((selectedSocieteId: number) =>
          this.contactsPartenairesApiService.getContactsOfSocieteDesc(selectedSocieteId).pipe(
            map((contacts: ContactPartenaire[]) =>
              // Add a isInDatabaseParam
              contacts.map((contact: ContactPartenaire): ContactPartenaireOfTable => {
                let contactTable = {} as ContactPartenaireOfTable;
                contactTable = { ...contact, isInDatabase: true }
                return contactTable;
              })
            )
          )
        )
      )

      contactsData$.subscribe((contactsData: ContactPartenaireOfTable[]) => {
        this.contactsData = contactsData;
      });  
  
  }

  
// onExcel() 
// permet de créer un fichier 'Excel' contenant la description complète 
// de l'onglet 'Partenaire' du contrat sélectionné'


  onExcel() {


         //  getNomPrenom

          this.contactsPartenairesApiService.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                      this.nom = (res.data[0].nom);          
                      this.prenom = (res.data[0].prenom);                                    
                      const now = new Date();
                      const dateFr = now.toLocaleString('fr-FR', {
                        dateStyle: 'short',
                        timeStyle: 'short'
                      });                   
                      console.log ("Création d'un fichier 'Excel' contenant la description complète de l'onglet 'Contacts partenaires' du contrat sélectionné': ",
                          this.nom + ' ' + this.prenom + ' ' +   dateFr );   
                      
                        // remplissageJournalLog   

                      this.contactsPartenairesApiService.remplissageJournalLog("Création d'un fichier 'Excel' contenant la description complète de l'onglet 'Contacts partenaires' du contrat sélectionné': "
                        +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                          ((res: any) => {
                          // console.log ('remplissageJournalLog: ' , res);    
                            
                      })  // remplissageJournalLog 

            })    //  getNomPrenom

    
        // console.log ("onExcel()");

        // console.log ("this.selectedSocieteId :" + this.selectedSocieteId);
            
        this.contactsPartenairesApiService.getRecherche(this.selectedSocieteId).subscribe((res: any) => {
          this.rechercheBackendData = res.data;
          // console.log ('res.data: ', res.data);            
            
        // Création du workbook Excel

            const workbook = new Excel.Workbook();

            //  const worksheet = workbook.addWorksheet(sheetName);

                const usagers  = workbook.addWorksheet('Usagers');
                const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
                const EXCEL_EXTENSION = '.xlsx';

            let excelFileName: string = "FichierContactsPartenaires";

            usagers.getColumn("A").width = 40;
            usagers.getColumn("B").width = 40;
            usagers.getColumn("C").width = 30;
            usagers.getColumn("D").width = 30;
            usagers.getColumn("E").width = 40;
            usagers.getColumn("F").width = 40;
            usagers.getColumn("G").width = 30;
            usagers.getColumn("H").width = 30;
            usagers.getColumn("I").width = 30;
            usagers.getColumn("J").width = 30;
            usagers.getColumn("K").width = 60;


            usagers.getCell('A1').value = "Nom du partenaire";
            usagers.getCell('B1').value = "Contrat de service";
            usagers.getCell('C1').value = "Nom";
            usagers.getCell('D1').value = "Prénom";
            usagers.getCell('E1').value = "Fonction";
            usagers.getCell('F1').value = "Direction";
            usagers.getCell('G1').value = "Adresse e-mail";
            usagers.getCell('H1').value = "Envoi communication";
            usagers.getCell('I1').value = "Téléphone mobile";
            usagers.getCell('J1').value = "Téléphone fixe";
            usagers.getCell('K1').value = "Commentaire";   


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

                  let ligne = 2;

                //  res.data
              
                // console.log ('this.rechercheBackendDataEXCEL: ', this.rechercheBackendData);

                // this.rechercheBackendData.forEach(function (rechercheBackendData) {          

                  this.rechercheBackendData.forEach(function (rechercheBackendData) {      
                                    
                        // console.log ('this.rechercheBackendDataEXCEL2: ', rechercheBackendData);

                        usagers.getCell(ligne,1).value = rechercheBackendData.famille;
                        usagers.getCell(ligne,2).value = rechercheBackendData.societe;
                        usagers.getCell(ligne,3).value = rechercheBackendData.nom;
                        usagers.getCell(ligne,4).value = rechercheBackendData.prenom;
                        usagers.getCell(ligne,5).value = rechercheBackendData.fonction;
                        usagers.getCell(ligne,6).value = rechercheBackendData.direction;
                        usagers.getCell(ligne,7).value = rechercheBackendData.email;
                        usagers.getCell(ligne,8).value = rechercheBackendData.envoiCommunication;
                        usagers.getCell(ligne,9).value = rechercheBackendData.telephoneMobile;
                        usagers.getCell(ligne,10).value = rechercheBackendData.telephoneFixe;
                        usagers.getCell(ligne,11).value = rechercheBackendData.probleme;
                              
                                  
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
          
                        ligne ++;

                });

            /*Save Excel File*/
            workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
              const blob = new Blob([data], { type: EXCEL_TYPE });
              saveAs(blob, excelFileName + EXCEL_EXTENSION);
            });

        })
        

  } // onExcel()      

} // export class ContactsPartenairesComponent
