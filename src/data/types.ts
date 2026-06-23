export interface Vehicle {
  id: number;
  plate: string;
  brand: string;
  color: string;
}

export interface Driver {
  id: number;
  name: string;
}

export interface Usage {
  id: number;
  vehicleId: number;
  driverId: number;
  startDate: Date;
  endDate: Date | null;
  reason: string;
}

export interface UsageResponse {
  id: number;
  startDate: Date;
  endDate: Date | null;
  reason: string;
  driver: {
    id: number;
    name: string;
  };
  vehicle: {
    id: number;
    plate: string;
    brand: string;
    color: string;
  };
}
