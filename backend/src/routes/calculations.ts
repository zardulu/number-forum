import { Router } from 'express';
import { CalculationService } from '../services/calculationService';
import { authMiddleware } from '../middleware/auth';
import { AuthRequest } from '../types';

const router = Router();
const calculationService = new CalculationService();

router.get('/', async (req, res) => {
  try {
    const calculations = await calculationService.getAllCalculations();
    res.json(calculations);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id/tree', async (req, res) => {
  try {
    const tree = await calculationService.getCalculationTree(req.params.id);
    res.json(tree);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
});

router.post('/', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const { parentId, operation, operand } = req.body;

    if (!operation || operand === undefined) {
      return res
        .status(400)
        .json({ error: 'Operation and operand required' });
    }

    if (typeof operand !== 'number') {
      return res.status(400).json({ error: 'Operand must be a number' });
    }

    const validOperations = ['START', 'ADD', 'SUBTRACT', 'MULTIPLY', 'DIVIDE'];
    if (!validOperations.includes(operation)) {
      return res.status(400).json({ error: 'Invalid operation' });
    }

    const calculation = await calculationService.createCalculation(
      req.userId!,
      { parentId, operation, operand }
    );

    res.status(201).json(calculation);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
