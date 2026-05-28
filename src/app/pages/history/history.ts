import { Component, OnInit } from '@angular/core';
import { HistoryService } from '../../core/services/history';
import { HistoryRecord } from '../../core/models/history.model';
import { EmptyState } from '../../shared/components/empty-state/empty-state';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-history',
  imports: [
    EmptyState,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './history.html',
  styleUrl: './history.css'
})
export class History implements OnInit {
  history: HistoryRecord[] = [];

  constructor(private historyService: HistoryService) {}

  ngOnInit(): void {
    this.historyService.history$.subscribe({
      next: (records) => {
        this.history = records;
      }
    });
  }

  clearHistory(): void {
    this.historyService.clearHistory();
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleString('es-PE', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}