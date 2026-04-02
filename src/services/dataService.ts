import { AppData, Equipment, Measurement, Movement, SystemParameters, UndercarriageType, User } from '../types';
import { INITIAL_EQUIPMENTS, INITIAL_MEASUREMENTS, INITIAL_MOVEMENTS, INITIAL_SYSTEM_PARAMETERS, INITIAL_UNDERCARRIAGE_TYPES, MOCK_USERS } from '../constants/mockData';

const STORAGE_KEY = 'undercarriage_system_data';

export const dataService = {
  getData(): AppData {
    const stored = localStorage.getItem(STORAGE_KEY);
    let data: AppData;
    
    if (stored) {
      data = JSON.parse(stored);
      
      let updated = false;

      // Migration: Ensure all users have modules and passwords
      if (data.users) {
        data.users = data.users.map(u => {
          let updatedUser = { ...u };
          const mockUser = MOCK_USERS.find(mu => mu.email.toLowerCase() === u.email.toLowerCase());
          
          if (!u.modules) {
            updatedUser.modules = mockUser?.modules || ['dashboard', 'measurements', 'movements'];
            updated = true;
          }
          
          if (!u.password) {
            updatedUser.password = mockUser?.password || '123456';
            updated = true;
          }
          
          return updatedUser;
        });
      }
      if (!data.equipments) {
        data.equipments = INITIAL_EQUIPMENTS;
        updated = true;
      }
      if (!data.measurements) {
        data.measurements = INITIAL_MEASUREMENTS;
        updated = true;
      }
      if (!data.movements) {
        data.movements = INITIAL_MOVEMENTS;
        updated = true;
      }
      if (!data.undercarriageTypes) {
        data.undercarriageTypes = INITIAL_UNDERCARRIAGE_TYPES;
        updated = true;
      }
      if (!data.systemParameters) {
        data.systemParameters = INITIAL_SYSTEM_PARAMETERS;
        updated = true;
      }

      // Migration: Ensure new undercarriage types are present
      const requiredTypes = [
        { name: 'Roda Motriz', expectedLifeHours: 2500, newMeasureValue: 200 },
        { name: 'Bucha', expectedLifeHours: 3000, newMeasureValue: 15 }
      ];
      
      requiredTypes.forEach(req => {
        if (!data.undercarriageTypes.find(t => t.name === req.name)) {
          data.undercarriageTypes.push({
            id: Math.random().toString(36).substr(2, 9),
            ...req
          } as UndercarriageType);
          updated = true;
        }
      });

      // Migration: Ensure all types have newMeasureValue
      const defaultMeasures: { [key: string]: number } = {
        'Corrente': 130,
        'Segmento': 60,
        'Rolete Inferior': 55,
        'Rolete Superior': 50,
        'Roda Guia': 45,
        'Sapata': 70,
        'Roda Motriz': 200,
        'Bucha': 15
      };

      data.undercarriageTypes = data.undercarriageTypes.map(t => {
        if (t.newMeasureValue === undefined) {
          updated = true;
          return { ...t, newMeasureValue: defaultMeasures[t.name] || 0 };
        }
        return t;
      });
      
      // Migration: Ensure new equipments are present
      INITIAL_EQUIPMENTS.forEach(eq => {
        if (!data.equipments.find(e => e.prefix === eq.prefix)) {
          data.equipments.push(eq);
          updated = true;
        }
      });

      // Migration: Ensure new movements are present and correctly linked
      INITIAL_MOVEMENTS.forEach(mv => {
        if (!data.movements.find(m => m.id === mv.id)) {
          // Find the actual equipment ID by prefix in case it changed
          const originalEq = INITIAL_EQUIPMENTS.find(e => e.id === mv.equipmentId);
          if (originalEq) {
            const actualEq = data.equipments.find(e => e.prefix === originalEq.prefix);
            if (actualEq) {
              data.movements.push({
                ...mv,
                equipmentId: actualEq.id
              });
              updated = true;
            }
          }
        }
      });

      // Migration: Ensure new measurements are present and correctly linked
      INITIAL_MEASUREMENTS.forEach(me => {
        if (!data.measurements.find(m => m.id === me.id)) {
          // Find the actual equipment ID by prefix in case it changed
          const originalEq = INITIAL_EQUIPMENTS.find(e => e.id === me.equipmentId);
          if (originalEq) {
            const actualEq = data.equipments.find(e => e.prefix === originalEq.prefix);
            if (actualEq) {
              data.measurements.push({
                ...me,
                equipmentId: actualEq.id
              });
              updated = true;
            }
          }
        }
      });

      // Migration: Remove duplicate movements with IDs #mv1 to #mv5
      if (data.movements) {
        const initialLength = data.movements.length;
        data.movements = data.movements.filter(m => !['mv1', 'mv2', 'mv3', 'mv4', 'mv5', '#mv1', '#mv2', '#mv3', '#mv4', '#mv5'].includes(m.id));
        if (data.movements.length !== initialLength) {
          updated = true;
        }
      }

      if (updated) {
        this.saveData(data);
      }
    } else {
      data = {
        equipments: INITIAL_EQUIPMENTS,
        measurements: INITIAL_MEASUREMENTS,
        movements: INITIAL_MOVEMENTS,
        undercarriageTypes: INITIAL_UNDERCARRIAGE_TYPES,
        users: MOCK_USERS,
        systemParameters: INITIAL_SYSTEM_PARAMETERS,
      };
      this.saveData(data);
    }
    
    return data;
  },

  saveData(data: AppData) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  },

  // Equipments
  addEquipment(equipment: Omit<Equipment, 'id' | 'createdAt'>) {
    const data = this.getData();
    const newEquipment: Equipment = {
      ...equipment,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString().split('T')[0],
    };
    data.equipments.push(newEquipment);
    this.saveData(data);
    return newEquipment;
  },

  updateEquipment(equipment: Equipment) {
    const data = this.getData();
    data.equipments = data.equipments.map(e => e.id === equipment.id ? equipment : e);
    this.saveData(data);
  },

  deleteEquipment(id: string) {
    const data = this.getData();
    data.equipments = data.equipments.filter(e => e.id !== id);
    this.saveData(data);
  },

  // Measurements
  addMeasurement(measurement: Omit<Measurement, 'id'>) {
    const data = this.getData();
    const newMeasurement: Measurement = {
      ...measurement,
      id: Math.random().toString(36).substr(2, 9),
    };
    data.measurements.push(newMeasurement);
    this.saveData(data);
    return newMeasurement;
  },

  updateMeasurement(measurement: Measurement) {
    const data = this.getData();
    data.measurements = data.measurements.map(m => m.id === measurement.id ? measurement : m);
    this.saveData(data);
  },

  deleteMeasurement(id: string) {
    const data = this.getData();
    data.measurements = data.measurements.filter(m => m.id !== id);
    this.saveData(data);
  },

  // Movements
  addMovement(movement: Omit<Movement, 'id'>) {
    const data = this.getData();
    const newMovement: Movement = {
      ...movement,
      id: Math.random().toString(36).substr(2, 9),
    };
    data.movements.push(newMovement);
    this.saveData(data);
    return newMovement;
  },

  updateMovement(movement: Movement) {
    const data = this.getData();
    data.movements = data.movements.map(m => m.id === movement.id ? movement : m);
    this.saveData(data);
  },

  deleteMovement(id: string) {
    const data = this.getData();
    data.movements = data.movements.filter(m => m.id !== id);
    this.saveData(data);
  },

  // Undercarriage Types
  addUndercarriageType(type: Omit<UndercarriageType, 'id'>) {
    const data = this.getData();
    const newType: UndercarriageType = {
      ...type,
      id: Math.random().toString(36).substr(2, 9),
    };
    data.undercarriageTypes.push(newType);
    this.saveData(data);
    return newType;
  },

  updateUndercarriageType(type: UndercarriageType) {
    const data = this.getData();
    data.undercarriageTypes = data.undercarriageTypes.map(t => t.id === type.id ? type : t);
    this.saveData(data);
  },

  deleteUndercarriageType(id: string) {
    const data = this.getData();
    data.undercarriageTypes = data.undercarriageTypes.filter(t => t.id !== id);
    this.saveData(data);
  },

  // System Parameters
  updateSystemParameters(params: SystemParameters) {
    const data = this.getData();
    data.systemParameters = params;
    this.saveData(data);
  },

  // Users
  addUser(user: Omit<User, 'id'>) {
    const data = this.getData();
    const newUser: User = {
      ...user,
      id: Math.random().toString(36).substr(2, 9),
    };
    data.users.push(newUser);
    this.saveData(data);
    return newUser;
  },

  updateUser(user: User) {
    const data = this.getData();
    data.users = data.users.map(u => u.id === user.id ? user : u);
    this.saveData(data);
  },

  deleteUser(userId: string) {
    const data = this.getData();
    data.users = data.users.filter(u => u.id !== userId);
    this.saveData(data);
  }
};
