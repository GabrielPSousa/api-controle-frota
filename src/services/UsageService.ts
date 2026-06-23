import { UsageRepository, VehicleRepository, DriverRepository } from '../repositories';
import { Usage, UsageResponse } from '../data/types';

export class UsageService {
  private usageRepository: UsageRepository;
  private vehicleRepository: VehicleRepository;
  private driverRepository: DriverRepository;

  constructor() {
    this.usageRepository = new UsageRepository();
    this.vehicleRepository = new VehicleRepository();
    this.driverRepository = new DriverRepository();
  }

  findAll(): UsageResponse[] {
    const usages = this.usageRepository.findAll();

    return usages.map((usage) => {
      const vehicle = this.vehicleRepository.findById(usage.vehicleId);
      const driver = this.driverRepository.findById(usage.driverId);

      return {
        id: usage.id,
        startDate: usage.startDate,
        endDate: usage.endDate,
        reason: usage.reason,
        driver: {
          id: driver!.id,
          name: driver!.name,
        },
        vehicle: {
          id: vehicle!.id,
          plate: vehicle!.plate,
          brand: vehicle!.brand,
          color: vehicle!.color,
        },
      };
    });
  }

  findById(id: number): UsageResponse | undefined {
    const usage = this.usageRepository.findById(id);
    if (!usage) return undefined;

    const vehicle = this.vehicleRepository.findById(usage.vehicleId);
    const driver = this.driverRepository.findById(usage.driverId);

    return {
      id: usage.id,
      startDate: usage.startDate,
      endDate: usage.endDate,
      reason: usage.reason,
      driver: {
        id: driver!.id,
        name: driver!.name,
      },
      vehicle: {
        id: vehicle!.id,
        plate: vehicle!.plate,
        brand: vehicle!.brand,
        color: vehicle!.color,
      },
    };
  }

  start(data: {
    vehicleId: number;
    driverId: number;
    reason: string;
    startDate: Date;
  }): Usage {
    const vehicle = this.vehicleRepository.findById(data.vehicleId);
    if (!vehicle) {
      throw new Error('Vehicle not found');
    }

    const driver = this.driverRepository.findById(data.driverId);
    if (!driver) {
      throw new Error('Driver not found');
    }

    const activeVehicleUsage =
      this.usageRepository.findActiveByVehicleId(data.vehicleId);
    if (activeVehicleUsage) {
      throw new Error('Vehicle already in use');
    }

    const activeDriverUsage =
      this.usageRepository.findActiveByDriverId(data.driverId);
    if (activeDriverUsage) {
      throw new Error('Driver already in use');
    }

    return this.usageRepository.create({
      vehicleId: data.vehicleId,
      driverId: data.driverId,
      reason: data.reason,
      startDate: data.startDate,
      endDate: null,
    });
  }

  finish(id: number): Usage | undefined {
    const usage = this.usageRepository.findById(id);
    if (!usage) return undefined;

    if (usage.endDate !== null) {
      throw new Error('Usage already finished');
    }

    return this.usageRepository.update(id, { endDate: new Date() });
  }
}
