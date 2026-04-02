import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Plus, Search, ArrowLeftRight, Calendar, Clock, DollarSign, X, AlertCircle, Edit2, Trash2 } from 'lucide-react';
import { formatCurrency, formatDate } from '../lib/utils';
import { ReplacementReason } from '../types';

export const MovementsPage = () => {
  const { data, addMovement, updateMovement, deleteMovement } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMovement, setEditingMovement] = useState<any>(null);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMovements = data.movements
    .filter(m => {
      const eq = data.equipments.find(e => e.id === m.equipmentId);
      const matchesSearch = !searchTerm || 
        eq?.prefix.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.component.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesDate = (!startDate || m.date >= startDate) && 
                         (!endDate || m.date <= endDate);
      
      return matchesSearch && matchesDate;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const [formData, setFormData] = useState({
    equipmentId: '',
    component: '',
    undercarriageType: '',
    reason: 'Desgaste' as ReplacementReason,
    date: new Date().toISOString().split('T')[0],
    hours: 0,
    cost: 0,
    side: 'Esquerdo' as 'Esquerdo' | 'Direito',
    responsible: '',
    observation: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingMovement) {
      updateMovement({ ...editingMovement, ...formData });
    } else {
      addMovement(formData);
    }
    setIsModalOpen(false);
    setEditingMovement(null);
    setFormData({
      equipmentId: '',
      component: '',
      undercarriageType: '',
      reason: 'Desgaste',
      date: new Date().toISOString().split('T')[0],
      hours: 0,
      cost: 0,
      side: 'Esquerdo',
      responsible: '',
      observation: ''
    });
  };

  const handleEdit = (mv: any) => {
    setEditingMovement(mv);
    setFormData({
      equipmentId: mv.equipmentId,
      component: mv.component,
      undercarriageType: mv.undercarriageType,
      reason: mv.reason,
      date: mv.date,
      hours: mv.hours,
      cost: mv.cost,
      side: mv.side,
      responsible: mv.responsible,
      observation: mv.observation || ''
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    deleteMovement(id);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Movimentações e Substituições</h1>
          <p className="text-slate-500">Controle a troca de componentes e custos de manutenção.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-brand-green hover:bg-brand-green-dark text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 transition-colors"
        >
          <Plus size={20} />
          Registrar Substituição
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
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Motivo</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Custo</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Horímetro</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Responsável</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredMovements.map((m) => {
                const eq = data.equipments.find(e => e.id === m.equipmentId);
                return (
                  <tr key={m.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-slate-600">
                        <Calendar size={16} />
                        <span className="font-medium">{formatDate(m.date)}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-bold text-slate-900">{eq?.prefix || 'N/A'}</span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-700">{m.component}</p>
                      <p className="text-xs text-slate-500">{m.undercarriageType}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${m.side === 'Esquerdo' ? 'bg-orange-100 text-orange-700' : 'bg-purple-100 text-purple-700'}`}>
                        {m.side}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                        m.reason === 'Preventiva' ? 'bg-emerald-100 text-emerald-700' :
                        m.reason === 'Quebra' ? 'bg-red-100 text-red-700' :
                        'bg-amber-100 text-amber-700'
                      }`}>
                        {m.reason}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-900">
                      {formatCurrency(m.cost)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-slate-600">
                        <Clock size={16} />
                        <span>{m.hours}h</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 text-sm">{m.responsible}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => handleEdit(m)}
                          className="p-2 text-slate-400 hover:text-brand-green hover:bg-brand-green/10 rounded-lg transition-colors"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button 
                          onClick={() => handleDelete(m.id)}
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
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

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h3 className="text-lg font-bold text-slate-900">
                {editingMovement ? 'Editar Substituição' : 'Registrar Substituição'}
              </h3>
              <button 
                onClick={() => {
                  setIsModalOpen(false);
                  setEditingMovement(null);
                }} 
                className="text-slate-400 hover:text-slate-600"
              >
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-bold text-slate-700">Equipamento</label>
                  <select 
                    required
                    value={formData.equipmentId}
                    onChange={e => setFormData({...formData, equipmentId: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
                  >
                    <option value="">Selecione</option>
                    {data.equipments.map(eq => (
                      <option key={eq.id} value={eq.id}>{eq.prefix}</option>
                    ))}
                  </select>
                </div>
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
              </div>
              <div className="space-y-1">
                <label className="text-sm font-bold text-slate-700">Tipo Material</label>
                <select 
                  required
                  value={formData.undercarriageType}
                  onChange={e => setFormData({...formData, undercarriageType: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
                >
                  <option value="">Selecione</option>
                  {data.undercarriageTypes.map(t => (
                    <option key={t.id} value={t.name}>{t.name}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-bold text-slate-700">Componente Específico</label>
                <input 
                  required
                  value={formData.component}
                  onChange={e => setFormData({...formData, component: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
                  placeholder="Ex: Corrente Esquerda"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-bold text-slate-700">Motivo</label>
                  <select 
                    required
                    value={formData.reason}
                    onChange={e => setFormData({...formData, reason: e.target.value as any})}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
                  >
                    <option value="Desgaste">Desgaste</option>
                    <option value="Quebra">Quebra</option>
                    <option value="Preventiva">Preventiva</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-slate-700">Custo (R$)</label>
                  <input 
                    type="number"
                    required
                    value={formData.cost}
                    onChange={e => setFormData({...formData, cost: Number(e.target.value)})}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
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
                <div className="space-y-1">
                  <label className="text-sm font-bold text-slate-700">Data</label>
                  <input 
                    type="date"
                    required
                    value={formData.date}
                    onChange={e => setFormData({...formData, date: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-bold text-slate-700">Responsável (Mecânico)</label>
                <input 
                  type="text"
                  required
                  placeholder="Nome do mecânico"
                  value={formData.responsible}
                  onChange={e => setFormData({...formData, responsible: e.target.value})}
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
                  onClick={() => {
                    setIsModalOpen(false);
                    setEditingMovement(null);
                  }}
                  className="flex-1 px-4 py-2 border border-slate-200 rounded-lg font-bold text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-2 bg-brand-green text-white rounded-lg font-bold hover:bg-brand-green-dark transition-colors"
                >
                  {editingMovement ? 'Salvar Alterações' : 'Salvar Registro'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
