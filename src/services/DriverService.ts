import { DriverRepository } from '../repositories';
import { Driver } from '../data/types';

export class DriverService {
  private repository: DriverRepository;

  constructor() {
    this.repository = new DriverRepository();
  }

  findAll(name?: string): Driver[] {
    return this.repository.findAll(name);
  }

  findById(id: number): Driver | undefined {
    return this.repository.findById(id);
  }

  create(data: { name: string }): Driver {
    return this.repository.create(data);
  }

  update(id: number, data: { name?: string }): Driver | undefined {
    return this.repository.update(id, data);
  }

  delete(id: number): boolean {
    return this.repository.delete(id);
  }
}
