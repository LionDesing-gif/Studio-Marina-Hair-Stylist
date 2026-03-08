import { motion } from 'motion/react';
import { MapPin, Phone, Instagram, Clock, MessageCircle } from 'lucide-react';

export default function Contact({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <section id="contato" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <span className="text-brand-gold uppercase tracking-[0.3em] text-xs font-semibold">
              Onde Estamos
            </span>
            <h2 className="text-4xl md:text-5xl mt-4 mb-12">
              Venha nos <span className="italic">visitar</span>
            </h2>

            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="p-3 bg-brand-cream rounded-xl text-brand-gold">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-2">Endereço</h4>
                  <p className="text-brand-dark/60 leading-relaxed">
                    R. Ameixeiras, 326 - CENTRO<br />
                    Cotia - SP, 06719-052
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="p-3 bg-brand-cream rounded-xl text-brand-gold">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-2">Contato</h4>
                  <p className="text-brand-dark/60 leading-relaxed">
                    WhatsApp: (11) 96646-2521<br />
                    Instagram: @hair.studio.marina
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="p-3 bg-brand-cream rounded-xl text-brand-gold">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-2">Horário</h4>
                  <p className="text-brand-dark/60 leading-relaxed">
                    Terça a Sábado: 09:00 - 18:00<br />
                    Domingo e Segunda: Fechado
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onOpenBooking}
                className="btn-primary flex items-center justify-center space-x-2"
              >
                <MessageCircle size={20} />
                <span>Agendamento Online</span>
              </button>
              <a 
                href="https://wa.me/5511966462521" 
                target="_blank"
                className="btn-outline flex items-center justify-center space-x-2"
              >
                <Phone size={20} />
                <span>WhatsApp Direto</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="h-[500px] rounded-3xl overflow-hidden shadow-2xl border-8 border-brand-cream"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.123456789!2d-46.9189!3d-23.6015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cf076e3e5e5e5d%3A0x5e5e5e5e5e5e5e5e!2sR.%20Ameixeiras%2C%20326%20-%20Centro%2C%20Cotia%20-%20SP%2C%2006719-052!5e0!3m2!1spt-BR!2sbr!4v1710000000000!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
