

import { Component, OnInit } from '@angular/core';
import {Exporthistogramme3ApiService } from './histogramme3-api.service';
import { ChartConfiguration } from 'chart.js';


@Component({
  selector: 'app-histogramme3',
  templateUrl: './histogramme3.component.html',
  styleUrls: ['./histogramme3.component.scss']
})


export class Histogramme3Component implements OnInit {

   
  statutBackendData: any[] =[];

  identifiantEdit:  any;


  barChartLabels: string[] = [];
  barChartDatasets: any[] = [];
  barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    plugins: {
      title: { display: true, text: 'Fréquence des pages consultées du site Ref_client' }
    }
  };


  

  constructor(private service: Exporthistogramme3ApiService) { }

  ngOnInit(): void {     

    
  this.identifiantEdit = localStorage.getItem('identifiantEdit');

  
          this.identifiantEdit = localStorage.getItem('identifiantEdit');

            this.service.getStatut(this.identifiantEdit).subscribe((res: any) => {
                    this.statutBackendData = res.data;
            })                 

             this.service.getPage().subscribe((res: any) => {

                    //  console.log ('res.data : ', res.data );

                     const noms = res.data.map((row: any) => row.page);
                     const totaux = res.data.map((row: any) => row.total);
                     this.barChartLabels = noms;
                     this.barChartDatasets = [
                        { data: totaux, label: 'Nombre de connexions par page' }
                     ];
              });

      }    
  }





















// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-histogramme3',
//   templateUrl: './histogramme3.component.html',
//   styleUrls: ['./histogramme3.component.scss']
// })
// export class Histogramme3Component implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
