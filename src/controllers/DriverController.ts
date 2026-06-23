import { Request, Response } from 'express';
import { DriverService } from '../services';
import { validateDriver } from '../validations';

export class DriverController {
  private service: DriverService;

  constructor() {
    this.service = new DriverService();
  }

  findAll(req: Request, res: Response): void {
    const { name } = req.query;
    const drivers = this.service.findAll(name as string | undefined);
    res.json(drivers);
  }

  findById(req: Request<{ id: string }>, res: Response): void {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
      res.status(400).json({ message: 'Invalid request' });
      return;
    }

    const driver = this.service.findById(id);

    if (!driver) {
      res.status(404).json({ message: 'Resource not found' });
      return;
    }

    res.json(driver);
  }

  create(req: Request, res: Response): void {
    const errors = validateDriver(req.body);

    if (errors.length > 0) {
      res.status(400).json({ message: 'Invalid request' });
      return;
    }

    const driver = this.service.create(req.body);
    res.status(201).json(driver);
  }

  update(req: Request<{ id: string }>, res: Response): void {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
      res.status(400).json({ message: 'Invalid request' });
      return;
    }

    const errors = validateDriver(req.body);

    if (errors.length > 0) {
      res.status(400).json({ message: 'Invalid request' });
      return;
    }

    const driver = this.service.update(id, req.body);

    if (!driver) {
      res.status(404).json({ message: 'Resource not found' });
      return;
    }

    res.json(driver);
  }

  delete(req: Request<{ id: string }>, res: Response): void {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
      res.status(400).json({ message: 'Invalid request' });
      return;
    }

    const deleted = this.service.delete(id);

    if (!deleted) {
      res.status(404).json({ message: 'Resource not found' });
      return;
    }

    res.status(204).send();
  }
}
