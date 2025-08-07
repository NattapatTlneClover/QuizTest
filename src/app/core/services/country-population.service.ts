import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DataItem {
  City: number;
  Population: string;
  Country: string;
}

@Injectable({
  providedIn: 'root',
})
export class CountryPopulationService {
  private apiUrl = 'https://www.trcloud.co/test/api.php';
  constructor(private http: HttpClient) {}

  getData(): Observable<DataItem[]> {
    return this.http.get<DataItem[]>(this.apiUrl);
  }
}
