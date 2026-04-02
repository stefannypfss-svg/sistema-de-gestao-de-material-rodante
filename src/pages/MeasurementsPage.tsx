import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Plus, Search, Ruler, Calendar, Clock, X, Edit2, Trash2, AlertTriangle } from 'lucide-react';
import { formatDate } from '../lib/utils';
import { Measurement } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export const MeasurementsPage = () => {
  const { data, addMeasurement, updateMeasurement, deleteMeasurement } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingMeasurement, setEditingMeasurement] = useState<Measurement | null>(null);
  const [measurementToDelete, setMeasurementToDelete] = useState<Measurement | null>(null);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMeasurements = data.measurements
    .filter(m => {
      const eq = data.equipments.find(e => e.id === m.equipmentId);
      const matchesSearch = !searchTerm || 
        eq?.prefix.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.undercarriageType.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesDate = (!startDate || m.date >= startDate) && 
                         (!endDate || m.date <= endDate);
      
      return matchesSearch && matchesDate;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const [formData, setFormData] = useState({
    equipmentId: '',
    undercarriageType: '',
    measureValue: 0,
    hours: 0,
    date: new Date().toISOString().split('T')[0],
    side: 'Esquerdo' as 'Esquerdo' | 'Direito',
    measurementMethod: 'Ultrassônico' as 'Ultrassônico' | 'Paquímetro',
    responsible: '',
    observation: ''
  });

  const handleOpenModal = (measurement?: Measurement) => {
    if (measurement) {
      setEditingMeasurement(measurement);
      setFormData({
        equipmentId: measurement.equipmentId,
        undercarriageType: measurement.undercarriageType,
        measureValue: measurement.measureValue,
        hours: measurement.hours,
        date: measurement.date,
        side: measurement.side,
        measurementMethod: measurement.measurementMethod,
        responsible: measurement.responsible,
        observation: measurement.observation || ''
      });
    } else {
      setEditingMeasurement(null);
      setFormData({
        equipmentId: '',
        undercarriageType: '',
        measureValue: 0,
        hours: 0,
        date: new Date().toISOString().split('T')[0],
        side: 'Esquerdo',
        measurementMethod: 'Ultrassônico',
        responsible: '',
        observation: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingMeasurement) {
      updateMeasurement({ ...editingMeasurement, ...formData });
    } else {
      addMeasurement(formData);
    }
    setIsModalOpen(false);
  };

  const handleDeleteClick = (measurement: Measurement) => {
    setMeasurementToDelete(measurement);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (measurementToDelete) {
      deleteMeasurement(measurementToDelete.id);
      setIsDeleteModalOpen(false);
      setMeasurementToDelete(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Medições de Desgaste</h1>
          <p className="text-slate-500">Registre e acompanhe o desgaste dos componentes em mm.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-brand-green hover:bg-brand-green-dark text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 transition-colors"
        >
          <Plus size={20} />
          Nova Medição
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text"
            placeholder="Buscar por prefixo ou componente..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
          />
        </div>
        <div className="flex items-center gap-2">
          <Calendar size={20} className="text-slate-400" />
          <input 
            type="date"
            value={startDate}
            onChange={e => setStartDate(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none text-sm"
          />
          <span className="text-slate-400">até</span>
          <input 
            type="date"
            value={endDate}
            onChange={e => setEndDate(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none text-sm"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Data</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Equipamento</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Componente</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Lado</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Medida (mm)</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Desgaste (%)</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Horímetro</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Responsável</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredMeasurements.map((m) => {
                const eq = data.equipments.find(e => e.id === m.equipmentId);
                return (
                  <tr key={m.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-slate-600">
                        <Calendar size={16} />
                        <span className="font-medium">{formatDate(m.date)}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-bold text-slate-900">{eq?.prefix || 'N/A'}</span>
                    </td>
                    <td className="px-6 py-4 text-slate-700 font-medium">{m.undercarriageType}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${m.side === 'Esquerdo' ? 'bg-orange-100 text-orange-700' : 'bg-purple-100 text-purple-700'}`}>
                        {m.side}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-brand-green font-bold">{m.measureValue.toFixed(2)} mm</span>
                    </td>
                    <td className="px-6 py-4">
                      {(() => {
                        const type = data.undercarriageTypes.find(t => t.name === m.undercarriageType);
                        if (!type || !type.newMeasureValue) return <span className="text-slate-400">-</span>;
                        
                        const wearPercent = (1 - m.measureValue / type.newMeasureValue) * 100;
                        const alertMargin = data.systemParameters?.wearAlertMargin || 75;
                        let colorClass = 'text-green-600 bg-green-50';
                        if (wearPercent > 90) colorClass = 'text-red-600 bg-red-50';
                        else if (wearPercent >= alertMargin) colorClass = 'text-orange-600 bg-orange-50';
                        
                        return (
                          <span className={`px-2 py-1 rounded-full text-xs font-bold ${colorClass}`}>
                            {wearPercent.toFixed(1)}%
                          </span>
                        );
                      })()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-slate-600">
                        <Clock size={16} />
                        <span>{m.hours}h</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 text-sm">{m.responsible}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => handleOpenModal(m)}
                          className="p-2 text-slate-400 hover:text-brand-green hover:bg-brand-green/10 rounded-lg transition-colors"
                          title="Editar"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button 
                          onClick={() => handleDeleteClick(m)}
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Excluir"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {isDeleteModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDeleteModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden p-6 text-center"
            >
              <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Excluir Medição</h3>
              <p className="text-slate-500 mb-6">
                Tem certeza que deseja excluir esta medição? Esta ação não pode ser desfeita.
              </p>
              <div className="flex gap-3">
                <button 
                  onClick={() => setIsDeleteModalOpen(false)}
                  className="flex-1 px-4 py-2 border border-slate-200 text-slate-600 rounded-lg font-bold hover:bg-slate-50 transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  onClick={confirmDelete}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 transition-colors"
                >
                  Excluir
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <h3 className="text-lg font-bold text-slate-900">
                  {editingMeasurement ? 'Editar Medição' : 'Registrar Medição'}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                  <X size={24} />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="space-y-1">
                  <label className="text-sm font-bold text-slate-700">Equipamento</label>
                  <select 
                    required
                    value={formData.equipmentId}
                    onChange={e => setFormData({...formData, equipmentId: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
                  >
                    <option value="">Selecione o equipamento</option>
                    {data.equipments.map(eq => (
                      <option key={eq.id} value={eq.id}>{eq.prefix} - {eq.name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-slate-700">Tipo de Material Rodante</label>
                  <select 
                    required
                    value={formData.undercarriageType}
                    onChange={e => setFormData({...formData, undercarriageType: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
                  >
                    <option value="">Selecione o tipo</option>
                    {data.undercarriageTypes.map(t => (
                      <option key={t.id} value={t.name}>{t.name}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-slate-700">Lado</label>
                    <select 
                      required
                      value={formData.side}
                      onChange={e => setFormData({...formData, side: e.target.value as 'Esquerdo' | 'Direito'})}
                      className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
                    >
                      <option value="Esquerdo">Esquerdo</option>
                      <option value="Direito">Direito</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-slate-700">Método de Medição</label>
                    <select 
                      required
                      value={formData.measurementMethod}
                      onChange={e => setFormData({...formData, measurementMethod: e.target.value as 'Ultrassônico' | 'Paquímetro'})}
                      className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
                    >
                      <option value="Ultrassônico">Ultrassônico</option>
                      <option value="Paquímetro">Paquímetro</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-slate-700">Medida (mm)</label>
                    <input 
                      type="number"
                      step="0.01"
                      required
                      value={formData.measureValue}
                      onChange={e => setFormData({...formData, measureValue: Number(e.target.value)})}
                      className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-slate-700">Horímetro</label>
                    <input 
                      type="number"
                      required
                      value={formData.hours}
                      onChange={e => setFormData({...formData, hours: Number(e.target.value)})}
                      className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-slate-700">Responsável</label>
                  <input 
                    type="text"
                    required
                    placeholder="Nome do responsável"
                    value={formData.responsible}
                    onChange={e => setFormData({...formData, responsible: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-slate-700">Data da Medição</label>
                  <input 
                    type="date"
                    required
                    value={formData.date}
                    onChange={e => setFormData({...formData, date: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-slate-700">Observação (Opcional)</label>
                  <textarea 
                    placeholder="Informações complementares..."
                    value={formData.observation}
                    onChange={e => setFormData({...formData, observation: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none min-h-[80px]"
                  />
                </div>
                <div className="pt-4 flex gap-3">
                  <button 
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-4 py-2 border border-slate-200 rounded-lg font-bold text-slate-600 hover:bg-slate-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 px-4 py-2 bg-brand-green text-white rounded-lg font-bold hover:bg-brand-green-dark transition-colors"
                  >
                    {editingMeasurement ? 'Salvar Alterações' : 'Salvar Medição'}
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
