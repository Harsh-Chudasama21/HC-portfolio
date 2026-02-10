import { Component, OnInit, ViewChild } from '@angular/core';
import {
  ChartComponent,
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexTitleSubtitle
} from "ng-apexcharts";

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  title: ApexTitleSubtitle;
};
@Component({
  selector: 'app-graph',
  templateUrl: './graph.component.html'
})
  
export class GraphComponent implements OnInit {

  @ViewChild("chart") chart: ChartComponent | any;
  
  public chartOptions: Partial<ChartOptions> | any = {
    series: [
      {
        name: "My-series",
        data: [10, 41, 35, 51, 49, 62]
      }
    ],

    chart:
      {
        height: 350,
        type: "bar"
      },
      title:
      {
        text: "My First Angular Chart"
      },
      xaxis:
      {
        categories: ["Jan", "Feb",  "Mar",  "Apr",  "May",  "Jun"]
      },
  }

  constructor() {
    
  }
  ngOnInit(): void {
      
  }
}
