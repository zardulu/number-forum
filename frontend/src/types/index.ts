export interface User {
  id: string;
  username: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export type Operation = 'START' | 'ADD' | 'SUBTRACT' | 'MULTIPLY' | 'DIVIDE';

export interface Calculation {
  id: string;
  userId: string;
  user: User;
  parentId: string | null;
  operation: Operation;
  operand: number;
  result: number;
  createdAt: string;
  children?: Calculation[];
}

export interface CreateCalculationDTO {
  parentId?: string;
  operation: Operation;
  operand: number;
}
