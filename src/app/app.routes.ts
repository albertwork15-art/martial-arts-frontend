import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { BracketsComponent } from './pages/brackets/brackets.component';
import { CompetitorsComponent } from './pages/competitors/competitors.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'brackets', component: BracketsComponent },
  { path: 'competitors', component: CompetitorsComponent }
];
