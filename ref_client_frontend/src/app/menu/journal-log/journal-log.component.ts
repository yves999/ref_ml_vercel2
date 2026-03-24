import { Component, OnInit } from '@angular/core';
import { JournalLogApiService } from './journal-log-api.service';
import * as Excel from 'exceljs'
import  { saveAs } from 'file-saver'


@Component({
  selector: 'app-journal-log',
  templateUrl: './journal-log.component.html',
  styleUrls: ['./journal-log.component.scss']
})
export class JournalLogComponent implements OnInit {


  statutBackendData: any[] =[];

  identifiantEdit:  any;

  rechercheBackendData: any[] =[];  

  rechercheBackendData2: any[] =[];


  constructor(private service: JournalLogApiService) { }

  ngOnInit(): void {


    this.identifiantEdit = localStorage.getItem('identifiantEdit');

    this.service.getStatut(this.identifiantEdit).subscribe((res: any) => {
            this.statutBackendData = res.data;
     })
      
    this.service.getAffichage().subscribe((res: any) => {
      this.rechercheBackendData = res.data;
      // console.log ('res.data: ', res.data);
    })


  }

  onExcel() {

    this.service.getAffichage().subscribe((res: any) => {
            this.rechercheBackendData = res.data;
            // console.log ('res.data: ', res.data);           

            // Création du workbook Excel

            const workbook = new Excel.Workbook();            

            const usagers  = workbook.addWorksheet('Usagers');
            const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
            const EXCEL_EXTENSION = '.xlsx';

            let excelFileName: string = "fichierLogs";

            usagers.getColumn("A").width = 140;   
     
            usagers.getCell('A1').value = "Contenu du journal des Logs "; 
          
            usagers.getCell('A1').font = {bold:true};    

            usagers.getCell('A1').border = {right:{style: 'medium'},left:{style: 'medium'},bottom:{style: 'medium'},top:{style: 'medium'}};
           

             let ligne = 2;

              // console.log ('this.rechercheBackendDataEXCEL2: ', this.rechercheBackendData);     
                    
    
               this.rechercheBackendData.forEach(function (rechercheBackendData) {      
                              
                    //  console.log ('rechercheBackendDataEXCEL3: ', rechercheBackendData);
        
                    usagers.getCell(ligne,1).value = rechercheBackendData.log;
                                       
                                    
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




       
       

   Effacer() {

        this.service.getEffacer().subscribe((res2: any) => {
               this.rechercheBackendData2 = res2.data;
                // console.log ('res2.data: ', res2.data);
        

          this.service.getAffichage().subscribe((res: any) => {
              this.rechercheBackendData = res.data;
            //  console.log ('res.data: ', res.data);
          })
     })

  }

  

}
