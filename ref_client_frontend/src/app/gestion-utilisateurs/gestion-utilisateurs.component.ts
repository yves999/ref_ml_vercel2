

import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { GestionUtilisateursApiService } from './gestion-utilisateurs-api.service';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'


interface PrenomBackendData {
  Compteur: number;
  id : number;
  nom:string;
  prenom:string;
  identifiant:string;
  motDePasse:string;
  email:string;
  statut:string;
  rEmail:string;
  fonction:string;
  descriptionFonction:string;
}

interface NomBackendData {
  id : number;
  nom:string;
}

interface ResultAllNom{
  data: NomBackendData[];
  message: string;
}

interface ResultAllPrenom{
  data: PrenomBackendData[];
  message: string;
}



@Component({
  selector: 'app-gestion-utilisateurs',
  templateUrl: './gestion-utilisateurs.component.html',
  styleUrls: ['./gestion-utilisateurs.component.scss']
})


export class GestionUtilisateursComponent implements OnInit {

  mailHost: string = 'vipsmtphub2.sip91.pole-emploi.intra';
  mailPort: string = '25';  

  a: boolean | undefined;

  successmsg: string = "";
  errormsg: string = "";
   
  identifiantEdit:  any;
  nom: string | undefined;
  prenom : string | undefined;

  nomBackendData: NomBackendData[] =[];
  prenomBackendData: PrenomBackendData[] =[];
  prenomBackendData2: PrenomBackendData[] =[];

  Chaine_T: string = "";
  Chaine_T1: string = "";
  Chaine_T2: string = "";
  Chaine_T3: string = "";
  Chaine_T4: string = "";
  Chaine_T5: string = "";
  Chaine_T6: string = "";
  Chaine_T7: string = "";

  Chaine_U: string = "";

  T2: string = "";

  I: number = 0;
  J: number = 0;

   
  statutBackendData: any[] =[];


  rechercheBackendData: any[] =[];

  idUtilisateur: number = 0;


  expediteur: string = "noreply-ph@beta.francetravail.fr";
  destinataire: string = " ";   

  // sujet: string = "Vos coordonnées personnelles d'identification du site 'Ref_Client'";

  sujet: string = "Accès à l'application Référentiel Partenaires";

  message: string | undefined ;
  message2: string | undefined ;
  message3: string | undefined ;

  utilisateursForm = new UntypedFormGroup({
        'nomSelect': new UntypedFormControl('', Validators.required),
        'prenomSelect': new UntypedFormControl('', Validators.required),
        'selectedNom': new UntypedFormControl('', Validators.required),
        'selectedPrenom': new UntypedFormControl('', Validators.required),
        'selectedNom2': new UntypedFormControl('', Validators.required),
        'selectedPrenom2': new UntypedFormControl('', Validators.required),
        'selectedIdentifiant': new UntypedFormControl('', Validators.required),
        'selectedMotPasse': new UntypedFormControl('', Validators.required),
        'selectedEmail': new UntypedFormControl('', Validators.required),
        'selectedFonction': new UntypedFormControl('', Validators.required),
        'selectedDescriptionFonction': new UntypedFormControl('', Validators.required),
        'selectedUtilisateur': new UntypedFormControl('', Validators.required),
        'selectedAbonnement': new UntypedFormControl('', Validators.required)
   });

   

  password: string = '';
  showPassword: boolean = false;  


   constructor(private service: GestionUtilisateursApiService  ) {}

    //  ngOnInit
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
               console.log (" Gestion du contenu des usagers: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog(" Gestion du contenu des usagers: "+  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);  

               })  //remplissageHistoriquePage     

         })    //  getNomPrenom  


      
      this.service.remplissageHistoriquePage("Gestion des utilisateurs").subscribe
      ((res: any) => {
          // console.log ('resRemplissageHistoriquePage: ' + res);                        
      })  //remplissageHistoriquePage  
    
      this.service.getAllDataPrenomNom().subscribe((res: ResultAllNom) => {
          this.nomBackendData = res.data;
          // console.log ('this.nomBackendData: ', this.nomBackendData )
      })

      let nomCible = this.utilisateursForm.controls['nomSelect'].value
      // console.log ('nomCible: ', nomCible )

      //  nomCible = "a";

      this.Apostrophe(this.utilisateursForm.controls['nomSelect'].value);

      this.Chaine_T1 = this.Chaine_T;


      // console.log ('this.Chaine_T1: ', this.Chaine_T1 );
       

      // this.service.getPrenom(nomCible).subscribe((res: ResultAllPrenom) => {

      if (this.Chaine_T1 != '') {
            this.service.getPrenom(this.Chaine_T1).subscribe((res: ResultAllPrenom) => {  
                this.prenomBackendData = res.data;
                // console.log ('this.prenomBackendData: ', this.prenomBackendData )
            })
      }


        // this.service.getPrenom(nomCible).subscribe((res: ResultAllPrenom) => {
        //   this.indicateurBackendData = res.data;
        // })

        // this.Apostrophe(nomCible)

      // console.log ('prenomCible3: ', this.Chaine_T)

      //  this.service.getPrenom(this.Chaine_T).subscribe((res: ResultAllPrenom) => {
      //  this.prenomBackendData = res.data;
        //    })

  }  //  ngOnInit

  // getSelectedNom
      
 getSelectedNom(event:any):void{

  let nomCible = this.utilisateursForm.controls['nomSelect'].value;

  // this.Apostrophe(this.indicateurForm.controls['familleSelect'].value);
  // this.indicateurForm.controls['familleSelect'].setValue(this.Chaine_T);


  // this.utilisateursForm.controls['nomSelect'].setValue(nomCible);

  this.utilisateursForm.controls['nomSelect'].setValue(nomCible);  

  //  console.log ('nomCible: ', nomCible ) 
  // this.Apostrophe(nomCible_2)
  // console.log ('nomCible_2: ', this.Chaine_T)
  // this.service.getSociete(familleCible_2).subscribe((res: ResultAllIndicateur) => {
  //   this.indicateurBackendData = res.data;
  // })
  // this.service.getSociete(this.Chaine_T).subscribe((res: ResultAllIndicateur) => {
  //   this.indicateurBackendData = res.data;
  //  })

  
  this.Apostrophe(this.utilisateursForm.controls['nomSelect'].value);
  this.Chaine_T1 = this.Chaine_T;

  //  console.log ('this.Chaine_T1: ', this.Chaine_T1 );

  // this.service.getPrenom(nomCible).subscribe((res: ResultAllPrenom) => {
  this.service.getPrenom(this.Chaine_T1).subscribe((res: ResultAllPrenom) => {  
        this.prenomBackendData = res.data;
        // console.log ('this.prenomBackendData: ', this.prenomBackendData )
  })

  this.utilisateursForm.controls['nomSelect'].setValue(nomCible);

}  // getSelectedNom


    // getSelectedPrenom

    getSelectedPrenom(event:any) {

            let nomCible = this.utilisateursForm.controls['nomSelect'].value;

            let prenomCible = this.utilisateursForm.controls['prenomSelect'].value;

            this.utilisateursForm.controls['selectedNom'].setValue(this.utilisateursForm.controls['nomSelect'].value);
      
            this.utilisateursForm.controls['selectedPrenom'].setValue(event.target.value);

                // console.log ('prenomCible: ', prenomCible )
                
               this.Apostrophe(this.utilisateursForm.controls['nomSelect'].value);
               this.Chaine_T1 = this.Chaine_T;

               this.Apostrophe(this.utilisateursForm.controls['selectedPrenom'].value);
               this.Chaine_T2 = this.Chaine_T;


              //  console.log (' this.Chaine_T2: ',  this.Chaine_T2 )

              //  this.Apostrophe(this.utilisateursForm.controls['selectedIdentifiant'].value);
              //  this.Chaine_T3 = this.Chaine_T;

              //  this.Apostrophe(this.utilisateursForm.controls['selectedMotPasse'].value);
              //  this.Chaine_T4 = this.Chaine_T;

              //  this.Apostrophe(this.utilisateursForm.controls['selectedEmail'].value);
              //  this.Chaine_T5 = this.Chaine_T;

              //  this.Apostrophe(this.utilisateursForm.controls['selectedMotPasse'].value);
              //  this.Chaine_T4 = this.Chaine_T;

              //  this.Apostrophe(this.utilisateursForm.controls['selectedEmail'].value);
              //  this.Chaine_T5 = this.Chaine_T;

              //  this.Apostrophe(this.utilisateursForm.controls['selectedFonction'].value);
              //  this.Chaine_T6 = this.Chaine_T;

              //  this.Apostrophe(this.utilisateursForm.controls['selectedDescriptionFonction'].value);
              //  this.Chaine_T7 = this.Chaine_T;
            
              // this.Apostrophe(nomCible_2)
              // console.log ('nomCible_2: ', this.Chaine_T)


              // this.service.getSociete(familleCible_2).subscribe((res: ResultAllIndicateur) => {
              //   this.indicateurBackendData = res.data;
              // })


              // this.service.getSociete(this.Chaine_T).subscribe((res: ResultAllIndicateur) => {
              //   this.indicateurBackendData = res.data;
              //  })


              // this.service.getIdentifiant(nomCible,prenomCible).subscribe((res: ResultAllPrenom) => {

                // console.log (' this.Chaine_T22: ',  this.Chaine_T2 )

              this.service.getIdentifiant(this.Chaine_T1,this.Chaine_T2).subscribe((res: ResultAllPrenom) => {  
                  this.prenomBackendData2 = res.data;
                  // console.log ('this.prenomBackendData2: ', this.prenomBackendData2 );

                  // console.log ('(res.data[0].identifiant: ', (res.data[0].identifiant));

                  // console.log ('(res.data[0].prenom: ', (res.data[0].prenom));
             
                  this.utilisateursForm.controls['selectedIdentifiant'].setValue(res.data[0].identifiant);

                  // this.utilisateursForm.controls['prenomSelect'].setValue(res.data[0].prenom);
                  
               })


               this.service.getMotPasse(this.Chaine_T1,this.Chaine_T2).subscribe((res: ResultAllPrenom) => {
                    this.prenomBackendData2 = res.data;
                    // console.log ('this.prenomBackendData2: ', this.prenomBackendData2 );

                    // console.log ('(res.data[0].identifiant: ', (res.data[0].identifiant));

                    // console.log ('(res.data[0].prenom: ', (res.data[0].prenom));
              
                    this.utilisateursForm.controls['selectedMotPasse'].setValue(res.data[0].motDePasse);

                    // this.utilisateursForm.controls['prenomSelect'].setValue(res.data[0].prenom);
                    
                })


                this.service.getEmail(this.Chaine_T1,this.Chaine_T2).subscribe((res: ResultAllPrenom) => {
                  this.prenomBackendData2 = res.data;
                  // console.log ('this.prenomBackendData2: ', this.prenomBackendData2 );

                  // console.log ('(res.data[0].email: ', (res.data[0].email));

                  // console.log ('(res.data[0].prenom: ', (res.data[0].prenom));
            
                  this.utilisateursForm.controls['selectedEmail'].setValue(res.data[0].email);

                  // this.utilisateursForm.controls['prenomSelect'].setValue(res.data[0].prenom);
                  
                })

                this.service.getFonction(this.Chaine_T1,this.Chaine_T2).subscribe((res: ResultAllPrenom) => {
                  this.prenomBackendData2 = res.data;
                  // console.log ('this.prenomBackendData2: ', this.prenomBackendData2 );

                  // console.log ('(res.data[0].fonction: ', (res.data[0].fonction));

                  // console.log ('(res.data[0].prenom: ', (res.data[0].prenom));
            
                  this.utilisateursForm.controls['selectedFonction'].setValue(res.data[0].fonction);

                  // this.utilisateursForm.controls['prenomSelect'].setValue(res.data[0].prenom);
                  
                })

                
                this.service.getDescriptionFonction(this.Chaine_T1,this.Chaine_T2).subscribe((res: ResultAllPrenom) => {
                  this.prenomBackendData2 = res.data;
                  // console.log ('this.prenomBackendData: ', this.prenomBackendData2 );

                  // console.log ('(res.data[0].descriptionFonction: ', (res.data[0].descriptionFonction));

                  // console.log ('(res.data[0].prenom: ', (res.data[0].prenom));
            
                  this.utilisateursForm.controls['selectedDescriptionFonction'].setValue(res.data[0].descriptionFonction);

                  // this.utilisateursForm.controls['prenomSelect'].setValue(res.data[0].prenom);
                  
                })



                this.service.getAdministrateur(this.Chaine_T1,this.Chaine_T2).subscribe((res: ResultAllPrenom) => {
                  this.prenomBackendData2 = res.data;
                  // console.log ('this.prenomBackendData: ', this.prenomBackendData2 );

                  // console.log ('(res.data[0].statut: ', (res.data[0].statut));

                  // console.log ('prenomBackendData2[0].statut: ', (this.prenomBackendData2[0].statut));

                  // console.log ('res.data[0].statut >=  1: ', (res.data[0].statut >=  "1"));

                  // console.log ('(res.data[0].prenom: ', (res.data[0].prenom));
              
                  this.utilisateursForm.controls['selectedUtilisateur'].setValue(res.data[0].statut);
                  
     
                  // this.utilisateursForm.controls['prenomSelect'].setValue(res.data[0].prenom);

                  
                })


                this.service.getAbonnement(this.Chaine_T1,this.Chaine_T2).subscribe((res: ResultAllPrenom) => {
                     this.prenomBackendData2 = res.data;                              
                    this.utilisateursForm.controls['selectedAbonnement'].setValue(res.data[0].rEmail);                
                 
                 })


                 this.service.getIdUtilisateur(this.Chaine_T1,this.Chaine_T2).subscribe((res: ResultAllPrenom) => {
                    this.prenomBackendData2 = res.data;                              
                     this.idUtilisateur = res.data[0].id     
                     
                    //  console.log ('(this.idUtilisateur: ', this.idUtilisateur);
                 })
      }  // getSelectedPrenom

  // onAnnuler()
  // permet de mettre à blanc les rubriques du formulaire 'Gestion du contenu des usagers'



 onAnnuler():void {


  this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Annuler Gestion du contenu des usagers: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Annuler Gestion du contenu des usagers: "+  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
  })    //  getNomPrenom  


  this.utilisateursForm.reset();

  this.utilisateursForm.controls['nomSelect'].setValue("");
  this.utilisateursForm.controls['prenomSelect'].setValue("");
  this.utilisateursForm.controls['selectedNom'].setValue("");
  this.utilisateursForm.controls['selectedPrenom'].setValue("");
  this.utilisateursForm.controls['selectedIdentifiant'].setValue("");
  this.utilisateursForm.controls['selectedMotPasse'].setValue("");
  this.utilisateursForm.controls['selectedEmail'].setValue("");
  this.utilisateursForm.controls['selectedFonction'].setValue("");
  this.utilisateursForm.controls['selectedDescriptionFonction'].setValue("");
  this.utilisateursForm.controls['selectedUtilisateur'].setValue("");
  this.utilisateursForm.controls['selectedAbonnement'].setValue("");

  //  this.utilisateursForm.reset();


    this.service.getAllDataPrenomNom().subscribe((res: ResultAllNom) => {
        this.nomBackendData = res.data;
        // console.log ('this.nomBackendData: ', this.nomBackendData )
    }) // getAllDataPrenomNom

      //  this.service.getPrenom(nomCible).subscribe((res: ResultAllPrenom) => {
      //       this.prenomBackendData = res.data;
      //       console.log ('this.prenomBackendData: ', this.prenomBackendData )
      //   })

}  // onAnnuler()


  // onCreate() 
  // permet de créer un usager

 onCreate() {

        this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });    

               console.log ("Création d'un usager: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Création d'un usager: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {

                  // console.log ('resRemplissageHistoriquePage: ' , res);     

               })  //remplissageHistoriquePage 

         })    //  getNomPrenom  

        
        let nomCible = this.utilisateursForm.controls['selectedNom'].value;
   
        let prenomCible = this.utilisateursForm.controls['selectedPrenom'].value;

        let identifiant = this.utilisateursForm.controls['selectedIdentifiant'].value;
   
        let motPasse = this.utilisateursForm.controls['selectedMotPasse'].value;

        let email = this.utilisateursForm.controls['selectedEmail'].value;   
   
        if ((this.utilisateursForm.controls['selectedNom'].value ===  null) || (this.utilisateursForm.controls['selectedNom'].value ===  '') ) {
                 alert( " Nom manquant");
                 return;
        }
          
        if ((this.utilisateursForm.controls['selectedPrenom'].value ===  null) || (this.utilisateursForm.controls['selectedPrenom'].value ===  '') ) {
                 alert( " Prénom manquant");
                 return;
         }
                
         if ((this.utilisateursForm.controls['selectedIdentifiant'].value ===  null) || (this.utilisateursForm.controls['selectedIdentifiant'].value ===  '') ) {
                 alert( " Identifiant manquant");
                 return;
          }
          
         if ((this.utilisateursForm.controls['selectedMotPasse'].value ===  null) || (this.utilisateursForm.controls['selectedMotPasse'].value ===  '') ) {
                 alert( " Mot de passe manquant");
                 return;
          }

          if ((this.utilisateursForm.controls['selectedMotPasse'].value.length < 12 )) {                
                  alert( "Le mot de passe doit posséder au moins 12 caractères. ");
                  return;
          }           
       
          if  (!/\d/.test((this.utilisateursForm.controls['selectedMotPasse'].value))) {                
                  alert( "Le nouveau mot de passe doit posséder au moins un caractère numérique. ");
                  return;
          }    

          if  (!/[A-Z]/.test((this.utilisateursForm.controls['selectedMotPasse'].value))) {                
                  alert( "Le nouveau mot de passe doit posséder au moins une lettre majuscule. ");
                  return;
          }  

          if  (!/[!@#$%^&*(),.?":{}|<>]/.test((this.utilisateursForm.controls['selectedMotPasse'].value))) {                
                  alert( "Le nouveau mot de passe doit posséder au moins un caractère spécial. ");
                  return;
          }  
    
          
          if ((this.utilisateursForm.controls['selectedEmail'].value ===  null) || (this.utilisateursForm.controls['selectedEmail'].value ===  '') ) {
                 alert( " Email manquant");
                 return;
           }
            
           let emailCible = this.utilisateursForm.controls['selectedEmail'].value;     
       
           if (!(emailCible.includes("@"))) {
                      alert("Adresse 'email' incorrecte ! ");
                      return;
           }


              //  console.log (' selectedUtilisateur22: ', this.utilisateursForm.controls['selectedUtilisateur'].value);

           if ((this.utilisateursForm.controls['selectedUtilisateur'].value != 1) && (this.utilisateursForm.controls['selectedUtilisateur'].value != 2))  {
                      alert( " La valeur de la catégorie d'utilisateur n'est ni 1 ni 2.");
                      return;
           }

           if ((this.utilisateursForm.controls['selectedAbonnement'].value != 1) && (this.utilisateursForm.controls['selectedAbonnement'].value != 2))  {
                alert( " La valeur de la notification n'est ni 1 ni 2.");
                return;
           }
              
               this.Apostrophe(this.utilisateursForm.controls['selectedNom'].value);
               this.Chaine_T1 = this.Chaine_T;

               this.Apostrophe(this.utilisateursForm.controls['selectedPrenom'].value);
               this.Chaine_T2 = this.Chaine_T;

               this.Apostrophe(this.utilisateursForm.controls['selectedIdentifiant'].value);
               this.Chaine_T3 = this.Chaine_T;

              //  this.Apostrophe(this.utilisateursForm.controls['selectedMotPasse'].value);
              //  this.Chaine_T4 = this.Chaine_T;

               this.Apostrophe(this.utilisateursForm.controls['selectedEmail'].value);
               this.Chaine_T5 = this.Chaine_T;

               this.VerifNul(this.utilisateursForm.controls['selectedFonction'].value);
               this.utilisateursForm.controls['selectedFonction'].setValue(this.Chaine_U);
               this.Apostrophe(this.utilisateursForm.controls['selectedFonction'].value);
               this.Chaine_T6 = this.Chaine_T;

               this.VerifNul(this.utilisateursForm.controls['selectedDescriptionFonction'].value);
               this.utilisateursForm.controls['selectedDescriptionFonction'].setValue(this.Chaine_U);
               this.Apostrophe(this.utilisateursForm.controls['selectedDescriptionFonction'].value);
               this.Chaine_T7 = this.Chaine_T;
    
        
        //  console.log ('nomCible: ', nomCible );

        //  console.log ('prenomCible: ', prenomCible );
   
        // this.service.compteurNomPrenomCreate(nomCible,prenomCible).subscribe((res: ResultAllPrenom) => {
        this.service.compteurNomPrenomCreate(this.Chaine_T1, this.Chaine_T2).subscribe((res: ResultAllPrenom) => {
         this.prenomBackendData = res.data;
         if (res.data[0].Compteur === 0 ) {
                this.service.compteurIdentifiant(this.Chaine_T3).subscribe((res: ResultAllPrenom) => {
                           this.prenomBackendData = res.data;
                           if (res.data[0].Compteur === 0 ) {

                                this.utilisateursForm.controls['selectedNom'].setValue(this.Chaine_T1);
                                this.utilisateursForm.controls['selectedPrenom'].setValue(this.Chaine_T2);
                                this.utilisateursForm.controls['selectedIdentifiant'].setValue(this.Chaine_T3);
                                // this.utilisateursForm.controls['selectedMotPasse'].setValue(this.Chaine_T4);
                                this.utilisateursForm.controls['selectedEmail'].setValue(this.Chaine_T5);
                                this.utilisateursForm.controls['selectedFonction'].setValue(this.Chaine_T6);
                                this.utilisateursForm.controls['selectedDescriptionFonction'].setValue(this.Chaine_T7);

                                this.successmsg = "L'utilisateur " + nomCible + " " + prenomCible + " " + " est  créé"
                                this.service.createDataUtilisateur(this.utilisateursForm.value).subscribe((res: ResultAllPrenom) => {
                                      this.onAnnuler();
                                })


                                // Info ("L'usager " + Utilisateur.Prenom + " " +  Utilisateur.Nom + " va recevoir dans quelques instants, un mail dans lequel sera mentionné "+...
						// "son mot de passe oublié.")
						
                              // this.message = "Bonjour,"+ '<BR><BR><BR>'
                              // + "Comme promis, voici vos coordonnées personnelles d'identification du site 'Ref_Client'"

                              

                              this.message = "Bonjour " + prenomCible + " " + nomCible + "," 

                              +  '<BR><BR><BR>'

                              // + "Comme promis, voici vos coordonnées personnelles d'identification du site 'Ref_Client'"

                              + "Nous sommes ravis de vous informer que vous avez accès au Référentiel Partenaires."
                              +  '<BR><BR>'
                              // + "L’accès à l'application se fait en 2 temps : "
                              + "L’accès à l'application se déroule de la manière suivante : "
                              +  '<BR><BR>'
                              // + '&nbsp;&nbsp;&nbsp;&nbsp;' + " 1)	Cliquer  sur le lien ci-dessous et saisir les informations de connexion suivantes : "
                              + '&nbsp;&nbsp;&nbsp;&nbsp;' + " -	Cliquer sur le lien ci-dessous : "
                              + '<BR><BR>' 
                              // partenaires-habilitations.beta.francetravail.fr
                              + '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;' 
                              // + '<A HREF="https:\/\/partenaires-habilitations.beta.francetravail.fr/">https:\/\/partenaires-habilitations.beta.francetravail.fr<\/A>'
                              // +   '<BR><BR>'  
                              + '<A HREF="https:\/\/partenaires-habilitations.beta.francetravail.fr/">https:\/\/partenaires-habilitations.beta.francetravail.fr<\/A>'
                              +   '<BR><BR>'  
                              // + '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;' 
                              // + "        -	Nom d'utlisateur : partenaireshabilitations"
                              // + '<BR>'
                              // + '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;' 
                              // +  "        -	Mot de passe : refclient "
                              // +  '<BR><BR>'
                              // + '&nbsp;&nbsp;&nbsp;&nbsp;' + " 2)	Saisir  votre identifiant et mot de  passe :"
                              // +   '<BR><BR>'  
                              // + '&nbsp;&nbsp;&nbsp;&nbsp;' + " 2)	Saisir  votre identifiant :"
                              // +   '<BR><BR>'  
                              // + '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'                              
                              // + "         -	Identifiant : " + identifiant 
                              + "<BR>"  
                              + '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;' 
                              + "         -	Mot de passe : " + motPasse 
                              + '<BR><BR><BR>'
                              + "Une fois connecté, vous avez la possibilité de modifier votre mot de passe."
                              + '<BR>'
                              + "Vous pouvez le faire sur la Page 'Menu' en sélectionnant 'Modification de votre mot de passe'"
                              + '<BR><BR>'
                              + "Nous sommes à votre disposition pour tout complément d'informations ou si vous rencontrez des difficultés lors de l'accès à l'application."
                              + '<BR>'
                              + "N'hésitez pas à nous faire part de vos remarques pour nous aider à l'améliorer."
                              + '<BR><BR><BR>'
                              + "Cordialement,  "
                              + "<BR>" 
                              + "L’équipe Relation Partenaire    " 
                              + "<BR>" 
                              + "<BR>" 
          

                              // this.message2 = 
                              // '(<A HREF="https:\/\/partenaires-habilitations.beta.francetravail.fr/">https:\/\/partenaires-habilitations.beta.francetravail.fr<\/A> avec identifiant : partenaireshabilitations et mot de passe : refclient):'+
                              // "<BR><BR><BR>"


                              // this.message2 = 
                              // '\(' + "<\/A>" + 'Ref_Client avec identifiant : partenaireshabilitations et mot de passe : refclient.\)'+
                              // "<BR><BR><BR>"


                              // <a  href="https://colibri.pole-emploi.net/nuxeo/site/getDocumentPermalink?numId={{ contratsigneclient.documentContractuel}} " target="_blank"> {{ contratsigneclient.documentContractuel}}
        

                              // this.message2 = 
                              // '( <A HREF>Ref_Client</A>  avec identifiant : partenaireshabilitations et mot de passe : refclient).'+
                              // "<BR><BR><BR>"

                              // this.message2 = "<BR><BR><BR>"

                              // this.message3 = "- Identifiant : "+ identifiant + "<BR>"  + 
                              //                 "- Mot de passe : "+ motPasse + "<BR><BR>"  + 
                              //                 "Cordialement, "+ "<BR>" +
                              //                 "L’équipe Relation Partenaire" 

                                // console.log ('this.message + this.message2 + this.message3: ', this.message + this.message2 + this.message3 );

                                // this.service.sendMail(this.expediteur,email,this.sujet,this.message + this.message2 + this.message3).subscribe((res: any) => {})

                                this.service.sendMail(this.expediteur,email,this.sujet,this.message ).subscribe((res: any) => {})
                                 
                                 alert ("L'usager " + nomCible + " " + prenomCible + " va recevoir dans quelques instants, un mail dans lequel seront mentionnés "+
                                     "ses coordonnées personnelles d'identification du site 'Ref_Client' " )
                            }
                            else {  
                                  this.errormsg = " L'utilisateur " + nomCible + " " + prenomCible + " " +  " ne peut pas être créé car son identifiant existe déjà !";
                                  this.onAnnuler();
                            }
                });
          }
          else {  
               this.errormsg = " L'utilisateur " + nomCible + " " + prenomCible + " " +  " ne peut pas être créé parce qu'il existe déjà !";
                this.onAnnuler();               
                
          }   
                    
       });

     }  // onCreate() 


      // onUpdate()
      // permet de modifier les critères d'un usager
      
      onUpdate() {

         
        this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Modification du contenu d'un usager: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Modification du contenu d'un usager: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
         })    //  getNomPrenom  


        let oldNom: string = this.utilisateursForm.value.nomSelect;
        let oldPrenom: string = this.utilisateursForm.value.prenomSelect;

        let oldNom2 = this.utilisateursForm.controls['selectedNom2'].value;
        let oldPrenom2 = this.utilisateursForm.controls['selectedPrenom2'].value;        

        this.Apostrophe(oldNom);
        oldNom = this.Chaine_T;

        this.Apostrophe(oldPrenom);
        oldPrenom = this.Chaine_T;

        this.VerifNul(oldNom2);
        oldNom2 = this.Chaine_U;

        this.VerifNul(oldPrenom2);
        oldPrenom2 = this.Chaine_U;

        // console.log (' oldNom2: ',  oldNom2);

        this.Apostrophe(oldNom2);
        oldNom2 = this.Chaine_T;

        this.Apostrophe(oldPrenom2);
        oldPrenom2 = this.Chaine_T;
    
        let nom_O = this.utilisateursForm.controls['selectedNom'].value;
        let prenom_O = this.utilisateursForm.controls['selectedPrenom'].value;
       
        let nom = this.utilisateursForm.controls['selectedNom'].value;
        let prenom = this.utilisateursForm.controls['selectedPrenom'].value;
        let identifiant = this.utilisateursForm.controls['selectedIdentifiant'].value;
        let motPasse = this.utilisateursForm.controls['selectedMotPasse'].value;

        let email = this.utilisateursForm.controls['selectedEmail'].value;   

        this.Apostrophe(nom);
        nom = this.Chaine_T;

        this.Apostrophe(prenom);
        prenom = this.Chaine_T;

        this.Apostrophe(identifiant);
        identifiant = this.Chaine_T;


    
        if ((this.utilisateursForm.controls['selectedNom'].value ===  null) || (this.utilisateursForm.controls['selectedNom'].value ===  '') ) {
          alert( " Nom manquant");
          return;
        }
   
        if ((this.utilisateursForm.controls['selectedPrenom'].value ===  null) || (this.utilisateursForm.controls['selectedPrenom'].value ===  '') ) {
          alert( " Prénom manquant");
          return;
        }
         
        if ((this.utilisateursForm.controls['selectedIdentifiant'].value ===  null) || (this.utilisateursForm.controls['selectedIdentifiant'].value ===  '') ) {
          alert( " Identifiant manquant");
          return;
        }
   
        if ((this.utilisateursForm.controls['selectedMotPasse'].value ===  null) || (this.utilisateursForm.controls['selectedMotPasse'].value ===  '') ) {
          alert( " Mot de passe manquant");
          return;
        }

        if ((this.utilisateursForm.controls['selectedMotPasse'].value.length < 12 )) {                
                  alert( "Le mot de passe doit posséder au moins 12 caractères. ");
                  return;
         } 

         if  (!/\d/.test((this.utilisateursForm.controls['selectedMotPasse'].value))) {                
                  alert( "Le nouveau mot de passe doit posséder au moins un caractère numérique. ");
                  return;
         }    

         if  (!/[A-Z]/.test((this.utilisateursForm.controls['selectedMotPasse'].value))) {                
                  alert( "Le nouveau mot de passe doit posséder au moins une lettre majuscule. ");
                  return;
         }  

         if  (!/[!@#$%^&*(),.?":{}|<>]/.test((this.utilisateursForm.controls['selectedMotPasse'].value))) {                
                  alert( "Le nouveau mot de passe doit posséder au moins un caractère spécial. ");
                  return;
         }  

   
        if ((this.utilisateursForm.controls['selectedEmail'].value ===  null) || (this.utilisateursForm.controls['selectedEmail'].value ===  '') ) {
          alert( " Email manquant");
          return;
        }
    

        let emailCible = this.utilisateursForm.controls['selectedEmail'].value;     
       
        if (!(emailCible.includes("@"))) {
               alert("Adresse 'email' incorrecte ! ");
               return;
        }


        if ((this.utilisateursForm.controls['selectedUtilisateur'].value != 1) && (this.utilisateursForm.controls['selectedUtilisateur'].value != 2))  {
          alert( " La valeur de la catégorie d'utilisateur n'est ni 1 ni 2.");
          return;
        }

        if ((this.utilisateursForm.controls['selectedAbonnement'].value != 1) && (this.utilisateursForm.controls['selectedAbonnement'].value != 2))  {
          alert( " La valeur de la notification n'est ni 1 ni 2.");
          return;
        }
       
        // console.log ('nom: ', nom );
        // console.log ('prenomCible: ', prenom );


        // console.log ('oldNom: ', oldNom );
        // console.log ('oldPrenom: ', oldPrenom );

        this.Apostrophe(this.utilisateursForm.controls['selectedNom'].value);
        this.utilisateursForm.controls['selectedNom'].setValue(this.Chaine_T);

        this.Apostrophe(this.utilisateursForm.controls['selectedPrenom'].value);
        this.utilisateursForm.controls['selectedPrenom'].setValue(this.Chaine_T);

        this.Apostrophe(this.utilisateursForm.controls['selectedIdentifiant'].value);
        this.utilisateursForm.controls['selectedIdentifiant'].setValue(this.Chaine_T);

        // this.Apostrophe(this.utilisateursForm.controls['selectedMotPasse'].value);
        // this.utilisateursForm.controls['selectedMotPasse'].setValue(this.Chaine_T);

        this.Apostrophe(this.utilisateursForm.controls['selectedEmail'].value);
        this.utilisateursForm.controls['selectedEmail'].setValue(this.Chaine_T);

        this.VerifNul(this.utilisateursForm.controls['selectedFonction'].value);
        this.utilisateursForm.controls['selectedFonction'].setValue(this.Chaine_U);
        this.Apostrophe(this.utilisateursForm.controls['selectedFonction'].value);
        this.utilisateursForm.controls['selectedFonction'].setValue(this.Chaine_T);

        this.VerifNul(this.utilisateursForm.controls['selectedDescriptionFonction'].value);
        this.utilisateursForm.controls['selectedDescriptionFonction'].setValue(this.Chaine_U);
        this.Apostrophe(this.utilisateursForm.controls['selectedDescriptionFonction'].value);
        this.utilisateursForm.controls['selectedDescriptionFonction'].setValue(this.Chaine_T);

        

    
        // if  (oldNom != nom  && oldPrenom != prenom) {
        //         this.service.compteurNomPrenomCreate(nom,prenom).subscribe((res: ResultAllPrenom) => {
        //              this.prenomBackendData = res.data;
        //              if (res.data[0].Compteur === 0 ) {
        //                         this.service.updateDataUtilisateur(this.utilisateursForm.value,oldNom,oldPrenom).subscribe((res: ResultAllPrenom) => {
        //                             this.successmsg = this.successmsg = "L'utilisateur " + nom_O + " " + prenom_O + " " + " est enregistré"
        //                             this.onAnnuler();
        //                         });
        //               }
        //               else {
        //                   this.errormsg =  "L'utilisateur " + nom_O + " " + prenom_O + " " + "ne peut pas être enregistré parce qu'il existe déjà !";
        //                   this.onAnnuler();
        //               }    
        //         });
        // }
        // else {
        //            this.service.updateDataUtilisateur(this.utilisateursForm.value,oldNom,oldPrenom).subscribe((res: ResultAllPrenom) => {
        //                 this.successmsg = this.successmsg = "L'utilisateur " + nom_O + " " + prenom_O + " " + " est enregistré"
        //                 this.onAnnuler();
        //             })
              // }

          // console.log ('(this.idUtilisateur: ', this.idUtilisateur);

      if (oldNom) {


            // this.service.getIdUtilisateur(this.Chaine_T1,this.Chaine_T2).subscribe((res: ResultAllPrenom) => {
            //       this.prenomBackendData2 = res.data;                              
            //       this.idUtilisateur = res.data[0].id     
                  
            //       console.log ('(this.idUtilisateur: ', this.idUtilisateur);
            // })


        
          //  console.log ('(this.idUtilisateur: ', this.idUtilisateur);

          if  (oldNom !== nom  && oldPrenom !== prenom){
              // if  ((oldNom != nom  && oldPrenom != prenom) || (oldNom2 != nom  && oldPrenom2 != prenom)) {
                this.service.compteurNomPrenomCreate(nom,prenom).subscribe((res: ResultAllPrenom) => {
                    this.prenomBackendData = res.data;
                    if (res.data[0].Compteur === 0 ) {
                          this.service.compteurIdentifiantModif(nom,prenom,identifiant,motPasse).subscribe((res: ResultAllPrenom) => {
                              this.prenomBackendData = res.data;
                              if (res.data[0].Compteur === 0) {
                                  // this.service.updateDataUtilisateur(this.utilisateursForm.value,oldNom,oldPrenom).subscribe((res: ResultAllPrenom) => {
                                  this.service.updateDataIdUtilisateur(this.utilisateursForm.value,this.idUtilisateur).subscribe((res: ResultAllPrenom) => {  
                                      this.successmsg = this.successmsg = "L'utilisateur " + nom_O + " " + prenom_O + " " + " est enregistré"
                                      // this.successmsg = this.successmsg = "L'utilisateur " + nom_O + " " + prenom_O + " " + " est modifié"
                                      this.onAnnuler();

                                      this.message = "Bonjour " + prenom_O + " " + nom_O + "," 

                                              +  '<BR><BR><BR>'
                                              + "Nous sommes ravis de vous informer que vous avez accès au Référentiel Partenaires."
                                              +  '<BR><BR>'
                                              + "L’accès à l'application se déroule de la manière suivante : "
                                              +  '<BR><BR>'
                                              + '&nbsp;&nbsp;&nbsp;&nbsp;' + " -	Cliquer sur le lien ci-dessous : "
                                              + '<BR><BR>' 
                                              + '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;' 

                                              + '<A HREF="https:\/\/partenaires-habilitations.beta.francetravail.fr/">https:\/\/partenaires-habilitations.beta.francetravail.fr<\/A>'
                                              +   '<BR><BR>'  
                                              + '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;' 
                                              + "         -	Mot de passe : " + motPasse 
                                              + '<BR><BR><BR>'
                                              + "Une fois connecté, vous avez la possibilité de modifier votre mot de passe."
                                              + '<BR>'
                                              + "Vous pouvez le faire sur la Page 'Menu' en sélectionnant 'Modification de votre mot de passe'"
                                              + '<BR><BR>'
                                              + "Nous sommes à votre disposition pour tout complément d'informations ou si vous rencontrez des difficultés lors de l'accès à l'application."
                                              + '<BR>'
                                              + "N'hésitez pas à nous faire part de vos remarques pour nous aider à l'améliorer."
                                              + '<BR><BR><BR>'
                                              + "Cordialement,  "
                                              + "<BR>" 
                                              + "L’équipe Relation Partenaire    " 
                                              + "<BR>" 
                                              + "<BR>" 

                                              this.service.sendMail(this.expediteur,email,this.sujet,this.message ).subscribe((res: any) => {})
                                    
                                              alert ("L'usager " + nom_O + " " + prenom_O + " va recevoir dans quelques instants, un mail dans lequel seront mentionnés "+
                                                  "ses coordonnées personnelles d'identification du site 'Ref_Client' " )

                                  }); // updateDataIdUtilisateur
                              }
                              else {  
                                  // this.errormsg = " L'utilisateur " + nom_O + " " + prenom_O + " " +  " ne peut pas être enregistré car son identifiant existe déjà !";
                                  // this.onAnnuler();


                                  this.service.updateDataIdUtilisateur(this.utilisateursForm.value,this.idUtilisateur).subscribe((res: ResultAllPrenom) => {  
                                    this.successmsg = this.successmsg = "L'utilisateur " + nom_O + " " + prenom_O + " " + " est enregistré"
                                    // this.successmsg = this.successmsg = "L'utilisateur " + nom_O + " " + prenom_O + " " + " est modifié"
                                    this.onAnnuler();

                                      this.message = "Bonjour " + prenom_O + " " + nom_O + "," 

                                              +  '<BR><BR><BR>'
                                              + "Nous sommes ravis de vous informer que vous avez accès au Référentiel Partenaires."
                                              +  '<BR><BR>'
                                              + "L’accès à l'application se déroule de la manière suivante : "
                                              +  '<BR><BR>'
                                              + '&nbsp;&nbsp;&nbsp;&nbsp;' + " -	Cliquer sur le lien ci-dessous : "
                                              + '<BR><BR>' 
                                              + '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;' 

                                              + '<A HREF="https:\/\/partenaires-habilitations.beta.francetravail.fr/">https:\/\/partenaires-habilitations.beta.francetravail.fr<\/A>'
                                              +   '<BR><BR>'  
                                              + "<BR>"  
                                              + '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;' 
                                              + "         -	Mot de passe : " + motPasse 
                                              + '<BR><BR><BR>'
                                              + "Une fois connecté, vous avez la possibilité de modifier votre mot de passe."
                                              + '<BR>'
                                              + "Vous pouvez le faire sur la Page 'Menu' en sélectionnant 'Modification de votre mot de passe'"
                                              + '<BR><BR>'
                                              + "Nous sommes à votre disposition pour tout complément d'informations ou si vous rencontrez des difficultés lors de l'accès à l'application."
                                              + '<BR>'                                              
                                              + "N'hésitez pas à nous faire part de vos remarques pour nous aider à l'améliorer."
                                              + '<BR><BR><BR>'
                                              + "Cordialement,  "
                                              + "<BR>" 
                                              + "L’équipe Relation Partenaire    " 
                                              + "<BR>" 
                                              + "<BR>" 

                                              this.service.sendMail(this.expediteur,email,this.sujet,this.message ).subscribe((res: any) => {})
                                    
                                              alert ("L'usager " + nom_O + " " + prenom_O + " va recevoir dans quelques instants, un mail dans lequel seront mentionnés "+
                                                  "ses coordonnées personnelles d'identification du site 'Ref_Client' " )



                                  }) // updateDataIdUtilisateur

                              }
                            });    
                      }
                      else {  
                              this.errormsg =  "L'utilisateur " + nom_O + " " + prenom_O + " " + "ne peut pas être enregistré parce qu'il existe déjà !";
                              this.onAnnuler();
                      }
                });
          }
          else {                  
                  this.service.compteurIdentifiantModif(nom,prenom,identifiant,motPasse).subscribe((res: ResultAllPrenom) => {
                              this.prenomBackendData = res.data;
                              if (res.data[0].Compteur === 0 ) {
                                  // this.service.updateDataUtilisateur(this.utilisateursForm.value,oldNom,oldPrenom).subscribe((res: ResultAllPrenom) => {
                                  this.service.updateDataIdUtilisateur(this.utilisateursForm.value,this.idUtilisateur).subscribe((res: ResultAllPrenom) => {  
                                      this.successmsg = this.successmsg = "L'utilisateur " + nom_O + " " + prenom_O + " " + " est enregistré"
                                      // this.successmsg = this.successmsg = "L'utilisateur " + nom_O + " " + prenom_O + " " + " est modifié"
                                      this.onAnnuler();                                      

                                      this.message = "Bonjour " + prenom_O + " " + nom_O + "," 

                                              +  '<BR><BR><BR>'
                                              + "Nous sommes ravis de vous informer que vous avez accès au Référentiel Partenaires."
                                              +  '<BR><BR>'
                                              + "L’accès à l'application se déroule de la manière suivante : "
                                              +  '<BR><BR>'
                                              + '&nbsp;&nbsp;&nbsp;&nbsp;' + " -	Cliquer sur le lien ci-dessous : "
                                              + '<BR><BR>' 
                                              + '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;' 

                                              + '<A HREF="https:\/\/partenaires-habilitations.beta.francetravail.fr/">https:\/\/partenaires-habilitations.beta.francetravail.fr<\/A>'
                                              +   '<BR><BR>'  
                                              + "<BR>"  
                                              + '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;' 
                                              + "         -	Mot de passe : " + motPasse 
                                              + '<BR><BR><BR>'
                                              + "Une fois connecté, vous avez la possibilité de modifier votre mot de passe."
                                              + '<BR>'
                                              + "Vous pouvez le faire sur la Page 'Menu' en sélectionnant 'Modification de votre mot de passe'"
                                              + '<BR><BR>'
                                              + "Nous sommes à votre disposition pour tout complément d'informations ou si vous rencontrez des difficultés lors de l'accès à l'application."
                                              + '<BR>'
                                              + "N'hésitez pas à nous faire part de vos remarques pour nous aider à l'améliorer."
                                              + '<BR><BR><BR>'
                                              + "Cordialement,  "
                                              + "<BR>" 
                                              + "L’équipe Relation Partenaire    " 
                                              + "<BR>" 
                                              + "<BR>" 


                                              this.service.sendMail(this.expediteur,email,this.sujet,this.message ).subscribe((res: any) => {})
                                    
                                              alert ("L'usager " + nom_O + " " + prenom_O + " va recevoir dans quelques instants, un mail dans lequel seront mentionnés "+
                                                  "ses coordonnées personnelles d'identification du site 'Ref_Client' " )

                                  }); // updateDataIdUtilisateur
                              }
                              else {  
                                  this.errormsg = " L'utilisateur " + nom_O + " " + prenom_O + " " +  " ne peut pas être enregistré car son identifiant existe déjà !";
                                  this.onAnnuler();
                              }
                    });
          }         

        } // if (oldNom)

        else {

          this.service.getIdUtilisateur(oldNom2,oldPrenom2).subscribe((res: any) => {
              this.prenomBackendData2 = res.data;                              
              this.idUtilisateur = res.data[0].id               
              // console.log ('this.prenomBackendData2: ', this.prenomBackendData2);
              // console.log ('res.data[0].id: ', res.data[0].id);
              // console.log ('this.idUtilisateur: ', this.idUtilisateur);
          })
          
          // console.log ('this.idUtilisateur2: ', this.idUtilisateur);
          // console.log ('oldNom2: ' , oldNom2);
          // console.log ('oldPrenom2: ' ,oldPrenom2);

          if  (oldNom2 !== nom  && oldPrenom2 !== prenom){
           
            // if  ((oldNom != nom  && oldPrenom != prenom) || (oldNom2 != nom  && oldPrenom2 != prenom)) {
              this.service.compteurNomPrenomCreate(nom,prenom).subscribe((res: ResultAllPrenom) => {
                    this.prenomBackendData = res.data;
                    if (res.data[0].Compteur === 0 ) {
                          this.service.compteurIdentifiantModif(nom,prenom,identifiant,motPasse).subscribe((res: ResultAllPrenom) => {
                            this.prenomBackendData = res.data;
                            if (res.data[0].Compteur === 0) {
                                 
                                  // this.service.updateDataUtilisateur(this.utilisateursForm.value,oldNom2,oldPrenom2).subscribe((res: ResultAllPrenom) 
                                  this.service.updateDataIdUtilisateur(this.utilisateursForm.value,this.idUtilisateur).subscribe((res: ResultAllPrenom) => {
                                     this.successmsg = this.successmsg = "L'utilisateur " + nom_O + " " + prenom_O + " " + " est enregistré"
                                    // this.successmsg = this.successmsg = "L'utilisateur " + nom_O + " " + prenom_O + " " + " est modifié"
                                     this.onAnnuler();

                                     this.message = "Bonjour " + prenom_O + " " + nom_O + "," 

                                              +  '<BR><BR><BR>'
                                              + "Nous sommes ravis de vous informer que vous avez accès au Référentiel Partenaires."
                                              +  '<BR><BR>'
                                              + "L’accès à l'application se déroule de la manière suivante : "
                                              +  '<BR><BR>'
                                              + '&nbsp;&nbsp;&nbsp;&nbsp;' + " -	Cliquer sur le lien ci-dessous : "
                                              + '<BR><BR>' 
                                              + '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;' 

                                              + '<A HREF="https:\/\/partenaires-habilitations.beta.francetravail.fr/">https:\/\/partenaires-habilitations.beta.francetravail.fr<\/A>'
                                              +   '<BR><BR>'  
                                              + "<BR>"  
                                              + '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;' 
                                              + "         -	Mot de passe : " + motPasse 
                                              + '<BR><BR><BR>'
                                              + "Une fois connecté, vous avez la possibilité de modifier votre mot de passe."
                                              + '<BR>'
                                              + "Vous pouvez le faire sur la Page 'Menu' en sélectionnant 'Modification de votre mot de passe'"
                                              + '<BR><BR>'
                                              + "Nous sommes à votre disposition pour tout complément d'informations ou si vous rencontrez des difficultés lors de l'accès à l'application."
                                              + '<BR>'
                                              + "N'hésitez pas à nous faire part de vos remarques pour nous aider à l'améliorer."
                                              + '<BR><BR><BR>'
                                              + "Cordialement,  "
                                              + "<BR>" 
                                              + "L’équipe Relation Partenaire    " 
                                              + "<BR>" 
                                              + "<BR>" 


                                              this.service.sendMail(this.expediteur,email,this.sujet,this.message ).subscribe((res: any) => {})
                                    
                                              alert ("L'usager " + nom_O + " " + prenom_O + " va recevoir dans quelques instants, un mail dans lequel seront mentionnés "+
                                                  "ses coordonnées personnelles d'identification du site 'Ref_Client' " )

                                  }) // updateDataIdUtilisateur

                                  //  this.onAnnuler();

                              }
                              else {  

                                  // this.errormsg = " L'utilisateur " + nom_O + " " + prenom_O + " " +  " ne peut pas être enregistré car son identifiant existe déjà !";
                                  // this.onAnnuler();      

                                  this.service.updateDataIdUtilisateur(this.utilisateursForm.value,this.idUtilisateur).subscribe((res: ResultAllPrenom) => {  
                                    this.successmsg = this.successmsg = "L'utilisateur " + nom_O + " " + prenom_O + " " + " est enregistré"
                                    // this.successmsg = this.successmsg = "L'utilisateur " + nom_O + " " + prenom_O + " " + " est modifié"
                                    this.onAnnuler();

                                    this.message = "Bonjour " + prenom_O + " " + nom_O + "," 

                                              +  '<BR><BR><BR>'
                                              + "Nous sommes ravis de vous informer que vous avez accès au Référentiel Partenaires."
                                              +  '<BR><BR>'
                                              + "L’accès à l'application se déroule de la manière suivante : "
                                              +  '<BR><BR>'
                                              + '&nbsp;&nbsp;&nbsp;&nbsp;' + " -	Cliquer sur le lien ci-dessous : "
                                              + '<BR><BR>' 
                                              + '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;' 

                                              + '<A HREF="https:\/\/partenaires-habilitations.beta.francetravail.fr/">https:\/\/partenaires-habilitations.beta.francetravail.fr<\/A>'
                                              +   '<BR><BR>'  
                                              + "<BR>"  
                                              + '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;' 
                                              + "         -	Mot de passe : " + motPasse 
                                              + '<BR><BR><BR>'
                                              + "Une fois connecté, vous avez la possibilité de modifier votre mot de passe."
                                              + '<BR>'
                                              + "Vous pouvez le faire sur la Page 'Menu' en sélectionnant 'Modification de votre mot de passe'"
                                              + '<BR><BR>'
                                              + "Nous sommes à votre disposition pour tout complément d'informations ou si vous rencontrez des difficultés lors de l'accès à l'application."
                                              + '<BR>'
                                              + "N'hésitez pas à nous faire part de vos remarques pour nous aider à l'améliorer."
                                              + '<BR><BR><BR>'
                                              + "Cordialement,  "
                                              + "<BR>" 
                                              + "L’équipe Relation Partenaire    " 
                                              + "<BR>" 
                                              + "<BR>" 


                                              this.service.sendMail(this.expediteur,email,this.sujet,this.message ).subscribe((res: any) => {})
                                    
                                              alert ("L'usager " + nom_O + " " + prenom_O + " va recevoir dans quelques instants, un mail dans lequel seront mentionnés "+
                                                  "ses coordonnées personnelles d'identification du site 'Ref_Client' " )

                                  });  // updateDataIdUtilisateur
                              }
                          });    
                    }
                    else {  
                            this.errormsg =  "L'utilisateur " + nom_O + " " + prenom_O + " " + "ne peut pas être enregistré parce qu'il existe déjà !";
                            this.onAnnuler();
                    }
                });
        }
        else {        
                  // console.log ('AAZ' );          
                  this.service.compteurIdentifiantModif(nom,prenom,identifiant,motPasse).subscribe((res: ResultAllPrenom) => {

                            this.prenomBackendData = res.data;
                            if (res.data[0].Compteur === 0 ) {                                

                                  // console.log ('this.idUtilisateur_AAZ3: ', this.idUtilisateur);
                                  // this.service.updateDataUtilisateur(this.utilisateursForm.value,oldNom2,oldPrenom2).subscribe((res: ResultAllPrenom) => {
                                  this.service.updateDataIdUtilisateur(this.utilisateursForm.value,this.idUtilisateur).subscribe((res: ResultAllPrenom) => {
                                    this.successmsg = this.successmsg = "L'utilisateur " + nom_O + " " + prenom_O + " " + " est enregistré"
                                    // this.successmsg = this.successmsg = "L'utilisateur " + nom_O + " " + prenom_O + " " + " est modifié"
                                    this.onAnnuler();

                                    this.message = "Bonjour " + prenom_O + " " + nom_O + "," 
                                              +  '<BR><BR><BR>'
                                              + "Nous sommes ravis de vous informer que vous avez accès au Référentiel Partenaires."
                                              +  '<BR><BR>'
                                              + "L’accès à l'application se déroule de la manière suivante : "
                                              +  '<BR><BR>'
                                              + '&nbsp;&nbsp;&nbsp;&nbsp;' + " -	Cliquer sur le lien ci-dessous : "
                                              + '<BR><BR>' 
                                              + '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;' 

                                              + '<A HREF="https:\/\/partenaires-habilitations.beta.francetravail.fr/">https:\/\/partenaires-habilitations.beta.francetravail.fr<\/A>'
                                              +   '<BR><BR>'  
                                              + "<BR>"  
                                              + '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;' 
                                              + "         -	Mot de passe : " + motPasse 
                                              + '<BR><BR><BR>'
                                              + "Une fois connecté, vous avez la possibilité de modifier votre mot de passe."
                                              + '<BR>'
                                              + "Vous pouvez le faire sur la Page 'Menu' en sélectionnant 'Modification de votre mot de passe'"
                                              + '<BR><BR>'
                                              + "Nous sommes à votre disposition pour tout complément d'informations ou si vous rencontrez des difficultés lors de l'accès à l'application."
                                              + '<BR>'
                                              + "N'hésitez pas à nous faire part de vos remarques pour nous aider à l'améliorer."
                                              + '<BR><BR><BR>'
                                              + "Cordialement,  "
                                              + "<BR>" 
                                              + "L’équipe Relation Partenaire    " 
                                              + "<BR>" 
                                              + "<BR>" 


                                              this.service.sendMail(this.expediteur,email,this.sujet,this.message ).subscribe((res: any) => {})
                                    
                                              alert ("L'usager " + nom_O + " " + prenom_O + " va recevoir dans quelques instants, un mail dans lequel seront mentionnés "+
                                                  "ses coordonnées personnelles d'identification du site 'Ref_Client' " )
                                    
                                  }); // updateDataIdUtilisateur
                              }
                              else {  
                                this.errormsg = " L'utilisateur " + nom_O + " " + prenom_O + " " +  " ne peut pas être enregistré car son identifiant existe déjà !";
                                  this.onAnnuler();
                              }
                    });
        }   


      }  // else (oldNom)
            
  } //   onUpdate
    

//  onDelete()
// permet de supprimer un usager

  onDelete() {
        
        this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Suppression d'un usager: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Suppression d'un usager: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
         })    //  getNomPrenom  


        let nom_O = this.utilisateursForm.value.nomSelect;
        let prenom_O = this.utilisateursForm.value.prenomSelect;  

        let nom: string = this.utilisateursForm.value.nomSelect;
        let prenom: string = this.utilisateursForm.value.prenomSelect;          
        
        this.Apostrophe(nom);
        nom = this.Chaine_T;

        this.Apostrophe(prenom);
        prenom = this.Chaine_T;

        let nom_O2 = this.utilisateursForm.controls['selectedNom'].value;
        let prenom_O2 = this.utilisateursForm.controls['selectedPrenom'].value;  

        this.Apostrophe(this.utilisateursForm.controls['selectedNom'].value);
        let  nom2 = this.Chaine_T;
      
       this.Apostrophe(this.utilisateursForm.controls['selectedPrenom'].value);
       let prenom2 = this.Chaine_T;
   
        if ((this.utilisateursForm.controls['selectedNom'].value ===  null) || (this.utilisateursForm.controls['selectedNom'].value ===  '') ) {
          alert( " Nom manquant");
          return;
        }
   
        if ((this.utilisateursForm.controls['selectedPrenom'].value ===  null) || (this.utilisateursForm.controls['selectedPrenom'].value ===  '') ) {
          alert( " Prénom manquant");
          return;
        }
         
        if ((this.utilisateursForm.controls['selectedIdentifiant'].value ===  null) || (this.utilisateursForm.controls['selectedIdentifiant'].value ===  '') ) {
          alert( " Identifiant manquant");
          return;
        }
   
        // if ((this.utilisateursForm.controls['selectedMotPasse'].value ===  null) || (this.utilisateursForm.controls['selectedMotPasse'].value ===  '') ) {
        //   alert( " Mot de passe manquant");
        //   return;
        // }
   
        if ((this.utilisateursForm.controls['selectedEmail'].value ===  null) || (this.utilisateursForm.controls['selectedEmail'].value ===  '') ) {
          alert( " Email manquant");
          return;
        }

        let emailCible = this.utilisateursForm.controls['selectedEmail'].value;     
       
        if (!(emailCible.includes("@"))) {
               alert("Adresse 'email' incorrecte ! ");
               return;
        }

        if ((this.utilisateursForm.controls['selectedUtilisateur'].value != 1) && (this.utilisateursForm.controls['selectedUtilisateur'].value != 2))  {
          alert( " La valeur de la catégorie d'utilisateur n'est ni 1 ni 2.");
          return;
        }
       
    // if (confirm("Confirmez-vous la suppression ?")) {
    //    this.service.deleteDataUtilisateur(nom,prenom).subscribe((res: ResultAllPrenom) => {
    //             this.successmsg = "L'utilisateur " + nom_O + " " + prenom_O + " " +" est supprimé"
    //             this.onAnnuler();
    //    });
    // }  

    if (confirm("Confirmez-vous la suppression ?")) {
      this.service.deleteDataUtilisateur(nom2,prenom2).subscribe((res: ResultAllPrenom) => {
               this.successmsg = "L'utilisateur " + nom_O2 + " " + prenom_O2 + " " +" est supprimé"
               this.onAnnuler();
      });
    }  

  } //  onDelete()

  // onRecherche() 
  // permet d'obtenir un usager à la suite d'une recherche

  onRecherche() {

      this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
                    this.nom = (res.data[0].nom);          
                    this.prenom = (res.data[0].prenom);                                    
                    const now = new Date();
                    const dateFr = now.toLocaleString('fr-FR', {
                      dateStyle: 'short',
                      timeStyle: 'short'
                    });                   
                    console.log ("Recherche d'un usager: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

                    this.service.remplissageJournalLog("Recherche d'un usager: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                        ((res: any) => {
                        // console.log ('resRemplissageHistoriquePage: ' , res);                        
                    })  //remplissageHistoriquePage                
        })    //  getNomPrenom  


    
    if ((this.utilisateursForm.controls['selectedNom2'].value ===  null) || (this.utilisateursForm.controls['selectedNom2'].value ===  '') ) {
      alert( " Nom manquant");
      return;
    }

    if ((this.utilisateursForm.controls['selectedPrenom2'].value ===  null) || (this.utilisateursForm.controls['selectedPrenom2'].value ===  '') ) {
      alert( " Prénom manquant");
      return;
    }


    let nom2 = this.utilisateursForm.controls['selectedNom2'].value;
    let prenom2 = this.utilisateursForm.controls['selectedPrenom2'].value;
 
    this.Apostrophe(nom2);
    nom2 = this.Chaine_T;

    // console.log ('nom2: ', nom2);
 
    this.Apostrophe(prenom2);
    prenom2 = this.Chaine_T;

    // console.log ('prenom2: ', prenom2); 
 
    this.service.compteurNomPrenomCreate(nom2,prenom2).subscribe((res: ResultAllPrenom) => {
         this.prenomBackendData = res.data;      
 
         if (res.data[0].Compteur === 1 ) {       

           
              this.utilisateursForm.controls['selectedNom'].setValue(this.utilisateursForm.controls['selectedNom2'].value);
       
              this.utilisateursForm.controls['selectedPrenom'].setValue(this.utilisateursForm.controls['selectedPrenom2'].value);
 
 
               this.Apostrophe(this.utilisateursForm.controls['selectedNom2'].value);
               this.Chaine_T1 = this.Chaine_T;
 
                this.Apostrophe(this.utilisateursForm.controls['selectedPrenom2'].value);
                this.Chaine_T2 = this.Chaine_T;
 
 
               this.service.getIdentifiant(this.Chaine_T1,this.Chaine_T2).subscribe((res: ResultAllPrenom) => {  
                   this.prenomBackendData2 = res.data;                               
                   this.utilisateursForm.controls['selectedIdentifiant'].setValue(res.data[0].identifiant);              
               })
 
 
               this.service.getMotPasse(this.Chaine_T1,this.Chaine_T2).subscribe((res: ResultAllPrenom) => {
                     this.prenomBackendData2 = res.data;                                  
                     this.utilisateursForm.controls['selectedMotPasse'].setValue(res.data[0].motDePasse);    
              })
 
              this.service.getEmail(this.Chaine_T1,this.Chaine_T2).subscribe((res: ResultAllPrenom) => {
                   this.prenomBackendData2 = res.data;   
                   this.utilisateursForm.controls['selectedEmail'].setValue(res.data[0].email);                 
              })
 
             this.service.getFonction(this.Chaine_T1,this.Chaine_T2).subscribe((res: ResultAllPrenom) => {
                   this.prenomBackendData2 = res.data;                  
                   this.utilisateursForm.controls['selectedFonction'].setValue(res.data[0].fonction);                
             })
 
 
             this.service.getDescriptionFonction(this.Chaine_T1,this.Chaine_T2).subscribe((res: ResultAllPrenom) => {
                   this.prenomBackendData2 = res.data;                  
                   this.utilisateursForm.controls['selectedDescriptionFonction'].setValue(res.data[0].descriptionFonction);                  
             })
 
 
             this.service.getAdministrateur(this.Chaine_T1,this.Chaine_T2).subscribe((res: ResultAllPrenom) => {
                   this.prenomBackendData2 = res.data; 
                   this.utilisateursForm.controls['selectedUtilisateur'].setValue(res.data[0].statut);                  
             })
 
            this.service.getAbonnement(this.Chaine_T1,this.Chaine_T2).subscribe((res: ResultAllPrenom) => {
                      this.prenomBackendData2 = res.data;                              
                     this.utilisateursForm.controls['selectedAbonnement'].setValue(res.data[0].rEmail); 
            })
 
 
 
         }
         else {
                   this.errormsg = " Aucun'Marraine ou Parrain' ne correspond";
                   this.onAnnuler();
         } 
     }); 
 
   }  // onRecherche


  //  onExcel()
  // permet de créer un fichier 'Excel' contenant tous les usagers avec leurs critères correspondants

   onExcel() {
        
    // console.log ("onExcel()");  

      this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Création d'un fichier 'Excel' contenant tous les usagers: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Création d'un fichier 'Excel' contenant tous les usagers: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
         })    //  getNomPrenom  


        
    this.service.getRecherche().subscribe((res: any) => {
      this.rechercheBackendData = res.data;
      // console.log ('res.data: ', res.data);      

            // Création du workbook Excel
  
            const workbook = new Excel.Workbook();
  
            //  const worksheet = workbook.addWorksheet(sheetName);
  
            const usagers  = workbook.addWorksheet('Usagers');
            const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
            const EXCEL_EXTENSION = '.xlsx';
  
            let excelFileName: string = "FichierUtilisateurs";
  
            usagers.getColumn("A").width = 60;
            usagers.getColumn("B").width = 60;
            usagers.getColumn("C").width = 60;
            usagers.getColumn("D").width = 100;
            usagers.getColumn("E").width = 100;
            usagers.getColumn("F").width = 100;
            usagers.getColumn("G").width = 60;
            usagers.getColumn("H").width = 60;
           
  
  
            usagers.getCell('A1').value = "Nom ";
            usagers.getCell('B1').value = "Prénom";
            usagers.getCell('C1').value = "Identifiant";
            usagers.getCell('D1').value = "Email";
            usagers.getCell('E1').value = "Fonction";
            usagers.getCell('F1').value = "Description de la Fonction";
            usagers.getCell('G1').value = "Catégorie d'utilisateur";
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



              // usagers.getCell('A1').value = "Nom ";
              // usagers.getCell('B1').value = "Prénom";
              // usagers.getCell('C1').value = "Identifiant";
              // usagers.getCell('D1').value = "Email";
              // usagers.getCell('E1').value = "Fonction";
              // usagers.getCell('F1').value = "Description de la Fonction";
              // usagers.getCell('G1').value = "Catégorie d'utilisateur";
              // usagers.getCell('H1').value = "Notification";
         

    
               this.rechercheBackendData.forEach(function (rechercheBackendData) {      
                              
                    //  console.log ('rechercheBackendDataEXCEL3: ', rechercheBackendData);
        
                    usagers.getCell(ligne,1).value = rechercheBackendData.nom;
                    usagers.getCell(ligne,2).value = rechercheBackendData.prenom;
                    usagers.getCell(ligne,3).value = rechercheBackendData.identifiant;
                    usagers.getCell(ligne,4).value = rechercheBackendData.email;
                    usagers.getCell(ligne,5).value = rechercheBackendData.fonction;
                    usagers.getCell(ligne,6).value = rechercheBackendData.descriptionFonction; 
                    usagers.getCell(ligne,7).value = rechercheBackendData.statut;
                    usagers.getCell(ligne,8).value = rechercheBackendData.rEmail; 
                     
                                    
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
  
  

//  onMailAbonnement()
// permet d'envoyer un mail d'abonnement à l'usager concerné

  onMailAbonnement() {


        if ((this.utilisateursForm.controls['selectedNom'].value ===  null) || (this.utilisateursForm.controls['selectedNom'].value ===  '') ) {
                 alert( " Nom manquant");
                 return;
        }
          
        if ((this.utilisateursForm.controls['selectedPrenom'].value ===  null) || (this.utilisateursForm.controls['selectedPrenom'].value ===  '') ) {
                 alert( " Prénom manquant");
                 return;
         }
                
         if ((this.utilisateursForm.controls['selectedIdentifiant'].value ===  null) || (this.utilisateursForm.controls['selectedIdentifiant'].value ===  '') ) {
                 alert( " Identifiant manquant");
                 return;
          }
          
              //  if ((this.utilisateursForm.controls['selectedMotPasse'].value ===  null) || (this.utilisateursForm.controls['selectedMotPasse'].value ===  '') ) {
              //    alert( " Mot de passe manquant");
              //    return;
              //  }
          
          if ((this.utilisateursForm.controls['selectedEmail'].value ===  null) || (this.utilisateursForm.controls['selectedEmail'].value ===  '') ) {
                 alert( " Email manquant");
                 return;
           }
            
           let emailCible = this.utilisateursForm.controls['selectedEmail'].value;     
       
           if (!(emailCible.includes("@"))) {
                      alert("Adresse 'email' incorrecte ! ");
                      return;
           }


              //  console.log (' selectedUtilisateur22: ', this.utilisateursForm.controls['selectedUtilisateur'].value);

           if ((this.utilisateursForm.controls['selectedUtilisateur'].value != 1) && (this.utilisateursForm.controls['selectedUtilisateur'].value != 2))  {
                      alert( " La valeur de la catégorie d'utilisateur n'est ni 1 ni 2.");
                      return;
           }

           if ((this.utilisateursForm.controls['selectedAbonnement'].value != 1) && (this.utilisateursForm.controls['selectedAbonnement'].value != 2))  {
                alert( " La valeur de la notification n'est ni 1 ni 2.");
                return;
           }





        this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });    

               console.log ("Mail d'abonnement ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Mail d'abonnement: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                    
                  // console.log ('resRemplissageHistoriquePage: ' , res);     

               })  //remplissageHistoriquePage 

         })    //  getNomPrenom  


        let nom_O = this.utilisateursForm.controls['selectedNom'].value;
        let prenom_O = this.utilisateursForm.controls['selectedPrenom'].value;

        let email = this.utilisateursForm.controls['selectedEmail'].value;

                      this.message = "Bonjour " + prenom_O + " " + nom_O + "," 
                                              +  '<BR><BR><BR>'
                                              + "Nous sommes ravis de vous informer que vous avez accès au Référentiel Partenaires."
                                              +  '<BR><BR>'
                                              + "L’accès à l'application se déroule de la manière suivante : "
                                              +  '<BR><BR>'
                                              + '&nbsp;&nbsp;&nbsp;&nbsp;' + " -	Cliquer sur le lien ci-dessous : "
                                              + '<BR><BR>' 
                                              + '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;' 

                                              + '<A HREF="https:\/\/partenaires-habilitations.beta.francetravail.fr/">https:\/\/partenaires-habilitations.beta.francetravail.fr<\/A>'
                                              +   '<BR><BR>'  
                                              + "<BR>"  
                                              + '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;' 
                                              + "         -	Mot de passe : " + this.utilisateursForm.controls['selectedMotPasse'].value 
                                              + '<BR><BR><BR>'
                                              + "Une fois connecté, vous avez la possibilité de modifier votre mot de passe."
                                              + '<BR>'
                                              + "Vous pouvez le faire sur la Page 'Menu' en sélectionnant 'Modification de votre mot de passe'"
                                              + '<BR><BR>'
                                              + "Nous sommes à votre disposition pour tout complément d'informations ou si vous rencontrez des difficultés lors de l'accès à l'application."
                                              + '<BR>'
                                              + "N'hésitez pas à nous faire part de vos remarques pour nous aider à l'améliorer."
                                              + '<BR><BR><BR>'
                                              + "Cordialement,  "
                                              + "<BR>" 
                                              + "L’équipe Relation Partenaire    " 
                                              + "<BR>" 
                                              + "<BR>" 


                                              this.service.sendMail(this.expediteur,email,this.sujet,this.message ).subscribe((res: any) => {})
                                    
                                              alert ("L'usager " + nom_O + " " + prenom_O + " va recevoir dans quelques instants, un mail dans lequel seront mentionnés "+
                                                  "ses coordonnées personnelles d'identification du site 'Ref_Client' " )

      } //  onMailAbonnement      


// Apostrophe
// Place dans une chaine de caractères, deux guillemets à la place d'une

  Apostrophe(Chaine_T: any) {

    
    this.T2 = " ";

    this.I = 0;
    this.J = 0;

    // console.log ('f: ', Chaine_T);

    // console.log ('g: ', Chaine_T.substr(1, 1));

    // console.log ('this.Chaine_T2: ', this.Chaine_T2);

    

    this.J = Chaine_T.length;

    // console.log(`${str} ${str.length}`);

    // console.log ('Chaine_T.length: ', Chaine_T.length);

    // console.log ('this.J: ', this.J);

    while (this.I < (this.J + 1)) {
        if (Chaine_T.substr(this.I, 1) ===  "'") {
              this.T2 = this.T2 + "'" + "'"
        }
        else {
              this.T2 = this.T2 + Chaine_T.substr(this.I, 1)
        }
        this.I++
        // console.log ('this.Chaine_T2: ', this.Chaine_T2);
    }
  
  //  console.log ('h: ',  this.Chaine_T2);
  
        this.Chaine_T = this.T2.trim()

        // console.log (' J: ', this.Chaine_T);

  } //  Apostrophe

  


  // VerifNul
  // Vérifie si une chaine de caractères est vide

  VerifNul(Chaine_U: any) {

        if (Chaine_U) {

          this.Chaine_U = Chaine_U;

          // console.log (' this.Chaine_U : ', this.Chaine_U );

        }
        else {          

          this.Chaine_U = " ";

          // console.log (' this.Chaine_U2 : ', this.Chaine_U );

        }

      } // VerifNul

      
    togglePassword(): void {
          this.showPassword = !this.showPassword;
    } // togglePassword

    clearPassword(): void {
            this.password = '';
    } // clearPassword



} 


