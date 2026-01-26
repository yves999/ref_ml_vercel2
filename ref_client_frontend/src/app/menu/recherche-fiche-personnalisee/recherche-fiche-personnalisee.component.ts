
import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { RechercheFichePersonnaliseeApiService } from './recherche-fiche-personnalisee-api.service';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'

@Component({
  selector: 'app-recherche-fiche-personnalisee',
  templateUrl: './recherche-fiche-personnalisee.component.html',
  styleUrls: ['./recherche-fiche-personnalisee.component.scss']
})

export class RechercheFichePersonnaliseeComponent implements OnInit {

      statutBackendData: any[] =[];
     
      identifiantEdit:  any;
      nom: string | undefined;
      prenom : string | undefined;

      successmsg: string = "";
      errormsg: string = "";

      rechercheFichePersonnaliseeBackendData:  any[] =[];      
    
      rechercheBackendData: any[] =[];  
      rechercheBackendData2: any[] =[];
      rechercheBackendData3: any[] =[];  
      rechercheBackendData4: any[] =[];
      rechercheBackendData5: any[] =[];  
      rechercheBackendData6: any[] =[];
      rechercheBackendData7: any[] =[];
      rechercheBackendData8: any[] =[];
      rechercheBackendData9: any[] =[];
      rechercheBackendData10: any[] =[];
      rechercheBackendData11: any[] =[];

      Chaine_T: string = "";
      Chaine_T2: string = " ";

      T: string = "";
      T2: string = " ";

      I: number = 0;
      J: number = 0; 

      // presentationDuClient2: boolean = false ;
      presentationDuClient2:  any;
      interetASuivreLeClient2: any;
      contraintesDuClient2: any;
      contactsPrivilegies2: any;
      principaleAction2: any;
      principaleAlertes2: any;

      nom2: any;
      prenom2: any;
      fonction2: any;
      direction2: any;
      email2: any;
      envoiCommunication2: any;
      telephoneMobile2: any;
      telephoneFixe2: any;
      probleme2: any;

      nomDsi2: any;
      prenomDsi2: any;
      fonctionDsi2: any;
      directionDsi2: any;
      emailDsi2: any;
      notificationDsi2: any;
      telephoneMobileDsi2: any;
      telephoneFixeDsi2: any;
      problemeDsi2: any;


      date2: any;
      nature2: any;
      participants2: any;
      participantsDSI2: any;
      nColibri2: any;
      commentaires2: any;

      typeEngagement2: any;
      conclu2: any;
      echeance2: any;
      documentContractuel2: any;

      origine2: any;
      descriptionPhenomene2: any;
      actionProposee2: any;
      responsable2: any;
      etat2: any;
      avancement2: any;
      closLe2: any;
      datePriseAction2: any;
      echeanceInitiale2: any;
      echeanceActualisee2: any;

      flux2: any;
      descriptionFlux2: any;
      typeEchange2: any;
      aPreciser22: any;
      frequenceEchange2: any;
      aPreciser2: any;
      sensEchange2: any;
      circuitIncident2: any;
      aPreciser32: any;
      communicationDISI2: any;
      nColibriDISI2: any;

      // sensSelect
      
      rechercheFichePersonnaliseeForm = new UntypedFormGroup({    

        'familleSelect': new UntypedFormControl('', Validators.required),
        'frequenceSelect': new UntypedFormControl('', Validators.required),
        'typeSelect': new UntypedFormControl('', Validators.required),
        'sensSelect': new UntypedFormControl('', Validators.required),
        'envoiCommunication3Select': new UntypedFormControl('', Validators.required),

        'partenaireSelect': new UntypedFormControl('', Validators.required),
        'presentationDuClientSelect': new UntypedFormControl('', Validators.required),
        'interetASuivreLeClientSelect': new UntypedFormControl('', Validators.required),
        'contraintesDuClientSelect': new UntypedFormControl('', Validators.required),
        'contactsPrivilegiesSelect': new UntypedFormControl('', Validators.required),
        'principaleActionSelect': new UntypedFormControl('', Validators.required),
        'principaleAlertesSelect': new UntypedFormControl('', Validators.required),

        'nomSelect': new UntypedFormControl('', Validators.required),
        'prenomSelect': new UntypedFormControl('', Validators.required),
        'fonctionSelect': new UntypedFormControl('', Validators.required),
        'directionSelect': new UntypedFormControl('', Validators.required),
        'emailSelect': new UntypedFormControl('', Validators.required),
        'envoiCommunicationSelect': new UntypedFormControl('', Validators.required),
        'telephoneMobileSelect': new UntypedFormControl('', Validators.required),
        'telephoneFixeSelect': new UntypedFormControl('', Validators.required),
        'problemeSelect': new UntypedFormControl('', Validators.required),

        'nomDsiSelect': new UntypedFormControl('', Validators.required),
        'prenomDsiSelect': new UntypedFormControl('', Validators.required),
        'fonctionDsiSelect': new UntypedFormControl('', Validators.required),
        'directionDsiSelect': new UntypedFormControl('', Validators.required),
        'emailDsiSelect': new UntypedFormControl('', Validators.required),
        'notificationDsiSelect': new UntypedFormControl('', Validators.required),
        'telephoneMobileDsiSelect': new UntypedFormControl('', Validators.required),
        'telephoneFixeDsiSelect': new UntypedFormControl('', Validators.required),
        'problemeDsiSelect': new UntypedFormControl('', Validators.required),

        'dateSelect': new UntypedFormControl('', Validators.required),
        'natureSelect': new UntypedFormControl('', Validators.required),
        'participantsSelect': new UntypedFormControl('', Validators.required),
        'participantsDSISelect': new UntypedFormControl('', Validators.required),
        'nColibriSelect': new UntypedFormControl('', Validators.required),
        'commentairesSelect': new UntypedFormControl('', Validators.required),

        'typeEngagementSelect': new UntypedFormControl('', Validators.required),
        'concluSelect': new UntypedFormControl('', Validators.required),
        'echeanceSelect': new UntypedFormControl('', Validators.required),
        'documentContractuelSelect': new UntypedFormControl('', Validators.required),

        'origineSelect': new UntypedFormControl('', Validators.required),
        'descriptionPhenomeneSelect': new UntypedFormControl('', Validators.required),
        'actionProposeeSelect': new UntypedFormControl('', Validators.required),
        'responsableSelect': new UntypedFormControl('', Validators.required),
        'etatSelect': new UntypedFormControl('', Validators.required),
        'avancementSelect': new UntypedFormControl('', Validators.required),
        'closLeSelect': new UntypedFormControl('', Validators.required),
        'datePriseActionSelect': new UntypedFormControl('', Validators.required),
        'echeanceInitialeSelect': new UntypedFormControl('', Validators.required),
        'echeanceActualiseeSelect': new UntypedFormControl('', Validators.required),

        'fluxSelect': new UntypedFormControl('', Validators.required),
        'descriptionFluxSelect': new UntypedFormControl('', Validators.required),
        'typeEchangeSelect': new UntypedFormControl('', Validators.required),
        'aPreciser2Select': new UntypedFormControl('', Validators.required),
        'frequenceEchangeSelect': new UntypedFormControl('', Validators.required),
        'aPreciserSelect': new UntypedFormControl('', Validators.required),
        'sensEchangeSelect': new UntypedFormControl('', Validators.required),
        'circuitIncidentSelect': new UntypedFormControl('', Validators.required),
        'aPreciser3Select': new UntypedFormControl('', Validators.required),
        'communicationDISISelect': new UntypedFormControl('', Validators.required),
        'nColibriDISISelect': new UntypedFormControl('', Validators.required),


      })

      constructor(private service: RechercheFichePersonnaliseeApiService) { }
      
      // ngOnInit
      // permet d'initialiser le programme

      ngOnInit(): void {

            this.identifiantEdit = localStorage.getItem('identifiantEdit');

            this.service.getStatut(this.identifiantEdit).subscribe((res: any) => {
                this.statutBackendData = res.data;
            })


            this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                        this.nom = (res.data[0].nom);          
                        this.prenom = (res.data[0].prenom);                                    
                        const now = new Date();
                        const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
                        });                   
                        console.log ("Recherche personnalisée des fiches dans le Référentiel: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                        this.service.remplissageJournalLog("Recherche personnalisée des fiches dans le Référentiel: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {

                            // console.log ('resRemplissageHistoriquePage: ' , res);  

                        })  //remplissageHistoriquePage       

             }) // getNomPrenom  

           
           // remplissageHistoriquePage 
  
          this.service.remplissageHistoriquePage("Pilotage Recherche personnalisée des fiches dans le Référentiel").subscribe
          ((res: any) => {
              // console.log ('resRemplissageHistoriquePage: ' + res);                        
          })  //remplissageHistoriquePage  
           

          // getAllFamille

          this.service.getAllFamille().subscribe((res: any) => {
            this.rechercheFichePersonnaliseeBackendData = res.data;
            // console.log ('this.rechercheFichePersonnaliseeBackendData: ', this.rechercheFichePersonnaliseeBackendData )
          }) // getAllFamille

          // getAllFrequence

          this.service.getAllFrequence().subscribe((res: any) => {
            this.rechercheBackendData8 = res.data;
            // console.log ('this.rechercheBackendData8: ', this.rechercheBackendData8 )
          })  // getAllFrequence

          //  getAllType

          this.service.getAllType().subscribe((res: any) => {
            this.rechercheBackendData9 = res.data;
            // console.log ('this.rechercheBackendData9: ', this.rechercheBackendData9 )
          }) //  getAllType


          // getAllSens

          this.service.getAllSens().subscribe((res: any) => {
            this.rechercheBackendData10 = res.data;
            // console.log ('this.rechercheBackendData10: ', this.rechercheBackendData10 )
          }) // getAllSens

          // getAllEnvoiCommunication

          this.service.getAllEnvoiCommunication().subscribe((res: any) => {
            this.rechercheBackendData11 = res.data;
            // console.log ('this.rechercheBackendData11: ', this.rechercheBackendData11 )
          }) // getAllEnvoiCommunication
  
      } // ngOnInit
      
  //  onAnnuler()
  //  permet de mettre à blanc les rubriques du formulaire 
  // 'Recherche personnalisée des fiches dans le Référentiel'
   

      onAnnuler():void {

                
        this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                            this.nom = (res.data[0].nom);          
                            this.prenom = (res.data[0].prenom);                                    
                            const now = new Date();
                            const dateFr = now.toLocaleString('fr-FR', {
                              dateStyle: 'short',
                              timeStyle: 'short'
                            });                   
                            console.log ("Annuler Recherche personnalisée des fiches dans le Référentiel': ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                            this.service.remplissageJournalLog("Annuler Recherche personnalisée des fiches dans le Référentiel': " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                                ((res: any) => {
                                // console.log ('resRemplissageHistoriquePage: ' , res);                        
                            })  //remplissageHistoriquePage                
            })    //  getNomPrenom  

    
        this.rechercheFichePersonnaliseeForm.reset();   
        this.rechercheFichePersonnaliseeForm.controls['familleSelect'].setValue("");    
        this.rechercheFichePersonnaliseeForm.controls['frequenceSelect'].setValue("");
        this.rechercheFichePersonnaliseeForm.controls['typeSelect'].setValue("");      
        this.rechercheFichePersonnaliseeForm.controls['sensSelect'].setValue("");
        this.rechercheFichePersonnaliseeForm.controls['envoiCommunication3Select'].setValue("");
       
      }   // onAnnuler()
    
     

  // onRecherche()
  // Affichage de la recherche personnalisée des fiches dans le Référentiel
    
      onRecherche():void {                       

          this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                              this.nom = (res.data[0].nom);          
                              this.prenom = (res.data[0].prenom);                                    
                              const now = new Date();
                              const dateFr = now.toLocaleString('fr-FR', {
                                dateStyle: 'short',
                                timeStyle: 'short'
                              });                   
                              console.log ("Affichage de la recherche personnalisée des fiches dans le Référentiel: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                              this.service.remplissageJournalLog("Affichage de la recherche personnalisée des fiches dans le Référentiel: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                                  ((res: any) => {
                                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
                              })  //remplissageHistoriquePage                
         })    //  getNomPrenom  
   
        let famille = this.rechercheFichePersonnaliseeForm.controls['familleSelect'].value;
        let frequence = this.rechercheFichePersonnaliseeForm.controls['frequenceSelect'].value;
        let type = this.rechercheFichePersonnaliseeForm.controls['typeSelect'].value;
        let sens = this.rechercheFichePersonnaliseeForm.controls['sensSelect'].value;
        let envoiCommunication3 = this.rechercheFichePersonnaliseeForm.controls['envoiCommunication3Select'].value;
        
        let presentationDuClient: boolean = this.rechercheFichePersonnaliseeForm.value.presentationDuClientSelect;
        this.presentationDuClient2 = presentationDuClient;
        let interetASuivreLeClient: boolean = this.rechercheFichePersonnaliseeForm.value.interetASuivreLeClientSelect;
        this.interetASuivreLeClient2 = interetASuivreLeClient;
        let contraintesDuClient: boolean = this.rechercheFichePersonnaliseeForm.value.contraintesDuClientSelect;
        this.contraintesDuClient2 = contraintesDuClient;
        let contactsPrivilegies: boolean = this.rechercheFichePersonnaliseeForm.value.contactsPrivilegiesSelect;
        this.contactsPrivilegies2 = contactsPrivilegies;
        let principaleAction: boolean = this.rechercheFichePersonnaliseeForm.value.principaleActionSelect;
        this.principaleAction2 = principaleAction;
        let principaleAlertes: boolean = this.rechercheFichePersonnaliseeForm.value.principaleAlertesSelect;
        this.principaleAlertes2 = principaleAlertes;

        let nom: boolean = this.rechercheFichePersonnaliseeForm.value.nomSelect;
        this.nom2 = nom;
        let prenom: boolean = this.rechercheFichePersonnaliseeForm.value.prenomSelect;
        this.prenom2 = prenom;
        let fonction: boolean = this.rechercheFichePersonnaliseeForm.value.fonctionSelect;
        this.fonction2 = fonction;
        let direction: boolean = this.rechercheFichePersonnaliseeForm.value.directionSelect;
        this.direction2 = direction;
        let email: boolean = this.rechercheFichePersonnaliseeForm.value.emailSelect;
        this.email2 = email;
        let envoiCommunication: boolean = this.rechercheFichePersonnaliseeForm.value.envoiCommunicationSelect;
        this.envoiCommunication2 = envoiCommunication;            
        let telephoneMobile: boolean = this.rechercheFichePersonnaliseeForm.value.telephoneMobileSelect;
        this.telephoneMobile2 = telephoneMobile;
        let telephoneFixe: boolean = this.rechercheFichePersonnaliseeForm.value.telephoneFixeSelect;
        this.telephoneFixe2 = telephoneFixe;
        let probleme: boolean = this.rechercheFichePersonnaliseeForm.value.problemeSelect;
        this.probleme2 = probleme;

        let nomDsi: boolean = this.rechercheFichePersonnaliseeForm.value.nomDsiSelect;
        this.nomDsi2 = nomDsi;
        let prenomDsi: boolean = this.rechercheFichePersonnaliseeForm.value.prenomDsiSelect;
        this.prenomDsi2 = prenomDsi;
        let fonctionDsi: boolean = this.rechercheFichePersonnaliseeForm.value.fonctionDsiSelect;
        this.fonctionDsi2 = fonctionDsi;
        let directionDsi: boolean = this.rechercheFichePersonnaliseeForm.value.directionDsiSelect;
        this.directionDsi2 = directionDsi;
        let emailDsi: boolean = this.rechercheFichePersonnaliseeForm.value.emailDsiSelect;
        this.emailDsi2 = emailDsi;  
        let notificationDsi: boolean = this.rechercheFichePersonnaliseeForm.value.notificationDsiSelect;
        this.notificationDsi2 = notificationDsi;     
        let telephoneMobileDsi: boolean = this.rechercheFichePersonnaliseeForm.value.telephoneMobileDsiSelect;
        this.telephoneMobileDsi2 = telephoneMobileDsi;
        let telephoneFixeDsi: boolean = this.rechercheFichePersonnaliseeForm.value.telephoneFixeDsiSelect;
        this.telephoneFixeDsi2 = telephoneFixeDsi;
        let problemeDsi: boolean = this.rechercheFichePersonnaliseeForm.value.problemeDsiSelect;
        this.problemeDsi2 = problemeDsi;

        let date: boolean = this.rechercheFichePersonnaliseeForm.value.dateSelect;
        this.date2 = date;
        let nature: boolean = this.rechercheFichePersonnaliseeForm.value.natureSelect;
        this.nature2 = nature;
        let participants: boolean = this.rechercheFichePersonnaliseeForm.value.participantsSelect;
        this.participants2 = participants;
        let participantsDSI: boolean = this.rechercheFichePersonnaliseeForm.value.participantsDSISelect;
        this.participantsDSI2 = participantsDSI;
        let nColibri: boolean = this.rechercheFichePersonnaliseeForm.value.nColibriSelect;
        this.nColibri2 = nColibri;       
        let commentaires: boolean = this.rechercheFichePersonnaliseeForm.value.commentairesSelect;
        this.commentaires2 = commentaires;

        let typeEngagement: boolean = this.rechercheFichePersonnaliseeForm.value.typeEngagementSelect;
        this.typeEngagement2 = typeEngagement;
        let conclu: boolean = this.rechercheFichePersonnaliseeForm.value.concluSelect;
        this.conclu2 = conclu;
        let echeance: boolean = this.rechercheFichePersonnaliseeForm.value.echeanceSelect;
        this.echeance2 = echeance;
        let documentContractuel: boolean = this.rechercheFichePersonnaliseeForm.value.documentContractuelSelect;
        this.documentContractuel2 = documentContractuel;


        let origine: boolean = this.rechercheFichePersonnaliseeForm.value.origineSelect;
        this.origine2 = origine;
        let descriptionPhenomene: boolean = this.rechercheFichePersonnaliseeForm.value.descriptionPhenomeneSelect;
        this.descriptionPhenomene2 = descriptionPhenomene;
        let actionProposee: boolean = this.rechercheFichePersonnaliseeForm.value.actionProposeeSelect;
        this.actionProposee2 = actionProposee;
        let responsable: boolean = this.rechercheFichePersonnaliseeForm.value.responsableSelect;
        this.responsable2 = responsable;
        let etat: boolean = this.rechercheFichePersonnaliseeForm.value.etatSelect;
        this.etat2 = etat;       
        let avancement: boolean = this.rechercheFichePersonnaliseeForm.value.avancementSelect;
        this.avancement2 = avancement;
        let closLe: boolean = this.rechercheFichePersonnaliseeForm.value.closLeSelect;
        this.closLe2 = closLe;
        let datePriseAction: boolean = this.rechercheFichePersonnaliseeForm.value.datePriseActionSelect;
        this.datePriseAction2 = datePriseAction;
        let echeanceInitiale: boolean = this.rechercheFichePersonnaliseeForm.value.echeanceInitialeSelect;
        this.echeanceInitiale2 = echeanceInitiale;
        let echeanceActualisee: boolean = this.rechercheFichePersonnaliseeForm.value.echeanceActualiseeSelect;
        this.echeanceActualisee2 = echeanceActualisee;


        let flux: boolean = this.rechercheFichePersonnaliseeForm.value.fluxSelect;
        this.flux2 = flux;
        let descriptionFlux: boolean = this.rechercheFichePersonnaliseeForm.value.descriptionFluxSelect;
        this.descriptionFlux2 = descriptionFlux;
        let typeEchange: boolean = this.rechercheFichePersonnaliseeForm.value.typeEchangeSelect;
        this.typeEchange2 = typeEchange;
        let aPreciser2: boolean = this.rechercheFichePersonnaliseeForm.value.aPreciser2Select;
        this.aPreciser22 = aPreciser2;
        let frequenceEchange: boolean = this.rechercheFichePersonnaliseeForm.value.frequenceEchangeSelect;
        this.frequenceEchange2 = frequenceEchange;       
        let aPreciser: boolean = this.rechercheFichePersonnaliseeForm.value.aPreciserSelect;
        this.aPreciser2 = aPreciser;
        let sensEchange: boolean = this.rechercheFichePersonnaliseeForm.value.sensEchangeSelect;
        this.sensEchange2 = sensEchange;
        let circuitIncident: boolean = this.rechercheFichePersonnaliseeForm.value.circuitIncidentSelect;
        this.circuitIncident2 = circuitIncident;
        let aPreciser3: boolean = this.rechercheFichePersonnaliseeForm.value.aPreciser3Select;
        this.aPreciser32 = aPreciser3;
        let communicationDISI: boolean = this.rechercheFichePersonnaliseeForm.value.communicationDISISelect;
        this.communicationDISI2 = communicationDISI;
        let nColibriDISI: boolean = this.rechercheFichePersonnaliseeForm.value.nColibriDISISelect;
        this.nColibriDISI2 = nColibriDISI;
       
               
        // console.log ('famille: ', famille);     
      
        // console.log ('presentationDuClient: ', presentationDuClient);
        // console.log ('presentationDuClient2: ', this.presentationDuClient2);

        // console.log ('interetASuivreLeClient: ', interetASuivreLeClient); 
        // console.log ('interetASuivreLeClient2: ', this.interetASuivreLeClient2);    
      
        // console.log ('contraintesDuClient: ', contraintesDuClient);
        // console.log ('contraintesDuClient2: ', this.contraintesDuClient2);          

        // console.log ('contactsPrivilegies: ', contactsPrivilegies);
        // console.log ('contactsPrivilegies2: ', this.contactsPrivilegies2);          
      
        // console.log ('principaleAction: ', principaleAction);
        // console.log ('principaleAction2: ', this.principaleAction2); 

        // console.log ('principaleAlertes: ', principaleAlertes);     
        // console.log ('principaleAlertes2: ', this.principaleAlertes2); 


        // console.log ('nom: ', nom);
        // console.log ('nom2: ', this.nom2);
    
    
        // console.log ('prenom: ', prenom); 
        // console.log ('prenom2: ', this.prenom2); 
      
        // console.log ('fonction: ', fonction);
        // console.log ('fonction2: ', this.fonction2);       
    
        // console.log ('direction: ', direction);
        // console.log ('direction2: ', this.direction2);     
      
        // console.log ('email: ', email);
        // console.log ('email2: ', this.email2); 
    
        // console.log ('telephoneMobile: ', telephoneMobile);
        // console.log ('telephoneMobile2: ', this.telephoneMobile2);      
        
        // console.log ('telephoneFixe: ', telephoneFixe);
        // console.log ('telephoneFixe2: ', this.telephoneFixe2); 
    
        // console.log ('probleme: ', probleme);    
        // console.log ('probleme2: ', this.probleme2);  
        
                
       
        this.Apostrophe(famille);
        let famille_T = this.Chaine_T;
     
    
        // if  ( presentationDuClient || interetASuivreLeClient || contraintesDuClient || contactsPrivilegies 
        //       || principaleAction || principaleAlertes) {  
                  this.service.getRecherchePartenaire(famille_T).subscribe((res: any) => {
                    this.rechercheBackendData = res.data;
                      //  console.log (res.data);
                      // this.onAnnuler();
                  })
        // }  


        // if  ( this.nom2 || this.prenom2 || this.fonction2 || this.direction2  || this.email2 
        //         || this.envoiCommunication2 || this.telephoneMobile2 || this.telephoneFixe2 || this.probleme2 ) {   
                this.service.getRechercheContactPartenaire(famille_T,envoiCommunication3).subscribe((res: any) => {
                  this.rechercheBackendData2 = res.data;
                  // console.log (res.data);
                })
        // }      


        // if  ( this.nomDsi2 || this.prenomDsi2 || this.fonctionDsi2 || this.directionDsi2  || this.emailDsi2 
        //      || this.telephoneMobileDsi2 || this.telephoneFixeDsi2 || this.problemeDsi2 ) { 
              this.service.getRechercheContactDsi(famille_T).subscribe((res: any) => {
                this.rechercheBackendData3 = res.data;
                // console.log (res.data);
              })
        // }       
         
        // if  ( this.date2 || this.nature2 || this.participants2 || this.participantsDSI2  || this.nColibri2 
        //   || this.commentaires2 ) { 
              this.service.getRechercheSuivi(famille_T).subscribe((res: any) => {
                this.rechercheBackendData4 = res.data;
                // console.log (res.data);
              })
          // }       

        // if  ( this.typeEngagement2 || this.conclu2 || this.echeance2 || this.documentContractuel2 ) { 
             this.service.getRechercheContrat(famille_T).subscribe((res: any) => {
                this.rechercheBackendData5 = res.data;
                // console.log (res.data);
             })
          // }  
        

      
          // if  ( this.origine2 || this.descriptionPhenomene2 || this.fonction2 || this.actionProposee2  || this.responsable2
              //  || this.etat2 || this.closLe2 || this.datePriseAction2 || this.echeanceInitiale2 || this.echeanceActualisee2 ) {     
               this.service.getRechercheSuiviActions(famille_T).subscribe((res: any) => {
                  this.rechercheBackendData6 = res.data;
                  // console.log (res.data);
                })
          //  }

          //  if  ( this.flux2 || this.descriptionFlux2 || this.typeEchange2 || this.aPreciser22  || this.frequenceEchange2
          //   || this.aPreciser2 || this.sensEchange2 || this.circuitIncident2 || this.aPreciser32 || this.communicationDISI2
          //   || this. nColibriDISI2 ) {    
                                          this.service.getRechercheSynthese(famille_T,frequence,type,sens).subscribe((res: any) => {

                                                // console.log ("famille_T: " + famille_T);
                                                // console.log ("frequence: " + frequence);
                                                // console.log ("type: " + type);
                                                // console.log ("sens: " + sens);       

                                                this.rechercheBackendData7 = res.data;
                                                //  console.log (res.data);
                                          })
            // }
      }  // onRecherche()  
    
      
// onExcel()
// permet de créer 7 fichiers 'Excel' contenant les données des fiches dans le Référentiel
      
  onExcel():void {

   this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Création de 7 fichiers 'Excel' contenant les données de la Recherche personnalisée des fiches dans le Référentiel: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Création de 7 fichiers 'Excel' contenant les données de la Recherche personnalisée des fiches dans le Référentiel: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
    })    //  getNomPrenom  


   
    let famille = this.rechercheFichePersonnaliseeForm.controls['familleSelect'].value;
    let frequence = this.rechercheFichePersonnaliseeForm.controls['frequenceSelect'].value;
    let type = this.rechercheFichePersonnaliseeForm.controls['typeSelect'].value;
    let sens = this.rechercheFichePersonnaliseeForm.controls['sensSelect'].value;
    let envoiCommunication3 = this.rechercheFichePersonnaliseeForm.controls['envoiCommunication3Select'].value;


    let presentationDuClient: boolean = this.rechercheFichePersonnaliseeForm.value.presentationDuClientSelect;
    this.presentationDuClient2 = presentationDuClient;
    let interetASuivreLeClient: boolean = this.rechercheFichePersonnaliseeForm.value.interetASuivreLeClientSelect;
    this.interetASuivreLeClient2 = interetASuivreLeClient;
    let contraintesDuClient: boolean = this.rechercheFichePersonnaliseeForm.value.contraintesDuClientSelect;
    this.contraintesDuClient2 = contraintesDuClient;
    let contactsPrivilegies: boolean = this.rechercheFichePersonnaliseeForm.value.contactsPrivilegiesSelect;
    this.contactsPrivilegies2 = contactsPrivilegies;
    let principaleAction: boolean = this.rechercheFichePersonnaliseeForm.value.principaleActionSelect;
    this.principaleAction2 = principaleAction;
    let principaleAlertes: boolean = this.rechercheFichePersonnaliseeForm.value.principaleAlertesSelect;
    this.principaleAlertes2 = principaleAlertes;

    let nom: boolean = this.rechercheFichePersonnaliseeForm.value.nomSelect;
    this.nom2 = nom;
    let prenom: boolean = this.rechercheFichePersonnaliseeForm.value.prenomSelect;
    this.prenom2 = prenom;
    let fonction: boolean = this.rechercheFichePersonnaliseeForm.value.fonctionSelect;
    this.fonction2 = fonction;
    let direction: boolean = this.rechercheFichePersonnaliseeForm.value.directionSelect;
    this.direction2 = direction;
    let email: boolean = this.rechercheFichePersonnaliseeForm.value.emailSelect;
    this.email2 = email;       
    let envoiCommunication: boolean = this.rechercheFichePersonnaliseeForm.value.envoiCommunicationSelect;
    this.envoiCommunication2 = envoiCommunication; 
    let telephoneMobile: boolean = this.rechercheFichePersonnaliseeForm.value.telephoneMobileSelect;
    this.telephoneMobile2 = telephoneMobile;
    let telephoneFixe: boolean = this.rechercheFichePersonnaliseeForm.value.telephoneFixeSelect;
    this.telephoneFixe2 = telephoneFixe;
    let probleme: boolean = this.rechercheFichePersonnaliseeForm.value.problemeSelect;
    this.probleme2 = probleme;

    let nomDsi: boolean = this.rechercheFichePersonnaliseeForm.value.nomDsiSelect;
    this.nomDsi2 = nomDsi;
    let prenomDsi: boolean = this.rechercheFichePersonnaliseeForm.value.prenomDsiSelect;
    this.prenomDsi2 = prenomDsi;
    let fonctionDsi: boolean = this.rechercheFichePersonnaliseeForm.value.fonctionDsiSelect;
    this.fonctionDsi2 = fonctionDsi;
    let directionDsi: boolean = this.rechercheFichePersonnaliseeForm.value.directionDsiSelect;
    this.directionDsi2 = directionDsi;
    let emailDsi: boolean = this.rechercheFichePersonnaliseeForm.value.emailDsiSelect;
    this.emailDsi2 = emailDsi;
    let notificationDsi: boolean = this.rechercheFichePersonnaliseeForm.value.notificationDsiSelect;
    this.notificationDsi2 = notificationDsi;        
    let telephoneMobileDsi: boolean = this.rechercheFichePersonnaliseeForm.value.telephoneMobileDsiSelect;
    this.telephoneMobileDsi2 = telephoneMobileDsi;
    let telephoneFixeDsi: boolean = this.rechercheFichePersonnaliseeForm.value.telephoneFixeDsiSelect;
    this.telephoneFixeDsi2 = telephoneFixeDsi;
    let problemeDsi: boolean = this.rechercheFichePersonnaliseeForm.value.problemeDsiSelect;
    this.problemeDsi2 = problemeDsi;

    let date: boolean = this.rechercheFichePersonnaliseeForm.value.dateSelect;
    this.date2 = date;
    let nature: boolean = this.rechercheFichePersonnaliseeForm.value.natureSelect;
    this.nature2 = nature;
    let participants: boolean = this.rechercheFichePersonnaliseeForm.value.participantsSelect;
    this.participants2 = participants;
    let participantsDSI: boolean = this.rechercheFichePersonnaliseeForm.value.participantsDSISelect;
    this.participantsDSI2 = participantsDSI;      
    let commentaires: boolean = this.rechercheFichePersonnaliseeForm.value.commentairesSelect;
    this.commentaires2 = commentaires;
    let nColibri: boolean = this.rechercheFichePersonnaliseeForm.value.nColibriSelect;
    this.nColibri2 = nColibri;    

    let typeEngagement: boolean = this.rechercheFichePersonnaliseeForm.value.typeEngagementSelect;
    this.typeEngagement2 = typeEngagement;
    let conclu: boolean = this.rechercheFichePersonnaliseeForm.value.concluSelect;
    this.conclu2 = conclu;
    let echeance: boolean = this.rechercheFichePersonnaliseeForm.value.echeanceSelect;
    this.echeance2 = echeance;
    let documentContractuel: boolean = this.rechercheFichePersonnaliseeForm.value.documentContractuelSelect;
    this.documentContractuel2 = documentContractuel;


    let origine: boolean = this.rechercheFichePersonnaliseeForm.value.origineSelect;
    this.origine2 = origine;
    let descriptionPhenomene: boolean = this.rechercheFichePersonnaliseeForm.value.descriptionPhenomeneSelect;
    this.descriptionPhenomene2 = descriptionPhenomene;
    let actionProposee: boolean = this.rechercheFichePersonnaliseeForm.value.actionProposeeSelect;
    this.actionProposee2 = actionProposee;
    let responsable: boolean = this.rechercheFichePersonnaliseeForm.value.responsableSelect;
    this.responsable2 = responsable;
    let etat: boolean = this.rechercheFichePersonnaliseeForm.value.etatSelect;
    this.etat2 = etat;       
    let avancement: boolean = this.rechercheFichePersonnaliseeForm.value.avancementSelect;
    this.avancement2 = avancement;
    let closLe: boolean = this.rechercheFichePersonnaliseeForm.value.closLeSelect;
    this.closLe2 = closLe;
    let datePriseAction: boolean = this.rechercheFichePersonnaliseeForm.value.datePriseActionSelect;
    this.datePriseAction2 = datePriseAction;
    let echeanceInitiale: boolean = this.rechercheFichePersonnaliseeForm.value.echeanceInitialeSelect;
    this.echeanceInitiale2 = echeanceInitiale;
    let echeanceActualisee: boolean = this.rechercheFichePersonnaliseeForm.value.echeanceActualiseeSelect;
    this.echeanceActualisee2 = echeanceActualisee;


    let flux: boolean = this.rechercheFichePersonnaliseeForm.value.fluxSelect;
    this.flux2 = flux;
    let descriptionFlux: boolean = this.rechercheFichePersonnaliseeForm.value.descriptionFluxSelect;
    this.descriptionFlux2 = descriptionFlux;
    let typeEchange: boolean = this.rechercheFichePersonnaliseeForm.value.typeEchangeSelect;
    this.typeEchange2 = typeEchange;
    let aPreciser2: boolean = this.rechercheFichePersonnaliseeForm.value.aPreciser2Select;
    this.aPreciser22 = aPreciser2;
    let frequenceEchange: boolean = this.rechercheFichePersonnaliseeForm.value.frequenceEchangeSelect;
    this.frequenceEchange2 = frequenceEchange;       
    let aPreciser: boolean = this.rechercheFichePersonnaliseeForm.value.aPreciserSelect;
    this.aPreciser2 = aPreciser;
    let sensEchange: boolean = this.rechercheFichePersonnaliseeForm.value.sensEchangeSelect;
    this.sensEchange2 = sensEchange;
    let circuitIncident: boolean = this.rechercheFichePersonnaliseeForm.value.circuitIncidentSelect;
    this.circuitIncident2 = circuitIncident;
    let aPreciser3: boolean = this.rechercheFichePersonnaliseeForm.value.aPreciser3Select;
    this.aPreciser32 = aPreciser3;
    let communicationDISI: boolean = this.rechercheFichePersonnaliseeForm.value.communicationDISISelect;
    this.communicationDISI2 = communicationDISI;
    let nColibriDISI: boolean = this.rechercheFichePersonnaliseeForm.value.nColibriDISISelect;
    this.nColibriDISI2 = nColibriDISI;
   


    
            
    // console.log ('famille: ', famille);     
  
    // console.log ('presentationDuClient: ', presentationDuClient);
    // console.log ('presentationDuClient2: ', this.presentationDuClient2);

    // console.log ('interetASuivreLeClient: ', interetASuivreLeClient); 
    // console.log ('interetASuivreLeClient2: ', this.interetASuivreLeClient2);    
  
    // console.log ('contraintesDuClient: ', contraintesDuClient);
    // console.log ('contraintesDuClient2: ', this.contraintesDuClient2);          

    // console.log ('contactsPrivilegies: ', contactsPrivilegies);
    // console.log ('contactsPrivilegies2: ', this.contactsPrivilegies2);          
  
    // console.log ('principaleAction: ', principaleAction);
    // console.log ('principaleAction2: ', this.principaleAction2); 

    // console.log ('principaleAlertes: ', principaleAlertes);     
    // console.log ('principaleAlertes2: ', this.principaleAlertes2); 


    // console.log ('nom: ', nom);
    // console.log ('nom2: ', this.nom2);


    // console.log ('prenom: ', prenom); 
    // console.log ('prenom2: ', this.prenom2); 
  
    // console.log ('fonction: ', fonction);
    // console.log ('fonction2: ', this.fonction2);       

    // console.log ('direction: ', direction);
    // console.log ('direction2: ', this.direction2);     
  
    // console.log ('email: ', email);
    // console.log ('email2: ', this.email2); 

    // console.log ('telephoneMobile: ', telephoneMobile);
    // console.log ('telephoneMobile2: ', this.telephoneMobile2);      
    
    // console.log ('telephoneFixe: ', telephoneFixe);
    // console.log ('telephoneFixe2: ', this.telephoneFixe2); 

    // console.log ('probleme: ', probleme);    
    // console.log ('probleme2: ', this.probleme2);  
    
            
   
    this.Apostrophe(famille);
    let famille_T = this.Chaine_T;

    
 
    // if  ( this.nom2 || this.prenom2 || this.fonction2 || this.direction2  || this.email2 
    //   || this.envoiCommunication2 || this.telephoneMobile2 || this.telephoneFixe2 || this.probleme2 ) { 
                   this.service.getRecherchePartenaire(famille_T).subscribe((res: any) => {
                          this.rechercheBackendData = res.data;
                          // console.log (res.data);
                      
                        
                            // Création du workbook Excel

                            const workbook = new Excel.Workbook();

                            //  const worksheet = workbook.addWorksheet(sheetName);

                            const usagers  = workbook.addWorksheet('Usagers');
                            const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
                            const EXCEL_EXTENSION = '.xlsx';

                            let excelFileName: string = "FichierPartenaire";

                            // console.log ('a: ');                            
                            

                            usagers.getColumn("A").width = 60;
                            usagers.getColumn("B").width = 60;
                            


                            // If (presentationDuClient === true) 
                            //     {   console.log ('this.presentationDuClient3: ' + presentationDuClient); 
                            //   }   

                            const largeur3 = presentationDuClient?100:0;
                            usagers.getColumn("C").width = largeur3;

                            const largeur4 = interetASuivreLeClient?100:0;
                            usagers.getColumn("D").width = largeur4;

                            const largeur5 = contraintesDuClient?100:0;
                            usagers.getColumn("E").width = largeur5;

                            const largeur6 = contactsPrivilegies?100:0;
                            usagers.getColumn("F").width = largeur6;

                            const largeur7 = principaleAction?100:0;
                            usagers.getColumn("G").width = largeur7;

                            const largeur8 = principaleAlertes?100:0;
                            usagers.getColumn("H").width = largeur8;

                                                  
                          
                            
                            // console.log ('a2: ');   

                          
                          

                            usagers.getCell('D1').value = "Recherche personnalisée des fiches dans le Référentiel";
                            usagers.getCell('D1').font = {bold:true};

                            usagers.getCell('A4').value = "Résultats avec la Liste des rubriques d'un 'Partenaire'";
                            usagers.getCell('A4').font = {bold:true};

                            usagers.getCell('A6').value = "Nom du partenaire";
                            usagers.getCell('B6').value = "Contrat de service";

                            // Liste des rubriques d'un Partenaire

                            const nom3 = presentationDuClient?"Présentation du partenaire":"";
                            usagers.getCell('C6').value = nom3;
                            const nom4 = interetASuivreLeClient?"Présentation du contrat de service":"";
                            usagers.getCell('D6').value = nom4;
                            const nom5 = contraintesDuClient?"Contraintes":"";
                            usagers.getCell('E6').value = nom5;
                            const nom6 = contactsPrivilegies?"Contacts priviligiés":"";
                            usagers.getCell('F6').value = nom6;
                            const nom7 = principaleAction?"Principale Action":"";
                            usagers.getCell('G6').value = nom7;
                            const nom8 = principaleAlertes?"Notification":"";
                            usagers.getCell('H6').value = nom8;

                                  

                            // console.log ('a3: ');          
                              
                          
                            usagers.getCell('A6').font = {bold:true};
                            usagers.getCell('B6').font = {bold:true};
                            

                            presentationDuClient?(usagers.getCell('C6').font = {bold:true}):"";
                            interetASuivreLeClient?(usagers.getCell('D6').font = {bold:true}):"";
                            contraintesDuClient?(usagers.getCell('E6').font = {bold:true}):"";
                            contactsPrivilegies?(usagers.getCell('F6').font = {bold:true}):"";
                            principaleAction?(usagers.getCell('G6').font = {bold:true}):"";
                            principaleAlertes?(usagers.getCell('H6').font = {bold:true}):"";

                          
                            // console.log ('a4: ');

                      
                            usagers.getCell('A6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                            usagers.getCell('B6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};


                            presentationDuClient?(usagers.getCell('C6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                            interetASuivreLeClient?(usagers.getCell('D6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                            contraintesDuClient?(usagers.getCell('E6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                            contactsPrivilegies?(usagers.getCell('F6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                            principaleAction?(usagers.getCell('G6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                            principaleAlertes?(usagers.getCell('H6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";

                        
                            
                            // console.log ('a5: ');

                              
                                  
                            let ligne = 7;

                              // console.log ('this.rechercheBackendDataEXCEL2: ', this.rechercheBackendData);

                      
                              // this.rechercheBackendData.forEach(function (rechercheBackendData) {          

                              this.rechercheBackendData.forEach(function (rechercheBackendData) {      
                                              

                                    // console.log ('rechercheBackendDataEXCEL3: ', rechercheBackendData);
                        
                                    usagers.getCell(ligne,1).value = rechercheBackendData.famille;
                                    usagers.getCell(ligne,2).value = rechercheBackendData.societe;

                                    
                                    const valeur3 = presentationDuClient?rechercheBackendData.presentationDuClient:"";
                                    usagers.getCell(ligne,3).value = valeur3;
                                    const valeur4 = interetASuivreLeClient?rechercheBackendData.interetASuivreLeClient:"";
                                    usagers.getCell(ligne,4).value = valeur4;
                                    const valeur5 = contraintesDuClient?rechercheBackendData.contraintesDuClient:"";
                                    usagers.getCell(ligne,5).value = valeur5;
                                    const valeur6 = contactsPrivilegies?rechercheBackendData.contactsPrivilegies:"";
                                    usagers.getCell(ligne,6).value = valeur6;
                                    const valeur7 = principaleAction?rechercheBackendData.principaleAction:"";
                                    usagers.getCell(ligne,7).value = valeur7;
                                    const valeur8 = principaleAlertes?rechercheBackendData.alertes:"";
                                    usagers.getCell(ligne,8).value = valeur8;

                                    // console.log ('a6: ');             
                                                                     
                                                    
                                    usagers.getCell(ligne,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                                    usagers.getCell(ligne,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};



                                    presentationDuClient?(usagers.getCell(ligne,3).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                                    interetASuivreLeClient?(usagers.getCell(ligne,4).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                                    contraintesDuClient?(usagers.getCell(ligne,5).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                                    contactsPrivilegies?(usagers.getCell(ligne,6).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                                    principaleAction?(usagers.getCell(ligne,7).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                                    principaleAlertes?(usagers.getCell(ligne,8).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                          

                                    // console.log ('a7: ');        
                              
                                    ligne ++;
                        
                                });

                                  /*Save Excel File*/

                                workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
                                    const blob = new Blob([data], { type: EXCEL_TYPE });
                                    saveAs(blob, excelFileName + EXCEL_EXTENSION);
                              
                                });

                          })
                    // }
                    

                    // if  ( presentationDuClient || interetASuivreLeClient || contraintesDuClient || contactsPrivilegies 
                    //         || principaleAction || principaleAlertes) {       
                          this.service.getRechercheContactPartenaire(famille_T,envoiCommunication3).subscribe((res: any) => {
                            this.rechercheBackendData2 = res.data;
                            // console.log (res.data);
                        
                          
                              // Création du workbook Excel
                      
                              const workbook = new Excel.Workbook();
                      
                              //  const worksheet = workbook.addWorksheet(sheetName);
                      
                              const usagers  = workbook.addWorksheet('Usagers');
                              const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
                              const EXCEL_EXTENSION = '.xlsx';
                      
                              let excelFileName: string = "FichierContactPartenaire";                                  
                      
                              usagers.getColumn("A").width = 60;
                              usagers.getColumn("B").width = 60;
                      
                              const largeur3 = nom?100:0;
                              usagers.getColumn("C").width = largeur3;
                      
                              const largeur4 = prenom?100:0;
                              usagers.getColumn("D").width = largeur4;
                      
                              const largeur5 = fonction?100:0;
                              usagers.getColumn("E").width = largeur5;
                      
                              const largeur6 = direction?100:0;
                              usagers.getColumn("F").width = largeur6;
                      
                              const largeur7 = email?100:0;
                              usagers.getColumn("G").width = largeur7;
                      
                              const largeur8 = envoiCommunication?100:0;
                              usagers.getColumn("H").width = largeur8;
                      
                              const largeur9 = telephoneMobile?100:0;
                              usagers.getColumn("I").width = largeur9;
                      
                              const largeur10 = telephoneFixe?100:0;
                              usagers.getColumn("J").width = largeur10;

                              const largeur11 = probleme?100:0;
                              usagers.getColumn("K").width = largeur11;


                      
                              usagers.getCell('D1').value = "Recherche personnalisée des fiches dans le Référentiel";
                              usagers.getCell('D1').font = {bold:true};
                      
                              usagers.getCell('A4').value = "Résultats avec la Liste des rubriques d'un 'Contact Partenaire'";
                              usagers.getCell('A4').font = {bold:true};
                      
                              usagers.getCell('A6').value = "Nom du partenaire";
                              usagers.getCell('B6').value = "Contrat de service";
                      
                              // Liste des rubriques d'un 'Contact partenaire'	
                      
                            
                                  const nom9 = nom?"Nom":"";
                                  usagers.getCell('C6').value = nom9;
                                  const nom10 =  prenom?"Prénom":"";
                                  usagers.getCell('D6').value = nom10;
                                  const nom11 = fonction?"Fonction":"";
                                  usagers.getCell('E6').value = nom11;
                                  const nom12 = direction?"Direction":"";
                                  usagers.getCell('F6').value = nom12;
                                  const nom14 = email?"Adresse e-mail":"";
                                  usagers.getCell('G6').value = nom14;
                                  const nom15 = envoiCommunication?"Envoi communication":"";
                                  usagers.getCell('H6').value = nom15;
                                  const nom16 = telephoneMobile?"Téléphone mobile":"";
                                  usagers.getCell('I6').value = nom16;
                                  const nom17 = telephoneFixe?"Téléphone fixe":"";
                                  usagers.getCell('J6').value = nom17;
                                  const nom18 = probleme?"Commentaire":"";
                                  usagers.getCell('K6').value = nom18;
                      
                                    
                      
                              // console.log ('a3: ');          
                                
                            
                              usagers.getCell('A6').font = {bold:true};
                              usagers.getCell('B6').font = {bold:true};
                              
                      
                              nom?(usagers.getCell('C6').font = {bold:true}):"";
                              prenom?(usagers.getCell('D6').font = {bold:true}):"";
                              fonction?(usagers.getCell('E6').font = {bold:true}):"";
                              direction?(usagers.getCell('F6').font = {bold:true}):"";
                              email?(usagers.getCell('G6').font = {bold:true}):"";
                              envoiCommunication?(usagers.getCell('H6').font = {bold:true}):"";
                              telephoneMobile?(usagers.getCell('I6').font = {bold:true}):"";
                              telephoneFixe?(usagers.getCell('J6').font = {bold:true}):"";
                              probleme?(usagers.getCell('K6').font = {bold:true}):"";
                            
                              // console.log ('a4: ');
                      
                        
                              usagers.getCell('A6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                              usagers.getCell('B6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                      
                      
                              nom?(usagers.getCell('C6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                              prenom?(usagers.getCell('D6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                              fonction?(usagers.getCell('E6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                              direction?(usagers.getCell('F6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                              email?(usagers.getCell('G6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                              envoiCommunication?(usagers.getCell('H6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                              telephoneMobile?(usagers.getCell('I6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                              telephoneFixe?(usagers.getCell('J6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                              probleme?(usagers.getCell('K6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                      
                          
                              
                              // console.log ('a5: ');
                      
                                
                                    
                              let ligne = 7;
                      
                                // console.log ('this.rechercheBackendDataEXCEL2: ', this.rechercheBackendData2);
                      
                                      
                      
                                this.rechercheBackendData2.forEach(function (rechercheBackendData2) {      
                                                
                      
                                      // console.log ('rechercheBackendDataEXCELContactPartenaire: ', rechercheBackendData2);
                          
                                      usagers.getCell(ligne,1).value = rechercheBackendData2.famille;
                                      usagers.getCell(ligne,2).value = rechercheBackendData2.societe;
                      
                                      
                                      const valeur3 = nom?rechercheBackendData2.nomPar:"";
                                      usagers.getCell(ligne,3).value = valeur3;
                                      const valeur4 = prenom?rechercheBackendData2.prenomPar:"";
                                      usagers.getCell(ligne,4).value = valeur4;
                                      const valeur5 = fonction?rechercheBackendData2.fonctionPar:"";
                                      usagers.getCell(ligne,5).value = valeur5;
                                      const valeur6 = direction?rechercheBackendData2.directionPar:"";
                                      usagers.getCell(ligne,6).value = valeur6;
                                      const valeur7 = email?rechercheBackendData2.emailPar:"";
                                      usagers.getCell(ligne,7).value = valeur7;
                                      const valeur8 = envoiCommunication?rechercheBackendData2.envoiCommunicationPar:"";
                                      usagers.getCell(ligne,8).value = valeur8;
                                      const valeur9 = telephoneMobile?rechercheBackendData2.telephoneMobilePar:"";
                                      usagers.getCell(ligne,9).value = valeur9;
                                      const valeur10 = telephoneFixe?rechercheBackendData2.telephoneFixePar:"";
                                      usagers.getCell(ligne,10).value = valeur10;
                                      const valeur11 = probleme?rechercheBackendData2.problemePar:"";
                                      usagers.getCell(ligne,11).value = valeur11;
                      
                                    
                      
                                      // console.log ('a6: ');             
                                    
                                      
                                                      
                                      usagers.getCell(ligne,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                                      usagers.getCell(ligne,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                      
                      
                      
                                      nom?(usagers.getCell(ligne,3).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                                      prenom?(usagers.getCell(ligne,4).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                                      fonction?(usagers.getCell(ligne,5).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                                      direction?(usagers.getCell(ligne,6).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                                      email?(usagers.getCell(ligne,7).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                                      envoiCommunication?(usagers.getCell(ligne,8).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                                      telephoneMobile?(usagers.getCell(ligne,9).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                                      telephoneFixe?(usagers.getCell(ligne,10).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                                      probleme?(usagers.getCell(ligne,11).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                      
                                                                      
                                      ligne ++;
                          
                                  });
                      
                                    /*Save Excel File*/
                      
                                  workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
                                      const blob = new Blob([data], { type: EXCEL_TYPE });
                                      saveAs(blob, excelFileName + EXCEL_EXTENSION);                   
                                  });
                      
                          })
                      // }
                                            








       this.service.getRechercheContactDsi(famille_T).subscribe((res: any) => {
        this.rechercheBackendData3 = res.data;
        // console.log (res.data);
     
      
          // Création du workbook Excel
  
          const workbook = new Excel.Workbook();
  
          //  const worksheet = workbook.addWorksheet(sheetName);
  
          const usagers  = workbook.addWorksheet('Usagers');
          const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
          const EXCEL_EXTENSION = '.xlsx';
  
          let excelFileName: string = "FichierContactDsi";

         
          // console.log ('a: ');  
          
           
  
          usagers.getColumn("A").width = 60;
          usagers.getColumn("B").width = 60;
          
  
   
  
          const largeur3 = nomDsi?100:0;
          usagers.getColumn("C").width = largeur3;
  
          const largeur4 = prenomDsi?100:0;
          usagers.getColumn("D").width = largeur4;
  
          const largeur5 = fonctionDsi?100:0;
          usagers.getColumn("E").width = largeur5;
  
          const largeur6 = directionDsi?100:0;
          usagers.getColumn("F").width = largeur6;
  
          const largeur7 = emailDsi?100:0;
          usagers.getColumn("G").width = largeur7;

          const largeur8 = notificationDsi?100:0;
          usagers.getColumn("H").width = largeur8;
  
          const largeur9 = telephoneMobileDsi?100:0;
          usagers.getColumn("I").width = largeur9;
  
          const largeur10 = telephoneFixeDsi?100:0;
          usagers.getColumn("J").width = largeur10;
  
          const largeur11 = problemeDsi?100:0;
          usagers.getColumn("K").width = largeur11;
  
                                 
         
          
          // console.log ('a2: ');   
  
         
         
  
          usagers.getCell('D1').value = "Recherche personnalisée des fiches dans le Référentiel";
          usagers.getCell('D1').font = {bold:true};
  
          usagers.getCell('A4').value = "Résultats avec la Liste des rubriques d'un 'Contact DGA-Tech/DG'";
          usagers.getCell('A4').font = {bold:true};
  
          usagers.getCell('A6').value = "Nom du partenaire";
          usagers.getCell('B6').value = "Contrat de service";
  
          // Liste des rubriques d'un 'Contact partenaire'	
  
         
              const nom9 = nomDsi?"Nom":"";
              usagers.getCell('C6').value = nom9;
              const nom10 =  prenomDsi?"Prénom":"";
              usagers.getCell('D6').value = nom10;
              const nom11 = fonctionDsi?"Fonction":"";
              usagers.getCell('E6').value = nom11;
              const nom12 = directionDsi?"Direction":"";
              usagers.getCell('F6').value = nom12;
              const nom13 = emailDsi?"Adresse e-mail":"";
              usagers.getCell('G6').value = nom13;
              const nom14 = notificationDsi?"Notification ":"";
              usagers.getCell('H6').value = nom14;
              const nom15 = telephoneMobileDsi?"Téléphone mobile":"";
              usagers.getCell('I6').value = nom15;
              const nom16 = telephoneFixeDsi?"Téléphone fixe":"";
              usagers.getCell('J6').value = nom16;
              const nom17 = problemeDsi?"Commentaire":"";
              usagers.getCell('K6').value = nom17;
  
                
  
          // console.log ('a3: ');          
            
        
          usagers.getCell('A6').font = {bold:true};
          usagers.getCell('B6').font = {bold:true};
          
  
           nomDsi?(usagers.getCell('C6').font = {bold:true}):"";
           prenomDsi?(usagers.getCell('D6').font = {bold:true}):"";
           fonctionDsi?(usagers.getCell('E6').font = {bold:true}):"";
           directionDsi?(usagers.getCell('F6').font = {bold:true}):"";
           emailDsi?(usagers.getCell('G6').font = {bold:true}):"";
           notificationDsi?(usagers.getCell('H6').font = {bold:true}):"";
           telephoneMobileDsi?(usagers.getCell('I6').font = {bold:true}):"";
           telephoneFixeDsi?(usagers.getCell('J6').font = {bold:true}):"";
           problemeDsi?(usagers.getCell('K6').font = {bold:true}):"";
         
          // console.log ('a4: ');
  
    
          usagers.getCell('A6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
          usagers.getCell('B6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
  
  
          nomDsi?(usagers.getCell('C6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          prenomDsi?(usagers.getCell('D6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          fonctionDsi?(usagers.getCell('E6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          directionDsi?(usagers.getCell('F6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          emailDsi?(usagers.getCell('G6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          notificationDsi?(usagers.getCell('H6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          telephoneMobileDsi?(usagers.getCell('I6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          telephoneFixeDsi?(usagers.getCell('J6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          problemeDsi?(usagers.getCell('K6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
  
      
          
          // console.log ('a5: ');
  
             
                
           let ligne = 7;
  
            // console.log ('this.rechercheBackendDataEXCEL2: ', this.rechercheBackendData3);
  
                   
  
             this.rechercheBackendData3.forEach(function (rechercheBackendData3) {      
                            
  
                  //  console.log ('rechercheBackendDataEXCELContactPartenaire: ', rechercheBackendData3);
      
                  usagers.getCell(ligne,1).value = rechercheBackendData3.famille;
                  usagers.getCell(ligne,2).value = rechercheBackendData3.societe;
  
                  
                  const valeur3 = nomDsi?rechercheBackendData3.nomDsi:"";
                  usagers.getCell(ligne,3).value = valeur3;
                  const valeur4 = prenomDsi?rechercheBackendData3.prenomDsi:"";
                  usagers.getCell(ligne,4).value = valeur4;
                  const valeur5 = fonctionDsi?rechercheBackendData3.fonctionDsi:"";
                  usagers.getCell(ligne,5).value = valeur5;
                  const valeur6 = directionDsi?rechercheBackendData3.directionDsi:"";
                  usagers.getCell(ligne,6).value = valeur6;
                  const valeur7 = emailDsi?rechercheBackendData3.emailDsi:"";
                  usagers.getCell(ligne,7).value = valeur7;
                  const valeur8 = notificationDsi?rechercheBackendData3.notificationDsi:"";
                  usagers.getCell(ligne,8).value = valeur8;
                  const valeur9 = telephoneMobileDsi?rechercheBackendData3.telephoneMobilePar:"";
                  usagers.getCell(ligne,9).value = valeur9;
                  const valeur10 = telephoneFixeDsi?rechercheBackendData3.telephoneFixeDsi:"";
                  usagers.getCell(ligne,10).value = valeur10;
                  const valeur11 = problemeDsi?rechercheBackendData3.problemeDsi:"";
                  usagers.getCell(ligne,11).value = valeur11;
  
                 
  
  
  
                  // console.log ('a6: ');             
                
                   
                                  
                  usagers.getCell(ligne,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
  
  
  
                  nomDsi?(usagers.getCell(ligne,3).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  prenomDsi?(usagers.getCell(ligne,4).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  fonctionDsi?(usagers.getCell(ligne,5).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  directionDsi?(usagers.getCell(ligne,6).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  emailDsi?(usagers.getCell(ligne,7).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  notificationDsi?(usagers.getCell(ligne,8).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  telephoneMobileDsi?(usagers.getCell(ligne,9).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  telephoneFixeDsi?(usagers.getCell(ligne,10).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  problemeDsi?(usagers.getCell(ligne,11).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
  
                        
                   
  
                  // console.log ('a7: ');        
            
                  ligne ++;
      
              });
  
                /*Save Excel File*/
  
              workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
              const blob = new Blob([data], { type: EXCEL_TYPE });
              saveAs(blob, excelFileName + EXCEL_EXTENSION);
  
             
          });
  
       })








       this.service.getRechercheSuivi(famille_T).subscribe((res: any) => {
        this.rechercheBackendData4 = res.data;
        // console.log (res.data);
     
      
          // Création du workbook Excel
  
          const workbook = new Excel.Workbook();
  
          //  const worksheet = workbook.addWorksheet(sheetName);
  
          const usagers  = workbook.addWorksheet('Usagers');
          const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
          const EXCEL_EXTENSION = '.xlsx';
  
          // let excelFileName: string = "FichierSuivi";

          let excelFileName: string = "FichierSuiviRelationPartenariale";

         
  
          
           
  
          usagers.getColumn("A").width = 60;
          usagers.getColumn("B").width = 60;
          
  
   
  
          const largeur3 = date?100:0;
          usagers.getColumn("C").width = largeur3;
  
          const largeur4 = nature?100:0;
          usagers.getColumn("D").width = largeur4;
  
          const largeur5 = participants?100:0;
          usagers.getColumn("E").width = largeur5;
  
          const largeur6 = participantsDSI?100:0;
          usagers.getColumn("F").width = largeur6;
  
          const largeur7 = commentaires?100:0;
          usagers.getColumn("G").width = largeur7;
  
          const largeur8 = nColibri?100:0;
          usagers.getColumn("H").width = largeur8;
  
        
  
                                 
         
          
          // console.log ('a2: ');   
  
         
         
  
          usagers.getCell('D1').value = "Recherche personnalisée des fiches dans le Référentiel";
          usagers.getCell('D1').font = {bold:true};
  
          usagers.getCell('A4').value = "Résultats avec la Liste des rubriques d'un  'Suivi de la relation partenariale'";
          usagers.getCell('A4').font = {bold:true};
  
          usagers.getCell('A6').value = "Nom du partenaire";
          usagers.getCell('B6').value = "Contrat de service";
  
         	
  
         
              const nom9 = date?"Date":"";
              usagers.getCell('C6').value = nom9;
              const nom10 =  nature?"Nature":"";
              usagers.getCell('D6').value = nom10;
              const nom11 = participants?"Participant(s)":"";
              usagers.getCell('E6').value = nom11;
              const nom12 = participantsDSI?"Participant(s) DSI":"";
              usagers.getCell('F6').value = nom12;
              const nom13 = commentaires?"Commentaires":"";
              usagers.getCell('G6').value = nom13;
              const nom14 = nColibri?"N° Colibri":"";
              usagers.getCell('H6').value = nom14;
             
  
                
  
          // console.log ('a3: ');          
            
        
          usagers.getCell('A6').font = {bold:true};
          usagers.getCell('B6').font = {bold:true};
          
  
           date?(usagers.getCell('C6').font = {bold:true}):"";
           nature?(usagers.getCell('D6').font = {bold:true}):"";
           participants?(usagers.getCell('E6').font = {bold:true}):"";
           participantsDSI?(usagers.getCell('F6').font = {bold:true}):"";
           commentaires?(usagers.getCell('G6').font = {bold:true}):"";
           nColibri?(usagers.getCell('H6').font = {bold:true}):"";
          
         
          // console.log ('a4: ');
  
    
          usagers.getCell('A6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
          usagers.getCell('B6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
  
  
          date?(usagers.getCell('C6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          nature?(usagers.getCell('D6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          participants?(usagers.getCell('E6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          participantsDSI?(usagers.getCell('F6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          commentaires?(usagers.getCell('G6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          nColibri?(usagers.getCell('H6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
       
          
          // console.log ('a5: ');
  
             
                
           let ligne = 7;
  
            // console.log ('this.rechercheBackendDataEXCEL2: ', this.rechercheBackendData4);
  
                   
  
             this.rechercheBackendData4.forEach(function (rechercheBackendData4) {      
                            
  
                  //  console.log ('rechercheBackendDataEXCELContactPartenaire: ', rechercheBackendData4);
      
                  usagers.getCell(ligne,1).value = rechercheBackendData4.famille;
                  usagers.getCell(ligne,2).value = rechercheBackendData4.societe;
  
                  
                  const valeur3 = date?rechercheBackendData4.date:"";
                  usagers.getCell(ligne,3).value = valeur3;
                  const valeur4 = nature?rechercheBackendData4.nature:"";
                  usagers.getCell(ligne,4).value = valeur4;
                  const valeur5 = participants?rechercheBackendData4.participants:"";
                  usagers.getCell(ligne,5).value = valeur5;
                  const valeur6 = participantsDSI?rechercheBackendData4.participantsDSI:"";
                  usagers.getCell(ligne,6).value = valeur6;
                  const valeur7 = commentaires?rechercheBackendData4.commentaires:"";
                  usagers.getCell(ligne,7).value = valeur7;
                  const valeur8 = nColibri?rechercheBackendData4.nColibri:"";
                  usagers.getCell(ligne,8).value = valeur8;
              
                 
  
  
  
                  // console.log ('a6: ');             
                
                   
                                  
                  usagers.getCell(ligne,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
  
  
  
                  date?(usagers.getCell(ligne,3).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  nature?(usagers.getCell(ligne,4).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  participants?(usagers.getCell(ligne,5).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  participantsDSI?(usagers.getCell(ligne,6).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  commentaires?(usagers.getCell(ligne,7).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  nColibri?(usagers.getCell(ligne,8).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
             
                        
                   
  
                  // console.log ('a7: ');        
            
                  ligne ++;
      
              });
  
                /*Save Excel File*/
  
              workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
              const blob = new Blob([data], { type: EXCEL_TYPE });
              saveAs(blob, excelFileName + EXCEL_EXTENSION);
  
             
          });
  
       })


       this.service.getRechercheContrat(famille_T).subscribe((res: any) => {
        this.rechercheBackendData5 = res.data;
        // console.log (res.data);
     
      
          // Création du workbook Excel
  
          const workbook = new Excel.Workbook();
  
          //  const worksheet = workbook.addWorksheet(sheetName);
  
          const usagers  = workbook.addWorksheet('Usagers');
          const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
          const EXCEL_EXTENSION = '.xlsx';
  
          let excelFileName: string = "FichierContratSigne";

         
  
          // console.log ('a: ');  
          
           
  
          usagers.getColumn("A").width = 60;
          usagers.getColumn("B").width = 60;
          
  
   
  
          const largeur3 = typeEngagement?100:0;
          usagers.getColumn("C").width = largeur3;
  
          const largeur4 = conclu?100:0;
          usagers.getColumn("D").width = largeur4;
  
          const largeur5 = echeance?100:0;
          usagers.getColumn("E").width = largeur5;
  
          const largeur6 = documentContractuel?100:0;
          usagers.getColumn("F").width = largeur6;
  
        
  
        
  
                                 
         
          
          // console.log ('a2: ');   
  
         
         
  
          usagers.getCell('D1').value = "Recherche personnalisée des fiches dans le Référentiel";
          usagers.getCell('D1').font = {bold:true};
  
          usagers.getCell('A4').value = "Résultats avec la Liste des rubriques d'un 'Contrat signé'";
          usagers.getCell('A4').font = {bold:true};
  
          usagers.getCell('A6').value = "Nom du partenaire";
          usagers.getCell('B6').value = "Contrat de service";
  
         	
  
         
              const nom9 = typeEngagement?"Contrat/Convention":"";
              usagers.getCell('C6').value = nom9;
              const nom10 =  conclu?"Conclu le":"";
              usagers.getCell('D6').value = nom10;
              const nom11 = echeance?"Echéance":"";
              usagers.getCell('E6').value = nom11;
              const nom12 = documentContractuel?"N° Colibri":"";
              usagers.getCell('F6').value = nom12;
            
  
          // console.log ('a3: ');          
            
        
          usagers.getCell('A6').font = {bold:true};
          usagers.getCell('B6').font = {bold:true};
          
  
           typeEngagement?(usagers.getCell('C6').font = {bold:true}):"";
           conclu?(usagers.getCell('D6').font = {bold:true}):"";
           echeance?(usagers.getCell('E6').font = {bold:true}):"";
           documentContractuel?(usagers.getCell('F6').font = {bold:true}):"";
           
         
          // console.log ('a4: ');
  
    
          usagers.getCell('A6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
          usagers.getCell('B6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
  
  
          typeEngagement?(usagers.getCell('C6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          conclu?(usagers.getCell('D6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          echeance?(usagers.getCell('E6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          documentContractuel?(usagers.getCell('F6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
         
          
          // console.log ('a5: ');
  
             
                
           let ligne = 7;
  
            // console.log ('this.rechercheBackendDataEXCEL2: ', this.rechercheBackendData5);
  
                   
  
             this.rechercheBackendData5.forEach(function (rechercheBackendData5) {      
                            
  
                  //  console.log ('rechercheBackendDataEXCELContactPartenaire: ', rechercheBackendData5);
      
                  usagers.getCell(ligne,1).value = rechercheBackendData5.famille;
                  usagers.getCell(ligne,2).value = rechercheBackendData5.societe;
  
                  
                  const valeur3 = typeEngagement?rechercheBackendData5.typeEngagement:"";
                  usagers.getCell(ligne,3).value = valeur3;
                  const valeur4 = conclu?rechercheBackendData5.conclu:"";
                  usagers.getCell(ligne,4).value = valeur4;
                  const valeur5 = echeance?rechercheBackendData5.echeance:"";
                  usagers.getCell(ligne,5).value = valeur5;
                  const valeur6 = documentContractuel?rechercheBackendData5.documentContractuel:"";
                  usagers.getCell(ligne,6).value = valeur6;                
  
  
  
                  // console.log ('a6: ');             
                
                   
                                  
                  usagers.getCell(ligne,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
  
  
  
                  typeEngagement?(usagers.getCell(ligne,3).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  conclu?(usagers.getCell(ligne,4).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  echeance?(usagers.getCell(ligne,5).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  documentContractuel?(usagers.getCell(ligne,6).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                     
                   
  
                  // console.log ('a7: ');        
            
                  ligne ++;
      
              });
  
                /*Save Excel File*/
  
              workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
              const blob = new Blob([data], { type: EXCEL_TYPE });
              saveAs(blob, excelFileName + EXCEL_EXTENSION);
  
             
          });
  
       })

      
       this.service.getRechercheSuiviActions(famille_T).subscribe((res: any) => {
        this.rechercheBackendData6 = res.data;
        // console.log (res.data);
     
      
          // Création du workbook Excel
  
          const workbook = new Excel.Workbook();
  
          //  const worksheet = workbook.addWorksheet(sheetName);
  
          const usagers  = workbook.addWorksheet('Usagers');
          const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
          const EXCEL_EXTENSION = '.xlsx';
  
          let excelFileName: string = "FichierSuiviActions";

         
          // console.log ('a: ');  
          
           
  
          usagers.getColumn("A").width = 60;
          usagers.getColumn("B").width = 60;
          
  
   
  
          const largeur3 = origine?100:0;
          usagers.getColumn("C").width = largeur3;  
          const largeur4 = descriptionPhenomene?100:0;
          usagers.getColumn("D").width = largeur4;  
          const largeur5 = actionProposee?100:0;
          usagers.getColumn("E").width = largeur5;  
          const largeur6 = responsable?100:0;
          usagers.getColumn("F").width = largeur6;  
          const largeur7 = etat?100:0;
          usagers.getColumn("G").width = largeur7;  
          const largeur8 = avancement?100:0;
          usagers.getColumn("H").width = largeur8;  
          const largeur9 = closLe?100:0;
          usagers.getColumn("I").width = largeur9;  
          const largeur10 = datePriseAction?100:0;
          usagers.getColumn("J").width = largeur10;
          const largeur11 = echeanceInitiale?100:0;
          usagers.getColumn("K").width = largeur11;
          const largeur12 = echeanceActualisee?100:0;
          usagers.getColumn("L").width = largeur12;
  
          
          // console.log ('a2: ');   
  
         
         
  
          usagers.getCell('D1').value = "Recherche personnalisée des fiches dans le Référentiel";
          usagers.getCell('D1').font = {bold:true};
  
          usagers.getCell('A4').value = "Résultats avec la Liste des rubriques d'un 'Suivi des actions'";
          usagers.getCell('A4').font = {bold:true};
  
          usagers.getCell('A6').value = "Nom du partenaire";
          usagers.getCell('B6').value = "Contrat de service";
  
          // Liste des rubriques d'un 'Contact partenaire'	
  
         
              const nom9 = origine?"Origine":"";
              usagers.getCell('C6').value = nom9;
              const nom10 =  descriptionPhenomene?"Description du phénomème":"";
              usagers.getCell('D6').value = nom10;
              const nom11 = actionProposee?"Action proposée":"";
              usagers.getCell('E6').value = nom11;
              const nom12 = responsable?"Responsable":"";
              usagers.getCell('F6').value = nom12;
              const nom13 = etat?"Etat":"";
              usagers.getCell('G6').value = nom13;
              const nom14 = avancement?"Avancement":"";
              usagers.getCell('H6').value = nom14;
              const nom15 = closLe?"Clos le":"";
              usagers.getCell('I6').value = nom15;
              const nom16 = datePriseAction?"Date de prise d'action":"";
              usagers.getCell('J6').value = nom16;
              const nom17 = echeanceInitiale?"Echéance initiale":"";
              usagers.getCell('K6').value =nom17;
              const nom18 = echeanceActualisee?"Echéance actualisée":"";
              usagers.getCell('L6').value = nom18;             
             
                
  
          // console.log ('a3: ');          
            
        
          usagers.getCell('A6').font = {bold:true};
          usagers.getCell('B6').font = {bold:true};
          
  
           origine?(usagers.getCell('C6').font = {bold:true}):"";
           descriptionPhenomene?(usagers.getCell('D6').font = {bold:true}):"";
           actionProposee?(usagers.getCell('E6').font = {bold:true}):"";
           responsable?(usagers.getCell('F6').font = {bold:true}):"";
           etat?(usagers.getCell('G6').font = {bold:true}):"";
           avancement?(usagers.getCell('H6').font = {bold:true}):"";
           closLe?(usagers.getCell('I6').font = {bold:true}):"";
           datePriseAction?(usagers.getCell('J6').font = {bold:true}):"";
           echeanceInitiale?(usagers.getCell('K6').font = {bold:true}):"";
           echeanceActualisee?(usagers.getCell('L6').font = {bold:true}):"";
         
          // console.log ('a4: ');
  
    
          usagers.getCell('A6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
          usagers.getCell('B6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
  
  
          origine?(usagers.getCell('C6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          descriptionPhenomene?(usagers.getCell('D6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          actionProposee?(usagers.getCell('E6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          responsable?(usagers.getCell('F6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          etat?(usagers.getCell('G6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          avancement?(usagers.getCell('H6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          closLe?(usagers.getCell('I6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          datePriseAction?(usagers.getCell('J6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          echeanceInitiale?(usagers.getCell('K6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          echeanceActualisee?(usagers.getCell('L6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
  
      
      
          
          // console.log ('a5: ');
  
             
                
           let ligne = 7;
  
            // console.log ('this.rechercheBackendDataEXCEL2: ', this.rechercheBackendData6);
  
                   
  
             this.rechercheBackendData6.forEach(function (rechercheBackendData6) {      
                            
  
                  //  console.log ('rechercheBackendDataEXCELContactPartenaire: ', rechercheBackendData6);
      
                  usagers.getCell(ligne,1).value = rechercheBackendData6.famille;
                  usagers.getCell(ligne,2).value = rechercheBackendData6.societe;
  
                  
                  const valeur3 = origine?rechercheBackendData6.origine:"";
                  usagers.getCell(ligne,3).value = valeur3;
                  const valeur4 = descriptionPhenomene?rechercheBackendData6.descriptionPhenomene:"";
                  usagers.getCell(ligne,4).value = valeur4;
                  const valeur5 = actionProposee?rechercheBackendData6.actionProposee:"";
                  usagers.getCell(ligne,5).value = valeur5;
                  const valeur6 = responsable?rechercheBackendData6.responsable:"";
                  usagers.getCell(ligne,6).value = valeur6;
                  const valeur7 = etat?rechercheBackendData6.etat:"";
                  usagers.getCell(ligne,7).value = valeur7;
                  const valeur8 = avancement?rechercheBackendData6.avancement:"";
                  usagers.getCell(ligne,8).value = valeur8;
                  const valeur9 = closLe?rechercheBackendData6.closLe:"";
                  usagers.getCell(ligne,9).value = valeur9;
                  const valeur10 = datePriseAction?rechercheBackendData6.datePriseAction:"";
                  usagers.getCell(ligne,10).value = valeur10;
                  const valeur11 = echeanceInitiale?rechercheBackendData6.echeanceInitiale:"";
                  usagers.getCell(ligne,11).value = valeur11;
                  const valeur12 = echeanceActualisee?rechercheBackendData6.echeanceActualisee:"";
                  usagers.getCell(ligne,12).value = valeur12;
  
                 
  
  
  
                  // console.log ('a6: ');             
                
                   
                                  
                  usagers.getCell(ligne,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
  
  
  
                  origine?(usagers.getCell(ligne,3).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  descriptionPhenomene?(usagers.getCell(ligne,4).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  actionProposee?(usagers.getCell(ligne,5).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  responsable?(usagers.getCell(ligne,6).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  etat?(usagers.getCell(ligne,7).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  avancement?(usagers.getCell(ligne,8).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  closLe?(usagers.getCell(ligne,9).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  datePriseAction?(usagers.getCell(ligne,10).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  echeanceInitiale?(usagers.getCell(ligne,11).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  echeanceActualisee?(usagers.getCell(ligne,12).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                    
                   
  
                  // console.log ('a7: ');        
            
                  ligne ++;
      
              });
  
                /*Save Excel File*/
  
              workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
              const blob = new Blob([data], { type: EXCEL_TYPE });
              saveAs(blob, excelFileName + EXCEL_EXTENSION);
  
             
          });
  
       })

       
       
       this.service.getRechercheSynthese(famille_T,frequence,type,sens).subscribe((res: any) => {
        this.rechercheBackendData7 = res.data;
        // console.log (res.data);
       
     
      
          // Création du workbook Excel
  
          const workbook = new Excel.Workbook();
  
         
          const usagers  = workbook.addWorksheet('Usagers');
          const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
          const EXCEL_EXTENSION = '.xlsx';
  
          let excelFileName: string = "FichierSynthese";

         
          // console.log ('a: ');  
          
           
  
          usagers.getColumn("A").width = 60;
          usagers.getColumn("B").width = 60;        
  
   
          const largeur3 = flux?100:0;
          usagers.getColumn("C").width = largeur3;  
          const largeur4 = descriptionFlux?100:0;
          usagers.getColumn("D").width = largeur4;  
          const largeur5 = typeEchange?100:0;
          usagers.getColumn("E").width = largeur5;  
          const largeur6 = aPreciser2?100:0;
          usagers.getColumn("F").width = largeur6;  
          const largeur7 = frequenceEchange?100:0;
          usagers.getColumn("G").width = largeur7;  
          const largeur8 = aPreciser?100:0;
          usagers.getColumn("H").width = largeur8;  
          const largeur9 = sensEchange?100:0;
          usagers.getColumn("I").width = largeur9;  
          const largeur10 = circuitIncident?100:0;
          usagers.getColumn("J").width = largeur10;
          const largeur11 = aPreciser3?100:0;
          usagers.getColumn("K").width = largeur11;
          const largeur12 = communicationDISI?100:0;
          usagers.getColumn("L").width = largeur12;
          const largeur13 = nColibriDISI?100:0;
          usagers.getColumn("M").width = largeur13;
  
          
          // console.log ('a2: ');   
  
         
         
  
          usagers.getCell('D1').value = "Recherche personnalisée des fiches dans le Référentiel";
          usagers.getCell('D1').font = {bold:true};
  
          usagers.getCell('A4').value = "Résultats avec la Liste des rubriques d'une 'Synthèse des services'";
          usagers.getCell('A4').font = {bold:true};
  
          usagers.getCell('A6').value = "Nom du partenaire";
          usagers.getCell('B6').value = "Contrat de service";
  
          // Liste des rubriques d'un 'Contact partenaire'	
  
         
              const nom9 = flux?"Services délivrés":"";
              usagers.getCell('C6').value = nom9;
              const nom10 =  descriptionFlux?"Description du service":"";
              usagers.getCell('D6').value = nom10;
              const nom11 = typeEchange?"Type d'échange":"";
              usagers.getCell('E6').value = nom11;
              const nom12 = aPreciser2?"à préciser":"";
              usagers.getCell('F6').value = nom12;
              const nom13 = frequenceEchange?"Fréquence des échanges":"";
              usagers.getCell('G6').value = nom13;
              const nom14 = aPreciser?"à préciser":"";
              usagers.getCell('H6').value = nom14;
              const nom15 = sensEchange?"Sens des échanges":"";
              usagers.getCell('I6').value = nom15;
              const nom16 = circuitIncident?"Circuit incidents":"";
              usagers.getCell('J6').value = nom16;
              const nom17 = aPreciser3?"à préciser":"";
              usagers.getCell('K6').value =nom17;
              const nom18 = communicationDISI?"Communication DISI":"";
              usagers.getCell('L6').value = nom18;             
              const nom19 = nColibriDISI?"N° Colibri":"";
              usagers.getCell('M6').value = nom19;   
                
  
          // console.log ('a3: ');          
            
        
          usagers.getCell('A6').font = {bold:true};
          usagers.getCell('B6').font = {bold:true};
          
  
           flux?(usagers.getCell('C6').font = {bold:true}):"";
           descriptionFlux?(usagers.getCell('D6').font = {bold:true}):"";
           typeEchange?(usagers.getCell('E6').font = {bold:true}):"";
           aPreciser2?(usagers.getCell('F6').font = {bold:true}):"";
           frequenceEchange?(usagers.getCell('G6').font = {bold:true}):"";
           aPreciser?(usagers.getCell('H6').font = {bold:true}):"";
           sensEchange?(usagers.getCell('I6').font = {bold:true}):"";
           circuitIncident?(usagers.getCell('J6').font = {bold:true}):"";
           aPreciser3?(usagers.getCell('K6').font = {bold:true}):"";
           communicationDISI?(usagers.getCell('L6').font = {bold:true}):"";
           nColibriDISI?(usagers.getCell('M6').font = {bold:true}):"";
         
          // console.log ('a4: ');
  
    
          usagers.getCell('A6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
          usagers.getCell('B6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
  
  
          flux?(usagers.getCell('C6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          descriptionFlux?(usagers.getCell('D6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          typeEchange?(usagers.getCell('E6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          aPreciser2?(usagers.getCell('F6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          frequenceEchange?(usagers.getCell('G6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          aPreciser?(usagers.getCell('H6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          sensEchange?(usagers.getCell('I6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          circuitIncident?(usagers.getCell('J6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          aPreciser3?(usagers.getCell('K6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          communicationDISI?(usagers.getCell('L6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
          nColibriDISI?(usagers.getCell('M6').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
      
      
          
          // console.log ('a5: ');
  
             
                
           let ligne = 7;
  
            // console.log ('this.rechercheBackendDataEXCEL2: ', this.rechercheBackendData6);
  
                   
  
             this.rechercheBackendData7.forEach(function (rechercheBackendData7) {      
                            
  
                  //  console.log ('rechercheBackendDataEXCELContactPartenaire: ', rechercheBackendData7);
      
                  usagers.getCell(ligne,1).value = rechercheBackendData7.famille;
                  usagers.getCell(ligne,2).value = rechercheBackendData7.societe;
  
                  
                  const valeur3 = flux?rechercheBackendData7.flux:"";
                  usagers.getCell(ligne,3).value = valeur3;
                  const valeur4 = descriptionFlux?rechercheBackendData7.descriptionFlux:"";
                  usagers.getCell(ligne,4).value = valeur4;
                  const valeur5 = typeEchange?rechercheBackendData7.typeEchange:"";
                  usagers.getCell(ligne,5).value = valeur5;
                  const valeur6 = aPreciser2?rechercheBackendData7.aPreciser2:"";
                  usagers.getCell(ligne,6).value = valeur6;
                  const valeur7 = frequenceEchange?rechercheBackendData7.frequenceEchange:"";
                  usagers.getCell(ligne,7).value = valeur7;
                  const valeur8 = aPreciser?rechercheBackendData7.aPreciser:"";
                  usagers.getCell(ligne,8).value = valeur8;
                  const valeur9 = sensEchange?rechercheBackendData7.sensEchange:"";
                  usagers.getCell(ligne,9).value = valeur9;
                  const valeur10 = circuitIncident?rechercheBackendData7.circuitIncident:"";
                  usagers.getCell(ligne,10).value = valeur10;
                  const valeur11 = aPreciser3?rechercheBackendData7.aPreciser3:"";
                  usagers.getCell(ligne,11).value = valeur11;
                  const valeur12 = communicationDISI?rechercheBackendData7.communicationDISI:"";
                  usagers.getCell(ligne,12).value = valeur12;
                  const valeur13 = nColibriDISI?rechercheBackendData7.nColibri:"";
                  usagers.getCell(ligne,13).value = valeur13;
  
                 
  
  
  
                  // console.log ('a6: ');             
                
                   
                                  
                  usagers.getCell(ligne,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                  usagers.getCell(ligne,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
  
  
  
                  flux?(usagers.getCell(ligne,3).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  descriptionFlux?(usagers.getCell(ligne,4).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  typeEchange?(usagers.getCell(ligne,5).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  aPreciser2?(usagers.getCell(ligne,6).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  frequenceEchange?(usagers.getCell(ligne,7).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  aPreciser?(usagers.getCell(ligne,8).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  sensEchange?(usagers.getCell(ligne,9).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  circuitIncident?(usagers.getCell(ligne,10).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  aPreciser3?(usagers.getCell(ligne,11).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  communicationDISI?(usagers.getCell(ligne,12).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                  nColibriDISI?(usagers.getCell(ligne,13).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}):"";
                   
                   
  
                  // console.log ('a7: ');        
            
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
                
        this.T2 = " ";
    
        this.I = 0;
        this.J = 0;              
        
        this.J = Chaine_T.length;
    
        while (this.I < (this.J + 1)) {
            if (Chaine_T.substr(this.I, 1) ===  "'") {
                  this.T2 = this.T2 + "'" + "'"
            }
            else {
                  this.T2 = this.T2 + Chaine_T.substr(this.I, 1)
            }
            this.I++                  
        }             
      
        this.Chaine_T = this.T2.trim()
        // console.log (' J: ', this.Chaine_T);
    
      } //  Apostrophe

 } // export class RechercheFichePersonnaliseeComponent



