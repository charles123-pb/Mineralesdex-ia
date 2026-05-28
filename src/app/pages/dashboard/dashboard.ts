import { Component, OnInit } from '@angular/core';
import { StatCard } from '../../shared/components/stat-card/stat-card';
import { MineralDataService } from '../../core/services/mineral-data';
import { ModelInfoService } from '../../core/services/model-info';
import { HistoryService } from '../../core/services/history';
import { Mineral } from '../../core/models/mineral.model';
import { ModelInfo } from '../../core/models/model-info.model';
import { HistoryRecord } from '../../core/models/history.model';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [
    StatCard,
    MatIconModule,
    RouterLink
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  minerals: Mineral[] = [];
  modelInfo?: ModelInfo;
  recentHistory: HistoryRecord[] = [];

  constructor(
    private mineralDataService: MineralDataService,
    private modelInfoService: ModelInfoService,
    private historyService: HistoryService
  ) {}

  ngOnInit(): void {
    this.mineralDataService.getMinerals().subscribe({
      next: (minerals) => {
        this.minerals = minerals;
      }
    });

    this.modelInfoService.getModelInfo().subscribe({
      next: (info) => {
        this.modelInfo = info;
      }
    });

    this.recentHistory = this.historyService.getHistory().slice(0, 3);
  }
}