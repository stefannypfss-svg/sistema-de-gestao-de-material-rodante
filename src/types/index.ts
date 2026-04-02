export type UserRole = 'admin' | 'operator';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'Ativo' | 'Inativo';
  password?: string;
  modules?: string[]; // List of module IDs the user has access to
}

export type EquipmentStatus = 'Ativo' | 'Inativo';

export interface Equipment {
  id: string;
  name: string;
  prefix: string;
  type: string;
  currentHours: number;
  status: EquipmentStatus;
  createdAt: string;
}

export interface Measurement {
  id: string;
  equipmentId: string;
  undercarriageType: string;
  measureValue: number; // in mm
  hours: number;
  date: string;
  side: 'Esquerdo' | 'Direito';
  measurementMethod: 'Ultrassônico' | 'Paquímetro';
  responsible: string;
  observation?: string;
}

export type ReplacementReason = 'Desgaste' | 'Quebra' | 'Preventiva';

export interface Movement {
  id: string;
  equipmentId: string;
  component: string;
  undercarriageType: string;
  reason: ReplacementReason;
  date: string;
  hours: number;
  cost: number;
  side: 'Esquerdo' | 'Direito';
  responsible: string;
  observation?: string;
}

export interface UndercarriageType {
  id: string;
  name: string;
  expectedLifeHours: number;
  newMeasureValue: number; // in mm
}

export interface SystemParameters {
  wearAlertMargin: number; // in %
  recommendedMeasurementInterval: number; // in hours
}

export interface AppData {
  equipments: Equipment[];
  measurements: Measurement[];
  movements: Movement[];
  undercarriageTypes: UndercarriageType[];
  users: User[];
  systemParameters: SystemParameters;
}
