import { usages } from '../data/store';
import { Usage } from '../data/types';

export class UsageRepository {
  findAll(): Usage[] {
    return [...usages];
  }

  findById(id: number): Usage | undefined {
    return usages.find((u) => u.id === id);
  }

  findActiveByVehicleId(vehicleId: number): Usage | undefined {
    return usages.find((u) => u.vehicleId === vehicleId && u.endDate === null);
  }

  findActiveByDriverId(driverId: number): Usage | undefined {
    return usages.find((u) => u.driverId === driverId && u.endDate === null);
  }

  create(usage: Omit<Usage, 'id'>): Usage {
    const newUsage: Usage = {
      id: usages.length > 0 ? Math.max(...usages.map((u) => u.id)) + 1 : 1,
      ...usage,
    };
    usages.push(newUsage);
    return newUsage;
  }

  update(id: number, data: Partial<Omit<Usage, 'id'>>): Usage | undefined {
    const index = usages.findIndex((u) => u.id === id);
    if (index === -1) return undefined;

    usages[index] = { ...usages[index], ...data };
    return usages[index];
  }
}
