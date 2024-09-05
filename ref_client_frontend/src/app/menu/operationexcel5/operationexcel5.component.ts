
import { Component, OnInit } from '@angular/core';

import * as XLSX from 'xlsx';
import * as fs from 'fs';
import { exit } from 'process';
import { operationexcel5ApiService } from './operationexcel5-api.service';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'

@Component({
  selector: 'app-operationexcel5',
  templateUrl: './operationexcel5.component.html',
  styleUrls: ['./operationexcel5.component.scss']
})

export class Operationexcel5Component implements OnInit {

  arrayData: any[] = [];

  arrayData2: any[] = [];

  arrayMerge: any[] = [];


  excelData: any[][] = [];

  excelData2: any[] [] = [];

  excelDataMerge: any[] [] = []  ;

  mergeArray: any[] [] = [];


  bRes : boolean  | undefined;




     constructor(private service: operationexcel5ApiService) { }

    ngOnInit(): void {


      console.log(" deleteListesRGC " ); 

      this.service.deleteListesRGC().subscribe((res: any) => {}); 

      console.log(" deleteNomStructure " ); 

      this.service.deleteNomStructure().subscribe((res: any) => {}); 

      console.log(" deleteListesRGCNomstructure " ); 

      this.service.deleteListesRGCNomstructure().subscribe((res: any) => {}); 

     
      
    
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

          console.log("  createListesRGC " );  
          
          console.log("  this.excelData.length: ", this.excelData.length );           

              
                
          // for (let i = 1; i < this.excelData.length; i++) 
          // {                            
              
          //         // console.log('i:', i);  

          //         this.service.createListesRGC(this.excelData[i][0],this.excelData[i][1],
          //                                      this.excelData[i][2],this.excelData[i][3],
          //                                      this.excelData[i][4]).subscribe((res: any) => {  })    
          // }       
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

          console.log("nomStructure" );  
          
          console.log("this.excelData2.length: ", this.excelData2.length );           

              
                
          // for (let i = 1; i < this.excelData2.length; i++) 
          // {                            
              
          //         // console.log('i:', i);  

          //         this.service.createNomStructure(this.excelData2[i][0],this.excelData2[i][1],
          //               this.excelData2[i][2],this.excelData2[i][3]).subscribe((res: any) => {  })    
          // }       
    };

    reader.readAsArrayBuffer(file);
    

  }


  
  onMerge():void {

    console.log(' onMerge ' );

    // for (let i = 1; i < this.excelData.length; i++) 
    // {                            
        
    //         console.log('i:', i);  
               
    //         console.log(this.excelData[i][0]);  


           
    // }    



        //   // geListesRGC

        // this.service.getListesRGC().subscribe((res: any) => {
          
        //         this.arrayData = res.data;
        //         console.log ('this.arrayData: ', this.arrayData )             

        //     for (let i = 0; i < this.arrayData.length ; i++) {

        //             //  console.log ('i: ', i )                     

        //         this.service.getNomStructure().subscribe((res: any) => {
        //               this.arrayData2 = res.data;
        //               console.log ('this.arrayData2: ', this.arrayData2 )

        //               this.bRes = false;      

        //             for (let j = 0; j < this.arrayData2.length; j++) {

        //               // console.log ('i2: ', i )


        //               // console.log ('this.arrayData[i].idAgence: ', this.arrayData[i].idAgence )

        //               // console.log ('this.arrayData2[j].codeUnite: ', this.arrayData2[j].codeUnite )


        //               let  A = this.arrayData[i].codeOrganisme;
        //               let  Z = this.arrayData2[j].codeOrganisme;


        //               // if (this.arrayData[i].idAgence === this.arrayData2[j].codeUnite ) {

        //                 // if (A.trim() === Z.trim() ) {    
                        
        //                  if (A === Z ) {  

        //                     // console.log ('i3: ', i )                      

        //                     this.service.createListesRGCNomStructure(this.arrayData[i].codeOrganisme,this.arrayData[i].typeEntite,
        //                       this.arrayData[i].region,this.arrayData[i].nomPrenomRGC,
        //                       this.arrayData[i].mailRGC,this.arrayData2[j].nomStructure                                 
        //                     ).subscribe((res: any) => { })  
        //                     this.bRes = true;    
        //                     //  j = this.arrayData2.length;
        //                     break;   
                            
        //                 } // if

        //             }     // for

        //             // console.log ('this.bRes: ', this.bRes )
                    
        //             if   (this.bRes === false ) {

        //                 // console.log ('i4: ', i )

        //                 this.service.createListesRGCNomStructure(this.arrayData[i].codeOrganisme,this.arrayData[i].typeEntite,
        //                   this.arrayData[i].region,this.arrayData[i].nomPrenomRGC,
        //                   this.arrayData[i].mailRGC,null
        //                 ).subscribe((res: any) => { })

        //             }    // if
        //      })  // getNomStructure

        //   } // for

        // })  // geListesRGC



        // for (let i = 0; i < this.excelData.length; i++) { // pour un tableau de 3x3
        //   this.excelDataMerge[i] = new Array(this.excelData.length).fill(0);
        // }



        // for (let i = 0; i < 20000; i++) { // pour un tableau de 3x3
        //   this.excelDataMerge[i] = new Array(20000).fill(0);
        // }

        for (let i = 0; i < 11; i++) { // pour un tableau de 3x3
          this.excelDataMerge[i] = new Array(10).fill(0);
        }


        console.log(' onMerge2 ' );

        // for (let i = 20001; i < 40000; i++) { // pour un tableau de 3x3
        //   this.excelDataMerge[i] = new Array(20000).fill(0);
        // }


        // for (let i = 0; i < 40000; i++) { // pour un tableau de 3x3
        //   this.excelDataMerge[i] = new Array(40000).fill(0);
        // }




        let l = 1;
        

        // for (let i = 1; i < this.excelData.length ; i++) {
        // for (let i = 20000; i < this.excelData.length ; i++) {

        for (let i =1; i < this.excelData.length ; i++) {

                 console.log ('i2: ', i )                  

                this.bRes = false;      

                for (let j = 1; j < this.excelData2.length; j++) {

                        //       let  A = this.arrayData[i].codeOrganisme;
                        //       let  Z = this.arrayData2[j].codeOrganisme;

                        console.log ('j2: ', j ) 


                               let  A = this.excelData[i][0];
                               let  Z = this.excelData2[j][3];


                   console.log ('A: ', A );
                   console.log ('Z: ', Z );


                                     
                   if (A === Z ) {                              

                       

                        this.excelDataMerge[l][0] = this.excelData[i][0];
                        this.excelDataMerge[l][1] = this.excelData[i][1];
                        this.excelDataMerge[l][2] = this.excelData[i][2];
                        this.excelDataMerge[l][3] = this.excelData[i][3];
                        this.excelDataMerge[l][4] = this.excelData[i][4];
                        this.excelDataMerge[l][5] = this.excelData2[j][1];
                      
                        this.bRes = true;    
                        //  j = this.arrayData2.length;
                        break;   
                        
                   } // if



                } // for

                console.log ('this.bRes: ', this.bRes )
                
                if   (this.bRes === false ) {                    
                
                        this.excelDataMerge[l][0] = this.excelData[i][0];
                        this.excelDataMerge[l][1] = this.excelData[i][1];
                        this.excelDataMerge[l][2] = this.excelData[i][2];
                        this.excelDataMerge[l][3] = this.excelData[i][3];
                        this.excelDataMerge[l][4] = this.excelData[i][4];
                        this.excelDataMerge[l][5] = null;                          

                }    // if
        
                l++;

      } // for


        // for (let l = 1; l < this.excelDataMerge.length; l++) 
        // {                            
            
        //         console.log('l:', l);  
                  
        //         console.log(this.excelDataMerge[l][0]);
        //         console.log(this.excelDataMerge[l][1]);  
        //         console.log(this.excelDataMerge[l][2]);    
        //         console.log(this.excelDataMerge[l][3]);  
        //         console.log(this.excelDataMerge[l][4]);  
        //         console.log(this.excelDataMerge[l][5]); 
              
        // }    

        alert ("fusion terminée");

   }  // onMerge


   onExcel():void {

    console.log("getRecherche " ); 

        // this.service.getListesRgcNomStructure().subscribe((res: any) => {
                
        //     this.arrayMerge = res.data;
        //     console.log (' this.arrayMerge: ', this.arrayMerge);

        //     // Création du workbook Excel

        //     const workbook = new Excel.Workbook();

        //     //  const worksheet = workbook.addWorksheet(sheetName);

        //         const usagers  = workbook.addWorksheet('Usagers');
        //         const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
        //         const EXCEL_EXTENSION = '.xlsx';

        //     let excelFileName: string = "listesrgcnomstructure";

        //     usagers.getColumn("A").width = 60;
        //     usagers.getColumn("B").width = 60;     
        //     usagers.getColumn("C").width = 60;
        //     usagers.getColumn("D").width = 60;  
        //     usagers.getColumn("E").width = 60;
        //     usagers.getColumn("F").width = 60;     
                  
            
     

        //     usagers.getCell('A1').value = "CODE ORGANISME";
        //     usagers.getCell('B1').value = "TYPE ENTITE";  
        //     usagers.getCell('C1').value = "REGION";
        //     usagers.getCell('D1').value = "NOM PRENOM DU RGC";    
        //     usagers.getCell('E1').value = "@MAIL DU RGC";
        //     usagers.getCell('F1').value = "NOM STRUCTURE";  
         
        //     usagers.getCell('A1').font = {bold:true};
        //     usagers.getCell('B1').font = {bold:true};
        //     usagers.getCell('C1').font = {bold:true};
        //     usagers.getCell('D1').font = {bold:true};
        //     usagers.getCell('E1').font = {bold:true};
        //     usagers.getCell('F1').font = {bold:true};
           
          

        //     usagers.getCell('A1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        //     usagers.getCell('B1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        //     usagers.getCell('C1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        //     usagers.getCell('D1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        //     usagers.getCell('E1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        //     usagers.getCell('F1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
    
        //     usagers.getCell(1,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        //     usagers.getCell(1,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};       
        //     usagers.getCell(1,3).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        //     usagers.getCell(1,4).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        //     usagers.getCell(1,5).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        //     usagers.getCell(1,6).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};       
        

        //      let ligne = 2;

           
        //        this.arrayMerge.forEach(function (arrayMerge) {      
                              
        //              console.log ('arrayMerge: ', arrayMerge);
        
        //             usagers.getCell(ligne,1).value = arrayMerge.codeOrganisme;
        //             usagers.getCell(ligne,2).value = arrayMerge.typeEntite;                    
        //             usagers.getCell(ligne,3).value = arrayMerge.region;
        //             usagers.getCell(ligne,4).value = arrayMerge.nomPrenomRGC;
        //             usagers.getCell(ligne,5).value = arrayMerge.mailRGC;
        //             usagers.getCell(ligne,6).value = arrayMerge.nomStructure;                    

        //             usagers.getCell(ligne,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        //             usagers.getCell(ligne,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        //             usagers.getCell(ligne,3).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        //             usagers.getCell(ligne,4).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        //             usagers.getCell(ligne,5).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        //             usagers.getCell(ligne,6).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    
        //             ligne ++;


        
        //         });

        //         /*Save Excel File*/

        //        workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
        //            const blob = new Blob([data], { type: EXCEL_TYPE });
        //            saveAs(blob, excelFileName + EXCEL_EXTENSION);
        //        });

        //   });         



        // console.log (' this.excelDataMerge: ', this.excelDataMerge);

        // Création du workbook Excel

        const workbook = new Excel.Workbook();

        //  const worksheet = workbook.addWorksheet(sheetName);

            const usagers  = workbook.addWorksheet('Usagers');
            const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
            const EXCEL_EXTENSION = '.xlsx';

        let excelFileName: string = "listesrgcnomstructure";

        usagers.getColumn("A").width = 60;
        usagers.getColumn("B").width = 60;     
        usagers.getColumn("C").width = 60;
        usagers.getColumn("D").width = 60;  
        usagers.getColumn("E").width = 60;
        usagers.getColumn("F").width = 60;     
              
        
 

        usagers.getCell('A1').value = "CODE ORGANISME";
        usagers.getCell('B1').value = "TYPE ENTITE";  
        usagers.getCell('C1').value = "REGION";
        usagers.getCell('D1').value = "NOM PRENOM DU RGC";    
        usagers.getCell('E1').value = "@MAIL DU RGC";
        usagers.getCell('F1').value = "NOM STRUCTURE";  
     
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

        usagers.getCell(1,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        usagers.getCell(1,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};       
        usagers.getCell(1,3).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        usagers.getCell(1,4).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        usagers.getCell(1,5).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        usagers.getCell(1,6).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};       
    

         let ligne = 2;

       
            for (let l = 1; l < this.excelDataMerge.length; l++) 
            {                             
    
                usagers.getCell(ligne,1).value = this.excelDataMerge[l][0];
                usagers.getCell(ligne,2).value = this.excelDataMerge[l][1];                    
                usagers.getCell(ligne,3).value = this.excelDataMerge[l][2];
                usagers.getCell(ligne,4).value = this.excelDataMerge[l][3];
                usagers.getCell(ligne,5).value = this.excelDataMerge[l][4];
                usagers.getCell(ligne,6).value = this.excelDataMerge[l][5];                    

                usagers.getCell(ligne,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                usagers.getCell(ligne,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                usagers.getCell(ligne,3).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                usagers.getCell(ligne,4).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                usagers.getCell(ligne,5).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                usagers.getCell(ligne,6).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                
                ligne ++;
   
            }

            /*Save Excel File*/

           workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
               const blob = new Blob([data], { type: EXCEL_TYPE });
               saveAs(blob, excelFileName + EXCEL_EXTENSION);
           });

    }  // onExcel








    

 }







// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-operationexcel5',
//   templateUrl: './operationexcel5.component.html',
//   styleUrls: ['./operationexcel5.component.scss']
// })
// export class Operationexcel5Component implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
