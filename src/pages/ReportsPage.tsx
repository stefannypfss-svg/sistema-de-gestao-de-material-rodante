import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { FileText, Download, Filter, Search, Calendar, Truck, AlertCircle } from 'lucide-react';
import { formatCurrency, formatDate } from '../lib/utils';

export const ReportsPage = () => {
  const { data } = useData();
  const [filterEquipment, setFilterEquipment] = useState('');
  const [filterReason, setFilterReason] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const filteredMovements = data.movements.filter(m => {
    const eq = data.equipments.find(e => e.id === m.equipmentId);
    const matchesEquipment = filterEquipment === '' || eq?.id === filterEquipment;
    const matchesReason = filterReason === '' || m.reason === filterReason;
    
    const matchesDate = (!startDate || m.date >= startDate) && 
                       (!endDate || m.date <= endDate);

    return matchesEquipment && matchesReason && matchesDate;
  });

  const handleExport = () => {
    alert('Simulando exportação de dados para CSV/Excel. Estrutura pronta para Power BI.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Relatórios Técnicos</h1>
          <p className="text-slate-500">Analise o histórico completo e exporte dados.</p>
        </div>
        <button 
          onClick={handleExport}
          className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 transition-colors"
        >
          <Download size={20} />
          Exportar Dados
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
            <Truck size={16} className="text-slate-400" />
            Equipamento
          </label>
          <select 
            value={filterEquipment}
            onChange={e => setFilterEquipment(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
          >
            <option value="">Todos os Equipamentos</option>
            {data.equipments.map(eq => (
              <option key={eq.id} value={eq.id}>{eq.prefix} - {eq.name}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
            <AlertCircle size={16} className="text-slate-400" />
            Motivo da Falha
          </label>
          <select 
            value={filterReason}
            onChange={e => setFilterReason(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
          >
            <option value="">Todos os Motivos</option>
            <option value="Desgaste">Desgaste</option>
            <option value="Quebra">Quebra</option>
            <option value="Preventiva">Preventiva</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
            <Calendar size={16} className="text-slate-400" />
            Data Início
          </label>
          <input 
            type="date"
            value={startDate}
            onChange={e => setStartDate(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
            <Calendar size={16} className="text-slate-400" />
            Data Fim
          </label>
          <input 
            type="date"
            value={endDate}
            onChange={e => setEndDate(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
          />
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
          <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">Itens Filtrados</p>
          <p className="text-2xl font-bold text-blue-900 mt-1">{filteredMovements.length}</p>
        </div>
        <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
          <p className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Custo no Período</p>
          <p className="text-2xl font-bold text-emerald-900 mt-1">
            {formatCurrency(filteredMovements.reduce((acc, m) => acc + m.cost, 0))}
          </p>
        </div>
        <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
          <p className="text-xs font-bold text-amber-600 uppercase tracking-wider">Média por Item</p>
          <p className="text-2xl font-bold text-amber-900 mt-1">
            {filteredMovements.length ? formatCurrency(filteredMovements.reduce((acc, m) => acc + m.cost, 0) / filteredMovements.length) : 'R$ 0,00'}
          </p>
        </div>
      </div>

      {/* Report Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
          <h3 className="font-bold text-slate-900">Listagem Analítica</h3>
          <span className="text-xs text-slate-500 font-medium">Mostrando {filteredMovements.length} registros</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Equipamento</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Componente</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Data</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Motivo</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Custo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredMovements.map((m) => {
                const eq = data.equipments.find(e => e.id === m.equipmentId);
                return (
                  <tr key={m.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs text-slate-400">#{m.id}</td>
                    <td className="px-6 py-4 font-bold text-slate-900">{eq?.prefix}</td>
                    <td className="px-6 py-4 text-slate-700">{m.component}</td>
                    <td className="px-6 py-4 text-slate-600">{formatDate(m.date)}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-bold ${
                        m.reason === 'Preventiva' ? 'text-emerald-600' :
                        m.reason === 'Quebra' ? 'text-red-600' :
                        'text-amber-600'
                      }`}>
                        {m.reason}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-900">{formatCurrency(m.cost)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
