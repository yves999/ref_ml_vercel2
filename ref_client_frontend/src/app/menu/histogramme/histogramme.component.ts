import { Component, OnInit } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { HistogrammeApiService } from './histogramme-api.service';


@Component({
  selector: 'app-histogramme',
  templateUrl: './histogramme.component.html',
  styleUrls: ['./histogramme.component.scss']
})
export class HistogrammeComponent implements OnInit {

  statutBackendData: any[] =[];

  identifiantEdit:  any;

  barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
  };
  barChartLabels = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai'];
  barChartDatasets = [
    { data: [65, 59, 80, 81, 56], label: 'Ventes 2025' },
  ];

  // constructor(private service: HistogrammeApiService) { }

  constructor() { }

  ngOnInit(): void {


    //       this.identifiantEdit = localStorage.getItem('identifiantEdit');

    // this.service.getStatut(this.identifiantEdit).subscribe((res: any) => {
    //         this.statutBackendData = res.data;
    //  })



  }

}
