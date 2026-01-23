import { Component, OnInit } from '@angular/core';
import { ChartConfiguration } from 'chart.js';


@Component({
  selector: 'app-histogramme',
  templateUrl: './histogramme.component.html',
  styleUrls: ['./histogramme.component.scss']
})
export class HistogrammeComponent implements OnInit {


  barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
  };
  barChartLabels = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai'];
  barChartDatasets = [
    { data: [65, 59, 80, 81, 56], label: 'Ventes 2025' },
  ];

  constructor() { }

  ngOnInit(): void {
  }


  
}
