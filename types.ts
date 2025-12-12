export interface ProcessedImage {
  originalUrl: string;
  processedUrl: string | null;
  prompt: string;
}

export enum AppState {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  PROCESSING = 'PROCESSING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export type WatermarkPreset = 'auto' | 'urban' | 'nature' | 'minimalist' | 'cyberpunk' | 'embroidery';
export type Intensity = 'subtle' | 'balanced' | 'bold';
export type Language = 'en' | 'zh';

export interface WatermarkSettings {
  text: string;
  preset: WatermarkPreset;
  intensity: Intensity;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  originalImage: string;
  processedImage: string;
  settings: WatermarkSettings;
}