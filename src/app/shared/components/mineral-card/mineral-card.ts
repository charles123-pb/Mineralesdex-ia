import { Component, Input } from '@angular/core';
import { Mineral } from '../../../core/models/mineral.model';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-mineral-card',
  imports: [MatIconModule, MatChipsModule],
  templateUrl: './mineral-card.html',
  styleUrl: './mineral-card.css'
})
export class MineralCard {
  @Input({ required: true }) mineral!: Mineral;
}