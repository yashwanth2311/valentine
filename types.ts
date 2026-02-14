
export type AppState = 'asking' | 'celebrating' | 'memories';

export interface Memory {
  id: number;
  url: string;
  caption: string;
}

export interface PoemResponse {
  poem: string;
}
