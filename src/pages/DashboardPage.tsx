import React from 'react';
import { useData } from '../context/DataContext';
import { Measurement } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, Legend 
} from 'recharts';
import { 
  TrendingUp, ArrowDownCircle, Clock, DollarSign, 
  AlertTriangle, CheckCircle2, Activity, AlertCircle 
} from 'lucide-react';
import { formatCurrency } from '../lib/utils';

const StatCard = ({ title, value, icon: Icon, color, subtitle }: any) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <h3 className="text-2xl font-bold mt-1 text-slate-900">{value}</h3>
        {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
    </div>
  </div>
);

export const DashboardPage = () => {
  const { data } = useData();

  // Calculations
  const totalMovements = data.movements.length;
  const totalCost = data.movements.reduce((acc, m) => acc + m.cost, 0);
  
  const preventiveCount = data.movements.filter(m => m.reason === 'Preventiva').length;
  const correctiveCount = data.movements.filter(m => m.reason !== 'Preventiva').length;
  const preventivePercent = totalMovements ? Math.round((preventiveCount / totalMovements) * 100) : 0;

  // Alerts Calculation: Components with wear thresholds
  // wear% = (1 - measureValue / newMeasureValue) * 100
  const equipmentAlerts = data.equipments.map(eq => {
    const eqMeasurements = data.measurements.filter(m => m.equipmentId === eq.id);
    
    // Get latest measurement for each component (type + side)
    const latestByComponent: { [key: string]: Measurement } = {};
    eqMeasurements.forEach(m => {
      const key = `${m.undercarriageType}-${m.side}`;
      if (!latestByComponent[key] || m.hours > latestByComponent[key].hours) {
        latestByComponent[key] = m;
      }
    });

    let maxWear = 0;
    let alertCount = 0;

    Object.keys(latestByComponent).forEach(key => {
      const m = latestByComponent[key];
      const type = data.undercarriageTypes.find(t => t.name === m.undercarriageType);
      if (type && type.newMeasureValue) {
        const wearPercent = (1 - m.measureValue / type.newMeasureValue) * 100;
        maxWear = Math.max(maxWear, wearPercent);
        
        // Count as alert if wear > margin
        const alertMargin = data.systemParameters?.wearAlertMargin || 75;
        if (wearPercent >= alertMargin) {
          alertCount++;
        }
      }
    });

    const alertMargin = data.systemParameters?.wearAlertMargin || 75;
    let color = '#1B6B2F'; // Green (Normal)
    if (maxWear > 90) {
      color = '#ef4444'; // Red (Crítico)
    } else if (maxWear >= alertMargin) {
      color = '#f97316'; // Orange (Alerta)
    }

    return {
      name: eq.prefix,
      alertCount,
      maxWear,
      color,
      hasMeasurements: eqMeasurements.length > 0
    };
  });

  const equipmentsWithAlert = equipmentAlerts.filter(a => a.hasMeasurements && a.alertCount > 0).length;

  // Cost by Equipment (Only those with movements)
  const costByEquipment = data.equipments
    .map(eq => ({
      name: eq.prefix,
      total: data.movements.filter(m => m.equipmentId === eq.id).reduce((acc, m) => acc + m.cost, 0)
    }))
    .filter(d => d.total > 0)
    .sort((a, b) => b.total - a.total);

  // Reason Distribution
  const reasonData = [
    { name: 'Desgaste', value: data.movements.filter(m => m.reason === 'Desgaste').length },
    { name: 'Quebra', value: data.movements.filter(m => m.reason === 'Quebra').length },
    { name: 'Preventiva', value: data.movements.filter(m => m.reason === 'Preventiva').length },
  ];

  const COLORS = ['#1B6B2F', '#ef4444', '#10b981'];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard de Engenharia</h1>
        <p className="text-slate-500">Indicadores de desempenho e gestão de material rodante.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total de Substituições" 
          value={totalMovements} 
          icon={Activity} 
          color="bg-brand-green"
          subtitle="Histórico acumulado"
        />
        <StatCard 
          title="Custo Total" 
          value={formatCurrency(totalCost)} 
          icon={DollarSign} 
          color="bg-emerald-600"
          subtitle="Investimento em manutenção"
        />
        <StatCard 
          title="Manut. Preventiva" 
          value={`${preventivePercent}%`} 
          icon={CheckCircle2} 
          color="bg-indigo-600"
          subtitle={`${preventiveCount} de ${totalMovements} intervenções`}
        />
        <StatCard 
          title="Equipamentos com Alerta" 
          value={equipmentsWithAlert} 
          icon={AlertTriangle} 
          color="bg-orange-500"
          subtitle="Componentes com desgaste > 75%"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Cost Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Custos por Equipamento</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={costByEquipment}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} interval={0} />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tickFormatter={(v) => `R$ ${v.toLocaleString('pt-BR')}`} 
                />
                <Tooltip 
                  formatter={(value: number) => [`R$ ${value.toLocaleString('pt-BR')}`, 'Custo']}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar 
                  dataKey="total" 
                  fill="#1B6B2F" 
                  radius={[4, 4, 0, 0]} 
                  label={{ 
                    position: 'top', 
                    fill: '#64748b', 
                    fontSize: 10, 
                    formatter: (v: number) => v > 0 ? `R$ ${v.toLocaleString('pt-BR')}` : '' 
                  }} 
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Reason Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Motivos de Substituição</h3>
          <div className="h-80 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={reasonData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {reasonData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Alerts Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 lg:col-span-2">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Equipamentos com Alertas de Desgaste por Componente</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={equipmentAlerts.filter(a => a.hasMeasurements)}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} interval={0} />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  allowDecimals={false}
                />
                <Tooltip 
                  formatter={(value: number, name: string) => [
                    value, 
                    name === 'alertCount' ? 'Componentes em Alerta' : name
                  ]}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar 
                  dataKey="alertCount" 
                  name="Alertas" 
                  radius={[4, 4, 0, 0]} 
                  label={{ 
                    position: 'top', 
                    fill: '#64748b', 
                    fontSize: 12
                  }}
                >
                  {equipmentAlerts.filter(a => a.hasMeasurements).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          {/* Legend for Alerts */}
          <div className="flex justify-center gap-8 mt-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#ef4444]" />
              <span className="text-xs text-slate-600 font-medium">Crítico (Desgaste &gt; 90%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#f97316]" />
              <span className="text-xs text-slate-600 font-medium">Alerta (Desgaste {data.systemParameters?.wearAlertMargin || 75}% - 90%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#1B6B2F]" />
              <span className="text-xs text-slate-600 font-medium">Normal (Desgaste &lt; {data.systemParameters?.wearAlertMargin || 75}%)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
