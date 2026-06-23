import { vehicles } from '../data/store';
import { Vehicle } from '../data/types';

export class VehicleRepository {
  findAll(brand?: string, color?: string): Vehicle[] {
    let result = [...vehicles];

    if (brand) {
      result = result.filter(
        (v) => v.brand.toLowerCase() === brand.toLowerCase()
      );
    }

    if (color) {
      result = result.filter(
        (v) => v.color.toLowerCase() === color.toLowerCase()
      );
    }

    return result;
  }

  findById(id: number): Vehicle | undefined {
    return vehicles.find((v) => v.id === id);
  }

  create(vehicle: Omit<Vehicle, 'id'>): Vehicle {
    const newVehicle: Vehicle = {
      id: vehicles.length > 0 ? Math.max(...vehicles.map((v) => v.id)) + 1 : 1,
      ...vehicle,
    };
    vehicles.push(newVehicle);
    return newVehicle;
  }

  update(id: number, data: Partial<Omit<Vehicle, 'id'>>): Vehicle | undefined {
    const index = vehicles.findIndex((v) => v.id === id);
    if (index === -1) return undefined;

    vehicles[index] = { ...vehicles[index], ...data };
    return vehicles[index];
  }

  delete(id: number): boolean {
    const index = vehicles.findIndex((v) => v.id === id);
    if (index === -1) return false;

    vehicles.splice(index, 1);
    return true;
  }
}
