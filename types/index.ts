export type Car = {
  id: number;
  plate: string;
  brand: string;
  model: string;
  year: number;
  mileage: number;
  owner?: string;
};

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

export interface Service {
  id: string;
  icon: string;
  title: string;
  desc: string;
  price: number;
}

export interface Step {
  num: number;
  title: string;
  desc: string;
}

export interface Stat {
  value: string;
  label: string;
  icon?: string;
  highlight?: boolean;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface PortalFeature {
  title: string;
  desc: string;
}
