export interface GeneratedDesign {
  id: string;
  originalImage: string; // Base64
  generatedImage: string; // Base64
  prompt: string;
  timestamp: number;
}

export enum AppState {
  LANDING = 'LANDING',
  UPLOAD = 'UPLOAD',
  EDITOR = 'EDITOR',
  GALLERY = 'GALLERY'
}

export interface DesignRequest {
  imageBase64: string;
  mimeType: string;
  prompt: string;
}

export enum InteriorStyle {
  MODERN = "Moderno",
  SCANDINAVIAN = "Escandinavo",
  INDUSTRIAL = "Industrial",
  BOHEMIAN = "Bohemio",
  CLASSIC = "Clásico",
  MINIMALIST = "Minimalista",
  RUSTIC = "Rústico",
  JAPANDI = "Japandi"
}