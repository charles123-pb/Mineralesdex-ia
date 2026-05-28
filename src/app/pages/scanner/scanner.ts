import { Component } from '@angular/core';
import { PredictionService } from '../../core/services/prediction';
import { HistoryService } from '../../core/services/history';
import { PredictionResponse } from '../../core/models/prediction.model';
import { HistoryRecord } from '../../core/models/history.model';
import { MineralDexCard } from '../../shared/components/mineral-dex-card/mineral-dex-card';
import { EmptyState } from '../../shared/components/empty-state/empty-state';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'app-scanner',
  imports: [
    MineralDexCard,
    EmptyState,
    MatIconModule,
    MatButtonModule,
    MatProgressBarModule
  ],
  templateUrl: './scanner.html',
  styleUrl: './scanner.css'
})
export class Scanner {
  selectedFile: File | null = null;
  imagePreview: string | ArrayBuffer | null = null;
  loading = false;
  result: PredictionResponse | null = null;
  errorMessage = '';

  scanSteps = [
    'Imagen recibida',
    'Preprocesamiento aplicado',
    'Modelo MobileNetV2 ejecutado',
    'Comparando clases entrenadas',
    'Predicción generada'
  ];

  constructor(
    private predictionService: PredictionService,
    private historyService: HistoryService
  ) {}

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (!input.files || input.files.length === 0) {
      return;
    }

    this.selectedFile = input.files[0];
    this.result = null;
    this.errorMessage = '';
    const reader = new FileReader();

    reader.onload = () => {
      this.imagePreview = reader.result;
    };

    reader.readAsDataURL(this.selectedFile);
  }

 scanMineral(): void {
  if (!this.selectedFile) {
    return;
  }

  this.loading = true;
  this.result = null;
  this.errorMessage = '';

  this.predictionService.predictMineral(this.selectedFile).subscribe({
    next: (response) => {
      this.loading = false;

      const confidence = response.prediction.confidence;

      if (confidence < 75) {
        this.result = null;
        this.errorMessage =
          `La imagen no parece corresponder a un mineral válido. ` +
          `La confianza del modelo fue solo de ${confidence}%. ` +
          `Sube una imagen más clara de un mineral.`;
        return;
      }

      if (
        response.prediction.label === 'unknown' ||
        response.prediction.name === 'Imagen no reconocida'
      ) {
        this.result = null;
        this.errorMessage =
          'La imagen no fue reconocida como mineral válido por el sistema.';
        return;
      }

      this.result = response;
      this.saveToHistory(response);
    },
    error: (error) => {
      this.loading = false;

      if (error?.error?.detail) {
        this.errorMessage = error.error.detail;
      } else {
        this.errorMessage =
          'No se pudo conectar con el backend. Verifica que FastAPI esté encendido.';
      }
    }
  });
}

  clearImage(): void {
    this.selectedFile = null;
    this.imagePreview = null;
    this.result = null;
    this.errorMessage = '';
}

  private saveToHistory(response: PredictionResponse): void {
    const record: HistoryRecord = {
      id: crypto.randomUUID(),
      mineralName: response.prediction.name,
      mineralLabel: response.prediction.label,
      dexCode: response.prediction.dexCode,
      confidence: response.prediction.confidence,
      date: new Date().toISOString(),
      modelVersion: response.model.version,
      status: 'Analizado',
      imagePreview: this.imagePreview
    };

    this.historyService.addHistory(record);
  }
}