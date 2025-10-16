import { PrismaClient, Operation } from '@prisma/client';
import { CreateCalculationDTO } from '../types';

const prisma = new PrismaClient();

export class CalculationService {
  private calculateResult(
    operation: Operation,
    leftOperand: number,
    rightOperand: number
  ): number {
    switch (operation) {
      case 'START':
        return rightOperand;
      case 'ADD':
        return leftOperand + rightOperand;
      case 'SUBTRACT':
        return leftOperand - rightOperand;
      case 'MULTIPLY':
        return leftOperand * rightOperand;
      case 'DIVIDE':
        if (rightOperand === 0) {
          throw new Error('Division by zero');
        }
        return leftOperand / rightOperand;
      default:
        throw new Error('Invalid operation');
    }
  }

  async createCalculation(userId: string, data: CreateCalculationDTO) {
    let leftOperand = 0;

    if (data.operation === 'START') {
      if (data.parentId) {
        throw new Error('START operation cannot have a parent');
      }
    } else {
      if (!data.parentId) {
        throw new Error('Non-START operation must have a parent');
      }

      const parent = await prisma.calculation.findUnique({
        where: { id: data.parentId },
      });

      if (!parent) {
        throw new Error('Parent calculation not found');
      }

      leftOperand = parent.result;
    }

    const result = this.calculateResult(
      data.operation as Operation,
      leftOperand,
      data.operand
    );

    const calculation = await prisma.calculation.create({
      data: {
        userId,
        parentId: data.parentId || null,
        operation: data.operation as Operation,
        operand: data.operand,
        result,
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
          },
        },
      },
    });

    return calculation;
  }

  async getAllCalculations() {
    const calculations = await prisma.calculation.findMany({
      include: {
        user: {
          select: {
            id: true,
            username: true,
          },
        },
      },
      orderBy: {
        createdAt: 'asc',
      },
    });

    return calculations;
  }

  async getCalculationTree(id: string) {
    const calculation = await prisma.calculation.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            username: true,
          },
        },
      },
    });

    if (!calculation) {
      throw new Error('Calculation not found');
    }

    const descendants = await this.getDescendants(id);

    return {
      ...calculation,
      children: this.buildTree(descendants, id),
    };
  }

  private async getDescendants(parentId: string) {
    return await prisma.calculation.findMany({
      where: {
        parentId,
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
          },
        },
      },
      orderBy: {
        createdAt: 'asc',
      },
    });
  }

  private buildTree(calculations: any[], parentId: string): any[] {
    const children = calculations.filter((c) => c.parentId === parentId);

    return children.map((child) => ({
      ...child,
      children: this.buildTree(calculations, child.id),
    }));
  }
}
