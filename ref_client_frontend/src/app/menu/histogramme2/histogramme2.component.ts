import { Component, OnInit } from '@angular/core';
import {Exporthistogramme2ApiService } from './histogramme2-api.service';
import { ChartConfiguration } from 'chart.js';


@Component({
  selector: 'app-histogramme2',
  templateUrl: './histogramme2.component.html',
  styleUrls: ['./histogramme2.component.scss']
})
export class Histogramme2Component implements OnInit {

  statutBackendData: any[] =[];

  identifiantEdit:  any;

  barChartLabels: string[] = [];
  barChartDatasets: any[] = [];
  barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    plugins: {
      title: { display: true, text: 'Nombre de connexions selon les utilisateurs ' }
    }
  };



  constructor(private service: Exporthistogramme2ApiService) { }

  ngOnInit(): void {    
    
    

                      
            this.identifiantEdit = localStorage.getItem('identifiantEdit');

            console.log ('this.identifiantEdit: ' + this.identifiantEdit);

              this.service.getStatut(this.identifiantEdit).subscribe((res: any) => {
                      this.statutBackendData = res.data;
              })

                 

             this.service.getUtilisateur().subscribe((res: any) => {

                     console.log ('res.data : ', res.data );
                     const noms = res.data.map((row: any) => row.nomUtilisateur);
                     const totaux = res.data.map((row: any) => row.total);

                     this.barChartLabels = noms;
                     this.barChartDatasets = [
                        { data: totaux, label: 'Nombre de connexions par utilisateur' }
                     ];
              });

      }    

  }


