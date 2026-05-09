import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Competitor {
  id?: number;
  name: string;
  belt: string;
  weightClass: string;
  academy: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:8080/api/competitors';

  constructor(private http: HttpClient) { }

  getCompetitors(): Observable<Competitor[]> {
    return this.http.get<Competitor[]>(this.apiUrl);
  }
}
