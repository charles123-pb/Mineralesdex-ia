export interface ModelInfo {
  framework: string;
  architecture: string;
  inputSize: string;
  totalImages: number;
  trainImages: number;
  validationImages: number;
  version: string;
  status: string;
  classCount: number;

  epochs?: number;
  accuracy?: number;
  valAccuracy?: number;
  loss?: number;
  valLoss?: number;
  labels?: string[];
  modelFile?: string;
}