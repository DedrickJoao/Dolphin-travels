import {Mail, MapPin, Phone} from 'lucide-react';
import {FormEvent, useState} from 'react';
import {Link} from 'react-router-dom';
import {CONTACT_INFO, buildWhatsAppUrl} from '../data/travelData';
import {trackEvent} from '../lib/tracking';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleNewsletter(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    setFeedback('');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email, source: 'footer_newsletter'}),
      });
      const data = (await res.json()) as {message?: string; error?: string};
      if (!res.ok) {
        setStatus('error');
        setFeedback(data.error || 'Não foi possível concluir a subscrição.');
        return;
      }
      trackEvent('newsletter_signup', {source: 'footer'});
      setStatus('success');
      setFeedback(data.message || 'Subscrição confirmada!');
      setEmail('');
    } catch {
      setStatus('error');
      setFeedback('Erro de ligação. Tente novamente em instantes.');
    }
  }

  return (
    <footer className="bg-[#0B1B2B] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Brand & Contact */}
          <div className="space-y-4">
            <Link
              to="/"
              className="inline-block text-lg font-bold text-white tracking-tight"
              style={{fontFamily: 'Poppins, sans-serif'}}
            >
              Dolphin Viagens, Turismo e Serviços
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Agência de viagens em Maputo especializada em bilhetes aéreos nacionais e internacionais, pacotes turísticos e gestão de viagens corporativas.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-[#14A8FF] shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#14A8FF] shrink-0" />
                <a
                  href={CONTACT_INFO.phoneHref}
                  onClick={() => trackEvent('phone_click', {location: 'footer'})}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#14A8FF] shrink-0" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition-colors">
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Institutional Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Navegação</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/voos-nacionais" className="hover:text-white transition-colors">
                  Voos Nacionais Moçambique
                </Link>
              </li>
              <li>
                <Link to="/voos-internacionais" className="hover:text-white transition-colors">
                  Voos Internacionais
                </Link>
              </li>
              <li>
                <Link to="/pacotes-turisticos" className="hover:text-white transition-colors">
                  Pacotes Turísticos
                </Link>
              </li>
              <li>
                <Link to="/sobre-nos" className="hover:text-white transition-colors">
                  Sobre Nós e Certificações
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white transition-colors">
                  Blog & Guias de Viagem
                </Link>
              </li>
              <li>
                <Link to="/contactos" className="hover:text-white transition-colors">
                  Contactos & Mapa
                </Link>
              </li>
            </ul>
          </div>

          {/* Google Ads / Popular Routes */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Rotas em Destaque</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/lp/bilhetes-lisboa" className="hover:text-white transition-colors">
                  Bilhetes para Lisboa
                </Link>
              </li>
              <li>
                <Link to="/lp/bilhetes-joanesburgo" className="hover:text-white transition-colors">
                  Bilhetes para Joanesburgo
                </Link>
              </li>
              <li>
                <Link to="/lp/bilhetes-dubai" className="hover:text-white transition-colors">
                  Bilhetes para Dubai
                </Link>
              </li>
              <li>
                <Link to="/lp/bilhetes-londres" className="hover:text-white transition-colors">
                  Bilhetes para Londres
                </Link>
              </li>
              <li>
                <Link to="/lp/promocoes-de-voos" className="hover:text-white transition-colors">
                  Promoções de Voos
                </Link>
              </li>
              <li>
                <Link to="/lp/ultima-hora" className="hover:text-white transition-colors">
                  Voos de Última Hora 24h
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Alertas de Tarifas e Promoções</h3>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              Receba semanalmente reduções de tarifas aéreas a partir de Maputo e pacotes sazonais.
            </p>
            <form onSubmit={handleNewsletter} className="space-y-2.5">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Endereço de e-mail
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="o.seu@email.co.mz"
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#14A8FF]"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full px-4 py-2.5 rounded-lg bg-[#14A8FF] hover:bg-[#0B84D1] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
              >
                {status === 'loading' ? 'A registar...' : 'Subscrever Alertas'}
              </button>
              {feedback && (
                <p
                  role="status"
                  className={`text-xs ${status === 'success' ? 'text-emerald-400' : 'text-rose-400'}`}
                >
                  {feedback}
                </p>
              )}
            </form>
            <div className="mt-4">
              <a
                href={buildWhatsAppUrl('Olá Dolphin Viagens! Gostaria de falar com um consultor de viagens.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', {location: 'footer'})}
                className="text-xs font-medium text-[#14A8FF] hover:text-white transition-colors"
              >
                Atendimento direto via WhatsApp →
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} Dolphin Viagens, Turismo e Serviços · Maputo, Moçambique. Todos os direitos reservados.
          </p>
          <p>{CONTACT_INFO.hours}</p>
        </div>
      </div>
    </footer>
  );
}
