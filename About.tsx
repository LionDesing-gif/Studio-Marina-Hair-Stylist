import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import BookingSystem from './components/BookingSystem';
import AdminPanel from './components/AdminPanel';
import { Lock, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isAdminView, setIsAdminView] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple mock password for the demo
    if (password === 'admin123') {
      setIsAdminView(true);
      setShowLogin(false);
      setPassword('');
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  if (isAdminView) {
    return <AdminPanel onLogout={() => setIsAdminView(false)} />;
  }

  return (
    <div className="min-h-screen">
      <Navbar onOpenBooking={() => setIsBookingOpen(true)} />
      <main>
        <Hero onOpenBooking={() => setIsBookingOpen(true)} />
        <About />
        <Services onOpenBooking={() => setIsBookingOpen(true)} />
        <Gallery />
        <Testimonials />
        <Contact onOpenBooking={() => setIsBookingOpen(true)} />
      </main>
      <Footer onOpenAdmin={() => setShowLogin(true)} />
      <WhatsAppButton />
      <BookingSystem isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      {/* Admin Login Modal */}
      <AnimatePresence>
        {showLogin && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLogin(false)}
              className="absolute inset-0 bg-brand-dark/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white p-10 rounded-[40px] shadow-2xl"
            >
              <button 
                onClick={() => setShowLogin(false)}
                className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X size={20} />
              </button>

              <div className="text-center mb-10">
                <div className="w-16 h-16 bg-brand-gold/10 text-brand-gold rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <Lock size={32} />
                </div>
                <h2 className="text-2xl font-serif font-bold">Acesso Restrito</h2>
                <p className="text-slate-500 text-sm mt-2">Digite a senha para acessar o painel administrativo.</p>
              </div>

              <form onSubmit={handleAdminLogin} className="space-y-6">
                <div>
                  <input 
                    type="password" 
                    placeholder="Senha de acesso" 
                    className={`w-full bg-slate-50 border-2 ${loginError ? 'border-rose-500' : 'border-transparent focus:border-brand-gold'} outline-none p-4 rounded-2xl transition-all text-center font-bold tracking-widest`}
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setLoginError(false); }}
                    autoFocus
                  />
                  {loginError && (
                    <p className="text-rose-500 text-xs mt-2 text-center font-bold">Senha incorreta. Tente novamente.</p>
                  )}
                </div>
                <button type="submit" className="btn-primary w-full py-4 rounded-2xl shadow-lg shadow-brand-gold/20">
                  Entrar no Painel
                </button>
                <p className="text-[10px] text-slate-400 text-center uppercase tracking-widest">
                  Dica: Use <span className="font-bold text-brand-gold">admin123</span> para o demo
                </p>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
