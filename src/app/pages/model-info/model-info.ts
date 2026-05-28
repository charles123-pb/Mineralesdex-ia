import { Component, OnInit } from '@angular/core';
import { ModelInfoService } from '../../core/services/model-info';
import { ModelInfo as ModelInfoData } from '../../core/models/model-info.model';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-model-info',
  imports: [MatIconModule],
  templateUrl: './model-info.html',
  styleUrl: './model-info.css'
})
export class ModelInfo implements OnInit {
  modelInfo?: ModelInfoData;

  constructor(private modelInfoService: ModelInfoService) {}

  ngOnInit(): void {
    this.modelInfoService.getModelInfo().subscribe({
      next: (info) => {
        this.modelInfo = info;
      }
    });
  }
}