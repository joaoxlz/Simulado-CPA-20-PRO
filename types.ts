
export interface Question {
  pergunta: string;
  opcoes: string[];
  correta: number;
  simulado?: number; // Identificador de qual simulado a questão pertence
}

export enum AppState {
  START = 'START',
  QUIZ = 'QUIZ',
  RESULT = 'RESULT'
}
