import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PartenaireInfomation } from '@sharedModels/partenaire.models';
import { Observable, switchMap } from 'rxjs';
import { ReferentielInternalService } from '../../referentiel-internal.service';
import { PartenairesApiService } from './partenaires-api.service';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'


import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-partenaires',
  templateUrl: './partenaires.component.html',
  styleUrls: ['./partenaires.component.scss']
})


export class PartenairesComponent implements OnInit {    

   
//  identifiantEdit:  any;
 nom: string | undefined;
 prenom : string | undefined;


  Chaine_T: string = "";
  Chaine_T2: string = " ";

  fileLabel       = 'fileSelect';

  contrat: string = ""; 
  partenaire: string = ""; 
  alertes: string = ""; 

  fileToLoad!: File;
  fileToLoad2: any[] =[];


  fileSet = false;

  d= true;

 
  expediteur: string = "noreply-ph@beta.francetravail.fr";

  // destinataire: string = " ";   

  destinataire: string | undefined ; 

  sujet: string = "Notification";
  message: string | undefined ;
  message2: string | undefined ;


  emailBackendData: any[] =[];
  emailBackendData2: any[] =[];

  Chaine_U: string = "";

  I: number = 0;
  J: number = 0;

  T_presentationDuClient: string = "";
  T_presentationContratService: string = "";
  T_contraintes: string = "";
  T_contactsPrivilegies: string = "";
  T_principaleAction: string = "";
  T_principalesAlertes: string = "";
  T_selectedChoix2: string = "";
  T_selectedType : string = "";


  editNbPiecesJointes : number = 0;


  partenaireInformation: PartenaireInfomation;

  selectedSocieteId: number = Infinity;
  selectedSocieteName$!: Observable<string>;
  selectedFamilleName$!: Observable<string>;
  selectedDateActuEdit$: Observable<string>;
  selectedMessageActuEdit$: Observable<string>;


  partenaireForm = new UntypedFormGroup({    
    
    'presentationDuClient': new UntypedFormControl('', Validators.required),
    'presentationContratService': new UntypedFormControl('', Validators.required),
    'contraintes': new UntypedFormControl('', Validators.required),
    'contactsPrivilegies': new UntypedFormControl('', Validators.required),
    'principaleAction': new UntypedFormControl('', Validators.required),
    'principalesAlertes': new UntypedFormControl('', Validators.required),
    'selectedChoix': new UntypedFormControl('', Validators.required),
    'selectedChoix2': new UntypedFormControl('', Validators.required),
    'selectedType': new UntypedFormControl('', Validators.required),
    'selectedIndicateursPj': new UntypedFormControl('', Validators.required)   
  });
  router: any;

  dateActu : any;

  a2: any;
  z2: any;
  d2: any;
  e2: any;

  dateActuEdit:  any;

  messageActuEdit:  any;
  


  familleEdit:  any;
  societeEdit:  any;

  familleEdit2:  any;
  societeEdit2:  any;

  SocieteIdEdit : number | undefined;
  
  indicateursIdPj:  any; 
  
  identifiantEdit:  any;

  identifiant:  any;

  statutBackendData: any[] =[];

  indicateursBackendData: any[] =[];

  dateActuBackendData: any[] =[];

  messageActuBackendData: any[] =[];

  indicateursPjBackendData: any[] =[];
  indicateursPjBackendData2: any[] =[];
  indicateursPjBackendData4: any[] =[];

  indicateursNomPj : any;

  host = environment.backendConfiguration.HOST;

  rechercheBackendData: any[] =[];



  constructor(  
    private service: PartenairesApiService,
    private referentielInternalService: ReferentielInternalService,
  ) {
      this.referentielInternalService.selectedSocieteId$.subscribe(
        (selectedSocieteId: number) => this.selectedSocieteId = selectedSocieteId
      )

      this.selectedFamilleName$ = this.referentielInternalService.selectedFamilleName$;
      this.a2 = this.selectedFamilleName$;

      this.selectedSocieteName$ = this.referentielInternalService.selectedSocieteName$; 
      this.z2 = this.selectedSocieteName$;
      
      this.selectedMessageActuEdit$ = this.referentielInternalService.selectedMessageActuEdit$; 
      this.d2 = this.selectedMessageActuEdit$;

      this.selectedDateActuEdit$ = this.referentielInternalService.selectedDateActuEdit$;
      this.e2 = this.selectedDateActuEdit$; 
    
      // famille: string
      // societe: string  

      this.partenaireInformation = {         
        societe: '',
        presentationDuClient: '',
        interetASuivreLeClient: '',
        contraintesDuClient: '',
        contactsPrivilegies: '',
        principaleAction: '', 
        alertes: '',
        nomPieceJointe : '',
        typeMimePieceJointe: ''
        
      };

      

            
          let idInd = 0;

          this.service.allFieldsIndicateursPj(idInd).subscribe((res:  any) => {
            this.indicateursPjBackendData = res.data;
            // console.log('this.indicateursPjBackendData: ',   this.indicateursPjBackendData);
            // console.log('res.data: ',  res.data);
          })

       

          
          
          // const bouton = document.getElementById('onValiderSelect');

          // // Vérifiez si le bouton existe
          // if (bouton) {
          //     // Créez un événement de clic
          //     const clicEvent = new MouseEvent('click', {
          //         bubbles: true,
          //         cancelable: true,
          //         view: window
          //     });
    
          //     // Déclenchez l'événement de clic sur le bouton
          //     bouton.dispatchEvent(clicEvent);
          // } else {
          //     console.error('Le bouton spécifié est introuvable.');
          // }
    
        //  location.reload();
    
    }

      
// ngOnInit()
// permet d'initialiser le programme

  ngOnInit(): void {    

   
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
                    console.log ("Page principale de l'onglet 'Partenaire': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   
                    
                    // remplissageJournalLog

                    this.service.remplissageJournalLog("Page principale de l'onglet 'Partenaire': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('resRemplissageHistoriquePage: ' , res); 
                                               
                    })  // remplissageJournalLog                       
                    
            })    //  getNomPrenom  


    
  // remplissageHistoriquePage 
  
     this.service.remplissageHistoriquePage("Onglet Partenaire").subscribe
           ((res: any) => {
              //  console.log ('resRemplissageHistoriquePage: ' + res);                        
      })  //remplissageHistoriquePage  
 
   

    this.dateActu = new Date();
    
    // location.reload();

    // window.location.href = "./partenaires.component.html";
   
    // this.router.navigate(['/referentiel/onglets/partenaires']).then(() => { window.location.reload(); });
 
    // console.log("window.location.href: " +   window.location.href);

    // this.getDataFromURL();

    // console.log ('ngOnInit_Partenaire');

    // this.router.navigate(['/referentiel/onglets/partenaires']);

    // this.router.navigate(['/referentiel']);

    // console.log("window.location.href: " ,  window.location.href);

    const bouton_a = window.document.getElementById("a");

    // const bouton_a = document.getElementById("a");

    // console.log ('bouton_a: ', bouton_a);

    // const bouton_b = window.document.getElementById("b");

    // console.log ('bouton_b: ', bouton_b);

    // Vérifiez si le bouton existe

    // if (bouton_a) {
    //     // Créez un événement de clic
    //     const clicEvent = new MouseEvent('click', {
    //         bubbles: true,
    //         cancelable: true,
    //         view: window
    //     });

    //     // Déclenchez l'événement de clic sur le bouton
    //     bouton_a.dispatchEvent(clicEvent);
    // } else {
    //     console.error('Le bouton spécifié est introuvable.');
    // }



    // console.log ('this.selectedSocieteId_allFieldsIndicateursPj: ', this.selectedSocieteId);

    // allFieldsIndicateursPj

    this.service.allFieldsIndicateursPj(this.selectedSocieteId).subscribe((res:  any) => {
      this.indicateursPjBackendData = res.data;
      this.indicateursPjBackendData4 = res.data;
      // console.log ('this.selectedSocieteId_allFieldsIndicateursPj_2: ', this.selectedSocieteId); 
      // console.log('this.indicateursPjBackend: ',   this.indicateursPjBackendData);
      // console.log('res.data: ',  res.data);
      // console.log('this.indicateursPjBackendData4: ',  this.indicateursPjBackendData4);
     

    })   // allFieldsIndicateursPj


    // let idInd = 0;

    // this.service.allFieldsIndicateursPj(idInd).subscribe((res:  any) => {
    //   this.indicateursPjBackendData = res.data;
    //   console.log('this.indicateursPjBackendData: ',   this.indicateursPjBackendData);
    //   console.log('res.data: ',  res.data);

     
    // })


    

    // console.log ('this.selectedSocieteId: ', this.selectedSocieteId);

    // this.service.allFieldsIndicateursPj( this.selectedSocieteId).subscribe((res:  any) => {
    //   this.indicateursPjBackendData = res.data;
    //   console.log ('this.selectedSocieteId_onAfficher88: ', this.selectedSocieteId); 
    //   console.log('this.indicateursPjBackendData88: ',   this.indicateursPjBackendData);
    //   console.log('res.data: ',  res.data);
    // })    

    // getFamille

    this.service.getFamille(this.selectedSocieteId).subscribe((res: any) => {

      localStorage.setItem('familleEdit',  res.data[0].famille); 
      // this.familleEdit = localStorage.getItem('familleEdit');
      // console.log ('familleEdit: ', this.familleEdit);

      this.indicateursBackendData = res.data;

      this.familleEdit2 = res.data[0].famille;
  
      // console.log ('res.data[0].famille: ', (res.data[0].famille));
  
      // console.log ('societeBackendData[0].famille: ', (this.indicateursBackendData[0].famille));

    }) // getFamille

    // getSociete
   
    this.service.getSociete(this.selectedSocieteId).subscribe((res: any) => {

      localStorage.setItem('societeEdit',  res.data[0].societe); 
      // this.societeEdit = localStorage.getItem('societeEdit');
      // console.log ('societeEdit: ', this.societeEdit);


      this.indicateursBackendData = res.data;

      this.societeEdit2 = res.data[0].societe;
  
      // console.log ('res.data[0].societe: ', (res.data[0].societe));
  
      // console.log ('societeBackendData[0].societe: ', (this.indicateursBackendData[0].societe));
  
      
    })  // getSociete

    // getDateActu

    this.service.getDateActu(this.selectedSocieteId).subscribe((res: any) => {     
     
      this.dateActuBackendData = res.data;

      this.dateActuEdit = res.data[0].dateActu;
  
      // console.log ('res.data[0].dateActu: ', (res.data[0].dateActu)); 
     

     })  // getDateActu

//  getMessageActu

 this.service.getMessageActu(this.selectedSocieteId).subscribe((res: any) => {     
    
  this.messageActuBackendData = res.data;

  this.messageActuEdit = res.data[0].messageActu;

  // console.log ('res.data[0].messageActu: ', (res.data[0].messageActu));  

}) //  getMessageActu



    this.identifiantEdit = localStorage.getItem('identifiantEdit');
    this.familleEdit = localStorage.getItem('familleEdit');
    this.societeEdit = localStorage.getItem('societeEdit');


    // console.log ('identifiantEdit: ', this.identifiantEdit);
    // console.log ('familleEdit: ', this.familleEdit);
    // console.log ('societeEdit: ', this.societeEdit);
  

    this.service.getStatut(this.identifiantEdit).subscribe((res: any) => {
      this.statutBackendData = res.data;

      // console.log ('res.data[0].statut: ', (res.data[0].statut));      

      // console.log ('statutBackendData[0].statut: ', (this.statutBackendData[0].statut));
        
      // this.utilisateursForm.controls['selectedMotPasse'].setValue(res.data[0].motDePasse);

    })

    
    let partenaireInformation$ =  this.referentielInternalService.selectedSocieteId$.pipe(
      switchMap((selectedSocieteId: number) =>
            this.service.getPartenaireInfomation(selectedSocieteId)              
      )    
    );
     

    partenaireInformation$.subscribe((partenaireInformation: PartenaireInfomation) => { 
     

      this.partenaireInformation = partenaireInformation;

      // let z =   this.partenaireInformation.societe;

      // let z =  this.Apostrophe(this.partenaireInformation.societe);

      this.Apostrophe(this.partenaireInformation.societe)

      let z = this.Chaine_T ;

      // console.log ('z: ' + z);

      // console.log ('getIdentifiant ' );

      // this.service.getIdentifiant(z).subscribe

      this.service.getIdentifiant(z).subscribe((res: any) => {  

        // console.log ('getIdentifiant2' );

        this.indicateursPjBackendData = res.data;

        // console.log ('getIdentifiant22' );

        // console.log ('res.data: ', res.data );

        // console.log ('this.indicateursBackendData: ', this.indicateursBackendData );

        // console.log ('res.data[0].id: ', res.data[0].id);

        this.identifiant = res.data[0].id;

        // console.log ('this.identifiant: ', this.identifiant);

        // allFieldsIndicateursPj

        this.service.allFieldsIndicateursPj(this.identifiant).subscribe((res:  any) => {
          this.indicateursPjBackendData = res.data;
          this.indicateursPjBackendData4 = res.data;
          // console.log ('this.selectedSocieteId_onAfficher882: ', this.selectedSocieteId); 
          // console.log('this.indicateursPjBackendData8823: ',   this.indicateursPjBackendData);
          // console.log('res.data: ',  res.data);
          // console.log('this.indicateursPjBackendData4: ',  this.indicateursPjBackendData4);

        })  //allFieldsIndicateursPj  
     
        // getRechercheNbPiecesJointes

        this.service.getRechercheNbPiecesJointes(this.selectedSocieteId).subscribe((res: any) => {
          this.editNbPiecesJointes = res.data[0].compteur;
          // console.log ('editNbPiiecesJointes: ', res.data[0].compteur);

         }) // getRechercheNbPiecesJointes


      }) // this.service.getIdentifiant

    //  console.log ('getIdentifiant3' );
   
      // console.log ('z2:' + this.partenaireInformation.societe )
      
      this.partenaireForm.controls['presentationDuClient'].setValue(
        this.partenaireInformation.presentationDuClient
      );
      this.partenaireForm.controls['presentationContratService'].setValue(
        this.partenaireInformation.interetASuivreLeClient
      );
      this.partenaireForm.controls['contraintes'].setValue(
        this.partenaireInformation.contraintesDuClient
      );
      this.partenaireForm.controls['contactsPrivilegies'].setValue(
        this.partenaireInformation.contactsPrivilegies
      );
      this.partenaireForm.controls['principaleAction'].setValue(
        this.partenaireInformation.principaleAction
      );
      this.partenaireForm.controls['principalesAlertes'].setValue(
        this.partenaireInformation.alertes
      );
      this.partenaireForm.controls['selectedChoix2'].setValue(
        this.partenaireInformation.nomPieceJointe
      );
      this.partenaireForm.controls['selectedType'].setValue(
        this.partenaireInformation.typeMimePieceJointe
      );

      let idInd = 0;    
      
      // allFieldsIndicateursPj

      this.service.allFieldsIndicateursPj(idInd).subscribe((res:  any) => {

        this.indicateursPjBackendData = res.data;
        // console.log('this.indicateursPjBackendData: ',   this.indicateursPjBackendData);
        // console.log('res.data: ',  res.data);
        this.onAnnuler(); 
        this.indicateursIdPj =  null;

      })  // allFieldsIndicateursPj

       this.indicateursIdPj =  null;
       this.onAnnuler(); 
 

     }); // partenaireInformation$.subscribe
    
    // this.d= true;

    //  getRechercheNbPiecesJointes

     this.service.getRechercheNbPiecesJointes(this.selectedSocieteId).subscribe((res: any) => {
         this.editNbPiecesJointes = res.data[0].compteur;
        //  console.log ('editNbPiiecesJointes: ', res.data[0].compteur);
        // location.reload();


          // console.log ('ngOnInit_Partenaire');

          //   const bouton_a = window.document.getElementById("a");

          //   console.log ('bouton_a: ', bouton_a);

          //   //  this.d= false;
           
          //   if (bouton_a && this.d )  {
          //       // Créez un événement de clic
          //       const clicEvent = new MouseEvent('click', {
          //           bubbles: true,
          //           cancelable: true,
          //           view: window                    
          //       });

          //       // this.d= false;

          //       // Déclenchez l'événement de clic sur le bouton
          //       bouton_a.dispatchEvent(clicEvent);
          //   } else {
          //       console.error('Le bouton spécifié est introuvable.');
          //   }

          //   // this.d= false;

      }) //  getRechercheNbPiecesJointes



      // this.d= false;

    //   console.log ('ngOnInit_Partenaire');

    // const bouton_a2 = window.document.getElementById("a");

    // // console.log ('bouton_a: ', bouton_a);

    // const bouton_b2 = window.document.getElementById("b");

    // // console.log ('bouton_b: ', bouton_b);

    // // Vérifiez si le bouton existe
    // if (bouton_a2) {
    //     // Créez un événement de clic
    //     const clicEvent = new MouseEvent('click', {
    //         bubbles: true,
    //         cancelable: true,
    //         view: window
    //     });

    //     // Déclenchez l'événement de clic sur le bouton
    //     bouton_a2.dispatchEvent(clicEvent);
    // } else {
    //     console.error('Le bouton spécifié est introuvable.');
    // }

          // location.reload();

  } // ngOnInit

  //  getDataFromURL()

  getDataFromURL() {

    // location.reload();

    // console.log("window.location.href: " ,   window.location.href);

    // console.log ('ngOnInit_Partenaire2');

    const bouton_a = window.document.getElementById("a");

    // console.log ('bouton_a: ', bouton_a);

    const bouton_b = window.document.getElementById("b");

    // console.log ('bouton_b: ', bouton_b);

    // Vérifiez si le bouton existe
    if (bouton_a) {
        // Créez un événement de clic
        const clicEvent = new MouseEvent('click', {
            bubbles: true,
            cancelable: true,
            view: window
        });

        // Déclenchez l'événement de clic sur le bouton
        bouton_a.dispatchEvent(clicEvent);
    } else {
        console.error('Le bouton spécifié est introuvable.');
    }

  } // getDataFromURL()

   // onValider()

  onValider() {
    location.reload();
  }  // onValider()   

  // onClickSavePartenaire()

  onClickSavePartenaire() {
    alert( " Bouton 'Enregistrer la fiche' Inactif ");
  }  // onClickSavePartenaire()


//  onClickSavePartenaire2()
// Enregistrer la fiche

  onClickSavePartenaire2() {
    
    //  console.log('presentationDuClient: ', this.partenaireForm.controls['presentationDuClient'].value) 

     //  getNomPrenom  

     this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                    this.nom = (res.data[0].nom);          
                    this.prenom = (res.data[0].prenom);                                    
                    const now = new Date();
                    const dateFr = now.toLocaleString('fr-FR', {
                      dateStyle: 'short',
                      timeStyle: 'short'
                    });                                       
                    console.log ("Enregistrer la fiche 'Onglet Partenaire': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                    // remplissageJournalLog

                    this.service.remplissageJournalLog("Enregistrer la fiche 'Onglet Partenaire': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('resRemplissageHistoriquePage: ' , res);   

                    })  // remplissageJournalLog
                                
      })    //  getNomPrenom  


     this.T_presentationDuClient = this.partenaireForm.controls['presentationDuClient'].value;
    
     this.VerifNul(this.partenaireForm.controls['presentationDuClient'].value);
     this.partenaireForm.controls['presentationDuClient'].setValue(this.Chaine_U);
     this.Apostrophe(this.partenaireForm.controls['presentationDuClient'].value);
     this.partenaireForm.controls['presentationDuClient'].setValue(this.Chaine_T);

    //  console.log('presentationDuClient2: ', this.partenaireForm.controls['presentationDuClient'].value) 

     this.T_presentationContratService = this.partenaireForm.controls['presentationContratService'].value;

     this.VerifNul(this.partenaireForm.controls['presentationContratService'].value);
     this.partenaireForm.controls['presentationContratService'].setValue(this.Chaine_U);
     this.Apostrophe(this.partenaireForm.controls['presentationContratService'].value);
     this.partenaireForm.controls['presentationContratService'].setValue(this.Chaine_T);

     this.T_contraintes = this.partenaireForm.controls['contraintes'].value;

     this.VerifNul(this.partenaireForm.controls['contraintes'].value);
     this.partenaireForm.controls['contraintes'].setValue(this.Chaine_U);
     this.Apostrophe(this.partenaireForm.controls['contraintes'].value);
     this.partenaireForm.controls['contraintes'].setValue(this.Chaine_T);

     this.T_contactsPrivilegies = this.partenaireForm.controls['contactsPrivilegies'].value;

     this.VerifNul(this.partenaireForm.controls['contactsPrivilegies'].value);
     this.partenaireForm.controls['contactsPrivilegies'].setValue(this.Chaine_U);
     this.Apostrophe(this.partenaireForm.controls['contactsPrivilegies'].value);
     this.partenaireForm.controls['contactsPrivilegies'].setValue(this.Chaine_T);


     this.T_principaleAction = this.partenaireForm.controls['principaleAction'].value;

     this.VerifNul(this.partenaireForm.controls['principaleAction'].value);
     this.partenaireForm.controls['principaleAction'].setValue(this.Chaine_U);
     this.Apostrophe(this.partenaireForm.controls['principaleAction'].value);
     this.partenaireForm.controls['principaleAction'].setValue(this.Chaine_T);

     this.T_principalesAlertes = this.partenaireForm.controls['principalesAlertes'].value;
     
     this.VerifNul(this.partenaireForm.controls['principalesAlertes'].value);
     this.partenaireForm.controls['principalesAlertes'].setValue(this.Chaine_U);
     this.Apostrophe(this.partenaireForm.controls['principalesAlertes'].value);
     this.partenaireForm.controls['principalesAlertes'].setValue(this.Chaine_T);

     this.T_selectedChoix2 = this.partenaireForm.controls['selectedChoix2'].value;

     this.VerifNul(this.partenaireForm.controls['selectedChoix2'].value);
     this.partenaireForm.controls['selectedChoix2'].setValue(this.Chaine_U);
     this.Apostrophe(this.partenaireForm.controls['selectedChoix2'].value);
     this.partenaireForm.controls['selectedChoix2'].setValue(this.Chaine_T);

     this.T_selectedType = this.partenaireForm.controls['selectedType'].value;
     
     this.VerifNul(this.partenaireForm.controls['selectedType'].value);
     this.partenaireForm.controls['selectedType'].setValue(this.Chaine_U);
     this.Apostrophe(this.partenaireForm.controls['selectedType'].value);
     this.partenaireForm.controls['selectedType'].setValue(this.Chaine_T);

 
   
    this.service.updatePartenaireInfomation(this.partenaireForm.value,this.selectedSocieteId).subscribe(() => {       
     
        this.partenaireForm.controls['presentationDuClient'].setValue(this.T_presentationDuClient);
       
        this.partenaireForm.controls['presentationContratService'].setValue(this.T_presentationContratService);
        
        this.partenaireForm.controls['contraintes'].setValue(this.T_contraintes);
       
        this.partenaireForm.controls['contactsPrivilegies'].setValue(this.T_contactsPrivilegies);
      
        this.partenaireForm.controls['principaleAction'].setValue(this.T_principaleAction);
       
        this.partenaireForm.controls['principalesAlertes'].setValue(this.T_principalesAlertes);

        // this.partenaireForm.controls['selectedChoix'].setValue('');
     
        // this.partenaireForm.controls['selectedChoix2'].setValue(this.T_selectedChoix2);

        // this.partenaireForm.controls['selectedType'].setValue(this.T_selectedType);

        // console.log ('onClickSavePartenaire2');

        // console.log('this.fileToLoad2:', this.fileToLoad2  );

        if (this.fileToLoad2 ) {                                          
           
                      // console.log ('onClickSavePartenaire22 ');
                                                     
                      for (let i = 0; i < this.fileToLoad2.length; i++) 
                      {
                            const file = this.fileToLoad2[i];

                            // console.log('i:', i);
                            // console.log('Nom du fichier:', file.name);
                            // console.log('Taille du fichier:', file.size, 'octets');
                            // console.log('Type MIME du fichier:', file.type);
                            
                            // console.log ('onClickSavePartenaire23');

                            this.service.createIndicateursPj(file, this.selectedSocieteId).subscribe
                              ((res: any) => {

                                  // console.log ('createIndicateursPj');
                                  this.onAnnuler();

                              })
                      }   

         }     

    
        alert ("La fiche 'Marraine ou Parrain/Mission locale' est modifiée.")

        const bouton = document.getElementById('onAfficherSelect');

        // console.log ('bouton: ' + bouton);

          // Vérifiez si le bouton existe
          if (bouton) {
            // Créez un événement de clic
            // console.log ('bouton2: ' + bouton);

            const clicEvent = new MouseEvent('click', {
                bubbles: true,
                cancelable: true,
                view: window
            });

          // Déclenchez l'événement de clic sur le bouton
            bouton.dispatchEvent(clicEvent);
          } else {
            console.error('Le bouton spécifié est introuvable.');
          }

          // allFieldsIndicateursPj

          this.service.allFieldsIndicateursPj( this.selectedSocieteId).subscribe((res:  any) => {
            this.indicateursPjBackendData = res.data;
            this.indicateursPjBackendData4 = res.data;
            // console.log ('this.selectedSocieteId_onAfficher882: ', this.selectedSocieteId); 
            // console.log('this.indicateursPjBackendData8824: ',   this.indicateursPjBackendData);
            // console.log('res.data: ',  res.data);
            // console.log('this.indicateursPjBackendData4: ',  this.indicateursPjBackendData4);

          })    // allFieldsIndicateursPj

          
          //  getRechercheNbPiecesJointes

           this.service.getRechercheNbPiecesJointes(this.selectedSocieteId).subscribe((res: any) => {
                        this.editNbPiecesJointes = res.data[0].compteur;
                        // console.log ('editNbPiiecesJointes: ', res.data[0].compteur);
            })   //  getRechercheNbPiecesJointes
            
            //  location.reload();

            // this.router.navigate(['/referentiel/onglets/partenaires']).then(() => { window.location.reload(); });

    })

  } //updatePartenaireInfomation

  // onNotification()
  // Notification

  onNotification() {


    // console.log ("this.selectedSocieteId: ", this.selectedSocieteId)

    //  getNomPrenom    

    this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {      
         
                    this.nom = (res.data[0].nom);          
                    this.prenom = (res.data[0].prenom);                                    
                    const now = new Date();
                    const dateFr = now.toLocaleString('fr-FR', {
                      dateStyle: 'short',
                      timeStyle: 'short'
                    });    
                    console.log ("Notification 'Onglet Partenaire': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                    // remplissageJournalLog

                    this.service.remplissageJournalLog("Notification 'Onglet Partenaire': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('resRemplissageHistoriquePage: ' , res); 

                    })  // remplissageJournalLog
                    
    })    //  getNomPrenom  

    // this.service.getContratPartenaire

    this.service.getContratPartenaire(this.selectedSocieteId).subscribe((res: any) => { 
      
       this.contrat = res.data[0].societe;
       this.partenaire = res.data[0].famille;
       this.alertes = res.data[0].alertes;

      //  console.log ('this.contrat: ', this.contrat);     
      //  console.log ('this.partenaire: ', this.partenaire); 
      //  console.log ('this.alertes: ', this.alertes); 
       
       if ( this.alertes === "" ||  this.alertes === " " ) {
            
            this.alertes = "Il a été modifié."
           
       }

        // this.destinataire = "yves.lohier@francetravail.fr"   

       //  getAllEmail()

          this.service.getAllEmail().subscribe((res: any) => {
               this.emailBackendData = res.data;               

                // console.log ('this.emailBackendData: ', this.emailBackendData )    
              
                this.message = "Bonjour," + "<BR><BR><BR>"
                      + "Contrat de service " + "<B>" + this.partenaire + "</B>" + "<B>" + "/"  + "</B>" + "<B>" + this.contrat + "</B>"
                      + "<BR>"
                      + " "  + "<B>" + this.alertes + "</B>"
                      + "<BR><BR>"
                      +  "<I>" + "Nous vous invitons à vous rendre sur le référentiel Partenaires " + "</I>" 
                      // +  "<I>" + '(<A HREF="https:\/\/partenaires-habilitations.beta.francetravail.fr/">https:\/\/partenaires-habilitations.beta.francetravail.fr<\/A> avec identifiant : partenaireshabilitations et mot de passe : refclient) ' + "</I>" 

                      +  "<I >" + '(<A HREF="https:\/\/partenaires-habilitations.beta.francetravail.fr/">https:\/\/partenaires-habilitations.beta.francetravail.fr<\/A>) ' + "</I>" 
                  

                      +  "<I>" + "pour le consulter."  + "</I>" 
                      + "<BR><BR>"
                      // +  "<I>" + "Si votre identifiant et/ou votre mot de passe ne vous ont pas été communiqués ou si vous les avez oubliés " + "</I>"
                      // +  "<I>" + "Si votre identifiant ne vous a pas été communiqué ou si vous l'avez oublié " + "</I>"
                      // +  "<I>" + "pour accéder au référentiel, nous vous remercions de nous contacter à " + "</I>" + "<I style = 'color: #0000FF'>"
                      // +  "ddrcrct.00622@francetravail.fr," + "</I>" 
                      // +  "<I>" + " nous vous en préciserons les accès." + "</I>" 
                      // // + "<BR>"
                      // // + "Enfin, vous ne souhaitez plus recevoir de notification, merci de nous l’indiquer via l’adresse ddrcrct.00622@francetravail.fr"
                      // +  "<BR><BR><BR>"
     
                                  
                this.message2 =  "Cordialement, "+ "<BR>"
                              + "L’équipe Relation Partenaire"           

                  for (const item of this.emailBackendData) {

                                // console.log ('item.email: ',item.email )  
                                // console.log ('item.rEmail: ',item.rEmail )  

                              // if ( item.rEmail === 2) {
                              //   this.service.sendMail(this.expediteur,item.email,this.sujet,this.message + this.message2).subscribe((res: any) => {})   
                              // }  
                              
                              
                              // console.log (' parseInt(item.rEmail,10): ', parseInt(item.rEmail,10) )  

                             if ( parseInt(item.rEmail,10) === 2) {
                               this.service.sendMail(this.expediteur,item.email,this.sujet,this.message + this.message2).subscribe((res: any) => {})   
                             }    
                  }     

           })   // getAllEmail()         
           
         // getEmailContactsDsiDg

         this.service.getEmailContactsDsiDg(this.selectedSocieteId).subscribe((res: any) => { 

                    this.emailBackendData2 = res.data;

                    // console.log ('this.emailBackendData2: ', this.emailBackendData2 )                     
                    
                 
                  //  this.message = "Bonjour,"+ "<BR><BR><BR>"
                  //           + "Le contrat de service "+  this.partenaire + "/" + this.contrat
                  //           + " "  +  this.alertes
                  //           + "<BR>"
                  //           + "Nous vous invitons à vous connecter sur le site " 
                  //           + '(<A HREF="https:\/\/partenaires-habilitations.beta.francetravail.fr/">https:\/\/partenaires-habilitations.beta.francetravail.fr<\/A>  avec identifiant : partenaireshabilitations et mot de passe : refclient) '
                  //           + "pour le consulter."
                  //           + "<BR>"
                  //           + "Si l’identifiant et/ou le mot de passe ne vous ont pas été communiqués, "  
                  //           + "pour consulter cette application, nous vous remercions de nous contacter à ddrcrct.00622@francetravail.fr,"
                  //           + " nous vous en préciserons les accès."
                  //           + "<BR>"
                  //           + "Enfin, vous ne souhaitez plus recevoir de notification, merci de nous l’indiquer via l’adresse ddrcrct.00622@francetravail.fr"
                  //           + "<BR><BR><BR>"

                 this.message = "Bonjour," + "<BR><BR><BR>"
                      + "Contrat de service " + "<B>" + this.partenaire + "</B>" + "<B>" + "/"  + "</B>" + "<B>" + this.contrat + "</B>"
                      + "<BR>"
                      + " "  + "<B>" + this.alertes + "</B>"
                      + "<BR><BR>"
                      +  "<I>" + "Nous vous invitons à vous rendre sur le référentiel Partenaires " + "</I>" 

                     // +  "<I>" + '(<A HREF="https:\/\/partenaires-habilitations.beta.francetravail.fr/">https:\/\/partenaires-habilitations.beta.francetravail.fr<\/A> avec identifiant : partenaireshabilitations et mot de passe : refclient) ' + "</I>" 

                     +  "<I >" + '(<A HREF="https:\/\/partenaires-habilitations.beta.francetravail.fr/">https:\/\/partenaires-habilitations.beta.francetravail.fr<\/A>) ' + "</I>" 
                  

                      +  "<I>" + "pour le consulter."  + "</I>" 
                      + "<BR><BR>"
                      // +  "<I>" + "Si votre identifiant et/ou votre mot de passe ne vous ont pas été communiqués ou si vous les avez oubliés " + "</I>" 
                      // +  "<I>" + "Si votre identifiant ne vous a pas été communiqué ou si vous l'avez oublié " + "</I>"
                      // +  "<I>" + "pour accéder au référentiel, nous vous remercions de nous contacter à " + "</I>" + "<I style = 'color: #0000FF'>"
                      // +  "ddrcrct.00622@francetravail.fr," + "</I>" 
                      // +  "<I>" + " nous vous en préciserons les accès." + "</I>" 
                      // // + "<BR>"
                      // // + "Enfin, vous ne souhaitez plus recevoir de notification, merci de nous l’indiquer via l’adresse ddrcrct.00622@francetravail.fr"
                      // +  "<BR><BR><BR>"

                                      
                  this.message2 =  "Cordialement, "+ "<BR>"
                                  + "L’équipe Relation Partenaire"           

                  for (const item2 of this.emailBackendData2) {

                                    // console.log ('item2.email: ',item2.email ) 
                                    // console.log ('item2.abonnement: ',item2.abonnement ) 

                             if ( item2.abonnement === "OUI") {
                                       this.service.sendMail(this.expediteur,item2.email,this.sujet,this.message + this.message2).subscribe((res: any) => {})          
                             }        
                  }      
               })      


           alert ("Les usagers du site 'Ref_client' vont recevoir dans quelques instants, un mail dans lequel sera mentionnée "+
              "la notification concernée.")  

       })  // getEmailContactsDsiDg

  }  // onNotification()


  // onFileSelect(fileData: any): void { this.fileSet = true; this.fileToLoad = fileData.target.files[0];
        
  //       console.log (' onFileSelect: ');
  //       console.log(this.fileToLoad);

  //       this.partenaireForm.controls['selectedChoix2'].setValue(this.fileToLoad.name);

  //       this.partenaireForm.controls['selectedType'].setValue(this.fileToLoad.type);

  //       this.service.uploadDataFile(this.fileToLoad).subscribe
  //       ( (res: any) => {  

  //             console.log ('file_uploadDataFile: ', res.data);
  //         }  
  //       )    

  // } 

//  onFileSelect

  onFileSelect(fileData: any): void { this.fileSet = true; this.fileToLoad2 = fileData.target.files;   
        
    // console.log (' onFileSelect: ');

    // console.log('this.fileToLoad2:', this.fileToLoad2  );

    if (this.fileToLoad2) {
      for (let i = 0; i < this.fileToLoad2.length; i++) {
        const file = this.fileToLoad2[i];
        // console.log('Nom du fichier:', file.name);
        // console.log('Taille du fichier:', file.size, 'octets');
        // console.log('Type MIME du fichier:', file.type);
       
      }
    }

 }  //  onFileSelect


//   onVisualiser() {
                
//     // Route pour télécharger un fichier en fonction de l'ID

//       console.log ('onVisualiser');


//     //   this.service.getInformationPartenaire().subscribe((res: any) => {

//     //   // this.service.getInformationPartenaire(this.selectedSocieteId).subscribe((res: any) => {

 
   

//     //    console.log ('onVisualiser2');  

//     //   // this.partenaireForm.controls['selectedChoix2'].setValue(res.data[0].nomPieceJointe);
//     //   // console.log ('res.data[0].nomPieceJointe: ', res.data[0].nomPieceJointe);
      
//     //   // this.partenaireForm.controls['selectedTypeMimePieceJointe'].setValue(res.data[0].typeMimePieceJointe);
//     //   // console.log ('res.data[0].typeMimePieceJointe: ', res.data[0].typeMimePieceJointe);        

//     // })

//     // this.service.getFamille2(this.selectedSocieteId).subscribe((res: any) => {


//     //   console.log ('onVisualiser2');  
  
      
  
//     // })


//     // console.log ('onVisualiser3');  



//  }  


//  onNotification2() {


//   this.service.getFamille2(this.selectedSocieteId).subscribe((res: any) => {


//     console.log ('onVisualiser2');  

//     // localStorage.setItem('familleEdit',  res.data[0].famille); 
//     // // this.familleEdit = localStorage.getItem('familleEdit');
//     // console.log ('familleEdit: ', this.familleEdit);

//   })



//  }  

// effacer()

effacer() {

      //  getNomPrenom   

      this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => { 

                        this.nom = (res.data[0].nom);          
                        this.prenom = (res.data[0].prenom);                                    
                        const now = new Date();
                        const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
                        });    
                        console.log ("Effacer la pièce jointe 'Onglet Partenaire': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                        // remplissageJournalLog

                        this.service.remplissageJournalLog("Effacer la pièce jointe 'Onglet Partenaire': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res);

                        })  // remplissageJournalLog
                        
        })    //  getNomPrenom  

      this.partenaireForm.controls['selectedChoix'].setValue('');
      this.partenaireForm.controls['selectedChoix2'].setValue('');
      // this.partenaireForm.controls['selectedType'].setValue(this.fileToLoad.type);

      this.partenaireForm.controls['selectedType'].setValue('');
      
      if (confirm("Confirmez-vous l'effacement ?")) {
          this.service.deletePartenaireInfomation2(this.selectedSocieteId).subscribe(() => { 

                    // console.log ('this.selectedSocieteIdEffacer: ', this.selectedSocieteId );


                  this.onAnnuler();                

                  let idInd = 0;

                  this.service.allFieldsIndicateursPj(idInd).subscribe((res:  any) => {
                    this.indicateursPjBackendData = res.data;
                    // console.log('this.indicateursPjBackendData: ',   this.indicateursPjBackendData);
                    // console.log('res.data: ',  res.data);
                  })

                this.indicateursIdPj =  null;

                this.service.allFieldsIndicateursPj( this.selectedSocieteId).subscribe((res:  any) => {
                  this.indicateursPjBackendData = res.data;
                  this.indicateursPjBackendData4 = res.data;
                  // console.log ('this.selectedSocieteId_onAfficher882: ', this.selectedSocieteId); 
                  // console.log('this.indicateursPjBackendData8828: ',   this.indicateursPjBackendData);
                  // console.log('res.data: ',  res.data);
                  // console.log('this.indicateursPjBackendData4: ',  this.indicateursPjBackendData4);
                })   

                alert( "Toutes les pièces jointes ont été effacées."); 

                 //  getRechercheNbPiecesJointes

                  this.service.getRechercheNbPiecesJointes(this.selectedSocieteId).subscribe((res: any) => {
                    this.editNbPiecesJointes = res.data[0].compteur;
                    // console.log ('editNbPiiecesJointes: ', res.data[0].compteur);
                  })

          }) 
        }   



      
      // this.service.uploadDataFile(this.fileToLoad).subscribe
      // ( (res: any) => {  

      //       console.log ('file_uploadDataFile: ', res.data);
      //   }  
      // )   
}

// onAfficher()

onAfficher() {  
                              
  // console.log ('this.selectedSocieteId: ', this.selectedSocieteId); 

  this.service.allFieldsIndicateursPj( this.selectedSocieteId).subscribe((res:  any) => {
      this.indicateursPjBackendData = res.data;
      // console.log ('this.selectedSocieteId_onAfficher: ', this.selectedSocieteId); 
      // console.log('this.indicateursPjBackendData: ',   this.indicateursPjBackendData);
      // console.log('res.data: ',  res.data);
    })    

    // alert( "Utilisez la liste déroulante pour afficher les pièces jointes. ");

} // onAfficher()

// getSelectedIndicateursPj

getSelectedIndicateursPj(event:any){

  this.partenaireForm.controls['selectedIndicateursPj'].setValue(event.target.value);
  //  console.log ('this.selectedSocieteId: ', this.selectedSocieteId);

 //  this.indicateursNomPj =  this.partenaireForm.controls['selectedPartenairePj'].value; 

   this.indicateursNomPj =  event.target.value; 

   this.VerifNul(this.indicateursNomPj);
   this.indicateursNomPj  = this.Chaine_U;
   this.Apostrophe(this.indicateursNomPj);
   this.indicateursNomPj  = this.Chaine_T;

 
  //  console.log (' this.indicateursNomPj : ',  this.indicateursNomPj);

  //  console.log (' this.indicateursNomPj : ',  this.indicateursNomPj);

  // getRecherchIndicateursIdPj

  this.service.getRecherchIndicateursIdPj( this.indicateursNomPj,  this.selectedSocieteId).subscribe((res: any) => {
               this.indicateursPjBackendData2 = res.data;

                // console.log ('this.IndicateursPjBackendData2: ', this.indicateursPjBackendData2);
               
                this.indicateursIdPj =  res.data[0].id;
               
                console.log ('this.indicateursIdPj: ', this.indicateursIdPj);
  })  // getRecherchIndicateursIdPj
 
 }

//  onDelete()
// Effacer la pièce jointe
 
 onDelete() {

   //  getNomPrenom  

  this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                    this.nom = (res.data[0].nom);          
                    this.prenom = (res.data[0].prenom);                                    
                    const now = new Date();
                    const dateFr = now.toLocaleString('fr-FR', {
                      dateStyle: 'short',
                      timeStyle: 'short'
                    });                   
                    console.log ("Effacer la pièce jointe 'Onglet Partenaire': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );   
                    
                    // remplissageJournalLog

                    this.service.remplissageJournalLog("Effacer la pièce jointe 'Onglet Partenaire': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('resRemplissageHistoriquePage: ' , res);
                                                
                    })  // remplissageJournalLog

  })    //  getNomPrenom  

  this.Apostrophe(this.partenaireForm.controls['selectedIndicateursPj'].value);
  // this.T = this.Chaine_T ;
  // console.log ('T: ', this.T);

  // console.log ('Chaine_T882: ', this.Chaine_T);

  if ((this.partenaireForm.controls['selectedIndicateursPj'].value === null) 
        || (this.partenaireForm.controls['selectedIndicateursPj'].value ===  '')) 
  { 
     alert( " Pièce Jointe manquante");
     this.partenaireForm.controls['selectedIndicateursPj'].setValue("");  
     return;
  }


  if (confirm("Confirmez-vous la suppression ?")) {
            this.service.deletePieceJointe(this.Chaine_T).subscribe((res: any) => {  
                      alert ( " La pièce jointe " + this.partenaireForm.controls['selectedIndicateursPj'].value + " est supprimée");
                       this.partenaireForm.controls['selectedIndicateursPj'].setValue("");
                       this.service.allFieldsIndicateursPj( this.selectedSocieteId).subscribe((res:  any) => {      
                          this.indicateursPjBackendData4 = res.data;
                          // console.log('this.indicateursPjBackendData4: ',  this.indicateursPjBackendData4);                  
                       })                                            
            });  
            this.service.allFieldsIndicateursPj( this.selectedSocieteId).subscribe((res:  any) => {      
              this.indicateursPjBackendData4 = res.data;
              //  console.log('this.indicateursPjBackendData4: ',  this.indicateursPjBackendData4);         
            })     
            location.reload();     
  }  

  this.service.allFieldsIndicateursPj( this.selectedSocieteId).subscribe((res:  any) => {      
    this.indicateursPjBackendData4 = res.data;
    //  console.log('this.indicateursPjBackendData4: ',  this.indicateursPjBackendData4);   
 })  


    const bouton = document.getElementById('onValiderSelect');

    // Vérifiez si le bouton existe
    if (bouton) {
        // Créez un événement de clic
        const clicEvent = new MouseEvent('click', {
            bubbles: true,
            cancelable: true,
            view: window
        });

        // Déclenchez l'événement de clic sur le bouton
        bouton.dispatchEvent(clicEvent);
    } else {
              console.error('Le bouton spécifié est introuvable.');
           }
  
   //  getRechercheNbPiecesJointes

   this.service.getRechercheNbPiecesJointes(this.selectedSocieteId).subscribe((res: any) => {
        // location.reload()
        this.editNbPiecesJointes = res.data[0].compteur;
        // console.log ('editNbPiiecesJointes: ', res.data[0].compteur);
        // location.reload()   
       
    }) //  getRechercheNbPiecesJointes

} //  onDelete()

 onAnnuler() {  
          
  // this.commentaireForm.reset();

    this.partenaireForm.controls['selectedChoix'].setValue("");      
    this.partenaireForm.controls['selectedChoix2'].setValue("");
    this.partenaireForm.controls['selectedIndicateursPj'].setValue("");   

} // onAnnuler()

// onExcel() 
// permet de créer un fichier 'Excel' contenant la description
//  complète de l'onglet 'Partenaire' du contrat sélectionné'

onExcel() {
        
    //  getNomPrenom

   this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Création d'un fichier 'Excel' contenant la description complète de l'onglet 'Partenaire' du contrat sélectionné': ",
                  this.nom + ' ' + this.prenom + ' ' +   dateFr );    
                  
                  // remplissageJournalLog

               this.service.remplissageJournalLog("Création d'un fichier 'Excel' contenant la description complète de l'onglet 'Partenaire' du contrat sélectionné': "
                 +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('remplissageJournalLog: ' , res);  

               })  // remplissageJournalLog
               
    })    //  getNomPrenom

  // console.log ("onExcel()");

  // console.log ("this.selectedSocieteId :" + this.selectedSocieteId);
      
  this.service.getRecherche(this.selectedSocieteId).subscribe((res: any) => {
    this.rechercheBackendData = res.data;
    // console.log ('res.data: ', res.data);    

          // Création du workbook Excel

          const workbook = new Excel.Workbook();

          //  const worksheet = workbook.addWorksheet(sheetName);

          const usagers  = workbook.addWorksheet('Usagers');
          const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
          const EXCEL_EXTENSION = '.xlsx';

          let excelFileName: string = "FichierMissionsLocales";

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

            // console.log ('this.rechercheBackendDataEXCEL2: ', this.rechercheBackendData);

     
            // this.rechercheBackendData.forEach(function (rechercheBackendData) {          
  
             this.rechercheBackendData.forEach(function (rechercheBackendData) {      
                            
                  //  console.log ('rechercheBackendDataEXCEL3: ', rechercheBackendData);
      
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

    } // onExcel()


//  Apostrophe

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

    // console.log (' Chaine_T: ', this.Chaine_T);

   
  } //  Apostrophe
    
  //  VerifNul

  VerifNul(Chaine_U: any) {

    //   console.log (' Chaine_U: ', Chaine_U);

    // if (Chaine_U.length === 0) {

    if (Chaine_U === null) {

      this.Chaine_U = " ";

    }
    else {

      this.Chaine_U = Chaine_U;

    }

//  VerifNul

    // console.log (' this.Chaine_U: ', this.Chaine_U);

  }  //  VerifNul  

} // export class PartenairesComponent



