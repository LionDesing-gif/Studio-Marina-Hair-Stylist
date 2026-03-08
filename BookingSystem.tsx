import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="sobre" className="section-padding bg-brand-cream">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800" 
                alt="Ambiente do Salão"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-white p-10 rounded-3xl shadow-xl hidden md:block max-w-xs">
              <p className="text-brand-gold font-serif text-4xl mb-2">5.0</p>
              <p className="text-brand-dark/60 text-sm uppercase tracking-widest font-semibold">Avaliação Google</p>
              <div className="w-12 h-px bg-brand-gold mt-4" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <span className="text-brand-gold uppercase tracking-[0.3em] text-xs font-semibold">
              Nossa História
            </span>
            <h2 className="text-4xl md:text-5xl mt-4 mb-8">
              Onde a <span className="italic">arte</span> encontra o <span className="italic">cuidado</span>
            </h2>
            
            <div className="space-y-6 text-brand-dark/70 leading-relaxed font-light text-lg">
              <p>
                O Studio Marina Hair nasceu do desejo de criar um espaço onde cada mulher se sinta única e valorizada. Localizado no coração de Cotia, oferecemos um ambiente acolhedor e sofisticado.
              </p>
              <p>
                Nossa filosofia baseia-se na excelência técnica e no atendimento personalizado. Somos especialistas em técnicas modernas de coloração, cortes que acompanham as tendências mundiais e tratamentos de alta performance.
              </p>
              <p>
                Acreditamos que a beleza vai além do visual; é uma forma de expressão e confiança. Por isso, utilizamos apenas os melhores produtos do mercado para garantir resultados transformadores e duradouros.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 mt-12">
              <div>
                <h4 className="font-serif text-2xl mb-2">Missão</h4>
                <p className="text-sm text-brand-dark/60">Elevar a autoestima feminina através de serviços de beleza de alta qualidade.</p>
              </div>
              <div>
                <h4 className="font-serif text-2xl mb-2">Valores</h4>
                <p className="text-sm text-brand-dark/60">Profissionalismo, cuidado, inovação e respeito à individualidade.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
