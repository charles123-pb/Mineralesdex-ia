import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, of } from 'rxjs';
import { Mineral } from '../models/mineral.model';

@Injectable({
  providedIn: 'root'
})
export class MineralDataService {
  private readonly apiUrl = 'http://127.0.0.1:8000/api';
  private mineralsCache: Mineral[] = [];

  constructor(private http: HttpClient) {}

  getMinerals(): Observable<Mineral[]> {
    return this.http.get<Mineral[]>(`${this.apiUrl}/minerals`).pipe(
      map((minerals) => {
        this.mineralsCache = minerals;
        return minerals;
      })
    );
  }

  getMineralsSnapshot(): Mineral[] {
    return this.mineralsCache;
  }

  getMineralByLabel(label: string): Observable<Mineral | undefined> {
    return this.http.get<Mineral>(`${this.apiUrl}/minerals/${label}`);
  }

  getGroups(): string[] {
    return [...new Set(this.mineralsCache.map(mineral => mineral.group ?? 'No registrado'))];
  }

  getCrystalSystems(): string[] {
    return [...new Set(this.mineralsCache.map(mineral => mineral.crystalSystem ?? 'No registrado'))];
  }
}