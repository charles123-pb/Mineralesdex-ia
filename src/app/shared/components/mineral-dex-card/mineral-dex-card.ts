import { Component, Input } from '@angular/core';
import { Mineral } from '../../../core/models/mineral.model';
import { Prediction } from '../../../core/models/prediction.model';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'app-mineral-dex-card',
  imports: [
    MatIconModule,
    MatTabsModule,
    MatProgressBarModule
  ],
  templateUrl: './mineral-dex-card.html',
  styleUrl: './mineral-dex-card.css'
})
export class MineralDexCard {
  @Input({ required: true }) mineral!: Mineral;
  @Input() prediction?: Prediction;
}