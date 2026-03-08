import { useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar as CalendarIcon, Clock, ChevronRight, CheckCircle2, User, Phone, Scissors, Sparkles, Star, Zap, Crown, Lock, Unlock, Settings } from 'lucide-react';

type Service = {
  id: string;
  name: string;
  duration: string;
  price: string;
  isAvailable: boolean;
};

type Category = {
  id: string;
  name: string;
  icon: ReactNode;
  services: Service[];
};

const initialCategories: Category[] = [
  {
    id: 'cabelo',
    name: 'Cabelo',
    icon: <Scissors size={20} />,
    services: [
      { id: 'loiro', name: 'Loiro Perfeito', duration: '4h', price: '450', isAvailable: true },
      { id: 'morena', name: 'Morena Iluminada', duration: '3h', price: '350', isAvailable: true },
      { id: 'corte', name: 'Corte Moderno', duration: '1h', price: '80', isAvailable: true },
      { id: 'hidratacao', name: 'Hidratação Chantilly', duration: '1h', price: '120', isAvailable: true },
      { id: 'progressiva', name: 'Progressiva / Botox', duration: '2h', price: '200', isAvailable: true },
    ],
  },
  {
    id: 'penteado',
    name: 'Penteado',
    icon: <Crown size={20} />,
    services: [
      { id: 'penteado-social', name: 'Penteado Social', duration: '1.5h', price: '150', isAvailable: true },
      { id: 'escova-modelada', name: 'Escova Modelada', duration: '1h', price: '80', isAvailable: true },
    ],
  },
  {
    id: 'unhas',
    name: 'Unhas',
    icon: <Sparkles size={20} />,
    services: [
      { id: 'alongamento', name: 'Alongamento em Gel', duration: '2h', price: '150', isAvailable: true },
      { id: 'pe-mao', name: 'Pé e Mão Completo', duration: '1.5h', price: '70', isAvailable: true },
      { id: 'manicure', name: 'Manicure', duration: '45min', price: '35', isAvailable: true },
    ],
  },
  {
    id: 'olhar',
    name: 'Olhar',
    icon: <Star size={20} />,
    services: [
      { id: 'sobrancelha', name: 'Design de Sobrancelhas', duration: '45min', price: '50', isAvailable: true },
    ],
  },
  {
    id: 'depilacao',
    name: 'Depilação',
    icon: <Zap size={20} />,
    services: [
      { id: 'buco', name: 'Buço', duration: '15min', price: '20', isAvailable: true },
      { id: 'axila', name: 'Axila', duration: '20min', price: '35', isAvailable: true },
      { id: 'perna-inteira', name: 'Perna Inteira', duration: '45min', price: '80', isAvailable: true },
      { id: 'meia-perna', name: 'Meia Perna', duration: '30min', price: '45', isAvailable: true },
    ],
  },
];

const timeSlots = [
  '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'
];

export default function BookingSystem({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [userData, setUserData] = useState({ name: '', phone: '' });

  const reset = () => {
    setStep(1);
    setSelectedCategory(null);
    setSelectedService(null);
    setSelectedDate('');
    setSelectedTime('');
    setUserData({ name: '', phone: '' });
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const toggleServiceAvailability = (catId: string, serviceId: string) => {
    setCategories(prev => prev.map(cat => {
      if (cat.id !== catId) return cat;
      return {
        ...cat,
        services: cat.services.map(s => {
          if (s.id !== serviceId) return s;
          return { ...s, isAvailable: !s.isAvailable };
        })
      };
    }));
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const isStepValid = () => {
    if (step === 1) return !!selectedCategory;
    if (step === 2) return !!selectedService;
    if (step === 3) return !!selectedDate && !!selectedTime;
    if (step === 4) return userData.name.length > 2 && userData.phone.length > 8;
    return true;
  };

  const getNext7Days = () => {
    const days = [];
    for (let i = 1; i <= 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      // Skip Sundays (0) and Mondays (1) as per business hours
      if (date.getDay() !== 0 && date.getDay() !== 1) {
        days.push(date.toISOString().split('T')[0]);
      }
    }
    return days;
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-brand-dark/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-brand-cream rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="p-6 border-b border-brand-dark/5 flex justify-between items-center bg-white">
              <div>
                <h2 className="text-2xl font-serif font-semibold">Agendamento Online</h2>
                <p className="text-xs text-brand-dark/40 uppercase tracking-widest mt-1">Passo {step} de 5</p>
              </div>
              <button onClick={handleClose} className="p-2 hover:bg-brand-cream rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="text-xl font-serif mb-6">Selecione uma categoria</h3>
                    <div className="grid grid-cols-1 gap-4">
                      {categories.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => { setSelectedCategory(cat); nextStep(); }}
                          className={`flex items-center justify-between p-5 rounded-2xl border-2 transition-all ${
                            selectedCategory?.id === cat.id 
                            ? 'border-brand-gold bg-white shadow-md' 
                            : 'border-transparent bg-white/50 hover:bg-white'
                          }`}
                        >
                          <div className="flex items-center space-x-4">
                            <div className="p-3 bg-brand-cream rounded-xl text-brand-gold">
                              {cat.icon}
                            </div>
                            <span className="font-medium text-lg">{cat.name}</span>
                          </div>
                          <ChevronRight size={20} className="text-brand-dark/20" />
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-xl font-serif">Qual serviço você deseja?</h3>
                      {isAdminMode && (
                        <span className="text-[10px] bg-brand-gold/20 text-brand-gold px-2 py-1 rounded uppercase font-bold">Modo Admin</span>
                      )}
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                      {categories.find(c => c.id === selectedCategory?.id)?.services.map((service) => (
                        <div key={service.id} className="relative group">
                          <button
                            disabled={!service.isAvailable && !isAdminMode}
                            onClick={() => { 
                              if (isAdminMode) {
                                toggleServiceAvailability(selectedCategory!.id, service.id);
                              } else {
                                setSelectedService(service); 
                                nextStep(); 
                              }
                            }}
                            className={`w-full flex items-center justify-between p-5 rounded-2xl border-2 transition-all ${
                              selectedService?.id === service.id 
                              ? 'border-brand-gold bg-white shadow-md' 
                              : !service.isAvailable 
                                ? 'border-transparent bg-brand-dark/5 opacity-50 cursor-not-allowed'
                                : 'border-transparent bg-white/50 hover:bg-white'
                            }`}
                          >
                            <div className="text-left">
                              <p className="font-medium flex items-center gap-2">
                                {service.name}
                                {!service.isAvailable && <Lock size={12} className="text-brand-dark/40" />}
                              </p>
                              <p className="text-xs text-brand-dark/40 uppercase tracking-tighter mt-1">
                                {service.duration} • A partir de R$ {service.price}
                              </p>
                            </div>
                            {isAdminMode ? (
                              <div className={`p-2 rounded-lg ${service.isAvailable ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                                {service.isAvailable ? <Unlock size={16} /> : <Lock size={16} />}
                              </div>
                            ) : (
                              <ChevronRight size={20} className="text-brand-dark/20" />
                            )}
                          </button>
                        </div>
                      ))}
                    </div>
                    {isAdminMode && (
                      <p className="text-[10px] text-brand-dark/40 text-center mt-4">
                        Clique nos serviços para bloquear/desbloquear.
                      </p>
                    )}
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    <div>
                      <h3 className="text-xl font-serif mb-4 flex items-center gap-2">
                        <CalendarIcon size={20} className="text-brand-gold" />
                        Escolha o dia
                      </h3>
                      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                        {getNext7Days().map((date) => (
                          <button
                            key={date}
                            onClick={() => setSelectedDate(date)}
                            className={`flex-shrink-0 w-24 p-4 rounded-2xl border-2 transition-all text-center ${
                              selectedDate === date 
                              ? 'border-brand-gold bg-white shadow-md' 
                              : 'border-transparent bg-white/50 hover:bg-white'
                            }`}
                          >
                            <p className="text-[10px] uppercase tracking-widest text-brand-dark/40 mb-1">
                              {formatDate(date).split(' ')[0]}
                            </p>
                            <p className="text-lg font-bold">{formatDate(date).split(' ')[1]}</p>
                            <p className="text-[10px] uppercase tracking-widest text-brand-dark/40">
                              {formatDate(date).split(' ')[2]}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>

                    <AnimatePresence>
                      {selectedDate && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          <h3 className="text-xl font-serif mb-4 flex items-center gap-2">
                            <Clock size={20} className="text-brand-gold" />
                            Horários disponíveis
                          </h3>
                          <div className="grid grid-cols-4 gap-3">
                            {timeSlots.map((time) => (
                              <button
                                key={time}
                                onClick={() => setSelectedTime(time)}
                                className={`p-3 rounded-xl border-2 transition-all text-sm font-medium ${
                                  selectedTime === time 
                                  ? 'border-brand-gold bg-white shadow-md text-brand-gold' 
                                  : 'border-transparent bg-white/50 hover:bg-white'
                                }`}
                              >
                                {time}
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <h3 className="text-xl font-serif mb-6">Seus dados para contato</h3>
                    <div className="space-y-4">
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark/30" size={20} />
                        <input
                          type="text"
                          placeholder="Seu nome completo"
                          value={userData.name}
                          onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                          className="w-full bg-white border-2 border-transparent focus:border-brand-gold outline-none p-4 pl-12 rounded-2xl transition-all"
                        />
                      </div>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark/30" size={20} />
                        <input
                          type="tel"
                          placeholder="Seu WhatsApp (ex: 11 99999-9999)"
                          value={userData.phone}
                          onChange={(e) => setUserData({ ...userData, phone: e.target.value })}
                          className="w-full bg-white border-2 border-transparent focus:border-brand-gold outline-none p-4 pl-12 rounded-2xl transition-all"
                        />
                      </div>
                    </div>
                    <div className="bg-brand-gold/10 p-4 rounded-2xl border border-brand-gold/20">
                      <p className="text-xs text-brand-dark/60 leading-relaxed">
                        * Enviaremos uma confirmação do seu agendamento via WhatsApp em instantes.
                      </p>
                    </div>
                  </motion.div>
                )}

                {step === 5 && (
                  <motion.div
                    key="step5"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 size={40} />
                    </div>
                    <h3 className="text-3xl font-serif mb-4">Agendamento Solicitado!</h3>
                    <p className="text-brand-dark/60 mb-8 max-w-sm mx-auto">
                      Olá {userData.name.split(' ')[0]}, recebemos seu pedido para o dia {formatDate(selectedDate)} às {selectedTime}.
                    </p>
                    <div className="bg-white p-6 rounded-3xl border border-brand-dark/5 text-left mb-8">
                      <p className="text-xs uppercase tracking-widest text-brand-dark/40 mb-4">Resumo do Pedido</p>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-brand-dark/60">Serviço:</span>
                          <span className="font-semibold">{selectedService?.name}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-brand-dark/60">Data:</span>
                          <span className="font-semibold">{formatDate(selectedDate)} às {selectedTime}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-brand-dark/60">Valor:</span>
                          <span className="font-semibold text-brand-gold">A partir de R$ {selectedService?.price}</span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={handleClose}
                      className="btn-primary w-full"
                    >
                      Voltar ao Início
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer Actions */}
            {step < 5 && (
              <div className="p-6 border-t border-brand-dark/5 bg-white flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <button
                    onClick={step === 1 ? handleClose : prevStep}
                    className="text-sm font-semibold uppercase tracking-widest text-brand-dark/40 hover:text-brand-dark transition-colors"
                  >
                    {step === 1 ? 'Cancelar' : 'Voltar'}
                  </button>
                  {step === 1 && (
                    <button 
                      onClick={() => setIsAdminMode(!isAdminMode)}
                      className={`p-2 rounded-full transition-all ${isAdminMode ? 'bg-brand-gold text-white' : 'text-brand-dark/20 hover:text-brand-dark/40'}`}
                      title="Modo Proprietário"
                    >
                      <Settings size={16} />
                    </button>
                  )}
                </div>
                <button
                  disabled={!isStepValid() || (isAdminMode && step === 2)}
                  onClick={nextStep}
                  className={`btn-primary py-3 px-10 ${(!isStepValid() || (isAdminMode && step === 2)) ? 'opacity-30 cursor-not-allowed grayscale' : ''}`}
                >
                  {step === 4 ? 'Confirmar Agendamento' : 'Próximo'}
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
