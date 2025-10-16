import { Request } from 'express';

export interface AuthRequest extends Request {
  userId?: string;
}

export interface JWTPayload {
  userId: string;
}

export interface RegisterDTO {
  username: string;
  password: string;
}

export interface LoginDTO {
  username: string;
  password: string;
}

export interface CreateCalculationDTO {
  parentId?: string;
  operation: 'START' | 'ADD' | 'SUBTRACT' | 'MULTIPLY' | 'DIVIDE';
  operand: number;
}
