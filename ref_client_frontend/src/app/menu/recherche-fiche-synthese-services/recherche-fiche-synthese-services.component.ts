import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { RechercheFicheSyntheseServicesApiService } from './recherche-fiche-synthese-services-api.service';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'                                   


@Component({
  selector: 'app-recherche-fiche-synthese-services',
  templateUrl: './recherche-fiche-synthese-services.component.html',
  styleUrls: ['./recherche-fiche-synthese-services.component.scss']
})
export class RechercheFicheSyntheseServicesComponent implements OnInit {


   rechercheFicheSyntheseServicesBackendData: any[] =[];
   rechercheFicheSyntheseServicesBackendData2: any[] =[];
   rechercheFicheSyntheseServicesBackendData3: any[] =[];
   rechercheFicheSyntheseServicesBackendData4: any[] =[];

   rechercheBackendData: any[] =[];

   rechercheBackendData2: any[] =[];

  // activitiesBackendData: ActivityBackendData[] =[];

  successmsg: string = "";
  errormsg: string = "";

  Chaine_T: string = "";
  Chaine_T2: string = " ";

  T: string = "";
  T2: string = " ";

  I: number = 0;
  J: number = 0;

  

  rechercheFicheSyntheseServicesForm = new FormGroup({    
    'frequenceSelect': new FormControl('', Validators.required),
    'typeSelect': new FormControl('', Validators.required),
    'familleSelect': new FormControl('', Validators.required),
    'sensSelect': new FormControl('', Validators.required),
   
  });


  

  constructor(private service: RechercheFicheSyntheseServicesApiService) { }

  
  ngOnInit(): void {

        this.service.getAllFrequence().subscribe((res: any) => {
          this.rechercheFicheSyntheseServicesBackendData = res.data;
          console.log ('this.rechercheFicheSyntheseServicesBackendData: ', this.rechercheFicheSyntheseServicesBackendData )
        })

        this.service.getAllType().subscribe((res: any) => {
          this.rechercheFicheSyntheseServicesBackendData2 = res.data;
          console.log ('this.rechercheFicheSyntheseServicesBackendData2: ', this.rechercheFicheSyntheseServicesBackendData2 )
        })

        this.service.getAllFamille().subscribe((res: any) => {
          this.rechercheFicheSyntheseServicesBackendData3 = res.data;
          console.log ('this.rechercheFicheSyntheseServicesBackendData3: ', this.rechercheFicheSyntheseServicesBackendData3 )
        })

        this.service.getAllSens().subscribe((res: any) => {
          this.rechercheFicheSyntheseServicesBackendData4 = res.data;
          console.log ('this.rechercheFicheSyntheseServicesBackendData4: ', this.rechercheFicheSyntheseServicesBackendData4 )
        })

  }

  
  onAnnuler():void {
    this.rechercheFicheSyntheseServicesForm.reset();
    this.rechercheFicheSyntheseServicesForm.controls['frequenceSelect'].setValue("");
    this.rechercheFicheSyntheseServicesForm.controls['typeSelect'].setValue("");
    this.rechercheFicheSyntheseServicesForm.controls['familleSelect'].setValue("");
    this.rechercheFicheSyntheseServicesForm.controls['sensSelect'].setValue("");
  }

  onRecherche():void {       

        let frequence = this.rechercheFicheSyntheseServicesForm.controls['frequenceSelect'].value;

        let type = this.rechercheFicheSyntheseServicesForm.controls['typeSelect'].value;
      
        let famille = this.rechercheFicheSyntheseServicesForm.controls['familleSelect'].value;
      
        let sens = this.rechercheFicheSyntheseServicesForm.controls['sensSelect'].value;

        this.Apostrophe(famille);
        let famille_T = this.Chaine_T;

        console.log(" frequence: " + frequence); 
        console.log(" type: " + type); 
        console.log(" famille_T: " + famille_T); 
        console.log(" sens: " + sens); 

        this.service.getRecherche(frequence,type,famille_T,sens).subscribe((res: any) => {
          this.rechercheBackendData = res.data;
          console.log ('res.data: ', res.data);
         })


      // this.service.getRecherche().subscribe((res: any) => {
      //   this.rechercheBackendData = res.data;
      //   console.log ('res.data: ', res.data);
      // })
  }


  onExcel():void {


    // console.log ('res.data: ');


      // Do While this.rechercheBackendData.forEach = False


             // Driver code
          // var arr = [ 1, 2, 3, 4, 5 ];
            
          // // printing square of  element
          // arr.forEach(function (value) {
        
    let frequence = this.rechercheFicheSyntheseServicesForm.controls['frequenceSelect'].value;

    let type = this.rechercheFicheSyntheseServicesForm.controls['typeSelect'].value;
  
    let famille = this.rechercheFicheSyntheseServicesForm.controls['familleSelect'].value;
  
    let sens = this.rechercheFicheSyntheseServicesForm.controls['sensSelect'].value;

    this.Apostrophe(famille);
    let famille_T = this.Chaine_T;


    console.log(" frequence: " + frequence); 
    console.log(" type: " + type); 
    console.log(" famille_T: " + famille_T); 
    console.log(" sens: " + sens); 

  

    this.service.getRecherche(frequence,type,famille_T,sens).subscribe((res: any) => {
      this.rechercheBackendData = res.data;
      console.log ('res.data: ', res.data);

      console.log ('this.rechercheBackendData: ', this.rechercheBackendData);
  //     console.log(value * value);
          // });

          // this.rechercheBackendData.forEach(function (rechercheBackendData) {
          //       console.log("rechercheBackendData.famille: " + rechercheBackendData.famille);
          //       console.log("rechercheBackendData.frequence: " + rechercheBackendData.frequenceEchange);
          //   });

      



     // Création du workbook Excel

     const workbook = new Excel.Workbook();

    //  const worksheet = workbook.addWorksheet(sheetName);

     const usagers  = workbook.addWorksheet('Usagers');
     const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
     const EXCEL_EXTENSION = '.xlsx';

    let excelFileName: string = "FichierSyntheseServices";
    //  let ligne = 0;

    //  worksheet.addRow([]);

   //  usagers.addRow([]);

    
     usagers.getColumn("A").width = 40;
     usagers.getColumn("B").width = 40;
     usagers.getColumn("C").width = 60;
     usagers.getColumn("D").width = 30;
     usagers.getColumn("E").width = 30;
     usagers.getColumn("F").width = 30;


     usagers.getCell('A1').value = "Nom du partenaire";
     usagers.getCell('B1').value = "Contrat de service";
     usagers.getCell('C1').value = "Service délivré";
     usagers.getCell('D1').value = "Type d'échanges	";
     usagers.getCell('E1').value = "Fréquence	";
     usagers.getCell('F1').value = "Sens des échanges";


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


            // Driver code
          // var arr = [ 1, 2, 3, 4, 5 ];
            
          // // printing square of  element
          // arr.forEach(function (value) {
          //     console.log(value * value);
          // });

           let ligne = 2;

          //  res.data
        
          console.log ('this.rechercheBackendData: ', this.rechercheBackendData);

          // this.rechercheBackendData.forEach(function (rechercheBackendData) {          

           this.rechercheBackendData.forEach(function (rechercheBackendData) {      
           
           
            console.log ('rechercheBackendData: ', rechercheBackendData);

             usagers.getCell(ligne,1).value = rechercheBackendData.famille;
             usagers.getCell(ligne,2).value = rechercheBackendData.societe;
             usagers.getCell(ligne,3).value = rechercheBackendData.flux;
             usagers.getCell(ligne,4).value = rechercheBackendData.typeEchange;
             usagers.getCell(ligne,5).value = rechercheBackendData.frequenceEchange;
             usagers.getCell(ligne,6).value = rechercheBackendData.sensEchange;

             


             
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

                console.log (' J: ', this.Chaine_T);
          } 

}

