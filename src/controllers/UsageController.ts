import { Request, Response } from 'express';
import { UsageService } from '../services';
import { validateUsage } from '../validations';

export class UsageController {
  private service: UsageService;

  constructor() {
    this.service = new UsageService();
  }

  findAll(req: Request, res: Response): void {
    const usages = this.service.findAll();
    res.json(usages);
  }

  findById(req: Request<{ id: string }>, res: Response): void {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
      res.status(400).json({ message: 'Invalid request' });
      return;
    }

    const usage = this.service.findById(id);

    if (!usage) {
      res.status(404).json({ message: 'Resource not found' });
      return;
    }

    res.json(usage);
  }

  start(req: Request, res: Response): void {
    const errors = validateUsage(req.body);

    if (errors.length > 0) {
      res.status(400).json({ message: 'Invalid request' });
      return;
    }

    try {
      const usage = this.service.start({
        vehicleId: req.body.vehicleId,
        driverId: req.body.driverId,
        reason: req.body.reason,
        startDate: new Date(req.body.startDate),
      });

      res.status(201).json(usage);
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === 'Vehicle not found') {
          res.status(404).json({ message: 'Resource not found' });
          return;
        }

        if (error.message === 'Driver not found') {
          res.status(404).json({ message: 'Resource not found' });
          return;
        }

        if (error.message === 'Vehicle already in use') {
          res.status(409).json({ message: 'Vehicle already in use' });
          return;
        }

        if (error.message === 'Driver already in use') {
          res.status(409).json({ message: 'Driver already in use' });
          return;
        }
      }

      res.status(500).json({ message: 'Internal server error' });
    }
  }

  finish(req: Request<{ id: string }>, res: Response): void {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
      res.status(400).json({ message: 'Invalid request' });
      return;
    }

    try {
      const usage = this.service.finish(id);

      if (!usage) {
        res.status(404).json({ message: 'Resource not found' });
        return;
      }

      res.json(usage);
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === 'Usage already finished') {
          res.status(409).json({ message: 'Usage already finished' });
          return;
        }
      }

      res.status(500).json({ message: 'Internal server error' });
    }
  }
}
