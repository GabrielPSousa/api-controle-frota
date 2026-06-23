export interface ValidationError {
  field: string;
  message: string;
}

export function validateVehicle(data: any): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!data.plate || typeof data.plate !== 'string') {
    errors.push({ field: 'plate', message: 'Plate is required' });
  }

  if (!data.brand || typeof data.brand !== 'string') {
    errors.push({ field: 'brand', message: 'Brand is required' });
  }

  if (!data.color || typeof data.color !== 'string') {
    errors.push({ field: 'color', message: 'Color is required' });
  }

  return errors;
}

export function validateDriver(data: any): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!data.name || typeof data.name !== 'string') {
    errors.push({ field: 'name', message: 'Name is required' });
  }

  return errors;
}

export function validateUsage(data: any): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!data.vehicleId || typeof data.vehicleId !== 'number') {
    errors.push({ field: 'vehicleId', message: 'Vehicle ID is required' });
  }

  if (!data.driverId || typeof data.driverId !== 'number') {
    errors.push({ field: 'driverId', message: 'Driver ID is required' });
  }

  if (!data.reason || typeof data.reason !== 'string') {
    errors.push({ field: 'reason', message: 'Reason is required' });
  }

  if (!data.startDate || isNaN(Date.parse(data.startDate))) {
    errors.push({ field: 'startDate', message: 'Valid start date is required' });
  }

  return errors;
}
