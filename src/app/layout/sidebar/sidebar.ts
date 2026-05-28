import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { ModelInfo } from '../../core/models/model-info.model';
import { ModelInfoService } from '../../core/services/model-info';

interface MenuItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  imports: [
    RouterLink,
    RouterLinkActive,
    MatIconModule,
    MatDividerModule
  ],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar implements OnInit {
  modelInfo?: ModelInfo;

  menuItems: MenuItem[] = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { label: 'Escáner', icon: 'photo_camera', route: '/scanner' },
    { label: 'MineralDex', icon: 'diamond', route: '/minerals' },
    { label: 'Historial', icon: 'history', route: '/history' },
    { label: 'Modelo IA', icon: 'memory', route: '/model-info' }
  ];

  constructor(private modelInfoService: ModelInfoService) {}

  ngOnInit(): void {
    this.modelInfoService.getModelInfo().subscribe({
      next: (info) => {
        this.modelInfo = info;
      },
      error: () => {
        this.modelInfo = undefined;
      }
    });
  }
}