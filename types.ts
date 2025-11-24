export interface Slide {
  id: string;
  title: string;
  content: string[]; // Bullet points
  speakerNotes: string;
  imageKeyword: string; // Keyword to fetch a relevant placeholder image
}

export interface PresentationData {
  topic: string;
  slides: Slide[];
}

export enum AppState {
  INPUT = 'INPUT',
  GENERATING = 'GENERATING',
  EDITOR = 'EDITOR',
  ERROR = 'ERROR'
}
