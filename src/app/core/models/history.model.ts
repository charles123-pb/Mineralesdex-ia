export interface HistoryRecord {
  id: string;
  mineralName: string;
  mineralLabel: string;
  dexCode: string;
  confidence: number;
  date: string;
  modelVersion: string;
  status: 'Analizado';
  imagePreview?: string | ArrayBuffer | null;
}