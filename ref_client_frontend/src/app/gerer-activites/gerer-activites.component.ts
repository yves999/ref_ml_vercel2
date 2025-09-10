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


  // natureDeLaRencontreInformation: NatureDeLaRencontreInfomation | undefined;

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

  activityForm = new UntypedFormGroup({
    'activitySelect': new UntypedFormControl('', Validators.required),
    'selectedActivity': new UntypedFormControl('', Validators.required),
  });

  
  indicateurForm: any;
  activity: any;
  readData: any;
  data: any;

  

  // constructor(private service: GererActivitesApiService  ) {}


  
  constructor(private service: GererActivitesApiService  ) { }




ngOnInit() {
   
  this.service.remplissageHistoriquePage("Gérer le référentiel des activités").subscribe
      ((res: any) => {
          console.log ('resRemplissageHistoriquePage: ' + res);                        
   })  //remplissageHistoriquePage  


   this.service.getAllDataNatureDeLaRencontre().subscribe((res:  ResultAllActivities) => {
     this.activitiesBackendData = res.data;
    //  console.log('this.activitiesBackendData: ',   this.activitiesBackendData);
  })
}


getSelectedActivity(event:any){
  this.activityForm.controls['selectedActivity'].setValue(event.target.value);
  let activityToDelete: string = this.activityForm.value;
}

  
onAnnuler() {
 

    // this.activityForm.reset();
    // this.activityForm.controls['activitySelect'].setValue("");
    this.activityForm.reset();
    this.service.getAllDataNatureDeLaRencontre().subscribe((res: ResultAllActivities) => {
      this.activitiesBackendData = res.data;
      this.activityForm.controls['activitySelect'].setValue("", {onlySelf: true});    // this.activityForm.controls['selectedActivity'].setValue("", {onlySelf: true});   
    });
   
  
}


onUpdate() {
 
    let oldName: string = this.activityForm.value.activitySelect;
    let newData: any = this.activityForm.value;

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
    this.T = this.Chaine_T ;
    console.log ('T: ', this.T);

    this.Apostrophe(this.activityForm.value.activitySelect);
    this.T2 = this.Chaine_T ;
    console.log ('T2: ', this.T2);



    if  (this.activityForm.value.activitySelect != this.activityForm.controls['selectedActivity'].value)
    {
          // this.service.compteurActivityUpdate(this.activityForm.controls['selectedActivity'].value).subscribe((res: ResultAllActivities) => {
          // this.service.compteurActivityUpdate(this.T).subscribe((res: ResultAllActivities) => {  
          this.service.compteurActivityCreate(this.T).subscribe((res: ResultAllActivities) => {    
            this.activitiesBackendData = res.data;
            if (res.data[0].Compteur === 0 ) {
                        this.successmsg = " L'activité  "   + this.activityForm.controls['selectedActivity'].value + " est modifiée"
                        this.activityForm.controls['selectedActivity'].setValue(this.T); 
                        // this.activityForm.value.activitySelect.setValue(this.T2); 
                        // console.log (' Chaine_T2: ', this.activityForm.controls['selectedActivity'].value);

                  
                        this.service.updateData(this.activityForm.value, this.T2).subscribe((res: ResultAllActivities) => {

                          
                              // this.service.updateData(newData,oldName).subscribe((res: ResultAllActivities) => {  
                                this.onAnnuler();
                            // this.successmsg = res.message;

                        });


                        this.service.updateData2(this.activityForm.value, this.T2).subscribe((res: ResultAllActivities) => {                          
                          
                            this.onAnnuler();
                        

                         });


                // this.activityForm.reset();
                // this.service.getAllData_Nature_de_la_rencontre().subscribe((res: ResultAllActivities) => {
                //   this.activitiesBackendData = res.data;
                //   this.activityForm.controls['activitySelect'].setValue("", {onlySelf: true});   
                // });
            }   
            else {
                this.errormsg = " L'activité  " + this.activityForm.controls['selectedActivity'].value + "  ne peut pas être enregistrée parce qu'elle existe déjà !";
                this.onAnnuler();
            }
            // this.activityForm.reset();
            // this.service.getAllData_Nature_de_la_rencontre().subscribe((res: ResultAllActivities) => {
            //       this.activitiesBackendData = res.data;
            //       this.activityForm.controls['activitySelect'].setValue("", {onlySelf: true});   
            // });
          }); 
    }
    else {
            this.successmsg = " L'activité  "   + this.activityForm.controls['selectedActivity'].value + " est modifiée"
            
            this.activityForm.controls['selectedActivity'].setValue(this.T); 
            // this.activityForm.value.activitySelect.setValue(this.T2);
            // this.activityForm.controls['selectedActivity'].setValue(this.Chaine_T); 
            // this.service.updateData(newData,oldName).subscribe((res: ResultAllActivities) => {

            this.service.updateData(this.activityForm.value, this.T2).subscribe((res: ResultAllActivities) => {  
                // this.successmsg = res.message;
                 this.onAnnuler();
            });


            // this.activityForm.reset();
            // this.service.getAllData_Nature_de_la_rencontre().subscribe((res: ResultAllActivities) => {
            //    this.activitiesBackendData = res.data;
            //    this.activityForm.controls['activitySelect'].setValue("", {onlySelf: true});   
            // });
     }
 }






  onCreate() {
    
    let activity: string = this.activityForm.value.selectedActivity;

    if ((this.activityForm.controls['selectedActivity'].value ===  null) || (this.activityForm.controls['selectedActivity'].value ===  '') ) { 
      alert( " Activité manquante");
      this.onAnnuler();
      return;
    }

    console.log (' activity2: ', activity);
    
    
    if (this.activityForm.value.selectedActivity.substr(0, 1) ===  "'") {
      alert( "Il est inderdit d'introduire dans le libellé de l'activité, comme premier caractère, le caractère 'Apostrophe'.");
      this.onAnnuler();
      return;
    }

    // console.log ('a: ',this.activityForm.controls['selectedActivity'].value);

    // console.log ('a2: ',this.Apostrophe('e'));

   
     this.Apostrophe(this.activityForm.controls['selectedActivity'].value);

    // //  console.log (' Chaine_T2: ', this.Chaine_T2.trim());

    //  console.log (' Chaine_T: ', this.Chaine_T);

    // //  console.log ('a3: ',this.Apostrophe(this.activityForm.controls['selectedActivity'].value));

    // // let z = this.Chaine_T2.trim();
    
    // //  let z_2 = this.activityForm.controls['selectedActivity'].value;

    // // z_2 = z;

    // // console.log ('z_2 : ',z_2 );

    // //  this.service.compteurActivityCreate( this.Apostrophe(this.activityForm.controls['selectedActivity'].value)).subscribe((res: ResultAllActivities) => {

    // //  this.service.compteurActivityCreate(this.activityForm.controls['selectedActivity'].value).subscribe((res: ResultAllActivities) => {

    this.service.compteurActivityCreate(this.Chaine_T).subscribe((res: ResultAllActivities) => {


      this.activitiesBackendData = res.data;
      if (res.data[0].Compteur === 0 ) {
                   this.successmsg = " L'activité  "   + this.activityForm.controls['selectedActivity'].value + " est  créée"
                   this.activityForm.controls['selectedActivity'].setValue(this.Chaine_T);
                   this.service.createData(this.activityForm.value).subscribe((res: ResultAllActivities) => {
                  // this.successmsg = res.message;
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
  }


  onDelete() {

    let activityToDelete: string = this.activityForm.value.selectedActivity;


    this.Apostrophe(this.activityForm.controls['selectedActivity'].value);
    this.T = this.Chaine_T ;
    console.log ('T: ', this.T);

    this.Apostrophe(this.activityForm.value.activitySelect);
    this.T2 = this.Chaine_T ;
    console.log ('T2: ', this.T2);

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


    console.log (' Chaine_T: ', this.Chaine_T);

    if (confirm("Confirmez-vous la suppression ?")) {
            this.service.deleteData(this.Chaine_T).subscribe((res: ResultAllActivities) => {  
                        this.successmsg = " L'activité  " + this.activityForm.controls['selectedActivity'].value + " est supprimée"
                        this.onAnnuler();
                        // this.successmsg = res.message;
                        // this.activityForm.reset();
                        // this.service.getAllData_Nature_de_la_rencontre().subscribe((res: ResultAllActivities) => {
                        //   this.activitiesBackendData = res.data;
                        //   this.activityForm.controls['activitySelect'].setValue("", {onlySelf: true});      
                        // })
              });

              this.service.delete2(this.activityForm.value, this.T2).subscribe((res: ResultAllActivities) => {                          
                          
                this.onAnnuler();
            

             });



    }  
  }

  onExcel():void {


    this.service.getRecherche().subscribe((res: any) => {
            this.rechercheBackendData = res.data;
            console.log ('res.data: ', res.data);           
  
            // Création du workbook Excel
  
            const workbook = new Excel.Workbook();
  
            //  const worksheet = workbook.addWorksheet(sheetName);
  
            const usagers  = workbook.addWorksheet('Usagers');
            const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
            const EXCEL_EXTENSION = '.xlsx';
  
            let excelFileName: string = "FichierActivites";
  
            usagers.getColumn("A").width = 100;        
  
            usagers.getCell('A1').value = "Activités";
           
          
            usagers.getCell('A1').font = {bold:true};
           
  
  
            usagers.getCell('A1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
          
             let ligne = 2;
  
              console.log ('this.rechercheBackendDataEXCEL2: ', this.rechercheBackendData);    
               
    
               this.rechercheBackendData.forEach(function (rechercheBackendData) {      
                              
                     console.log ('rechercheBackendDataEXCEL3: ', rechercheBackendData);
        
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
  
  
  
  

  

  Apostrophe(Chaine_T: any) {

    
          this.Chaine_T2 = " ";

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
                    this.Chaine_T2 = this.Chaine_T2 + "'" + "'"
              }
              else {
                    this.Chaine_T2 = this.Chaine_T2 + Chaine_T.substr(this.I, 1)
              }
              this.I++
              // console.log ('this.Chaine_T2: ', this.Chaine_T2);
          }
        
        //  console.log ('h: ',  this.Chaine_T2);
        
          this.Chaine_T = this.Chaine_T2.trim()

          console.log (' J: ', this.Chaine_T);
  } 




}
















  // function onCreate() {
  //   throw new Error('Function not implemented.');
  // }



// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-gerer-activites',
//   templateUrl: './gerer-activites.component.html',
//   styleUrls: ['./gerer-activites.component.scss']
// })
// export class GererActivitesComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
