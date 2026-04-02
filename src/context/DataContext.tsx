import React, { createContext, useContext, useState, useCallback } from 'react';
import { AppData, Equipment, Measurement, Movement, SystemParameters, UndercarriageType, User } from '../types';
import { dataService } from '../services/dataService';

interface DataContextType {
  data: AppData;
  refreshData: () => void;
  addEquipment: (e: Omit<Equipment, 'id' | 'createdAt'>) => void;
  updateEquipment: (e: Equipment) => void;
  deleteEquipment: (id: string) => void;
  addMeasurement: (m: Omit<Measurement, 'id'>) => void;
  updateMeasurement: (m: Measurement) => void;
  deleteMeasurement: (id: string) => void;
  addMovement: (mv: Omit<Movement, 'id'>) => void;
  updateMovement: (mv: Movement) => void;
  deleteMovement: (id: string) => void;
  addUndercarriageType: (t: Omit<UndercarriageType, 'id'>) => void;
  updateUndercarriageType: (t: UndercarriageType) => void;
  deleteUndercarriageType: (id: string) => void;
  updateSystemParameters: (p: SystemParameters) => void;
  addUser: (u: Omit<User, 'id'>) => void;
  updateUser: (u: User) => void;
  deleteUser: (userId: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<AppData>(dataService.getData());

  const refreshData = useCallback(() => {
    setData(dataService.getData());
  }, []);

  const addEquipment = (e: Omit<Equipment, 'id' | 'createdAt'>) => {
    dataService.addEquipment(e);
    refreshData();
  };

  const updateEquipment = (e: Equipment) => {
    dataService.updateEquipment(e);
    refreshData();
  };

  const deleteEquipment = (id: string) => {
    dataService.deleteEquipment(id);
    refreshData();
  };

  const addMeasurement = (m: Omit<Measurement, 'id'>) => {
    dataService.addMeasurement(m);
    refreshData();
  };

  const updateMeasurement = (m: Measurement) => {
    dataService.updateMeasurement(m);
    refreshData();
  };

  const deleteMeasurement = (id: string) => {
    dataService.deleteMeasurement(id);
    refreshData();
  };

  const addMovement = (mv: Omit<Movement, 'id'>) => {
    dataService.addMovement(mv);
    refreshData();
  };

  const updateMovement = (mv: Movement) => {
    dataService.updateMovement(mv);
    refreshData();
  };

  const deleteMovement = (id: string) => {
    dataService.deleteMovement(id);
    refreshData();
  };

  const addUndercarriageType = (t: Omit<UndercarriageType, 'id'>) => {
    dataService.addUndercarriageType(t);
    refreshData();
  };

  const updateUndercarriageType = (t: UndercarriageType) => {
    dataService.updateUndercarriageType(t);
    refreshData();
  };

  const deleteUndercarriageType = (id: string) => {
    dataService.deleteUndercarriageType(id);
    refreshData();
  };

  const updateSystemParameters = (p: SystemParameters) => {
    dataService.updateSystemParameters(p);
    refreshData();
  };

  const addUser = (u: Omit<User, 'id'>) => {
    dataService.addUser(u);
    refreshData();
  };

  const updateUser = (u: User) => {
    dataService.updateUser(u);
    refreshData();
  };

  const deleteUser = (userId: string) => {
    dataService.deleteUser(userId);
    refreshData();
  };

  return (
    <DataContext.Provider value={{ 
      data, 
      refreshData, 
      addEquipment, 
      updateEquipment, 
      deleteEquipment,
      addMeasurement, 
      updateMeasurement,
      deleteMeasurement,
      addMovement, 
      updateMovement,
      deleteMovement,
      addUndercarriageType,
      updateUndercarriageType,
      deleteUndercarriageType,
      updateSystemParameters,
      addUser,
      updateUser,
      deleteUser
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within DataProvider');
  return context;
};
