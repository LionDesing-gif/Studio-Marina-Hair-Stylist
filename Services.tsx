import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1920" 
          alt="Salão de Beleza"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-brand-dark/40 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-3xl">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-brand-gold uppercase tracking-[0.4em] text-xs font-semibold mb-6 block"
          >
            Studio Marina Hair • Cotia
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white text-6xl md:text-8xl leading-[1.1] mb-8"
          >
            Sua beleza <br />
            <span className="italic font-light">em boas mãos.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-white/80 text-lg md:text-xl mb-12 max-w-xl font-light leading-relaxed"
          >
            Especialistas em loiros, cortes modernos e tratamentos que transformam não apenas o seu visual, mas a sua autoestima.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <button onClick={onOpenBooking} className="btn-primary flex items-center justify-center space-x-3">
              <span>Agendar Horário</span>
              <ArrowRight size={18} />
            </button>
            <a href="#servicos" className="btn-outline border-white text-white hover:bg-white hover:text-brand-dark flex items-center justify-center">
              Ver Serviços
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-4"
      >
        <span className="text-white/40 text-[10px] uppercase tracking-[0.3em] rotate-90 origin-left translate-x-3">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-brand-gold to-transparent" />
      </motion.div>
    </section>
  );
}
