import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { AccederRefContratApiService } from './acceder-ref-contrat-api.service';
import {  Router } from '@angular/router';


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


@Component({
  selector: 'app-acceder-ref-contrat',
  templateUrl: './acceder-ref-contrat.component.html',
  styleUrls: ['./acceder-ref-contrat.component.scss']
})

export class AccederRefContratComponent implements OnInit {

  statutBackendData: any[] =[];

  identifiantEdit:  any;
  nom: string | undefined;
  prenom : string | undefined;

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

  editPositionArbo: any ;
  id :any;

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

  res: any;

  constructor(private service: AccederRefContratApiService,private router: Router ) {}
       
// ngOnInit()
// permet d'initialiser le programme

  ngOnInit(): void {
    
   this.identifiantEdit = localStorage.getItem('identifiantEdit');

   this.service.getStatut(this.identifiantEdit).subscribe((res: any) => {
            this.statutBackendData = res.data;

            // console.log ('res.data[0].statut: ', (res.data[0].statut));      

            // console.log ('statutBackendData[0].statut: ', (this.statutBackendData[0].statut));
                    
            // this.utilisateursForm.controls['selectedMotPasse'].setValue(res.data[0].motDePasse);

     })



   this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                    this.nom = (res.data[0].nom);          
                    this.prenom = (res.data[0].prenom);                                    
                    const now = new Date();
                    const dateFr = now.toLocaleString('fr-FR', {
                      dateStyle: 'short',
                      timeStyle: 'short'
                    });                   
                    console.log ("Accès direct au contrat de service: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                    this.service.remplissageJournalLog("Accès direct au contrat de service: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('resRemplissageHistoriquePage: ' , res);                        
                    })  //remplissageHistoriquePage                
     })    //  getNomPrenom  
    
    this.service.remplissageHistoriquePage("Accès direct au contrat de service").subscribe
    ((res: any) => {
        // console.log ('resRemplissageHistoriquePage: ' + res);                        
    })  //remplissageHistoriquePage  


    
    this.service.getAllDataIndicateurFamille().subscribe((res: any) => {
      this.familleBackendData = res.data;
      //  console.log ('this.familleBackendData: ', this.familleBackendData )
    })

  } // ngOnInit()

// getSelectedFamille

  getSelectedFamille(event:any):void{

    let familleCible = this.indicateurForm.controls['familleSelect'].value;

    this.Apostrophe(this.indicateurForm.controls['familleSelect'].value);

    let familleCible_2 = this.indicateurForm.controls['familleSelect'].value

    this.indicateurForm.controls['familleSelect'].setValue(familleCible);

     //  console.log ('familleCible: ', familleCible )

   
     this.Apostrophe(familleCible_2)

    //  console.log ('familleCible_2: ', this.Chaine_T)

      this.service.getSociete(this.Chaine_T).subscribe((res: any) => {
        this.indicateurBackendData = res.data;

        // console.log ('this.indicateurBackendData: ', this.indicateurBackendData)

      })

      this.indicateurForm.controls['familleSelect'].setValue(familleCible);
  } // getSelectedFamille

  //  getSelectedIndicateur

  getSelectedIndicateur(event:any) {
  
    this.indicateurForm.controls['selectedFamille'].setValue(this.indicateurForm.controls['familleSelect'].value);

    this.indicateurForm.controls['selectedIndicateur'].setValue(event.target.value);    

    this.Apostrophe(this.indicateurForm.controls['selectedIndicateur'].value);
   // this.indicateurForm.controls['selectedIndicateur'].setValue(this.Chaine_T);

    // console.log (' Chaine_T_ getSelectedIndicateur: ', this.Chaine_T);

   let indicateurCible = this.Chaine_T;

    // console.log (' Chaine_T_ getSelectedIndicateur: ', this.Chaine_T);

    this.service.getId(indicateurCible).subscribe((res: any) => {
      // this.indicateurBackendData = res.data;
      //  console.log ('res.data_getContraintes: ', this.indicateurBackendData[0]);
      this.indicateurForm.controls['selectedId'].setValue(res.data[0].id);
      this.id = res.data[0].id;
    })  
 }   //  getSelectedIndicateur


  // Apostrophe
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

  } // Apostrophe

  
  //  onAnnuler()
  //  permet de mettre à blanc les rubriques du formulaire 
  // 'Recherche personnalisée des fiches 'Partenaire' 
  
  onAnnuler():void {
    
    this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                        this.nom = (res.data[0].nom);          
                        this.prenom = (res.data[0].prenom);                                    
                        const now = new Date();
                        const dateFr = now.toLocaleString('fr-FR', {
                          dateStyle: 'short',
                          timeStyle: 'short'
                        });                   
                        console.log ("Annuler Accès direct au contrat de service: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                        this.service.remplissageJournalLog("Annuler Accès direct au contrat de service: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                            ((res: any) => {
                            // console.log ('resRemplissageHistoriquePage: ' , res);                        
                        })  //remplissageHistoriquePage                
     })    //  getNomPrenom  

    this.indicateurForm.reset();
    this.indicateurForm.controls['familleSelect'].setValue("");
    this.indicateurForm.controls['indicateurSelect'].setValue("");
    this.indicateurForm.controls['selectedFiche'].setValue("");
    this.service.getAllDataIndicateurFamille().subscribe((res: any) => {
      this.familleBackendData = res.data;
    });
    this.service.getAllDataIndicateurFamille().subscribe((res: any) => {
      this.indicateurBackendData = res.data;
    });

  }  //  onAnnuler()

 
  
 // onRecherche() {}
 // permet d'accéder au contrat désiré dans l'arborescence

 onRecherche() {

  this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                    this.nom = (res.data[0].nom);          
                    this.prenom = (res.data[0].prenom);                                    
                    const now = new Date();
                    const dateFr = now.toLocaleString('fr-FR', {
                      dateStyle: 'short',
                      timeStyle: 'short'
                    });                   
                    console.log (" Recherche Accès direct au contrat de service: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                    this.service.remplissageJournalLog(" Recherche Accès direct au contrat de service: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('resRemplissageHistoriquePage: ' , res);                        
                    })  //remplissageHistoriquePage                
    })    //  getNomPrenom  


  let indicateurCible_2 = this.indicateurForm.controls['selectedFiche'].value;

  this.Apostrophe(this.indicateurForm.controls['selectedFiche'].value);

  let indicateurCible = this.Chaine_T;

  // console.log ('indicateurCible:  ', indicateurCible );

  this.service.compteurSociete(indicateurCible).subscribe((res: any) => {
      this.indicateurBackendData = res.data;

      // console.log ('indicateurCible2: ', indicateurCible);

      if (res.data[0].Compteur === 1 ) {

            //  console.log ('indicateurCible2: ', indicateurCible);

            this.service.getFamille(indicateurCible).subscribe((res: any) => {
              this.indicateurBackendData = res.data;
              // console.log ('Famille: ', res.data[0].famille);
              this.indicateurForm.controls['selectedFamille'].setValue(res.data[0].famille);
            })

            this.indicateurForm.controls['selectedIndicateur'].setValue(indicateurCible_2);   
            
            
            this.service.getId(indicateurCible).subscribe((res: any) => {
              this.indicateurBackendData = res.data;
              //  console.log ('res.data_getContraintes: ', this.indicateurBackendData[0]);
              this.indicateurForm.controls['selectedId'].setValue(res.data[0].id);
              this.id = res.data[0].id;
            })
      }
      else {
                this.errormsg = "Aucune fiche 'Partenaire/Contrat' ne correspond";
                this.onAnnuler();
      }
    });

  }  // onRecherche()

      //  onRef()
      // permet d'accéder au contrat désiré dans l'arborescence

      onRef() {

                
           //  getNomPrenom  

          this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                            this.nom = (res.data[0].nom);          
                            this.prenom = (res.data[0].prenom);                                    
                            const now = new Date();
                            const dateFr = now.toLocaleString('fr-FR', {
                              dateStyle: 'short',
                              timeStyle: 'short'
                            });                   
                            console.log ("Accéder au Référentiel à l'aide du contrat de service: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                            // remplissageJournalLog

                            this.service.remplissageJournalLog("Accéder au Référentiel à l'aide du contrat de service: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                                ((res: any) => {
                                // console.log ('resRemplissageHistoriquePage: ' , res);                        
                            })  // remplissageJournalLog 
                            
                            
            })    //  getNomPrenom  


        // localStorage.setItem('familleEdit', this.indicateurForm.controls['selectedFamille'].value);  

        // localStorage.setItem('societeEdit', this.indicateurForm.controls['selectedIndicateur'].value); 

        // this.router.navigate(['/referentiel']);

        if ((this.indicateurForm.controls['selectedFamille'].value ===  null) || (this.indicateurForm.controls['selectedFamille'].value ===  '') ) {
          alert( " Partenaire  manquant");
          return;
        }

        if ((this.indicateurForm.controls['selectedIndicateur'].value ===  null) || (this.indicateurForm.controls['selectedIndicateur'].value ===  '') ) {
          alert( " Intitulé du contrat de service manquant");
          return;
        }

        localStorage.setItem('positionArbo', this.id);  


      this.editPositionArbo = localStorage.getItem('positionArbo'); 

      this.router.navigate(['/referentiel']).then(() => { window.location.reload(); });

    }  //  onRef()

 
} // export class AccederRefContratComponent






