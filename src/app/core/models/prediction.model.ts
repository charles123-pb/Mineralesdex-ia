import { Mineral } from './mineral.model';

export interface Prediction {
  label: string;
  name: string;
  dexCode: string;
  confidence: number;
}

export interface PredictionResponse {
  prediction: Prediction;
  mineralInfo: Mineral;
  model: {
    architecture: string;
    framework: string;
    version: string;
  };
}