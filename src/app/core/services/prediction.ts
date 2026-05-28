import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PredictionResponse } from '../models/prediction.model';

@Injectable({
  providedIn: 'root'
})
export class PredictionService {
  private readonly apiUrl = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  predictMineral(file: File): Observable<PredictionResponse> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post<PredictionResponse>(`${this.apiUrl}/predict`, formData);
  }
}