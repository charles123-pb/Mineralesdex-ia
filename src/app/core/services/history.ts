import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { HistoryRecord } from '../models/history.model';

@Injectable({
  providedIn: 'root'
})
export class HistoryService {
  private readonly storageKey = 'mineraldex_history';
  private historySubject = new BehaviorSubject<HistoryRecord[]>(this.loadHistory());

  history$ = this.historySubject.asObservable();

  getHistory(): HistoryRecord[] {
    return this.historySubject.value;
  }

  addHistory(record: HistoryRecord): void {
    const currentHistory = this.getHistory();
    const updatedHistory = [record, ...currentHistory];

    localStorage.setItem(this.storageKey, JSON.stringify(updatedHistory));
    this.historySubject.next(updatedHistory);
  }

  clearHistory(): void {
    localStorage.removeItem(this.storageKey);
    this.historySubject.next([]);
  }

  private loadHistory(): HistoryRecord[] {
    const storedHistory = localStorage.getItem(this.storageKey);

    if (!storedHistory) {
      return [];
    }

    try {
      return JSON.parse(storedHistory) as HistoryRecord[];
    } catch {
      localStorage.removeItem(this.storageKey);
      return [];
    }
  }
}