import { drivers } from '../data/store';
import { Driver } from '../data/types';

export class DriverRepository {
  findAll(name?: string): Driver[] {
    let result = [...drivers];

    if (name) {
      result = result.filter(
        (d) => d.name.toLowerCase().includes(name.toLowerCase())
      );
    }

    return result;
  }

  findById(id: number): Driver | undefined {
    return drivers.find((d) => d.id === id);
  }

  create(driver: Omit<Driver, 'id'>): Driver {
    const newDriver: Driver = {
      id: drivers.length > 0 ? Math.max(...drivers.map((d) => d.id)) + 1 : 1,
      ...driver,
    };
    drivers.push(newDriver);
    return newDriver;
  }

  update(id: number, data: Partial<Omit<Driver, 'id'>>): Driver | undefined {
    const index = drivers.findIndex((d) => d.id === id);
    if (index === -1) return undefined;

    drivers[index] = { ...drivers[index], ...data };
    return drivers[index];
  }

  delete(id: number): boolean {
    const index = drivers.findIndex((d) => d.id === id);
    if (index === -1) return false;

    drivers.splice(index, 1);
    return true;
  }
}
