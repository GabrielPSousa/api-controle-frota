import { VehicleRepository } from '../repositories';
import { Vehicle } from '../data/types';

export class VehicleService {
  private repository: VehicleRepository;

  constructor() {
    this.repository = new VehicleRepository();
  }

  findAll(brand?: string, color?: string): Vehicle[] {
    return this.repository.findAll(brand, color);
  }

  findById(id: number): Vehicle | undefined {
    return this.repository.findById(id);
  }

  create(data: { plate: string; brand: string; color: string }): Vehicle {
    return this.repository.create(data);
  }

  update(
    id: number,
    data: { plate?: string; brand?: string; color?: string }
  ): Vehicle | undefined {
    return this.repository.update(id, data);
  }

  delete(id: number): boolean {
    return this.repository.delete(id);
  }
}
