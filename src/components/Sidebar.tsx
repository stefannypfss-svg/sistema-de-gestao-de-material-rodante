import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Truck, Ruler, ArrowLeftRight, FileText, Settings, LogOut, Menu, X, Users } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';

export const Sidebar = () => {
  const { logout, user } = useAuth();
  const location = useLocation();
  const [isOpen, setIsOpen] = React.useState(false);

  const menuItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard', moduleId: 'dashboard' },
    { to: '/equipamentos', icon: Truck, label: 'Equipamentos', moduleId: 'equipments' },
    { to: '/medicoes', icon: Ruler, label: 'Medições', moduleId: 'measurements' },
    { to: '/movimentacoes', icon: ArrowLeftRight, label: 'Movimentações', moduleId: 'movements' },
    { to: '/relatorios', icon: FileText, label: 'Relatórios', moduleId: 'reports' },
    { to: '/usuarios', icon: Users, label: 'Usuários', moduleId: 'users' },
    { to: '/configuracoes', icon: Settings, label: 'Configurações', moduleId: 'settings' },
  ];

  const filteredItems = menuItems.filter(item => 
    !user?.modules || user.modules.includes(item.moduleId)
  );

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-slate-900 text-white rounded-md"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-brand-green text-white transform transition-transform duration-300 ease-in-out lg:translate-x-0 flex flex-col shadow-2xl",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 border-b border-white/10">
          <h1 className="text-xl font-bold tracking-tight text-white">
            Gestão de Material Rodante
          </h1>
          <p className="text-[10px] text-white/60 mt-1 uppercase tracking-widest font-semibold">Sistema de Controle de Desgaste</p>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {filteredItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                location.pathname === item.to 
                  ? "bg-white/20 text-white shadow-lg backdrop-blur-md" 
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              )}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-4 py-3 mb-4 bg-white/5 rounded-xl">
            <div className="w-10 h-10 rounded-full bg-white text-[#1B6B2F] flex items-center justify-center font-bold text-lg shadow-sm">
              {user?.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate text-white">{user?.name}</p>
              <p className="text-xs text-white/60 truncate capitalize">{user?.role}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 text-white/80 hover:bg-red-500/20 hover:text-white rounded-lg transition-all duration-200 font-medium"
          >
            <LogOut size={20} />
            <span>Sair do Sistema</span>
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
        />
      )}
    </>
  );
};
