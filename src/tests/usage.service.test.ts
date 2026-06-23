import { UsageService } from '../services';
import { vehicles, drivers, usages } from '../data/store';
import { Vehicle, Driver } from '../data/types';

describe('UsageService', () => {
  let service: UsageService;
  let vehicle1: Vehicle;
  let vehicle2: Vehicle;
  let driver1: Driver;
  let driver2: Driver;

  beforeEach(() => {
    vehicles.length = 0;
    drivers.length = 0;
    usages.length = 0;

    service = new UsageService();

    vehicle1 = {
      id: 1,
      plate: 'ABC1234',
      brand: 'Toyota',
      color: 'Prata',
    };

    vehicle2 = {
      id: 2,
      plate: 'DEF5678',
      brand: 'Honda',
      color: 'Preto',
    };

    driver1 = {
      id: 1,
      name: 'João Silva',
    };

    driver2 = {
      id: 2,
      name: 'Maria Santos',
    };

    vehicles.push(vehicle1, vehicle2);
    drivers.push(driver1, driver2);
  });

  describe('start', () => {
    it('should start a usage', () => {
      const usage = service.start({
        vehicleId: 1,
        driverId: 1,
        reason: 'Visita ao cliente',
        startDate: new Date('2026-06-22T10:00:00Z'),
      });

      expect(usage).toHaveProperty('id');
      expect(usage.vehicleId).toBe(1);
      expect(usage.driverId).toBe(1);
      expect(usage.reason).toBe('Visita ao cliente');
      expect(usage.endDate).toBeNull();
    });

    it('should throw error if vehicle not found', () => {
      expect(() =>
        service.start({
          vehicleId: 999,
          driverId: 1,
          reason: 'Visita ao cliente',
          startDate: new Date('2026-06-22T10:00:00Z'),
        })
      ).toThrow('Vehicle not found');
    });

    it('should throw error if driver not found', () => {
      expect(() =>
        service.start({
          vehicleId: 1,
          driverId: 999,
          reason: 'Visita ao cliente',
          startDate: new Date('2026-06-22T10:00:00Z'),
        })
      ).toThrow('Driver not found');
    });

    it('should throw error if vehicle already in use', () => {
      service.start({
        vehicleId: 1,
        driverId: 1,
        reason: 'Visita ao cliente',
        startDate: new Date('2026-06-22T10:00:00Z'),
      });

      expect(() =>
        service.start({
          vehicleId: 1,
          driverId: 2,
          reason: 'Reunião',
          startDate: new Date('2026-06-22T14:00:00Z'),
        })
      ).toThrow('Vehicle already in use');
    });

    it('should throw error if driver already in use', () => {
      service.start({
        vehicleId: 1,
        driverId: 1,
        reason: 'Visita ao cliente',
        startDate: new Date('2026-06-22T10:00:00Z'),
      });

      expect(() =>
        service.start({
          vehicleId: 2,
          driverId: 1,
          reason: 'Reunião',
          startDate: new Date('2026-06-22T14:00:00Z'),
        })
      ).toThrow('Driver already in use');
    });

    it('should allow new usage after previous is finished', () => {
      service.start({
        vehicleId: 1,
        driverId: 1,
        reason: 'Visita ao cliente',
        startDate: new Date('2026-06-22T10:00:00Z'),
      });

      service.finish(1);

      const newUsage = service.start({
        vehicleId: 1,
        driverId: 2,
        reason: 'Reunião',
        startDate: new Date('2026-06-22T14:00:00Z'),
      });

      expect(newUsage).toHaveProperty('id');
      expect(newUsage.vehicleId).toBe(1);
      expect(newUsage.driverId).toBe(2);
    });
  });

  describe('finish', () => {
    it('should finish a usage', () => {
      service.start({
        vehicleId: 1,
        driverId: 1,
        reason: 'Visita ao cliente',
        startDate: new Date('2026-06-22T10:00:00Z'),
      });

      const finished = service.finish(1);
      expect(finished?.endDate).not.toBeNull();
    });

    it('should return undefined for non-existent id', () => {
      const finished = service.finish(999);
      expect(finished).toBeUndefined();
    });

    it('should throw error if usage already finished', () => {
      service.start({
        vehicleId: 1,
        driverId: 1,
        reason: 'Visita ao cliente',
        startDate: new Date('2026-06-22T10:00:00Z'),
      });

      service.finish(1);

      expect(() => service.finish(1)).toThrow('Usage already finished');
    });
  });

  describe('findAll', () => {
    it('should return all usages with related data', () => {
      service.start({
        vehicleId: 1,
        driverId: 1,
        reason: 'Visita ao cliente',
        startDate: new Date('2026-06-22T10:00:00Z'),
      });

      service.start({
        vehicleId: 2,
        driverId: 2,
        reason: 'Reunião',
        startDate: new Date('2026-06-22T14:00:00Z'),
      });

      const usages = service.findAll();
      expect(usages).toHaveLength(2);
      expect(usages[0].driver.name).toBe('João Silva');
      expect(usages[0].vehicle.brand).toBe('Toyota');
      expect(usages[1].driver.name).toBe('Maria Santos');
      expect(usages[1].vehicle.brand).toBe('Honda');
    });
  });

  describe('findById', () => {
    it('should return usage by id with related data', () => {
      service.start({
        vehicleId: 1,
        driverId: 1,
        reason: 'Visita ao cliente',
        startDate: new Date('2026-06-22T10:00:00Z'),
      });

      const usage = service.findById(1);
      expect(usage).toBeDefined();
      expect(usage?.driver.name).toBe('João Silva');
      expect(usage?.vehicle.brand).toBe('Toyota');
    });

    it('should return undefined for non-existent id', () => {
      const usage = service.findById(999);
      expect(usage).toBeUndefined();
    });
  });
});
