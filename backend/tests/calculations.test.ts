import request from 'supertest';
import app from '../src/index';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

let authToken: string;
let userId: string;

beforeAll(async () => {
  await prisma.calculation.deleteMany();
  await prisma.user.deleteMany();

  const response = await request(app).post('/api/auth/register').send({
    username: 'calcuser',
    password: 'password123',
  });

  authToken = response.body.token;
  userId = response.body.user.id;
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe('Calculations API', () => {
  describe('POST /api/calculations', () => {
    it('should create a starting number', async () => {
      const response = await request(app)
        .post('/api/calculations')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          operation: 'START',
          operand: 10,
        });

      expect(response.status).toBe(201);
      expect(response.body.result).toBe(10);
      expect(response.body.operation).toBe('START');
    });

    it('should require authentication', async () => {
      const response = await request(app)
        .post('/api/calculations')
        .send({
          operation: 'START',
          operand: 5,
        });

      expect(response.status).toBe(401);
    });

    it('should add operation to existing calculation', async () => {
      const start = await request(app)
        .post('/api/calculations')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          operation: 'START',
          operand: 20,
        });

      const response = await request(app)
        .post('/api/calculations')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          parentId: start.body.id,
          operation: 'ADD',
          operand: 5,
        });

      expect(response.status).toBe(201);
      expect(response.body.result).toBe(25);
    });

    it('should handle division by zero', async () => {
      const start = await request(app)
        .post('/api/calculations')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          operation: 'START',
          operand: 10,
        });

      const response = await request(app)
        .post('/api/calculations')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          parentId: start.body.id,
          operation: 'DIVIDE',
          operand: 0,
        });

      expect(response.status).toBe(400);
      expect(response.body.error).toContain('Division by zero');
    });
  });

  describe('GET /api/calculations', () => {
    it('should get all calculations', async () => {
      const response = await request(app).get('/api/calculations');

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });
  });
});
