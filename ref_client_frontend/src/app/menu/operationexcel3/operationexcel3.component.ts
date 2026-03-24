

import { Component, OnInit } from '@angular/core';

import * as XLSX from 'xlsx';
import * as fs from 'fs';
import { exit } from 'process';
import { operationexcel3ApiService } from './operationexcel3-api.service';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'

@Component({
  selector: 'app-operationexcel3',
  templateUrl: './operationexcel3.component.html',
  styleUrls: ['./operationexcel3.component.scss']
})

export class Operationexcel3Component implements OnInit {

  arrayData: any[] = [];

  arrayData2: any[] = [];

  arrayMerge: any[] = [];

  excelData: any[][] = [];

  excelData2: any[] [] = [];

  mergeArray: any[] [] = [];


  bRes : boolean  | undefined;


     constructor(private service: operationexcel3ApiService) { }

    ngOnInit(): void {


      console.log(" deleteSites " ); 

      this.service.deleteSites().subscribe((res: any) => {}); 

      console.log(" deleteEp " ); 

      this.service.deleteEp().subscribe((res: any) => {}); 

      console.log(" deleteEpR " ); 

      this.service.deleteEpR().subscribe((res: any) => {}); 

      
    
  }




  importExcel(event: any): void {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = (e: any) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const firstSheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[firstSheetName];
      this.excelData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });


          // console.log('this.excelData: ' , this.excelData);

          console.log("  createSites " );  
          
          console.log("  this.excelData.length: ", this.excelData.length );           

              
                
          for (let i = 1; i < this.excelData.length; i++) 
          {                            
              
                  // console.log('i:', i);  

                  this.service.createSites(this.excelData[i][0],this.excelData[i][1]).subscribe
                  ((res: any) => {  })    
          }       
     };

    reader.readAsArrayBuffer(file);
    

  }



  
      importExcel2(event: any): void {
        const file = event.target.files[0];
        const reader = new FileReader();

        reader.onload = (e: any) => {
          const data = new Uint8Array(e.target.result);
          const workbook = XLSX.read(data, { type: 'array' });
          const firstSheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[firstSheetName];
          this.excelData2 = XLSX.utils.sheet_to_json(worksheet, { header: 1 });


              // console.log('this.excelData2: ' , this.excelData2);

              // console.log("  ep " );  
              
              // console.log("  this.excelData2.length: ", this.excelData2.length );           

                                      
              for (let i = 1; i < this.excelData2.length; i++) 
              {                            
                  
                      // console.log('i:', i);  

                      this.service.createEp(this.excelData2[i][0],this.excelData2[i][1],
                                            this.excelData2[i][2],this.excelData2[i][3],
                                            this.excelData2[i][4],this.excelData2[i][5],
                                            this.excelData2[i][6],this.excelData2[i][7],
                                            this.excelData2[i][8]).subscribe((res: any) => {  })    
              }       
        };

        reader.readAsArrayBuffer(file);



        

      }


      onMerge():void {

             console.log(' onMerge ' );
        
            // getAllEp
 
         this.service.getAllEp().subscribe((res: any) => {

           
                 this.arrayData = res.data;
                 console.log ('this.arrayData: ', this.arrayData )

             

              for (let i = 0; i < this.arrayData.length ; i++) {

                     //  console.log ('i: ', i )                     

                 this.service.getAllSites().subscribe((res: any) => {
                        this.arrayData2 = res.data;
                        console.log ('this.arrayData2: ', this.arrayData2 )

                        this.bRes = false;      


                     for (let j = 0; j < this.arrayData2.length; j++) {

                       // console.log ('i2: ', i )


                        // console.log ('this.arrayData[i].idAgence: ', this.arrayData[i].idAgence )

                        // console.log ('this.arrayData2[j].codeUnite: ', this.arrayData2[j].codeUnite )


                        let  A = this.arrayData[i].idAgence;
                        let  Z = this.arrayData2[j].codeUnite;


                        // if (this.arrayData[i].idAgence === this.arrayData2[j].codeUnite ) {

                             
                          
                        if (A.trim() === Z.trim() ) {  


                              // console.log ('i3: ', i )
                        

                             this.service.createEpR(this.arrayData[i].groupementFiltre,this.arrayData[i].region,
                                this.arrayData[i].agence,this.arrayData[i].nomenclature,
                                this.arrayData[i].idAgence,this.arrayData[i].nDeSerie, 
                                this.arrayData[i].modelePlayer,this.arrayData[i].modeleEcran,              
                                this.arrayData[i].nDeSerie2,this.arrayData2[j].codeSitePhysique
                              ).subscribe((res: any) => { })  
                              this.bRes = true;    
                             //  j = this.arrayData2.length;
                              break;   
                             
                         } // if

                      }     // for

                     // console.log ('this.bRes: ', this.bRes )
                     
                     if   (this.bRes === false ) {

                          // console.log ('i4: ', i )

                          this.service.createEpR(this.arrayData[i].groupementFiltre,this.arrayData[i].region,
                            this.arrayData[i].agence,this.arrayData[i].nomenclature,
                            this.arrayData[i].idAgence,this.arrayData[i].nDeSerie, 
                            this.arrayData[i].modelePlayer,this.arrayData[i].modeleEcran,              
                            this.arrayData[i].nDeSerie2,null
                          ).subscribe((res: any) => { })
 
                     }    // if
          })  // getAllSites

      } // for

    })  // getAllEp   

    alert ("fusion terminée");

   }  // onMerge

   onExcel():void {

    console.log("getRecherche " ); 

        this.service.getRecherche().subscribe((res: any) => {
                
            this.arrayMerge = res.data;
            console.log (' this.arrayMerge: ', this.arrayMerge);

            // Création du workbook Excel

            const workbook = new Excel.Workbook();

            //  const worksheet = workbook.addWorksheet(sheetName);

                const usagers  = workbook.addWorksheet('Usagers');
                const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
                const EXCEL_EXTENSION = '.xlsx';

            let excelFileName: string = "epR";

            usagers.getColumn("A").width = 60;
            usagers.getColumn("B").width = 60;     
            usagers.getColumn("C").width = 60;
            usagers.getColumn("D").width = 60;  
            usagers.getColumn("E").width = 60;
            usagers.getColumn("F").width = 60;     
            usagers.getColumn("G").width = 60;
            usagers.getColumn("H").width = 60; 
            usagers.getColumn("I").width = 60;
            usagers.getColumn("J").width = 60;                
            
     

            usagers.getCell('A1').value = "GroupementFiltre";
            usagers.getCell('B1').value = "Region";  
            usagers.getCell('C1').value = "Agence";
            usagers.getCell('D1').value = "Nomenclature";    
            usagers.getCell('E1').value = "Idagence";
            usagers.getCell('F1').value = "NDeSerie";  
            usagers.getCell('G1').value = "ModelePlayer";
            usagers.getCell('H1').value = "ModeleEcran"; 
            usagers.getCell('I1').value = "NDeSerie2";
            usagers.getCell('J1').value = "codeSitePhysique";          
          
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

       
            usagers.getCell(1,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell(1,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};       
            usagers.getCell(1,3).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell(1,4).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell(1,5).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell(1,6).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};       
            usagers.getCell(1,7).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell(1,8).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};        
            usagers.getCell(1,9).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell(1,10).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        
        

             let ligne = 2;

           
               this.arrayMerge.forEach(function (arrayMerge) {      
                              
                     console.log ('arrayMerge: ', arrayMerge);
        
                    usagers.getCell(ligne,1).value = arrayMerge.groupementFiltre;
                    usagers.getCell(ligne,2).value = arrayMerge.region;                    
                    usagers.getCell(ligne,3).value = arrayMerge.agence;
                    usagers.getCell(ligne,4).value = arrayMerge.nomenclature;
                    usagers.getCell(ligne,5).value = arrayMerge.idAgence;
                    usagers.getCell(ligne,6).value = arrayMerge.nDeSerie;
                    usagers.getCell(ligne,7).value = arrayMerge.modelePlayer;
                    usagers.getCell(ligne,8).value = arrayMerge.modeleEcran;
                    usagers.getCell(ligne,9).value = arrayMerge.nDeSerie2;
                    usagers.getCell(ligne,10).value = arrayMerge.codeSitePhysique;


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

           
                   
                    ligne ++;
        
                });

                /*Save Excel File*/

               workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
                   const blob = new Blob([data], { type: EXCEL_TYPE });
                   saveAs(blob, excelFileName + EXCEL_EXTENSION);
               });

          });         
    }

} // export

