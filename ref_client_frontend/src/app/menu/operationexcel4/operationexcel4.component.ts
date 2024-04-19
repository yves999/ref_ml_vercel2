
import { Component, OnInit } from '@angular/core';

import * as XLSX from 'xlsx';
import * as fs from 'fs';
import { exit } from 'process';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'



interface Item {
   groupementFiltre: string;
   region: string;
   agence: string;
   nomenclature: string;
   idAgence: string;
   nDeSerie: string;
   modelePlayer: string;
   modeleEcran: string;
   nDeSerie2: string;
   codeSitePhysique: number;
}

interface Item2 {
   codeSitePhysique: number;
   codeUnite: string;
}



interface Item3  {
   groupementFiltre: string;
   region: string;
   agence: string;
   nomenclature: string;
   idAgence: string;
   nDeSerie: string;
   modelePlayer: string;
   modeleEcran: string;
   nDeSerie2: string;
   codeSitePhysique: number;

}



@Component({
  selector: 'app-operationexcel4',
  templateUrl: './operationexcel4.component.html',
  styleUrls: ['./operationexcel4.component.scss']
})


export class Operationexcel4Component implements OnInit {

  arrayData: any[] = [];

  arrayData2: any[] = [];

  arData: Item[] = [];

  arData2: Item2[] = [];

  arMerge: Item3[] = [];

  arrayMerge: any[] = [];

  excelData: any[][] = [];

  excelData2: any[] [] = [];



 constructor() { }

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

       console.log('this.excelData: ' , this.excelData);  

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

      // Affichage des données dans la console    


       console.log('this.excelData2: ' , this.excelData2); 

    };

    reader.readAsArrayBuffer(file);
  }


 

  onExcel():void {

     let  aData: Item[] = [];   
        

        for (let i = 1; i < this.excelData.length; i++) 
        {                            
                    
                // Création d'un nouvel enregistrement avec des valeurs spécifiées
                let nouvelEnregistrement = { groupementFiltre: this.excelData[i][0], region: this.excelData[i][1],
                      agence: this.excelData[i][2], nomenclature: this.excelData[i][3],
                      idAgence: this.excelData[i][4], nDeSerie: this.excelData[i][5],
                      modelePlayer: this.excelData[i][6], modeleEcran: this.excelData[i][7],
                      nDeSerie2: this.excelData[i][8], codeSitePhysique: this.excelData[i][9] };

                // Ajout du nouvel enregistrement au tableau
                aData.push(nouvelEnregistrement);
        }       

        console.log('aData: ' , aData); 

        let  aData2: Item2[] = [];     

        // let  aData: { ident:number,  name: string }[] = [];  
    

        for (let i = 1; i < this.excelData2.length; i++) 
        {                            
            
                // Création d'un nouvel enregistrement avec des valeurs spécifiées
                let nouvelEnregistrement = { codeSitePhysique: this.excelData2[i][0], codeUnite: this.excelData2[i][1] };

                // Ajout du nouvel enregistrement au tableau
                aData2.push(nouvelEnregistrement);

                                      
        }       

        console.log('aData2: ' , aData); 

   


          // let i = 0;

          let mergedArray: Item3[] = aData.map(item => {

              // console.log ("this.arData[0].ident : ", this.arData[0].ident );
              // console.log ("this.arData[1].ident : ", this.arData[1].ident );
              // console.log ("this.arData[2].ident : ", this.arData[2].ident );

              let matchingItem2 = aData2.find(item2 => item.idAgence === item2.codeUnite);
              // let matchingItem2 = this.arData2.find(item2 => item2.id !== item.id);

              if (matchingItem2) {
                  return { ...item, ...matchingItem2 }; // Fusionne les deux objets
              } else {
                  return item; // Si l'élément correspondant n'est pas trouvé dans array2, renvoie simplement l'élément de array1
              }

            

           });
        
       
        
        console.log('mergedArray: ', mergedArray);

     
        for (let i = 0; i < mergedArray.length; i++) {


                   let nouvelEnregistrement = { groupementFiltre: this.excelData[i][0], region: this.excelData[i][1],
                      agence: this.excelData[i][2], nomenclature: this.excelData[i][3],
                      idAgence: this.excelData[i][4], nDeSerie: this.excelData[i][5],
                      modelePlayer: this.excelData[i][6], modeleEcran: this.excelData[i][7],
                      nDeSerie2: this.excelData[i][8], codeSitePhysique: this.excelData[i][9] };

              // Ajout du nouvel enregistrement au tableau
              this.arMerge.push(nouvelEnregistrement);
  
        }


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


          for (let i = 0; i < this.arMerge.length; i++) {           
         
                          
                console.log (' this.arMerge: ',  this.arMerge);


                    usagers.getCell(ligne,1).value = this.arMerge[i].groupementFiltre;
                    usagers.getCell(ligne,2).value = this.arMerge[i].region;                    
                    usagers.getCell(ligne,3).value = this.arMerge[i].agence;
                    usagers.getCell(ligne,4).value = this.arMerge[i].nomenclature;
                    usagers.getCell(ligne,5).value = this.arMerge[i].idAgence;
                    usagers.getCell(ligne,6).value = this.arMerge[i].nDeSerie;
                    usagers.getCell(ligne,7).value = this.arMerge[i].modelePlayer;
                    usagers.getCell(ligne,8).value = this.arMerge[i].modeleEcran;
                    usagers.getCell(ligne,9).value = this.arMerge[i].nDeSerie2;
                    usagers.getCell(ligne,10).value = this.arMerge[i].codeSitePhysique;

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
    
            }

            /*Save Excel File*/

           workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
               const blob = new Blob([data], { type: EXCEL_TYPE });
               saveAs(blob, excelFileName + EXCEL_EXTENSION);
           });

          

     }

    }   


  


   






 














// import { Component, OnInit } from '@angular/core';



// interface Item  {
//   id: number;
//   name: string;
//   // Autres champs communs
// }

// let array1: Item[]  = [
//   { id: 1, name: 'Item 1' },
//   { id: 2, name: 'Item 2' },
//   { id: 3, name: 'Item 3' }
// ];

// let array2: Item[] = [
//   { id: 2, name: 'Item 2 Updated' },
//   { id: 4, name: 'Item 4' },
//   { id: 5, name: 'Item 5' }
// ];



// @Component({
//   selector: 'app-operationexcel2',
//   templateUrl: './operationexcel2.component.html',
//   styleUrls: ['./operationexcel2.component.scss']
// })
// export class Operationexcel2Component implements OnInit {

//   constructor() { }

//   ngOnInit(): void {

           

//           let mergedArray: Item[] = array1.map(item1 => {

//             console.log ("item1.id : ", item1.id )

//             let matchingItem2 = array2.find(item2 => item2.id === item1.id);
//             if (matchingItem2) {
//                 return { ...item1, ...matchingItem2 }; // Fusionne les deux objets
//             } else {
//                 return item1; // Si l'élément correspondant n'est pas trouvé dans array2, renvoie simplement l'élément de array1
//             }
//         });
        
//         // Ajouter les éléments restants de array2 qui ne sont pas présents dans array1
//         array2.forEach(item2 => {
//             if (!mergedArray.find(item => item.id === item2.id)) {
//                 mergedArray.push(item2);
//             }
//         });
        
//         console.log(mergedArray);


//   }

// }








// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-operationexcel4',
//   templateUrl: './operationexcel4.component.html',
//   styleUrls: ['./operationexcel4.component.scss']
// })
// export class Operationexcel4Component implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
