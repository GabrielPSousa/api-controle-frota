import { VehicleService } from '../services';
import { vehicles } from '../data/store';

describe('VehicleService', () => {
  let service: VehicleService;

  beforeEach(() => {
    vehicles.length = 0;
    service = new VehicleService();
  });

  describe('create', () => {
    it('should create a vehicle', () => {
      const vehicle = service.create({
        plate: 'ABC1234',
        brand: 'Toyota',
        color: 'Prata',
      });

      expect(vehicle).toHaveProperty('id');
      expect(vehicle.plate).toBe('ABC1234');
      expect(vehicle.brand).toBe('Toyota');
      expect(vehicle.color).toBe('Prata');
    });

    it('should increment id for new vehicles', () => {
      const vehicle1 = service.create({
        plate: 'ABC1234',
        brand: 'Toyota',
        color: 'Prata',
      });

      const vehicle2 = service.create({
        plate: 'DEF5678',
        brand: 'Honda',
        color: 'Preto',
      });

      expect(vehicle2.id).toBe(vehicle1.id + 1);
    });
  });

  describe('findAll', () => {
    it('should return all vehicles', () => {
      service.create({
        plate: 'ABC1234',
        brand: 'Toyota',
        color: 'Prata',
      });

      service.create({
        plate: 'DEF5678',
        brand: 'Honda',
        color: 'Preto',
      });

      const vehicles = service.findAll();
      expect(vehicles).toHaveLength(2);
    });

    it('should filter vehicles by brand', () => {
      service.create({
        plate: 'ABC1234',
        brand: 'Toyota',
        color: 'Prata',
      });

      service.create({
        plate: 'DEF5678',
        brand: 'Honda',
        color: 'Preto',
      });

      const toyotaVehicles = service.findAll('Toyota');
      expect(toyotaVehicles).toHaveLength(1);
      expect(toyotaVehicles[0].brand).toBe('Toyota');
    });

    it('should filter vehicles by color', () => {
      service.create({
        plate: 'ABC1234',
        brand: 'Toyota',
        color: 'Prata',
      });

      service.create({
        plate: 'DEF5678',
        brand: 'Honda',
        color: 'Preto',
      });

      const prataVehicles = service.findAll(undefined, 'Prata');
      expect(prataVehicles).toHaveLength(1);
      expect(prataVehicles[0].color).toBe('Prata');
    });

    it('should filter vehicles by brand and color', () => {
      service.create({
        plate: 'ABC1234',
        brand: 'Toyota',
        color: 'Prata',
      });

      service.create({
        plate: 'DEF5678',
        brand: 'Toyota',
        color: 'Preto',
      });

      const filtered = service.findAll('Toyota', 'Prata');
      expect(filtered).toHaveLength(1);
      expect(filtered[0].plate).toBe('ABC1234');
    });
  });

  describe('findById', () => {
    it('should return vehicle by id', () => {
      const created = service.create({
        plate: 'ABC1234',
        brand: 'Toyota',
        color: 'Prata',
      });

      const found = service.findById(created.id);
      expect(found).toEqual(created);
    });

    it('should return undefined for non-existent id', () => {
      const found = service.findById(999);
      expect(found).toBeUndefined();
    });
  });

  describe('update', () => {
    it('should update vehicle', () => {
      const created = service.create({
        plate: 'ABC1234',
        brand: 'Toyota',
        color: 'Prata',
      });

      const updated = service.update(created.id, { color: 'Preto' });
      expect(updated?.color).toBe('Preto');
    });

    it('should return undefined for non-existent id', () => {
      const updated = service.update(999, { color: 'Preto' });
      expect(updated).toBeUndefined();
    });
  });

  describe('delete', () => {
    it('should delete vehicle', () => {
      const created = service.create({
        plate: 'ABC1234',
        brand: 'Toyota',
        color: 'Prata',
      });

      const deleted = service.delete(created.id);
      expect(deleted).toBe(true);

      const found = service.findById(created.id);
      expect(found).toBeUndefined();
    });

    it('should return false for non-existent id', () => {
      const deleted = service.delete(999);
      expect(deleted).toBe(false);
    });
  });
});
