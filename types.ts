export enum View {
  HOME = 'HOME',
  TRANSCRIPTION = 'TRANSCRIPTION',
  HISTORY = 'HISTORY',
  SETTINGS = 'SETTINGS',
  HELP = 'HELP'
}

export interface SourceInfo {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  url?: string;
}

export interface Transcription {
  id: string;
  source: SourceInfo;
  transcript: string;
  summary?: string | null;
  createdAt: string;
}

export enum ProcessState {
    IDLE,
    TRANSCRIBING,
    DONE,
    ERROR
}