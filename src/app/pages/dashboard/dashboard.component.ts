import { Component, OnInit } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import { NgFor } from '@angular/common';
import { ApiService, Competitor } from '../../services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [BaseChartDirective, NgFor],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  public stats = [
    { label: 'Total Competitors', value: '...', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
    { label: 'Academies Registered', value: '...', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
    { label: 'Active Matches', value: '4', icon: 'M13 10V3L4 14h7v7l9-11h-7z' }
  ];

  public pieChartOptions: ChartOptions<'pie'> = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: { color: '#f8fafc' } // text-slate-50
      }
    }
  };
  public pieChartLabels = ['White Belt', 'Blue Belt', 'Purple Belt', 'Brown Belt', 'Black Belt'];
  public pieChartDatasets = [{
    data: [50, 40, 25, 15, 12],
    backgroundColor: ['#f8fafc', '#3b82f6', '#9333ea', '#a16207', '#111827'],
    borderColor: '#334155',
    hoverBorderColor: ['#f8fafc', '#60a5fa', '#a855f7', '#ca8a04', '#10b981'],
    borderWidth: 2,
    hoverBorderWidth: 3
  }];
  public pieChartLegend = true;
  public pieChartPlugins = [];

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.apiService.getCompetitors().subscribe({
      next: (data: Competitor[]) => {
        this.stats[0].value = data.length.toString();
        
        // Calculate unique academies
        const academies = new Set(data.map(c => c.academy));
        this.stats[1].value = academies.size.toString();
      },
      error: (err) => {
        console.error('Error fetching competitors', err);
        this.stats[0].value = '0';
        this.stats[1].value = '0';
      }
    });
  }
}
