import { Instagram, MapPin, Phone, Mail, Lock } from 'lucide-react';

export default function Footer({ onOpenAdmin }: { onOpenAdmin: () => void }) {
  return (
    <footer className="bg-brand-dark text-brand-cream py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <a href="#home" className="text-3xl font-serif font-semibold tracking-wider mb-6 block">
              STUDIO MARINA <span className="text-brand-gold italic">HAIR</span>
            </a>
            <p className="text-brand-cream/60 text-sm leading-relaxed max-w-xs">
              Transformando olhares e elevando a autoestima no coração de Cotia. Sua beleza é nossa maior inspiração.
            </p>
            <button 
              onClick={onOpenAdmin}
              className="mt-8 text-[10px] uppercase tracking-widest text-brand-cream/20 hover:text-brand-gold transition-colors flex items-center gap-2"
            >
              <Lock size={10} />
              Painel Administrativo
            </button>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6">Links Rápidos</h4>
            <ul className="space-y-4 text-sm text-brand-cream/60">
              <li><a href="#home" className="hover:text-brand-gold transition-colors">Início</a></li>
              <li><a href="#sobre" className="hover:text-brand-gold transition-colors">Sobre Nós</a></li>
              <li><a href="#servicos" className="hover:text-brand-gold transition-colors">Serviços</a></li>
              <li><a href="#portfolio" className="hover:text-brand-gold transition-colors">Portfólio</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6">Serviços</h4>
            <ul className="space-y-4 text-sm text-brand-cream/60">
              <li>Loiros & Mechas</li>
              <li>Cortes Modernos</li>
              <li>Alongamento de Unhas</li>
              <li>Lash Design</li>
              <li>Design de Sobrancelhas</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6">Siga-nos</h4>
            <div className="flex space-x-4 mb-8">
              <a href="https://instagram.com/hair.studio.marina" target="_blank" className="p-3 border border-brand-cream/10 rounded-full hover:bg-brand-gold hover:border-brand-gold transition-all">
                <Instagram size={20} />
              </a>
              <a href="https://wa.me/5511966462521" target="_blank" className="p-3 border border-brand-cream/10 rounded-full hover:bg-brand-gold hover:border-brand-gold transition-all">
                <Phone size={20} />
              </a>
            </div>
            <p className="text-xs text-brand-cream/40 uppercase tracking-widest">
              Cotia, São Paulo
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-brand-cream/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-xs text-brand-cream/40">
            © {new Date().getFullYear()} Studio Marina Hair. Todos os direitos reservados.
          </p>
          <p className="text-xs text-brand-cream/40">
            Desenvolvido com elegância e cuidado.
          </p>
        </div>
      </div>
    </footer>
  );
}
