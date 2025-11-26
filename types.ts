export enum ActionType {
  INCREMENT = 'INCREMENT',
  DECREMENT = 'DECREMENT',
  RESET = 'RESET',
  SET_STEP = 'SET_STEP'
}

export interface HistoryItem {
  id: string;
  action: ActionType;
  previousValue: number;
  newValue: number;
  timestamp: Date;
}

export interface CounterState {
  count: number;
  step: number;
}