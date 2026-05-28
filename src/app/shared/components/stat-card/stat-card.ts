import { Component, Input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-stat-card',
  imports: [MatIconModule],
  templateUrl: './stat-card.html',
  styleUrl: './stat-card.css'
})
export class StatCard {
  @Input() title = '';
  @Input() value: string | number = '';
  @Input() icon = 'analytics';
  @Input() subtitle = '';
  @Input() accent: 'emerald' | 'amber' | 'cyan' | 'slate' = 'emerald';

  get accentClasses(): string {
    const classes = {
      emerald: 'bg-emerald-50 text-emerald-700 border-emerald-100',
      amber: 'bg-amber-50 text-amber-700 border-amber-100',
      cyan: 'bg-cyan-50 text-cyan-700 border-cyan-100',
      slate: 'bg-slate-50 text-slate-700 border-slate-100'
    };

    return classes[this.accent];
  }
}