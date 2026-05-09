import { Component } from '@angular/core';
import { NgFor, NgClass } from '@angular/common';

@Component({
  selector: 'app-competitors',
  standalone: true,
  imports: [NgFor, NgClass],
  templateUrl: './competitors.component.html',
  styleUrl: './competitors.component.scss'
})
export class CompetitorsComponent {
  competitors = [
    { name: 'Alex Johnson', academy: 'Gracie Barra', weight: '76kg', belt: 'Blue', status: 'Registered' },
    { name: 'John Doe', academy: 'Alliance', weight: '82kg', belt: 'Purple', status: 'Weighed In' },
    { name: 'Bruce Lee', academy: 'Checkmat', weight: '76kg', belt: 'Brown', status: 'In Bracket' },
    { name: 'Mike Tyson', academy: 'Atos', weight: '100kg+', belt: 'Black', status: 'Registered' },
    { name: 'Sarah Connor', academy: 'GFTeam', weight: '60kg', belt: 'White', status: 'Weighed In' }
  ];

  getBeltColor(belt: string): string {
    switch (belt.toLowerCase()) {
      case 'white': return 'bg-white text-slate-900 border-slate-300';
      case 'blue': return 'bg-blue-600 text-white border-blue-500 shadow-[0_0_8px_rgba(37,99,235,0.5)]';
      case 'purple': return 'bg-purple-600 text-white border-purple-500 shadow-[0_0_8px_rgba(147,51,234,0.5)]';
      case 'brown': return 'bg-yellow-800 text-white border-yellow-700 shadow-[0_0_8px_rgba(133,77,14,0.5)]';
      case 'black': return 'bg-black text-white border-slate-800 shadow-[0_0_8px_rgba(0,0,0,0.8)]';
      default: return 'bg-slate-500 text-white';
    }
  }

  getStatusClass(status: string): string {
    switch(status) {
      case 'Registered': return 'text-slate-400 bg-slate-800 border-slate-600';
      case 'Weighed In': return 'text-blue-400 bg-blue-900/30 border-blue-800';
      case 'In Bracket': return 'text-emerald-400 bg-emerald-900/30 border-emerald-800 shadow-[0_0_5px_rgba(16,185,129,0.3)]';
      default: return 'text-slate-400 bg-slate-800';
    }
  }
}
