import { Component, OnInit } from '@angular/core';

import * as XLSX from 'xlsx';
import * as fs from 'fs';
import { exit } from 'process';
import { operationexcelApiService } from './operationexcel-api.service';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'

// interface Item  {
//   id: number;
//   name: string;
//   // Autres champs communs
// }

interface Item  {
  ident: number; 
  name: string;
  // Autres champs communs
}



@Component({
  selector: 'app-operationexcel',
  templateUrl: './operationexcel.component.html',
  styleUrls: ['./operationexcel.component.scss']
})




export class OperationexcelComponent implements OnInit {

  arrayData: any[] = [];

  arrayData2: any[] = [];

  arData: Item[] = [];

  arData2: Item[] = [];

  arMerge: Item[] = [];

  arrayMerge: any[] = [];


  excelData: any[][] = [];

  excelData2: any[] [] = [];

  mergeArray: any[] [] = [];


  bRes : boolean  | undefined;


  // excelData2: Item[] [] = [];

  // excelData2: Item[] [] = [];

  



     constructor(private service: operationexcelApiService) { }

    ngOnInit(): void {

      console.log(" deleteArray " ); 

      this.service.deleteArray().subscribe((res: any) => {}); 

      console.log(" deleteArray2 " ); 

      this.service.deleteArray2().subscribe((res: any) => {}); 

      console.log(" deleteArrayMerge " ); 

      this.service.deleteArrayMerge().subscribe((res: any) => {}); 

      
    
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

          console.log('this.excelData: ' , this.excelData);

          // this.arData = this.convertir(this.excelData);

          // console.log('this.arData: ' , this.arData); 

          console.log(" createArray " );           
              
                
          for (let i = 1; i < this.excelData.length; i++) 
          {                            
              
                  console.log('i:', i);  

                  this.service.createArray(this.excelData[i][0],this.excelData[i][1]).subscribe
                  ((res: any) => {  })    
          }       

      

          // let  aData: Item[] = [];     


          // // let  aData: { ident:number,  name: string }[] = [];  
       

          // for (let i = 1; i < this.excelData.length; i++) 
          // {                            
              
          //         console.log('i:', i);  

          //         console.log('this.excelData[i][0]:', this.excelData[i][0]);  
          //         console.log('this.excelData[i][1]:', this.excelData[i][1]);                 


          //         // Création d'un nouvel enregistrement avec des valeurs spécifiées
          //         let nouvelEnregistrement = { ident: this.excelData[i][0], name: this.excelData[i][1] };

          //         // Ajout du nouvel enregistrement au tableau
          //          aData.push(nouvelEnregistrement);

          //             // aData[i].ident = this.excelData[i][0];
          //             // aData[i].name = this.excelData[i][1];                      
          // }       

          // console.log('aData: ' , aData); 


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
      console.log(this.excelData2);


      this.arData2 = this.convertir(this.excelData2);

      console.log('this.arData2: ' , this.arData2); 

    

      console.log(" createArray2 " ); 

          for (let i = 1; i < this.excelData2.length; i++) 
          {                            
            
                console.log('i:', i);  

                this.service.createArray2(this.excelData2[i][0],this.excelData2[i][1]).subscribe
                ((res: any) => {  })                  

          }       

    };

    reader.readAsArrayBuffer(file);
  }


  onMerge():void {

           console.log(' onMerge ' );
           
      // getAllArray

         this.service.getAllArray().subscribe((res: any) => {

              
                    this.arrayData = res.data;
                    console.log ('this.arrayData: ', this.arrayData )

                

              for (let i = 0; i < this.arrayData.length ; i++) {

                  //  console.log ('i: ', i )                     

                    this.service.getAllArray2().subscribe((res: any) => {
                        this.arrayData2 = res.data;
                        // console.log ('this.arrayData2: ', this.arrayData2 )

                        this.bRes = false;      


                        for (let j = 0; j < this.arrayData2.length; j++) {

                          // console.log ('i2: ', i )

                           if (this.arrayData[i].ident === this.arrayData2[j].ident ) {

                                // console.log ('i3: ', i )
                           

                                this.service.createArrayMerge(this.arrayData[i].ident,this.arrayData2[j].name).subscribe
                                 ((res: any) => { })  
                                 this.bRes = true;    
                                //  j = this.arrayData2.length;
                                 break;   

                                
                           }  

                        }    

                        // console.log ('this.bRes: ', this.bRes )
                        
                        if   (this.bRes === false ) {

                          // console.log ('i4: ', i )

                          this.service.createArrayMerge(this.arrayData[i].ident,this.arrayData[i].name).subscribe
                          ((res: any) => { })  
    
                        }

                    })              


              }

          })


   this.service.getAllArray2().subscribe((res: any) => {

              
            this.arrayData2 = res.data;
            console.log ('this.arrayData2: ', this.arrayData2 )

        

      for (let i = 0; i < this.arrayData2.length ; i++) {

            this.service.getAllArray().subscribe((res: any) => {
                this.arrayData = res.data;
                // console.log ('this.arrayData: ', this.arrayData )

                this.bRes = false; 

                for (let j = 0; j < this.arrayData.length; j++) {

               

                   if (this.arrayData2[i].ident === this.arrayData[j].ident ) {

                       
                   

                    //    this.service.createArrayMerge(this.arrayData2[i].ident,this.arrayData2[i].name).subscribe
                    //     ((res: any) => { })  
                         this.bRes = true;    
                        //  j = this.arrayData2.length;
                         break;   

                        
                   }  

                }    

                // console.log ('this.bRes: ', this.bRes )
                
                if   (this.bRes === false ) {

                  // console.log ('i4: ', i )

                  this.service.createArrayMerge(this.arrayData2[i].ident,this.arrayData2[i].name).subscribe
                  ((res: any) => { })  

                }

            })

      }

        

   })

   alert ("fusion terminée")

  }

  onAnnuler():void {

        let  aData: Item[] = [];     


        // let  aData: { ident:number,  name: string }[] = [];  
    

        for (let i = 1; i < this.excelData.length; i++) 
        {                            
            
                console.log('i:', i);  

                console.log('this.excelData[i][0]:', this.excelData[i][0]);  
                console.log('this.excelData[i][1]:', this.excelData[i][1]);                 


                // Création d'un nouvel enregistrement avec des valeurs spécifiées
                let nouvelEnregistrement = { ident: this.excelData[i][0], name: this.excelData[i][1] };

                // Ajout du nouvel enregistrement au tableau
                aData.push(nouvelEnregistrement);

                    // aData[i].ident = this.excelData[i][0];
                    // aData[i].name = this.excelData[i][1];                      
        }       

        console.log('aData: ' , aData); 



        let  aData2: Item[] = [];     


        // let  aData: { ident:number,  name: string }[] = [];  
    

        for (let i = 1; i < this.excelData2.length; i++) 
        {                            
                    
                // Création d'un nouvel enregistrement avec des valeurs spécifiées
                let nouvelEnregistrement = { ident: this.excelData2[i][0], name: this.excelData2[i][1] };

                // Ajout du nouvel enregistrement au tableau
                aData2.push(nouvelEnregistrement);

                                   
        }       

        console.log('aData2: ' , aData2); 




          // let i = 0;

          let mergedArray: Item[] = aData.map(item => {

              // console.log ("this.arData[0].ident : ", this.arData[0].ident );
              // console.log ("this.arData[1].ident : ", this.arData[1].ident );
              // console.log ("this.arData[2].ident : ", this.arData[2].ident );

              let matchingItem2 = aData2.find(item2 => item2.ident === item.ident);
              // let matchingItem2 = this.arData2.find(item2 => item2.id !== item.id);

              if (matchingItem2) {
                  return { ...item, ...matchingItem2 }; // Fusionne les deux objets
              } else {
                  return item; // Si l'élément correspondant n'est pas trouvé dans array2, renvoie simplement l'élément de array1
              }

            

           });
        
        // Ajouter les éléments restants de array2 qui ne sont pas présents dans array1
          aData2.forEach(item2 => {
            if (!mergedArray.find(item => item.ident === item2.ident)) {
                mergedArray.push(item2);
            }
        });
        
        console.log('mergedArray: ', mergedArray);

        // console.log('mergedArray: ', this.mergedArray);

        // arMerge

        for (let i = 0; i < mergedArray.length; i++) {

              // console.log('ident', mergedArray[i].ident);
              // console.log('name', mergedArray[i].name);


              let nouvelEnregistrement = { ident:  mergedArray[i].ident, name: mergedArray[i].name };

              // Ajout du nouvel enregistrement au tableau
              this.arMerge.push(nouvelEnregistrement);
  
        }


        const workbook = new Excel.Workbook();

        //  const worksheet = workbook.addWorksheet(sheetName);

            const usagers  = workbook.addWorksheet('Usagers');
            const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
            const EXCEL_EXTENSION = '.xlsx';

        let excelFileName: string = "arrayMerge";

        usagers.getColumn("A").width = 30;
        usagers.getColumn("B").width = 100;          

        usagers.getCell('A1').value = "ident";
        usagers.getCell('B1').value = "name ";         
      
        usagers.getCell('A1').font = {bold:true};
        usagers.getCell('B1').font = {bold:true};
      

        usagers.getCell('A1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        usagers.getCell('B1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
      
        usagers.getCell(1,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
        usagers.getCell(1,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
               

         let ligne = 2;


          for (let i = 0; i < this.arMerge.length; i++) {           
         
                          
                 console.log (' this.arMerge: ',  this.arMerge);
    
                usagers.getCell(ligne,1).value = this.arMerge[i].ident;
                usagers.getCell(ligne,2).value = this.arMerge[i].name;

                usagers.getCell(ligne,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                usagers.getCell(ligne,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
               
                ligne ++;
    
            }

            /*Save Excel File*/

           workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
               const blob = new Blob([data], { type: EXCEL_TYPE });
               saveAs(blob, excelFileName + EXCEL_EXTENSION);
           });

          

   }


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

            let excelFileName: string = "arrayMerge";

            usagers.getColumn("A").width = 30;
            usagers.getColumn("B").width = 100;          

            usagers.getCell('A1').value = "ident";
            usagers.getCell('B1').value = "name ";         
          
            usagers.getCell('A1').font = {bold:true};
            usagers.getCell('B1').font = {bold:true};
          

            usagers.getCell('A1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell('B1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
          
            usagers.getCell(1,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
            usagers.getCell(1,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                   

             let ligne = 2;

           
               this.arrayMerge.forEach(function (arrayMerge) {      
                              
                     console.log ('arrayMerge2: ', arrayMerge);
        
                    usagers.getCell(ligne,1).value = arrayMerge.ident;
                    usagers.getCell(ligne,2).value = arrayMerge.name;

                    usagers.getCell(ligne,1).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                    usagers.getCell(ligne,2).border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
                   
                    ligne ++;
        
                });

                /*Save Excel File*/

               workbook.xlsx.writeBuffer().then((data: ArrayBuffer) => {
                   const blob = new Blob([data], { type: EXCEL_TYPE });
                   saveAs(blob, excelFileName + EXCEL_EXTENSION);
               });

          });         
    }


    convertir(tableau: any []) : any [] {

         console.log('convertir');
       
         let result: any = [];
         let titres: any [];

         tableau.forEach((elem: any, idx: number) => {
               if (idx === 0){
                   titres = elem;
                   console.log(titres);
               } else {
                  let ligne: any = [];
                  titres.forEach((titre,i) => {
                    ligne.push({[titre]:elem[i]})
                  })
                  result.push(ligne);
               }                 
         })
         return result;
     }

    
  //   convertir(tableau: any []) : any [] {

  //     console.log('convertir');
    
  //     let result: any = [];
  //     let titres: any [];

  //     tableau.forEach(( id: number, name: any) => {
  //           if (id === 0){
  //               titres = name;
  //               console.log(titres);
  //           } else {
  //              let ligne: any = [];
  //              titres.forEach((titre,i) => {
  //                ligne.push({[titre]:name[i]})
  //              })
  //              result.push(ligne);
  //           }                 
  //     })
  //     return result;
  // }







     
   

  } 

 // export



 
      // let mergeArray: Item[] = this.excelData.map(item => {
      //   let matchingItem2 = this.excelData2.find(item2 => item2.id === item.id);
      //   if (matchingItem2) {
      //       return { ...item, ...matchingItem2 }; // Fusionne les deux objets
      //   } else {
      //       return item; // Si l'élément correspondant n'est pas trouvé dans excelData2, renvoie simplement l'élément de excelData
      //   }
      // });





           // getAllArray2

              //   this.service.getAllArray2().subscribe((res: any) => {
              //       this.arrayData2 = res.data;
              //        console.log ('this.arrayData2: ', this.arrayData2 )
              //   })


              // console.log ('this.arrayData_2: ', this.arrayData )
   
              // console.log ('this.arrayData2_2: ', this.arrayData2 )
                

            // console.log('this.excelData: ' , this.excelData);

            // for (let i = 0; i <4; i++) {

            //   for (let j = 0; j <2; j++) {        
                
            //        console.log(i,this.excelData[i][j]);
            //    }

            // };

            // console.log('this.excelData2: ' , this.excelData2);


            // for (let i = 0; i <4; i++) {

            //   for (let j = 0; j <2; j++) {        
                
            //        console.log(i,this.excelData2[i][j]);
                  
            //    }

            // };


            


            //  for (let i = 0; i <4; i++) {
                

            //         for (let j = 0; j <2; j++) {    
                    
            //               if  (this.excelData[i][j] === this.excelData2[i][j]) {

            //                     this.mergeArray.push(this.excelData2[i][j]);

            //                     this.bRes = true;
            //                     break;

            //               }

            //               else                   
            //               {

            //                   this.mergeArray.push(this.excelData[i][j]);
            //               }
            //         }   

            //    }




   


    // let mergedArray: Item[]  = this.excelData.map(item => {
    //   let matchingItem2 = this.excelData2.find(item2 => item2[].id === item[].id);
    //   if (matchingItem2) {
    //       return { ...item, ...matchingItem2 }; // Fusionne les deux objets
    //   } else {
    //       return item; // Si l'élément correspondant n'est pas trouvé dans excelData2, renvoie simplement l'élément de excelData
    //   }
    // });



 




      // console.log(" deleteArray " ); 

      // this.service.deleteArray().subscribe((res: any) => {}); 


      
      // for (let i = 0; i <4; i++) {

      //   for (let j = 0; j <2; j++) {        
           
      //        console.log(i,this.excelData[i][j]);
      //    }

      // };









// export class operationexcelComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {

    
//   }

// }


