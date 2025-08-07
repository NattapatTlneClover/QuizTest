import { Component, OnInit } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import {
  DataItem,
  CountryPopulationService,
} from '../../core/services/country-population.service';

Chart.register(...registerables);
@Component({
  selector: 'app-quiz-four',
  standalone: true,
  imports: [],
  templateUrl: './quiz-four.component.html',
  styleUrl: './quiz-four.component.css',
})
export class QuizFourComponent implements OnInit {
  datalist: DataItem[] = [];
  barChart: any;
  pieChart: any;

  constructor(private countryPopulationService: CountryPopulationService) {}

  ngOnInit(): void {
    this.countryPopulationService.getData().subscribe({
      next: (data) => {
        this.datalist = data;
        console.log('Data Response:', data);
        this.createPieChart(this.datalist);
        this.createBarChart(this.datalist);
      },
      error: (error) => {
        console.error('Error:', error);
      },
    });
  }

  createPieChart(data: DataItem[]) {
    const labels = data.map((item) => item.City);
    const populations = data.map((item) => item.Population);

    this.pieChart = new Chart('pieChart', {
      type: 'pie',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Population in country',
            data: populations,
            backgroundColor: [
              'rgba(54, 162, 235, 0.5)',
              'rgba(255, 99, 132, 0.5)',
              'rgba(255, 206, 86, 0.5)',
              'rgba(75, 192, 192, 0.5)',
            ],
            borderColor: [
              'rgba(54, 162, 235,1 )',
              'rgba(255, 99, 132,1 )',
              'rgba(255, 206, 86,1 )',
              'rgba(75, 192, 192,1)',
            ],
            hoverOffset: 4,
          },
        ],
      },
      options: {
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
          },
        },
        responsive: true,
      },
    });
  }
  createBarChart(data: DataItem[]) {
    const labels = data.map((item) => item.City);
    const populations = data.map((item) => item.Population);

    this.barChart = new Chart('barChart', {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Population Each Countries',
            data: populations,
            backgroundColor: [
              'rgba(54, 162, 235, 0.5)',
              'rgba(255, 99, 132, 0.5)',
              'rgba(255, 206, 86, 0.5)',
            ],
            borderColor: [
              'rgba(8, 90, 145, 1)',
              'rgba(185, 9, 48, 1)',
              'rgba(170, 123, 3, 1)',
            ],
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Population',
            },
          },
          x: {
            title: {
              display: true,
              text: 'City',
            },
            ticks: {
              maxRotation: 0,
              // minRotation: 0,
              autoSkip: false,
            },
          },
        },
      },
    });
  }
}
