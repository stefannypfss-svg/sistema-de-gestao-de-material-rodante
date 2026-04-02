import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { Settings, Plus, Trash2, Save, Clock, ShieldCheck, Edit2, X, CheckCircle2 } from 'lucide-react';
import { UndercarriageType } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export const SettingsPage = () => {
  const { data, addUndercarriageType, updateUndercarriageType, deleteUndercarriageType, updateSystemParameters } = useData();
  const [newTypeName, setNewTypeName] = useState('');
  const [newTypeLife, setNewTypeLife] = useState(0);
  const [newTypeMeasure, setNewTypeMeasure] = useState(0);
  
  const [editingType, setEditingType] = useState<UndercarriageType | null>(null);
  const [editFormData, setEditFormData] = useState<UndercarriageType | null>(null);

  const [wearMargin, setWearMargin] = useState(85);
  const [measureInterval, setMeasureInterval] = useState(250);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (data.systemParameters) {
      setWearMargin(data.systemParameters.wearAlertMargin);
      setMeasureInterval(data.systemParameters.recommendedMeasurementInterval);
    }
  }, [data.systemParameters]);

  const handleAddType = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTypeName || newTypeLife <= 0 || newTypeMeasure <= 0) return;
    addUndercarriageType({ name: newTypeName, expectedLifeHours: newTypeLife, newMeasureValue: newTypeMeasure });
    setNewTypeName('');
    setNewTypeLife(0);
    setNewTypeMeasure(0);
  };

  const handleEditClick = (type: UndercarriageType) => {
    setEditingType(type);
    setEditFormData({ ...type });
  };

  const handleUpdateType = (e: React.FormEvent) => {
    e.preventDefault();
    if (editFormData) {
      updateUndercarriageType(editFormData);
      setEditingType(null);
      setEditFormData(null);
    }
  };

  const handleSaveParameters = () => {
    updateSystemParameters({
      wearAlertMargin: wearMargin,
      recommendedMeasurementInterval: measureInterval
    });
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Configurações do Sistema</h1>
          <p className="text-slate-500">Defina parâmetros técnicos e gerencie tipos de componentes.</p>
        </div>
        <AnimatePresence>
          {showSuccess && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-lg flex items-center gap-2 font-bold shadow-sm border border-emerald-200"
            >
              <CheckCircle2 size={18} />
              Configurações salvas com sucesso!
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Component Types */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <Settings size={20} className="text-brand-green" />
              Tipos de Material Rodante
            </h3>
          </div>
          <div className="p-6 space-y-6">
            <form onSubmit={handleAddType} className="grid grid-cols-1 sm:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
              <div className="sm:col-span-1">
                <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Nome</label>
                <input 
                  value={newTypeName}
                  onChange={e => setNewTypeName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none text-sm"
                  placeholder="Ex: Corrente"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Vida Útil (h)</label>
                <input 
                  type="number"
                  value={newTypeLife}
                  onChange={e => setNewTypeLife(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none text-sm"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Medida Nova (mm)</label>
                <input 
                  type="number"
                  value={newTypeMeasure}
                  onChange={e => setNewTypeMeasure(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none text-sm"
                />
              </div>
              <div className="sm:col-span-1 flex items-end">
                <button 
                  type="submit"
                  className="w-full bg-brand-green text-white py-2 rounded-lg font-bold hover:bg-brand-green-dark transition-colors flex items-center justify-center gap-2"
                >
                  <Plus size={18} />
                  Adicionar
                </button>
              </div>
            </form>

            <div className="space-y-3">
              {data.undercarriageTypes.map(type => (
                <div key={type.id} className="flex items-center justify-between p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className="flex-1">
                    <p className="font-bold text-slate-900">{type.name}</p>
                    <div className="flex items-center gap-4 text-xs text-slate-500 mt-1">
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        Vida esperada: {type.expectedLifeHours}h
                      </div>
                      <div className="flex items-center gap-1">
                        <Settings size={14} />
                        Medida Nova: {type.newMeasureValue}mm
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => handleEditClick(type)}
                      className="p-2 text-slate-400 hover:text-blue-600 transition-colors"
                      title="Editar"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button 
                      onClick={() => deleteUndercarriageType(type.id)}
                      className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                      title="Excluir"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* System Parameters */}
        <div className="space-y-8">
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck size={20} className="text-emerald-600" />
                Parâmetros de Engenharia
              </h3>
            </div>
            <div className="p-6 space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Margem de Alerta de Desgaste (%)</label>
                <input 
                  type="number"
                  value={wearMargin}
                  onChange={e => setWearMargin(Number(e.target.value))}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-green outline-none"
                />
                <p className="text-xs text-slate-400">Define quando o sistema deve alertar sobre a necessidade de substituição preventiva.</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Intervalo de Medição Recomendado (h)</label>
                <input 
                  type="number"
                  value={measureInterval}
                  onChange={e => setMeasureInterval(Number(e.target.value))}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-green outline-none"
                />
              </div>
              <button 
                onClick={handleSaveParameters}
                className="w-full bg-slate-900 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors"
              >
                <Save size={20} />
                Salvar Parâmetros
              </button>
            </div>
          </div>

          <div className="bg-brand-green p-6 rounded-xl text-white shadow-lg">
            <h4 className="font-bold text-lg mb-2">Integração e Exportação de Dados</h4>
            <p className="text-white/80 text-sm leading-relaxed">
              Este sistema centraliza o controle técnico e operacional dos materiais rodantes, integrando registros de medição, movimentações e indicadores de desempenho em um único ambiente.
            </p>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {editingType && editFormData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingType(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <h3 className="text-lg font-bold text-slate-900">Editar Componente</h3>
                <button onClick={() => setEditingType(null)} className="text-slate-400 hover:text-slate-600">
                  <X size={24} />
                </button>
              </div>
              <form onSubmit={handleUpdateType} className="p-6 space-y-4">
                <div className="space-y-1">
                  <label className="text-sm font-bold text-slate-700">Nome</label>
                  <input 
                    required
                    value={editFormData.name}
                    onChange={e => setEditFormData({ ...editFormData, name: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-slate-700">Vida Útil (h)</label>
                  <input 
                    type="number"
                    required
                    value={editFormData.expectedLifeHours}
                    onChange={e => setEditFormData({ ...editFormData, expectedLifeHours: Number(e.target.value) })}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-slate-700">Medida Nova (mm)</label>
                  <input 
                    type="number"
                    required
                    value={editFormData.newMeasureValue}
                    onChange={e => setEditFormData({ ...editFormData, newMeasureValue: Number(e.target.value) })}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
                  />
                </div>
                <div className="pt-4 flex gap-3">
                  <button 
                    type="button"
                    onClick={() => setEditingType(null)}
                    className="flex-1 px-4 py-2 border border-slate-200 rounded-lg font-bold text-slate-600 hover:bg-slate-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 px-4 py-2 bg-brand-green text-white rounded-lg font-bold hover:bg-brand-green-dark transition-colors"
                  >
                    Salvar Alterações
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
