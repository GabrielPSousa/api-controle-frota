import { DriverService } from '../services';
import { drivers } from '../data/store';

describe('DriverService', () => {
  let service: DriverService;

  beforeEach(() => {
    drivers.length = 0;
    service = new DriverService();
  });

  describe('create', () => {
    it('should create a driver', () => {
      const driver = service.create({ name: 'João Silva' });

      expect(driver).toHaveProperty('id');
      expect(driver.name).toBe('João Silva');
    });

    it('should increment id for new drivers', () => {
      const driver1 = service.create({ name: 'João Silva' });
      const driver2 = service.create({ name: 'Maria Santos' });

      expect(driver2.id).toBe(driver1.id + 1);
    });
  });

  describe('findAll', () => {
    it('should return all drivers', () => {
      service.create({ name: 'João Silva' });
      service.create({ name: 'Maria Santos' });

      const drivers = service.findAll();
      expect(drivers).toHaveLength(2);
    });

    it('should filter drivers by name', () => {
      service.create({ name: 'João Silva' });
      service.create({ name: 'Maria Santos' });

      const joaoDrivers = service.findAll('João');
      expect(joaoDrivers).toHaveLength(1);
      expect(joaoDrivers[0].name).toBe('João Silva');
    });

    it('should filter drivers case-insensitive', () => {
      service.create({ name: 'João Silva' });
      service.create({ name: 'Maria Santos' });

      const joaoDrivers = service.findAll('joão');
      expect(joaoDrivers).toHaveLength(1);
    });
  });

  describe('findById', () => {
    it('should return driver by id', () => {
      const created = service.create({ name: 'João Silva' });

      const found = service.findById(created.id);
      expect(found).toEqual(created);
    });

    it('should return undefined for non-existent id', () => {
      const found = service.findById(999);
      expect(found).toBeUndefined();
    });
  });

  describe('update', () => {
    it('should update driver', () => {
      const created = service.create({ name: 'João Silva' });

      const updated = service.update(created.id, { name: 'João Santos' });
      expect(updated?.name).toBe('João Santos');
    });

    it('should return undefined for non-existent id', () => {
      const updated = service.update(999, { name: 'João Santos' });
      expect(updated).toBeUndefined();
    });
  });

  describe('delete', () => {
    it('should delete driver', () => {
      const created = service.create({ name: 'João Silva' });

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
