
import { Component, OnInit } from '@angular/core';

import * as XLSX from 'xlsx';
import * as fs from 'fs';
import { exit } from 'process';

import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'

@Component({
  selector: 'app-operationexcel6',
  templateUrl: './operationexcel6.component.html',
  styleUrls: ['./operationexcel6.component.scss']
})

export class Operationexcel6Component implements OnInit {
 
  excelData: any[][] = [];
  excelData2: any[] [] = [];
  excelDataMerge: any[] [] = []  ;

  
  bRes : boolean  | undefined;




    constructor() {}

    ngOnInit(): void {}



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
        
    };
    reader.readAsArrayBuffer(file);    

  }


  onMerge():void {

    console.log(' onMerge ' );  

        for (let i = 0; i < 2300; i++) { // pour un tableau de 3x3
          this.excelDataMerge[i] = new Array(2300).fill(0);
        }

        // for (let i = 0; i < 20; i++) { // pour un tableau de 3x3
        //   this.excelDataMerge[i] = new Array(20).fill(0);
        // }

        console.log(' onMerge2 ' );

       

        let l = 1;
        

      
        for (let i =1; i < this.excelData.length ; i++) {

                //  console.log ('i2: ', i )                  

                this.bRes = false;      

                for (let j = 1; j < this.excelData2.length; j++) {

                  
                        // console.log ('j2: ', j ) 


                               let  A = this.excelData[i][0].toUpperCase();
                               let  Z = this.excelData2[j][7].toUpperCase();


                  //  console.log ('A: ', A );
                  //  console.log ('Z: ', Z );


                                     
                   if (A.trim() === Z.trim() ) {                            

                        this.excelDataMerge[l][0] = this.excelData[i][0];
                        this.excelDataMerge[l][1] = this.excelData[i][1];
                        this.excelDataMerge[l][2] = this.excelData[i][2];
                        this.excelDataMerge[l][3] = this.excelData[i][3];                       
                        this.excelDataMerge[l][4] = this.excelData2[j][0];
                        this.excelDataMerge[l][5] = this.excelData2[j][1];
                        this.excelDataMerge[l][6] = this.excelData2[j][2];
                        this.excelDataMerge[l][7] = this.excelData2[j][3];
                        this.excelDataMerge[l][8] = this.excelData2[j][4];
                        this.excelDataMerge[l][9] = this.excelData2[j][5];
                        this.excelDataMerge[l][10] = this.excelData2[j][6];
                        this.excelDataMerge[l][11] = this.excelData2[j][8];
                        this.excelDataMerge[l][12] = this.excelData2[j][9];
                        this.excelDataMerge[l][13] = this.excelData2[j][10];
                        this.excelDataMerge[l][14] = this.excelData2[j][11];
                        this.excelDataMerge[l][15] = this.excelData2[j][12];
                        this.excelDataMerge[l][16] = this.excelData2[j][13];
                        this.excelDataMerge[l][17] = this.excelData2[j][14];
                        this.excelDataMerge[l][18] = this.excelData2[j][15];
                        this.excelDataMerge[l][19] = this.excelData2[j][16];
                        this.excelDataMerge[l][20] = this.excelData2[j][17];
                        this.excelDataMerge[l][21] = this.excelData2[j][18];
                        this.excelDataMerge[l][22] = this.excelData2[j][19];
                        this.excelDataMerge[l][23] = this.excelData2[j][20];
                        this.excelDataMerge[l][24] = this.excelData2[j][21];
                      
                         
                
                        this.bRes = true;    
                        //  j = this.arrayData2.length;
                        break;   
                        
                   } // if

                } // for

                // console.log ('this.bRes: ', this.bRes )
                
                if   (this.bRes === false ) {       

                        this.excelDataMerge[l][0] = this.excelData[i][0];
                        this.excelDataMerge[l][1] = this.excelData[i][1];
                        this.excelDataMerge[l][2] = this.excelData[i][2];                     
                        this.excelDataMerge[l][3] = this.excelData[i][3];
                        this.excelDataMerge[l][4] = null; 
                        this.excelDataMerge[l][5] = null; 
                        this.excelDataMerge[l][6] = null; 
                        this.excelDataMerge[l][7] = null; 
                        this.excelDataMerge[l][8] = null; 
                        this.excelDataMerge[l][9] = null; 
                        this.excelDataMerge[l][10] = null; 
                        this.excelDataMerge[l][11] = null; 
                        this.excelDataMerge[l][12] = null; 
                        this.excelDataMerge[l][13] = null; 
                        this.excelDataMerge[l][14] = null; 
                        this.excelDataMerge[l][15] = null; 
                        this.excelDataMerge[l][16] = null; 
                        this.excelDataMerge[l][17] = null; 
                        this.excelDataMerge[l][18] = null; 
                        this.excelDataMerge[l][19] = null; 
                        this.excelDataMerge[l][20] = null; 
                        this.excelDataMerge[l][21] = null; 
                        this.excelDataMerge[l][22] = null; 
                        this.excelDataMerge[l][23] = null;   
                        this.excelDataMerge[l][24] = null;  
                        this.excelDataMerge[l][25] = null;  
                    

                }    // if
        
                l++;

      } // for


       alert ("fusion terminée");

   }  // onMerge


  
 onExcel():void {

  console.log("getRecherche " );       

      // Création du workbook Excel

      const workbook = new Excel.Workbook();

      //  const worksheet = workbook.addWorksheet(sheetName);

          const usagers  = workbook.addWorksheet('Usagers');
          const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
          const EXCEL_EXTENSION = '.xlsx';

      let excelFileName: string = "capEmploiListeUsagers2024";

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
      usagers.getColumn("K").width = 60;
      usagers.getColumn("L").width = 60;
      usagers.getColumn("M").width = 60;
      usagers.getColumn("N").width = 60;     
      usagers.getColumn("O").width = 60;
      usagers.getColumn("P").width = 60;  
      usagers.getColumn("Q").width = 60;
      usagers.getColumn("R").width = 60;   
      usagers.getColumn("S").width = 60;
      usagers.getColumn("T").width = 60;     
      usagers.getColumn("U").width = 60;
      usagers.getColumn("V").width = 60;  
      usagers.getColumn("W").width = 60;
      usagers.getColumn("X").width = 60;   
      usagers.getColumn("Y").width = 60;         
      

      usagers.getCell('A1').value = "Identifiant DGA SI";
      usagers.getCell('B1').value = "Nom";  
      usagers.getCell('C1').value = "Prénom";
      usagers.getCell('D1').value = "Site de travail";    
      usagers.getCell('E1').value = "N° de Noeud";
      usagers.getCell('F1').value = "No Entité";
      usagers.getCell('G1').value = "Région";  
      usagers.getCell('H1').value = "Code du site";
      usagers.getCell('I1').value = "Nom du site";      
      usagers.getCell('J1').value = "No SDA";
      usagers.getCell('K1').value = "No annuaire";    
      usagers.getCell('L1').value = "Nom d'annuaire";
      usagers.getCell('M1').value = "Prénom annuaire";  
      usagers.getCell('N1').value = "Type de poste";
      usagers.getCell('O1').value = "No poste associé";  
      usagers.getCell('P1').value = "Catégorie accès rés.public";
      usagers.getCell('Q1').value = "No Catégories d'expl.tél.";
      usagers.getCell('R1').value = "No ann.Groupe de postes";    
      usagers.getCell('S1').value = "Groupe d'interception";
      usagers.getCell('T1').value = "Messagerie Vocale";  
      usagers.getCell('U1').value = "Appelable par le nom";
      usagers.getCell('V1').value = "Nom centre de frais";  
      usagers.getCell('W1').value = "Tandem\No annuaire du tandem";
      usagers.getCell('X1').value = "Renvoi vers le N° (pour les postes ficitfis)";    
      usagers.getCell('Y1').value = "Secret d'identité permanent ?";

   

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
      usagers.getCell('L1').font = {bold:true};
      usagers.getCell('M1').font = {bold:true};
      usagers.getCell('N1').font = {bold:true};
      usagers.getCell('O1').font = {bold:true};
      usagers.getCell('P1').font = {bold:true};   
      usagers.getCell('Q1').font = {bold:true};
      usagers.getCell('R1').font = {bold:true};
      usagers.getCell('S1').font = {bold:true};
      usagers.getCell('T1').font = {bold:true}; 
      usagers.getCell('U1').font = {bold:true};
      usagers.getCell('V1').font = {bold:true};  
      usagers.getCell('W1').font = {bold:true};
      usagers.getCell('X1').font = {bold:true};
      usagers.getCell('Y1').font = {bold:true};
     
           
    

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
      usagers.getCell('L1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
      usagers.getCell('M1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
      usagers.getCell('N1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
      usagers.getCell('O1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
      usagers.getCell('P1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
      usagers.getCell('Q1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
      usagers.getCell('R1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}}; 
      usagers.getCell('S1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
      usagers.getCell('T1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
      usagers.getCell('U1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
      usagers.getCell('V1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
      usagers.getCell('W1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
      usagers.getCell('X1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
      usagers.getCell('Y1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
     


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
      usagers.getCell(1,11).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
      usagers.getCell(1,12).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};  
      usagers.getCell(1,13).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
      usagers.getCell(1,14).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};       
      usagers.getCell(1,15).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
      usagers.getCell(1,16).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
      usagers.getCell(1,17).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
      usagers.getCell(1,18).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};     
      usagers.getCell(1,19).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
      usagers.getCell(1,20).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};       
      usagers.getCell(1,21).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};              
      usagers.getCell(1,22).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};       
      usagers.getCell(1,23).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
      usagers.getCell(1,24).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
      usagers.getCell(1,25).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};


       let ligne = 2;

     
          for (let l = 1; l < this.excelDataMerge.length; l++) 
          {                             
  
              usagers.getCell(ligne,1).value = this.excelDataMerge[l][0];
              usagers.getCell(ligne,2).value = this.excelDataMerge[l][1];                    
              usagers.getCell(ligne,3).value = this.excelDataMerge[l][2];
              usagers.getCell(ligne,4).value = this.excelDataMerge[l][3];
              usagers.getCell(ligne,5).value = this.excelDataMerge[l][4];
              usagers.getCell(ligne,6).value = this.excelDataMerge[l][5];   
              usagers.getCell(ligne,7).value = this.excelDataMerge[l][6];
              usagers.getCell(ligne,8).value = this.excelDataMerge[l][7];                    
              usagers.getCell(ligne,9).value = this.excelDataMerge[l][8];
              usagers.getCell(ligne,10).value = this.excelDataMerge[l][9];
              usagers.getCell(ligne,11).value = this.excelDataMerge[l][10];
              usagers.getCell(ligne,12).value = this.excelDataMerge[l][11];   
              usagers.getCell(ligne,13).value = this.excelDataMerge[l][12];
              usagers.getCell(ligne,14).value = this.excelDataMerge[l][13];                    
              usagers.getCell(ligne,15).value = this.excelDataMerge[l][14];
              usagers.getCell(ligne,16).value = this.excelDataMerge[l][15];
              usagers.getCell(ligne,17).value = this.excelDataMerge[l][16];
              usagers.getCell(ligne,18).value = this.excelDataMerge[l][17];   
              usagers.getCell(ligne,19).value = this.excelDataMerge[l][18];
              usagers.getCell(ligne,20).value = this.excelDataMerge[l][19];                    
              usagers.getCell(ligne,21).value = this.excelDataMerge[l][20];
              usagers.getCell(ligne,22).value = this.excelDataMerge[l][21];
              usagers.getCell(ligne,23).value = this.excelDataMerge[l][22];
              usagers.getCell(ligne,24).value = this.excelDataMerge[l][23];
              usagers.getCell(ligne,25).value = this.excelDataMerge[l][24];
          
             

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
              usagers.getCell(ligne,12).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
              usagers.getCell(ligne,13).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
              usagers.getCell(ligne,14).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
              usagers.getCell(ligne,15).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
              usagers.getCell(ligne,16).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
              usagers.getCell(ligne,17).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
              usagers.getCell(ligne,18).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
              usagers.getCell(ligne,19).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
              usagers.getCell(ligne,20).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
              usagers.getCell(ligne,21).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
              usagers.getCell(ligne,22).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
              usagers.getCell(ligne,23).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
              usagers.getCell(ligne,24).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
              usagers.getCell(ligne,25).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                          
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
//   selector: 'app-operationexcel6',
//   templateUrl: './operationexcel6.component.html',
//   styleUrls: ['./operationexcel6.component.scss']
// })
// export class Operationexcel6Component implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
