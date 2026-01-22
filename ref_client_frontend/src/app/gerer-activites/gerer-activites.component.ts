import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { GererActivitesApiService } from './gerer-activites-api.service';
import { NatureDeLaRencontreInfomation } from '@sharedModels/natureDeLaRencontre.models';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'


interface ActivityBackendData {
  Compteur: number;
  id : number;
  nom:string;
}

interface ResultAllActivities{
  data: ActivityBackendData[];
  message: string;
}


@Component({
  selector: 'app-gerer-activites',
  templateUrl: './gerer-activites.component.html',
  styleUrls: ['./gerer-activites.component.scss']
})


export class GererActivitesComponent implements OnInit {
  // [x: string]: any;

  statutBackendData: any[] =[];

  activitiesBackendData: ActivityBackendData[] =[];
  successmsg: string = "";
  errormsg: string = "";

  Chaine_T: string = "";
  Chaine_T2: string = " ";

  T: string = "";
  T2: string = " ";

  I: number = 0;
  J: number = 0;

  rechercheBackendData: any[] =[];


  identifiantEdit:  any;
  nom: string | undefined;
  prenom : string | undefined;

  d: any;


  activityForm = new UntypedFormGroup({
    'activitySelect': new UntypedFormControl('', Validators.required),
    'selectedActivity': new UntypedFormControl('', Validators.required),
  });

  
  indicateurForm: any;
  activity: any;
  readData: any;
  data: any;

      
  constructor(private service: GererActivitesApiService ) { }


// ngOnInit
// permet d'initialiser le programme

ngOnInit() {     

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
               console.log ("Description d'une activité: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Description d'une activité: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
          }) //  getNomPrenom     

          this.service.remplissageHistoriquePage("Gérer le référentiel des activités").subscribe
              ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
          })  //remplissageHistoriquePage  

          this.service.getAllDataNatureDeLaRencontre().subscribe((res:  ResultAllActivities) => {
            this.activitiesBackendData = res.data;    
          }) // //getAllDataNatureDeLaRencontre
} //ngOnInit


 // getSelectedActivity

getSelectedActivity(event:any){
  this.activityForm.controls['selectedActivity'].setValue(event.target.value);
  let activityToDelete: string = this.activityForm.value;
}  // getSelectedActivity

 
// onAnnuler
// permet de mettre à blanc les rubriques du formulaire 'Description d'une activité'

onAnnuler() { 

         this.identifiantEdit = localStorage.getItem('identifiantEdit');

         this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                      
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Annuler Description d'une activité: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Annuler Description d'une activité: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  // remplissageHistoriquePage                
          })  // getNomPrenom

        this.activityForm.reset();
        this.service.getAllDataNatureDeLaRencontre().subscribe((res: ResultAllActivities) => {
          this.activitiesBackendData = res.data;
          this.activityForm.controls['activitySelect'].setValue("", {onlySelf: true});    
        }); //getAllDataNatureDeLaRencontre

}  //onAnnuler


// onUpdate
// permet de modifier le contenu d'une activité du formulaire 'Description d'une activité'

onUpdate() {    

         this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Modification d'une activité: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Modification d'une activité: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
         })      
 
    let oldName: string = this.activityForm.value.activitySelect;
    let newData: any = this.activityForm.value;

    if ((this.activityForm.controls['selectedActivity'].value ===  null) || (this.activityForm.controls['selectedActivity'].value ===  '') ) { 
      alert( "Activité manquante");
      this.onAnnuler();
      return;
    }

    if (this.activityForm.value.selectedActivity.substr(0, 1) ===  "'") {
      alert( "Il est inderdit d'introduire dans le libellé de l'activité, comme premier caractère, le caractère 'Apostrophe'.");
      this.onAnnuler();
      return;
    }

    this.Apostrophe(this.activityForm.controls['selectedActivity'].value);
    this.T = this.Chaine_T ;
    // console.log ('T: ', this.T);

    this.Apostrophe(this.activityForm.value.activitySelect);
    this.T2 = this.Chaine_T ;
    // console.log ('T2: ', this.T2);

    if  (this.activityForm.value.activitySelect != this.activityForm.controls['selectedActivity'].value)
    {        
          this.service.compteurActivityCreate(this.T).subscribe((res: ResultAllActivities) => {    
          this.activitiesBackendData = res.data;
            if (res.data[0].Compteur === 0 ) {
                        this.successmsg = " L'activité  "   + this.activityForm.controls['selectedActivity'].value + " est modifiée"
                        this.activityForm.controls['selectedActivity'].setValue(this.T); 
                        
                        this.service.updateData(this.activityForm.value, this.T2).subscribe((res: ResultAllActivities) => {
                               this.onAnnuler(); 
                        });

                        this.service.updateData2(this.activityForm.value, this.T2).subscribe((res: ResultAllActivities) => {  
                            this.onAnnuler();   
                        });

            }   
            else {
                this.errormsg = " L'activité  " + this.activityForm.controls['selectedActivity'].value + "  ne peut pas être enregistrée parce qu'elle existe déjà !";
                this.onAnnuler();
            }
           
          }); 
    }
    else {
            this.successmsg = " L'activité  "   + this.activityForm.controls['selectedActivity'].value + " est modifiée"
            
            this.activityForm.controls['selectedActivity'].setValue(this.T); 
           
            this.service.updateData(this.activityForm.value, this.T2).subscribe((res: ResultAllActivities) => {              
                 this.onAnnuler();
            });
     }
 } // onUpdate

//onCreate
// permet de créer une activité du formulaire présent

  onCreate() {    
      
        this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Création d'une activité: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Création d'une activité: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
         })      

    
    let activity: string = this.activityForm.value.selectedActivity;

    if ((this.activityForm.controls['selectedActivity'].value ===  null) || (this.activityForm.controls['selectedActivity'].value ===  '') ) { 
      alert( " Activité manquante");
      this.onAnnuler();
      return;
    }
     
    if (this.activityForm.value.selectedActivity.substr(0, 1) ===  "'") {
      alert( "Il est inderdit d'introduire dans le libellé de l'activité, comme premier caractère, le caractère 'Apostrophe'.");
      this.onAnnuler();
      return;
    }
   
    this.Apostrophe(this.activityForm.controls['selectedActivity'].value);

    this.service.compteurActivityCreate(this.Chaine_T).subscribe((res: ResultAllActivities) => {

      this.activitiesBackendData = res.data;
      if (res.data[0].Compteur === 0 ) {
                   this.successmsg = " L'activité  "   + this.activityForm.controls['selectedActivity'].value + " est  créée"
                   this.activityForm.controls['selectedActivity'].setValue(this.Chaine_T);
                   this.service.createData(this.activityForm.value).subscribe((res: ResultAllActivities) => {               
                        this.onAnnuler();
                   });
      }   
      else {
             this.errormsg = " L'activité  " + this.activityForm.controls['selectedActivity'].value + " ne peut pas être créée parce qu'elle existe déjà !";
             this.onAnnuler();
      }
       this.activityForm.reset();
       this.service.getAllDataNatureDeLaRencontre().subscribe((res: ResultAllActivities) => {
         this.activitiesBackendData = res.data;
         this.activityForm.controls['activitySelect'].setValue("", {onlySelf: true});   
       });    
    }); 

  } //onCreate


  //onDelete
  // permet de supprimer une activité du formulaire 'Description d'une activité'

  onDelete() {
       
        this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Suppression d'une activité: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Suppression d'une activité: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
         })  
      

    let activityToDelete: string = this.activityForm.value.selectedActivity;



    // this.Apostrophe(this.activityForm.controls['selectedActivity'].value);
    // this.T = this.Chaine_T ;
    

    // this.Apostrophe(this.activityForm.value.activitySelect);
    // this.T2 = this.Chaine_T ;
   

    if ((this.activityForm.controls['selectedActivity'].value ===  null) || (this.activityForm.controls['selectedActivity'].value ===  '') ) { 
      alert( " Activité manquante");
      this.onAnnuler();
      return;
    }

    if (this.activityForm.value.selectedActivity.substr(0, 1) ===  "'") {
      alert( "Il est inderdit d'introduire dans le libellé de l'activité, comme premier caractère, le caractère 'Apostrophe'.");
      this.onAnnuler();
      return;
    }

    this.Apostrophe(this.activityForm.controls['selectedActivity'].value);



    if (confirm("Confirmez-vous la suppression ?")) {
            this.service.deleteData(this.Chaine_T).subscribe((res: ResultAllActivities) => {  
                        this.successmsg = " L'activité  " + this.activityForm.controls['selectedActivity'].value + " est supprimée"
                        this.onAnnuler();                        
              });

              //  this.service.delete2(this.activityForm.value, this.T2).subscribe((res: ResultAllActivities) => {  
              //        this.onAnnuler();      
              //  });
    }      
  }  //onDelete

// onExcel()
// permet de créer un fichier 'Excel' contenant la liste des activités présentes dans le site 'Ref_client'

  onExcel():void {
       
    this.service.getNomPrenom(this.identifiantEdit).subscribe((res: any) => {           
              this.nom = (res.data[0].nom);          
              this.prenom = (res.data[0].prenom);                                    
              const now = new Date();
              const dateFr = now.toLocaleString('fr-FR', {
                dateStyle: 'short',
                timeStyle: 'short'
              });                   
               console.log ("Création d'un fichier 'Excel' contenant toutes les activités: ",  this.nom + ' ' + this.prenom + ' ' +   dateFr );                   

               this.service.remplissageJournalLog("Création d'un fichier 'Excel' contenant toutes les activités: " +  this.nom + ' ' + this.prenom + ' ' +   dateFr ).subscribe
                  ((res: any) => {
                  // console.log ('resRemplissageHistoriquePage: ' , res);                        
               })  //remplissageHistoriquePage                
      })  
      

    this.service.getRecherche().subscribe((res: any) => {
            this.rechercheBackendData = res.data;
           
            // Création du workbook Excel

            const workbook = new Excel.Workbook();
            const usagers  = workbook.addWorksheet('Usagers');
            const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
            const EXCEL_EXTENSION = '.xlsx';
  
            let excelFileName: string = "FichierActivites";
  
            usagers.getColumn("A").width = 100;      
            usagers.getCell('A1').value = "Activités";
            usagers.getCell('A1').font = {bold:true};
            usagers.getCell('A1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
          
            let ligne = 2;
    
            this.rechercheBackendData.forEach(function (rechercheBackendData) {   
                   
                    usagers.getCell(ligne,1).value = rechercheBackendData.nom;  
                    usagers.getCell(ligne,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};                 
                    ligne ++;
        
             });
  
                  /*Save Excel File*/
  
             workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
                      const blob = new Blob([data], { type: EXCEL_TYPE });
                      saveAs(blob, excelFileName + EXCEL_EXTENSION);               
             });  
          })

    }  // onExcel
  
  // Apostrophe
  // permet de transformer ' par "" 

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
  }  //  Apostrophe

} // export class GererActivitesComponent






