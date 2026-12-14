// شكل بيانات السيارة
export type Car = {
  id: number;
  plate: string;
  brand: string;
  model: string;
  year: number;
  mileage: number;
};

// شكل بيانات طلب الصيانة
export type MaintenanceRequest = {
  id: number;
  carId: number;
  service: string;
  date: string;
  description: string;
  status: string;
};