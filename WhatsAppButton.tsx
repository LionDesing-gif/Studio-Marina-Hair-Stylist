import { motion } from 'motion/react';
import { Scissors, Sparkles, Heart, Star, Zap, Crown } from 'lucide-react';

const services = [
  {
    category: 'Cabelo',
    icon: <Scissors className="text-brand-gold" />,
    items: [
      'Loiro Perfeito',
      'Morena Iluminada',
      'Cortes Modernos',
      'Hidratação de Chantilly',
      'Progressiva & Botox'
    ],
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800'
  },
  {
    category: 'Penteado',
    icon: <Crown className="text-brand-gold" />,
    items: [
      'Penteado Social',
      'Escova Modelada',
      'Penteados para Noivas'
    ],
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=800'
  },
  {
    category: 'Unhas',
    icon: <Sparkles className="text-brand-gold" />,
    items: [
      'Alongamento de Unhas',
      'Manicure & Pedicure',
      'Esmaltação em Gel',
      'Nail Art'
    ],
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800'
  },
  {
    category: 'Olhar',
    icon: <Star className="text-brand-gold" />,
    items: [
      'Design de Sobrancelhas',
      'Limpeza de Sobrancelhas',
      'Henna & Tintura'
    ],
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800'
  },
  {
    category: 'Depilação',
    icon: <Zap className="text-brand-gold" />,
    items: [
      'Depilação de Buço',
      'Axilas & Pernas',
      'Depilação Completa',
      'Cera de Alta Qualidade'
    ],
    image: 'https://images.unsplash.com/photo-1590439471364-192aa70c0b53?auto=format&fit=crop&q=80&w=800'
  }
];

export default function Services({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <section id="servicos" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-brand-gold uppercase tracking-[0.3em] text-xs font-semibold"
          >
            Nossas Especialidades
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl mt-4 mb-6"
          >
            Serviços de <span className="italic">Excelência</span>
          </motion.h2>
          <div className="w-20 h-px bg-brand-gold mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {services.map((service, index) => (
            <motion.div
              key={service.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative h-64 mb-8 overflow-hidden rounded-2xl">
                <img 
                  src={service.image} 
                  alt={service.category}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-brand-dark/40 transition-colors" />
                <div className="absolute bottom-6 left-6 flex items-center space-x-3 text-white">
                  <div className="p-2 bg-white/20 backdrop-blur-md rounded-lg">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-serif">{service.category}</h3>
                </div>
              </div>
              
              <ul className="space-y-4">
                {service.items.map((item) => (
                  <li key={item} className="flex items-center text-brand-dark/70 hover:text-brand-dark transition-colors">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-gold mr-3" />
                    <span className="text-sm font-medium tracking-wide">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <button 
            onClick={onOpenBooking}
            className="btn-primary inline-flex items-center space-x-2"
          >
            <span>Agendar Agora</span>
          </button>
        </div>
      </div>
    </section>
  );
}
