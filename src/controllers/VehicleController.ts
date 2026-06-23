import { Request, Response } from 'express';
import { VehicleService } from '../services';
import { validateVehicle } from '../validations';

export class VehicleController {
  private service: VehicleService;

  constructor() {
    this.service = new VehicleService();
  }

  findAll(req: Request, res: Response): void {
    const { brand, color } = req.query;
    const vehicles = this.service.findAll(
      brand as string | undefined,
      color as string | undefined
    );
    res.json(vehicles);
  }

  findById(req: Request<{ id: string }>, res: Response): void {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
      res.status(400).json({ message: 'Invalid request' });
      return;
    }

    const vehicle = this.service.findById(id);

    if (!vehicle) {
      res.status(404).json({ message: 'Resource not found' });
      return;
    }

    res.json(vehicle);
  }

  create(req: Request, res: Response): void {
    const errors = validateVehicle(req.body);

    if (errors.length > 0) {
      res.status(400).json({ message: 'Invalid request' });
      return;
    }

    const vehicle = this.service.create(req.body);
    res.status(201).json(vehicle);
  }

  update(req: Request<{ id: string }>, res: Response): void {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
      res.status(400).json({ message: 'Invalid request' });
      return;
    }

    const errors = validateVehicle(req.body);

    if (errors.length > 0) {
      res.status(400).json({ message: 'Invalid request' });
      return;
    }

    const vehicle = this.service.update(id, req.body);

    if (!vehicle) {
      res.status(404).json({ message: 'Resource not found' });
      return;
    }

    res.json(vehicle);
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
