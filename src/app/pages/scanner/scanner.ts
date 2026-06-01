import {
  Component,
  ElementRef,
  OnDestroy,
  ViewChild
} from '@angular/core';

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
export class Scanner implements OnDestroy {
  @ViewChild('video') videoRef!: ElementRef<HTMLVideoElement>;
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  selectedFile: File | null = null;
  imagePreview: string | ArrayBuffer | null = null;

  loading = false;
  result: PredictionResponse | null = null;
  errorMessage = '';

  cameraActive = false;
  private stream: MediaStream | null = null;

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

  async startCamera(): Promise<void> {
    this.errorMessage = '';
    this.result = null;
    this.imagePreview = null;
    this.selectedFile = null;

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      this.errorMessage =
        'Tu navegador no permite usar la cámara. Prueba con Chrome, Edge o Firefox.';
      return;
    }

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'environment',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });

      this.cameraActive = true;

      setTimeout(() => {
        if (!this.videoRef) {
          return;
        }

        const video = this.videoRef.nativeElement;
        video.srcObject = this.stream;
        video.play();
      }, 100);
    } catch (error) {
      console.error(error);
      this.errorMessage =
        'No se pudo encender la cámara. Permite el acceso a la cámara en el navegador.';
    }
  }

  stopCamera(): void {
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = null;
    }

    this.cameraActive = false;
  }

  captureImage(): void {
    if (!this.videoRef || !this.canvasRef) {
      this.errorMessage = 'No se encontró la cámara para capturar la imagen.';
      return;
    }

    const video = this.videoRef.nativeElement;
    const canvas = this.canvasRef.nativeElement;

    if (!video.videoWidth || !video.videoHeight) {
      this.errorMessage = 'La cámara todavía no está lista. Intenta otra vez.';
      return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext('2d');

    if (!context) {
      this.errorMessage = 'No se pudo capturar la imagen.';
      return;
    }

    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    this.imagePreview = canvas.toDataURL('image/jpeg', 0.95);

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          this.errorMessage = 'No se pudo convertir la captura en imagen.';
          return;
        }

        this.selectedFile = new File([blob], 'captura_mineral.jpg', {
          type: 'image/jpeg'
        });

        this.result = null;
        this.errorMessage = '';
        this.stopCamera();
      },
      'image/jpeg',
      0.95
    );
  }

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (!input.files || input.files.length === 0) {
      return;
    }

    const file = input.files[0];

    if (!file.type.startsWith('image/')) {
      this.errorMessage = 'Debes seleccionar una imagen válida.';
      return;
    }

    this.stopCamera();

    this.selectedFile = file;
    this.result = null;
    this.errorMessage = '';

    const reader = new FileReader();

    reader.onload = () => {
      this.imagePreview = reader.result;
    };

    reader.readAsDataURL(file);
  }

  scanMineral(): void {
    if (!this.selectedFile) {
      this.errorMessage = 'Primero selecciona o captura una imagen.';
      return;
    }

    this.loading = true;
    this.result = null;
    this.errorMessage = '';

    this.predictionService.predictMineral(this.selectedFile).subscribe({
      next: (response) => {
        this.loading = false;

        const confidence = response.prediction.confidence;

        if (
          response.prediction.label === 'unknown' ||
          response.prediction.label === 'no_mineral' ||
          response.prediction.name === 'Imagen no reconocida'
        ) {
          this.result = null;
          this.errorMessage =
            response.mineralInfo?.technicalNote ||
            'La imagen no corresponde a un mineral válido.';
          return;
        }

        if (confidence < 75) {
          this.result = null;
          this.errorMessage =
            `La imagen no parece corresponder a un mineral válido. ` +
            `La confianza del modelo fue solo de ${confidence}%. ` +
            `Sube una imagen más clara de un mineral.`;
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
    this.loading = false;
    this.stopCamera();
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

  ngOnDestroy(): void {
    this.stopCamera();
  }
}