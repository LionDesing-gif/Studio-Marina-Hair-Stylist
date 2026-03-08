import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X, Maximize2, Instagram } from 'lucide-react';

const galleryItems = [
  {
    url: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800',
    title: 'Loiro Pérola Luxo',
    category: 'Loiros',
    type: 'image'
  },
  {
    url: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800',
    title: 'Corte Bob Moderno',
    category: 'Cortes',
    type: 'image'
  },
  {
    url: 'https://images.unsplash.com/photo-1610035218391-3c599ee99242?auto=format&fit=crop&q=80&w=800',
    title: 'Morena Iluminada Mel',
    category: 'Loiros',
    type: 'image'
  },
  {
    url: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&q=80&w=800',
    title: 'Tratamento Reconstrutor',
    category: 'Tratamentos',
    type: 'image'
  },
  {
    url: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800',
    title: 'Loiro Platinado',
    category: 'Loiros',
    type: 'video',
    thumbnail: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800'
  },
  {
    url: 'https://images.unsplash.com/photo-1595476108010-b4d1f80d91f1?auto=format&fit=crop&q=80&w=800',
    title: 'Corte em Camadas',
    category: 'Cortes',
    type: 'image'
  },
  {
    url: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&q=80&w=800',
    title: 'Hidratação Profunda',
    category: 'Tratamentos',
    type: 'video',
    thumbnail: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&q=80&w=800'
  },
  {
    url: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=80&w=800',
    title: 'Loiro Dourado',
    category: 'Loiros',
    type: 'image'
  },
  {
    url: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=800',
    title: 'Corte Pixie Stylist',
    category: 'Cortes',
    type: 'image'
  }
];

export default function Gallery() {
  const [filter, setFilter] = useState('Todos');
  const [selectedItem, setSelectedItem] = useState<null | typeof galleryItems[0]>(null);

  const categories = ['Todos', 'Loiros', 'Cortes', 'Tratamentos'];
  
  const filteredItems = filter === 'Todos' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <section id="portfolio" className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand-gold uppercase tracking-[0.3em] text-xs font-semibold"
            >
              Portfólio
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl mt-4"
            >
              Nossas <span className="italic">Transformações</span>
            </motion.h2>
          </div>
          
          <div className="mt-8 md:mt-0 flex flex-wrap gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all border ${
                  filter === cat 
                  ? 'bg-brand-dark text-white border-brand-dark' 
                  : 'bg-transparent text-brand-dark/40 border-brand-dark/10 hover:border-brand-gold hover:text-brand-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                key={item.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="relative aspect-[4/5] overflow-hidden rounded-3xl group cursor-pointer shadow-lg"
                onClick={() => setSelectedItem(item)}
              >
                <img 
                  src={item.type === 'video' ? item.thumbnail : item.url} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="text-brand-gold text-[10px] uppercase tracking-[0.2em] font-bold mb-2 block">{item.category}</span>
                      <h4 className="text-white text-xl font-serif">{item.title}</h4>
                    </div>
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white">
                      {item.type === 'video' ? <Play size={18} fill="currentColor" /> : <Maximize2 size={18} />}
                    </div>
                  </div>
                </div>

                {/* Video Badge */}
                {item.type === 'video' && (
                  <div className="absolute top-4 right-4 bg-brand-dark/40 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse" />
                    Vídeo
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 text-center">
          <a 
            href="https://instagram.com/hair.studio.marina" 
            target="_blank"
            className="inline-flex items-center space-x-4 group"
          >
            <div className="w-12 h-12 bg-brand-cream rounded-full flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-white transition-all">
              <Instagram size={24} />
            </div>
            <div className="text-left">
              <p className="text-xs text-brand-dark/40 uppercase tracking-widest font-bold">Acompanhe no Instagram</p>
              <p className="text-lg font-serif">@hair.studio.marina</p>
            </div>
          </a>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-brand-dark/95 backdrop-blur-xl"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-5xl aspect-video md:aspect-auto md:max-h-[85vh] bg-black rounded-3xl overflow-hidden shadow-2xl"
            >
              <button 
                onClick={() => setSelectedItem(null)}
                className="absolute top-6 right-6 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all"
              >
                <X size={24} />
              </button>

              {selectedItem.type === 'video' ? (
                <div className="w-full h-full flex items-center justify-center bg-brand-dark/40">
                  <div className="text-center p-10">
                    <div className="w-20 h-20 bg-brand-gold rounded-full flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-brand-gold/20">
                      <Play size={32} fill="currentColor" />
                    </div>
                    <h3 className="text-2xl font-serif text-white mb-2">Reproduzindo Transformação</h3>
                    <p className="text-white/40 text-sm uppercase tracking-widest">Este é um vídeo demonstrativo de {selectedItem.title}</p>
                    <div className="mt-8 w-full max-w-md mx-auto h-1 bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="h-full bg-brand-gold"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <img 
                  src={selectedItem.url} 
                  alt={selectedItem.title}
                  className="w-full h-full object-contain"
                />
              )}

              <div className="absolute bottom-0 inset-x-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                <span className="text-brand-gold text-xs uppercase tracking-[0.3em] font-bold mb-2 block">{selectedItem.category}</span>
                <h3 className="text-white text-3xl font-serif">{selectedItem.title}</h3>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
