import { User, Equipment, UndercarriageType, Movement, Measurement } from '../types';

export const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'Eng. Samuel Tersis',
    email: 'samuel@tersis.co',
    role: 'admin',
    status: 'Ativo',
    password: '123456',
    modules: ['dashboard', 'equipments', 'measurements', 'movements', 'reports', 'users', 'settings']
  },
  {
    id: '2',
    name: 'Operador Silva',
    email: 'operador@empresa.com',
    role: 'operator',
    status: 'Ativo',
    password: '123',
    modules: ['dashboard', 'measurements', 'movements']
  }
];

export const INITIAL_UNDERCARRIAGE_TYPES: UndercarriageType[] = [
  { id: '1', name: 'Corrente', expectedLifeHours: 4000, newMeasureValue: 130 },
  { id: '2', name: 'Segmento', expectedLifeHours: 2000, newMeasureValue: 60 },
  { id: '3', name: 'Rolete Inferior', expectedLifeHours: 3500, newMeasureValue: 55 },
  { id: '4', name: 'Rolete Superior', expectedLifeHours: 3500, newMeasureValue: 50 },
  { id: '5', name: 'Roda Guia', expectedLifeHours: 5000, newMeasureValue: 45 },
  { id: '6', name: 'Sapata', expectedLifeHours: 6000, newMeasureValue: 70 },
  { id: '7', name: 'Roda Motriz', expectedLifeHours: 2500, newMeasureValue: 200 },
  { id: '8', name: 'Bucha', expectedLifeHours: 3000, newMeasureValue: 15 },
];

export const INITIAL_SYSTEM_PARAMETERS = {
  wearAlertMargin: 85,
  recommendedMeasurementInterval: 250
};

export const INITIAL_EQUIPMENTS: Equipment[] = [
  { id: 'e1', name: 'Trator de Esteira D8T', prefix: 'TR-01', type: 'Trator', currentHours: 12500, status: 'Ativo', createdAt: '2024-01-10' },
  { id: 'e2', name: 'Escavadeira 336D', prefix: 'TEC05', type: 'Escavadeira', currentHours: 8500, status: 'Ativo', createdAt: '2024-02-15' },
  { id: 'e3', name: 'Trator de Esteira D6N', prefix: 'TR-02', type: 'Trator', currentHours: 15200, status: 'Inativo', createdAt: '2023-11-20' },
  { id: 'e4', name: 'Escavadeira 320D', prefix: 'TEC07', type: 'Escavadeira', currentHours: 5200, status: 'Ativo', createdAt: '2024-03-01' },
  { id: 'e5', name: 'Escavadeira 349D', prefix: 'TEC14', type: 'Escavadeira', currentHours: 7800, status: 'Ativo', createdAt: '2024-03-05' },
  { id: 'e6', name: 'Trator D6T', prefix: 'TEC15', type: 'Trator', currentHours: 4500, status: 'Ativo', createdAt: '2024-03-10' },
  { id: 'e7', name: 'Trator D6T', prefix: 'TEC16', type: 'Trator', currentHours: 3200, status: 'Ativo', createdAt: '2024-03-12' },
  { id: 'e8', name: 'Escavadeira 374F', prefix: 'TEC19', type: 'Escavadeira', currentHours: 12000, status: 'Ativo', createdAt: '2024-03-15' },
  { id: 'e9', name: 'Escavadeira 320GC', prefix: 'TEC22', type: 'Escavadeira', currentHours: 9500, status: 'Ativo', createdAt: '2024-03-20' },
  { id: 'e10', name: 'Trator D8T', prefix: 'TEC23', type: 'Trator', currentHours: 6700, status: 'Ativo', createdAt: '2024-03-22' },
  { id: 'e11', name: 'Escavadeira 336', prefix: 'TEC25', type: 'Escavadeira', currentHours: 2100, status: 'Ativo', createdAt: '2024-03-25' },
  { id: 'e12', name: 'Trator D6N', prefix: 'TEC27', type: 'Trator', currentHours: 8900, status: 'Ativo', createdAt: '2024-03-28' },
];

export const INITIAL_MOVEMENTS: Movement[] = [
  { id: 'mv_2026_1', equipmentId: 'e8', component: 'Corrente Esquerdo', undercarriageType: 'Corrente', reason: 'Desgaste', date: '2026-01-08', hours: 12000, cost: 15000, side: 'Esquerdo', responsible: 'Controlador CER' },
  { id: 'mv_2026_2', equipmentId: 'e2', component: 'Segmento Esquerdo', undercarriageType: 'Segmento', reason: 'Desgaste', date: '2026-01-10', hours: 8500, cost: 8000, side: 'Esquerdo', responsible: 'Controlador PAPF' },
  { id: 'mv_2026_3', equipmentId: 'e8', component: 'Corrente Direito', undercarriageType: 'Corrente', reason: 'Desgaste', date: '2026-01-12', hours: 12000, cost: 15000, side: 'Direito', responsible: 'Controlador CER' },
  { id: 'mv_2026_4', equipmentId: 'e2', component: 'Roda Guia Esquerdo', undercarriageType: 'Roda Guia', reason: 'Desgaste', date: '2026-01-15', hours: 8500, cost: 6000, side: 'Esquerdo', responsible: 'Controlador PAPF' },
  { id: 'mv_2026_5', equipmentId: 'e4', component: 'Rolete Inferior Direito', undercarriageType: 'Rolete Inferior', reason: 'Preventiva', date: '2026-01-20', hours: 5200, cost: 1200, side: 'Direito', responsible: 'Controlador PAPF' },
];

export const INITIAL_MEASUREMENTS: Measurement[] = [
  // TEC19
  { id: 'me_2026_1', equipmentId: 'e8', undercarriageType: 'Corrente', measureValue: 88, hours: 12000, date: '2026-01-05', side: 'Esquerdo', measurementMethod: 'Ultrassônico', responsible: 'Controlador CER' },
  { id: 'me_2026_2', equipmentId: 'e8', undercarriageType: 'Corrente', measureValue: 91, hours: 12000, date: '2026-01-05', side: 'Direito', measurementMethod: 'Ultrassônico', responsible: 'Controlador CER' },
  { id: 'me_2026_3', equipmentId: 'e8', undercarriageType: 'Segmento', measureValue: 41, hours: 12000, date: '2026-01-05', side: 'Esquerdo', measurementMethod: 'Ultrassônico', responsible: 'Controlador CER' },
  { id: 'me_2026_4', equipmentId: 'e8', undercarriageType: 'Segmento', measureValue: 39, hours: 12000, date: '2026-01-05', side: 'Direito', measurementMethod: 'Ultrassônico', responsible: 'Controlador CER' },
  { id: 'me_2026_5', equipmentId: 'e8', undercarriageType: 'Rolete Superior', measureValue: 35, hours: 12000, date: '2026-01-05', side: 'Esquerdo', measurementMethod: 'Ultrassônico', responsible: 'Controlador CER' },
  { id: 'me_2026_6', equipmentId: 'e8', undercarriageType: 'Rolete Superior', measureValue: 38, hours: 12000, date: '2026-01-05', side: 'Direito', measurementMethod: 'Ultrassônico', responsible: 'Controlador CER' },
  { id: 'me_2026_7', equipmentId: 'e8', undercarriageType: 'Roda Motriz', measureValue: 148, hours: 12000, date: '2026-01-05', side: 'Esquerdo', measurementMethod: 'Ultrassônico', responsible: 'Controlador CER' },
  { id: 'me_2026_8', equipmentId: 'e8', undercarriageType: 'Roda Motriz', measureValue: 155, hours: 12000, date: '2026-01-05', side: 'Direito', measurementMethod: 'Ultrassônico', responsible: 'Controlador CER' },
  
  // TEC07
  { id: 'me_2026_9', equipmentId: 'e4', undercarriageType: 'Corrente', measureValue: 118, hours: 5200, date: '2026-01-15', side: 'Esquerdo', measurementMethod: 'Ultrassônico', responsible: 'Controlador PAPF' },
  { id: 'me_2026_10', equipmentId: 'e4', undercarriageType: 'Corrente', measureValue: 115, hours: 5200, date: '2026-01-15', side: 'Direito', measurementMethod: 'Ultrassônico', responsible: 'Controlador PAPF' },
  { id: 'me_2026_11', equipmentId: 'e4', undercarriageType: 'Segmento', measureValue: 54, hours: 5200, date: '2026-01-15', side: 'Esquerdo', measurementMethod: 'Ultrassônico', responsible: 'Controlador PAPF' },
  { id: 'me_2026_12', equipmentId: 'e4', undercarriageType: 'Segmento', measureValue: 52, hours: 5200, date: '2026-01-15', side: 'Direito', measurementMethod: 'Ultrassônico', responsible: 'Controlador PAPF' },
  { id: 'me_2026_13', equipmentId: 'e4', undercarriageType: 'Rolete Inferior', measureValue: 49, hours: 5200, date: '2026-01-15', side: 'Esquerdo', measurementMethod: 'Ultrassônico', responsible: 'Controlador PAPF' },
  { id: 'me_2026_14', equipmentId: 'e4', undercarriageType: 'Rolete Inferior', measureValue: 47, hours: 5200, date: '2026-01-15', side: 'Direito', measurementMethod: 'Ultrassônico', responsible: 'Controlador PAPF' },

  // TEC14
  { id: 'me_2026_15', equipmentId: 'e5', undercarriageType: 'Corrente', measureValue: 105, hours: 7800, date: '2026-01-20', side: 'Esquerdo', measurementMethod: 'Ultrassônico', responsible: 'Controlador SBBC' },
  { id: 'me_2026_16', equipmentId: 'e5', undercarriageType: 'Corrente', measureValue: 99, hours: 7800, date: '2026-01-20', side: 'Direito', measurementMethod: 'Ultrassônico', responsible: 'Controlador SBBC' },
  { id: 'me_2026_17', equipmentId: 'e5', undercarriageType: 'Segmento', measureValue: 48, hours: 7800, date: '2026-01-20', side: 'Esquerdo', measurementMethod: 'Ultrassônico', responsible: 'Controlador SBBC' },
  { id: 'me_2026_18', equipmentId: 'e5', undercarriageType: 'Segmento', measureValue: 46, hours: 7800, date: '2026-01-20', side: 'Direito', measurementMethod: 'Ultrassônico', responsible: 'Controlador SBBC' },
  { id: 'me_2026_19', equipmentId: 'e5', undercarriageType: 'Rolete Inferior', measureValue: 42, hours: 7800, date: '2026-01-20', side: 'Esquerdo', measurementMethod: 'Ultrassônico', responsible: 'Controlador SBBC' },
  { id: 'me_2026_20', equipmentId: 'e5', undercarriageType: 'Rolete Inferior', measureValue: 44, hours: 7800, date: '2026-01-20', side: 'Direito', measurementMethod: 'Ultrassônico', responsible: 'Controlador SBBC' },
  { id: 'me_2026_21', equipmentId: 'e5', undercarriageType: 'Roda Guia', measureValue: 35, hours: 7800, date: '2026-01-20', side: 'Esquerdo', measurementMethod: 'Ultrassônico', responsible: 'Controlador SBBC' },
  { id: 'me_2026_22', equipmentId: 'e5', undercarriageType: 'Roda Guia', measureValue: 37, hours: 7800, date: '2026-01-20', side: 'Direito', measurementMethod: 'Ultrassônico', responsible: 'Controlador SBBC' },

  // TEC22
  { id: 'me_2026_23', equipmentId: 'e9', undercarriageType: 'Corrente', measureValue: 94, hours: 9500, date: '2026-01-25', side: 'Esquerdo', measurementMethod: 'Ultrassônico', responsible: 'Controlador PAPF' },
  { id: 'me_2026_24', equipmentId: 'e9', undercarriageType: 'Corrente', measureValue: 96, hours: 9500, date: '2026-01-25', side: 'Direito', measurementMethod: 'Ultrassônico', responsible: 'Controlador PAPF' },
  { id: 'me_2026_25', equipmentId: 'e9', undercarriageType: 'Segmento', measureValue: 43, hours: 9500, date: '2026-01-25', side: 'Esquerdo', measurementMethod: 'Ultrassônico', responsible: 'Controlador PAPF' },
  { id: 'me_2026_26', equipmentId: 'e9', undercarriageType: 'Segmento', measureValue: 45, hours: 9500, date: '2026-01-25', side: 'Direito', measurementMethod: 'Ultrassônico', responsible: 'Controlador PAPF' },
  { id: 'me_2026_27', equipmentId: 'e9', undercarriageType: 'Rolete Superior', measureValue: 36, hours: 9500, date: '2026-01-25', side: 'Esquerdo', measurementMethod: 'Ultrassônico', responsible: 'Controlador PAPF' },
  { id: 'me_2026_28', equipmentId: 'e9', undercarriageType: 'Rolete Superior', measureValue: 39, hours: 9500, date: '2026-01-25', side: 'Direito', measurementMethod: 'Ultrassônico', responsible: 'Controlador PAPF' },
  { id: 'me_2026_29', equipmentId: 'e9', undercarriageType: 'Sapata', measureValue: 53, hours: 9500, date: '2026-01-25', side: 'Esquerdo', measurementMethod: 'Ultrassônico', responsible: 'Controlador PAPF' },
  { id: 'me_2026_30', equipmentId: 'e9', undercarriageType: 'Sapata', measureValue: 55, hours: 9500, date: '2026-01-25', side: 'Direito', measurementMethod: 'Ultrassônico', responsible: 'Controlador PAPF' },
];
