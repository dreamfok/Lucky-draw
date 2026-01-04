
export interface Winner {
  id: string;
  name: string;
  time: string;
  order: number;
}

export enum DrawState {
  IDLE = 'IDLE',
  SPINNING = 'SPINNING',
  RESULT = 'RESULT'
}
