import { useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Calendar, 
  Scissors, 
  Settings, 
  LogOut, 
  CheckCircle2, 
  Clock, 
  User, 
  Phone, 
  ChevronRight, 
  MoreVertical,
  Search,
  Filter,
  AlertCircle,
  TrendingUp,
  Users,
  DollarSign,
  X
} from 'lucide-react';

// Mock data for bookings
const initialBookings = [
  { id: '1', customer: 'Ana Silva', service: 'Loiro Perfeito', date: '2026-03-10', time: '09:00', status: 'pendente', phone: '11 98888-7777' },
  { id: '2', customer: 'Beatriz Costa', service: 'Manicure', date: '2026-03-10', time: '14:00', status: 'confirmado', phone: '11 97777-6666' },
  { id: '3', customer: 'Carla Oliveira', service: 'Corte Moderno', date: '2026-03-11', time: '10:00', status: 'confirmado', phone: '11 96666-5555' },
  { id: '4', customer: 'Daniela Santos', service: 'Morena Iluminada', date: '2026-03-11', time: '13:00', status: 'cancelado', phone: '11 95555-4444' },
  { id: '5', customer: 'Fernanda Lima', service: 'Progressiva', date: '2026-03-12', time: '09:00', status: 'pendente', phone: '11 94444-3333' },
];

export default function AdminPanel({ onLogout }: { onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'bookings' | 'services' | 'settings'>('dashboard');
  const [bookings, setBookings] = useState(initialBookings);
  const [searchQuery, setSearchQuery] = useState('');

  const stats = [
    { label: 'Agendamentos Hoje', value: '8', icon: <Calendar className="text-blue-500" />, trend: '+2' },
    { label: 'Novos Clientes', value: '12', icon: <Users className="text-purple-500" />, trend: '+5' },
    { label: 'Receita Estimada', value: 'R$ 1.450', icon: <DollarSign className="text-emerald-500" />, trend: '+12%' },
    { label: 'Taxa de Ocupação', value: '85%', icon: <TrendingUp className="text-orange-500" />, trend: '+3%' },
  ];

  const updateBookingStatus = (id: string, status: string) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
  };

  const filteredBookings = bookings.filter(b => 
    b.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.service.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-8">
          <h1 className="text-xl font-serif font-bold text-brand-dark">Studio Marina</h1>
          <p className="text-[10px] uppercase tracking-widest text-slate-400 mt-1">Painel Administrativo</p>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <SidebarLink 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')} 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
          />
          <SidebarLink 
            active={activeTab === 'bookings'} 
            onClick={() => setActiveTab('bookings')} 
            icon={<Calendar size={20} />} 
            label="Agendamentos" 
          />
          <SidebarLink 
            active={activeTab === 'services'} 
            onClick={() => setActiveTab('services')} 
            icon={<Scissors size={20} />} 
            label="Serviços" 
          />
          <SidebarLink 
            active={activeTab === 'settings'} 
            onClick={() => setActiveTab('settings')} 
            icon={<Settings size={20} />} 
            label="Configurações" 
          />
        </nav>

        <div className="p-6 border-t border-slate-100">
          <button 
            onClick={onLogout}
            className="flex items-center space-x-3 text-slate-500 hover:text-rose-600 transition-colors w-full px-4 py-3 rounded-xl hover:bg-rose-50"
          >
            <LogOut size={20} />
            <span className="font-medium">Sair</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-10 sticky top-0 z-10">
          <h2 className="text-xl font-semibold text-slate-800">
            {activeTab === 'dashboard' && 'Visão Geral'}
            {activeTab === 'bookings' && 'Gerenciar Agendamentos'}
            {activeTab === 'services' && 'Catálogo de Serviços'}
            {activeTab === 'settings' && 'Configurações do Studio'}
          </h2>
          
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Buscar..." 
                className="bg-slate-100 border-none rounded-full pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-brand-gold outline-none w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="w-10 h-10 bg-brand-gold rounded-full flex items-center justify-center text-white font-bold">
              M
            </div>
          </div>
        </header>

        <div className="p-10">
          {activeTab === 'dashboard' && (
            <div className="space-y-10">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-slate-50 rounded-2xl">
                        {stat.icon}
                      </div>
                      <span className="text-xs font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-lg">
                        {stat.trend}
                      </span>
                    </div>
                    <p className="text-slate-500 text-sm">{stat.label}</p>
                    <p className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</p>
                  </motion.div>
                ))}
              </div>

              {/* Recent Activity & Quick Actions */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="font-bold text-slate-800">Agendamentos Recentes</h3>
                    <button className="text-brand-gold text-sm font-bold hover:underline">Ver todos</button>
                  </div>
                  <div className="divide-y divide-slate-50">
                    {bookings.slice(0, 5).map((booking) => (
                      <div key={booking.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400">
                            <User size={24} />
                          </div>
                          <div>
                            <p className="font-bold text-slate-800">{booking.customer}</p>
                            <p className="text-xs text-slate-500">{booking.service} • {booking.time}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <StatusBadge status={booking.status} />
                          <button className="p-2 text-slate-400 hover:text-slate-600">
                            <MoreVertical size={18} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-brand-dark text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
                    <div className="relative z-10">
                      <h3 className="text-xl font-serif mb-2">Dica do Dia</h3>
                      <p className="text-brand-cream/60 text-sm leading-relaxed">
                        Você tem 3 agendamentos de Loiro hoje. Lembre-se de conferir o estoque de descolorante.
                      </p>
                    </div>
                    <div className="absolute -right-10 -bottom-10 opacity-10">
                      <Scissors size={150} />
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                    <h3 className="font-bold text-slate-800 mb-4">Ações Rápidas</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <QuickAction icon={<Calendar size={18} />} label="Novo Agendamento" />
                      <QuickAction icon={<Scissors size={18} />} label="Novo Serviço" />
                      <QuickAction icon={<Phone size={18} />} label="Contatar Cliente" />
                      <QuickAction icon={<AlertCircle size={18} />} label="Bloquear Horário" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center space-x-4">
                  <button className="flex items-center space-x-2 px-4 py-2 bg-slate-100 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-200 transition-colors">
                    <Filter size={16} />
                    <span>Filtrar</span>
                  </button>
                  <div className="h-6 w-px bg-slate-200" />
                  <div className="flex space-x-2">
                    <button className="px-3 py-1 text-xs font-bold rounded-lg bg-brand-gold text-white">Todos</button>
                    <button className="px-3 py-1 text-xs font-bold rounded-lg text-slate-500 hover:bg-slate-100">Pendentes</button>
                    <button className="px-3 py-1 text-xs font-bold rounded-lg text-slate-500 hover:bg-slate-100">Confirmados</button>
                  </div>
                </div>
                <button className="bg-brand-dark text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-brand-gold transition-colors">
                  + Novo Agendamento
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50 text-slate-400 text-[10px] uppercase tracking-widest font-bold">
                      <th className="px-8 py-4">Cliente</th>
                      <th className="px-8 py-4">Serviço</th>
                      <th className="px-8 py-4">Data/Hora</th>
                      <th className="px-8 py-4">Status</th>
                      <th className="px-8 py-4">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredBookings.map((booking) => (
                      <tr key={booking.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-8 py-6">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400">
                              <User size={20} />
                            </div>
                            <div>
                              <p className="font-bold text-slate-800">{booking.customer}</p>
                              <p className="text-xs text-slate-400">{booking.phone}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className="text-sm text-slate-600 font-medium">{booking.service}</span>
                        </td>
                        <td className="px-8 py-6">
                          <div className="text-sm">
                            <p className="text-slate-800 font-medium">{new Date(booking.date).toLocaleDateString('pt-BR')}</p>
                            <p className="text-slate-400 text-xs">{booking.time}</p>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <StatusBadge status={booking.status} />
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center space-x-2">
                            {booking.status === 'pendente' && (
                              <button 
                                onClick={() => updateBookingStatus(booking.id, 'confirmado')}
                                className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-colors"
                                title="Confirmar"
                              >
                                <CheckCircle2 size={18} />
                              </button>
                            )}
                            <button 
                              onClick={() => updateBookingStatus(booking.id, 'cancelado')}
                              className="p-2 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-100 transition-colors"
                              title="Cancelar"
                            >
                              <X size={18} />
                            </button>
                            <button className="p-2 bg-slate-50 text-slate-400 rounded-lg hover:bg-slate-100 transition-colors">
                              <MoreVertical size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {(activeTab === 'services' || activeTab === 'settings') && (
            <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-6">
                <AlertCircle size={40} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Em Desenvolvimento</h3>
              <p className="text-slate-500 max-w-xs text-center">
                Esta seção está sendo preparada para oferecer o melhor controle sobre seu Studio.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function SidebarLink({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center space-x-3 w-full px-4 py-3 rounded-xl transition-all ${
        active 
        ? 'bg-brand-dark text-white shadow-lg shadow-brand-dark/20' 
        : 'text-slate-500 hover:bg-slate-100'
      }`}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </button>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    pendente: 'bg-orange-50 text-orange-600 border-orange-100',
    confirmado: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    cancelado: 'bg-rose-50 text-rose-600 border-rose-100',
  }[status as keyof typeof styles];

  return (
    <span className={`text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full border ${styles}`}>
      {status}
    </span>
  );
}

function QuickAction({ icon, label }: { icon: ReactNode, label: string }) {
  return (
    <button className="flex flex-col items-center justify-center p-4 bg-slate-50 rounded-2xl hover:bg-brand-gold hover:text-white transition-all group border border-transparent hover:border-brand-gold">
      <div className="mb-2 text-slate-400 group-hover:text-white transition-colors">
        {icon}
      </div>
      <span className="text-[10px] font-bold uppercase tracking-tighter text-center">{label}</span>
    </button>
  );
}
