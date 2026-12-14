// شكل بيانات السيارة
export type Car = {
  id: number;
  plate: string;
  brand: string;
  model: string;
  year: number;
  mileage: number;
  owner?: string;
};

// شكل بيانات طلب الصيانة
export type MaintenanceRequest = {
  id: number;
  carId: number;
  service: string;
  date: string;
  description: string;
  status: string;
  owner?: string;
  paid?: boolean;
};
