import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MineralDataService } from '../../core/services/mineral-data';
import { Mineral } from '../../core/models/mineral.model';
import { MineralCard } from '../../shared/components/mineral-card/mineral-card';
import { EmptyState } from '../../shared/components/empty-state/empty-state';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-minerals',
  imports: [
    FormsModule,
    MineralCard,
    EmptyState,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule
  ],
  templateUrl: './minerals.html',
  styleUrl: './minerals.css'
})
export class Minerals implements OnInit {
  minerals: Mineral[] = [];
  filteredMinerals: Mineral[] = [];

  searchTerm = '';
  selectedGroup = 'all';
  selectedCrystalSystem = 'all';

  groups: string[] = [];
  crystalSystems: string[] = [];

  constructor(private mineralDataService: MineralDataService) {}

  ngOnInit(): void {
    this.mineralDataService.getMinerals().subscribe({
      next: (minerals) => {
        this.minerals = minerals;
        this.filteredMinerals = minerals;
        this.groups = this.mineralDataService.getGroups();
        this.crystalSystems = this.mineralDataService.getCrystalSystems();
      }
    });
  }

  applyFilters(): void {
    const term = this.searchTerm.trim().toLowerCase();

    this.filteredMinerals = this.minerals.filter((mineral) => {
      const matchesSearch =
        mineral.name.toLowerCase().includes(term) ||
        mineral.label.toLowerCase().includes(term) ||
        (mineral.formula ?? '').toLowerCase().includes(term) ||
        (mineral.group ?? '').toLowerCase().includes(term);

      const matchesGroup =
        this.selectedGroup === 'all' || mineral.group === this.selectedGroup;

      const matchesCrystalSystem =
        this.selectedCrystalSystem === 'all' ||
        mineral.crystalSystem === this.selectedCrystalSystem;

      return matchesSearch && matchesGroup && matchesCrystalSystem;
    });
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedGroup = 'all';
    this.selectedCrystalSystem = 'all';
    this.filteredMinerals = this.minerals;
  }
}