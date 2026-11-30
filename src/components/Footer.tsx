import {Mail, MapPin, Phone} from 'lucide-react';
import {FormEvent, useState} from 'react';
import {Link} from 'react-router-dom';
import {CONTACT_INFO, buildWhatsAppUrl} from '../data/travelData';
import {useLanguage} from '../lib/i18n';
import {trackEvent} from '../lib/tracking';

export default function Footer() {
  const {t} = useLanguage();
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
        setFeedback(data.error || t('Não foi possível concluir a subscrição.', 'Could not complete subscription.'));
        return;
      }
      trackEvent('newsletter_signup', {source: 'footer'});
      setStatus('success');
      setFeedback(t('Subscrição confirmada! Receberá as melhores tarifas semanais.', 'Subscription confirmed! You will receive our best weekly fares.'));
      setEmail('');
    } catch {
      setStatus('error');
      setFeedback(t('Erro de ligação. Tente novamente em instantes.', 'Connection error. Please try again shortly.'));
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
              className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14A8FF]"
              aria-label="Dolphin Viagens, Turismo e Serviços"
            >
              <img
                src="/assets/aistudio/dolphin-logo-branco-transparente_4cae0164.png"
                alt="Dolphin Viagens, Turismo e Serviços"
                loading="lazy"
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-sm font-semibold text-[#14A8FF]">
              {t('Descubra Moçambique e o Mundo com a Dolphin', 'Discover Mozambique and the World with Dolphin')}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed">
              {t(
                'Agência de viagens acreditada pela IATA em Maputo, especializada em bilhetes aéreos nacionais e internacionais, pacotes turísticos e gestão corporativa.',
                'IATA-accredited travel agency in Maputo specializing in domestic and international flight tickets, tour packages, and corporate travel management.',
              )}
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-[#14A8FF] shrink-0 mt-0.5" />
                <span>{t(CONTACT_INFO.address, CONTACT_INFO.addressEn)}</span>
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
            <h3 className="text-sm font-semibold text-white mb-4">{t('Navegação', 'Navigation')}</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/voos-nacionais" className="hover:text-white transition-colors">
                  {t('Voos Nacionais Moçambique', 'Mozambique Domestic Flights')}
                </Link>
              </li>
              <li>
                <Link to="/voos-internacionais" className="hover:text-white transition-colors">
                  {t('Voos Internacionais', 'International Flights')}
                </Link>
              </li>
              <li>
                <Link to="/pacotes-turisticos" className="hover:text-white transition-colors">
                  {t('Pacotes Turísticos', 'Tour Packages')}
                </Link>
              </li>
              <li>
                <Link to="/sobre-nos" className="hover:text-white transition-colors">
                  {t('Sobre Nós e Certificações', 'About Us & Certifications')}
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white transition-colors">
                  {t('Blog & Guias de Viagem', 'Blog & Travel Guides')}
                </Link>
              </li>
              <li>
                <Link to="/contactos" className="hover:text-white transition-colors">
                  {t('Contactos & Mapa', 'Contacts & Map')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Google Ads / Popular Routes */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">{t('Rotas em Destaque', 'Featured Routes')}</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/lp/bilhetes-lisboa" className="hover:text-white transition-colors">
                  {t('Bilhetes para Lisboa', 'Flights to Lisbon')}
                </Link>
              </li>
              <li>
                <Link to="/lp/bilhetes-joanesburgo" className="hover:text-white transition-colors">
                  {t('Bilhetes para Joanesburgo', 'Flights to Johannesburg')}
                </Link>
              </li>
              <li>
                <Link to="/lp/bilhetes-dubai" className="hover:text-white transition-colors">
                  {t('Bilhetes para Dubai', 'Flights to Dubai')}
                </Link>
              </li>
              <li>
                <Link to="/lp/bilhetes-londres" className="hover:text-white transition-colors">
                  {t('Bilhetes para Londres', 'Flights to London')}
                </Link>
              </li>
              <li>
                <Link to="/lp/promocoes-de-voos" className="hover:text-white transition-colors">
                  {t('Promoções de Voos', 'Flight Deals')}
                </Link>
              </li>
              <li>
                <Link to="/lp/ultima-hora" className="hover:text-white transition-colors">
                  {t('Voos de Última Hora 24h', '24h Last-Minute Flights')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">
              {t('Alertas de Tarifas e Promoções', 'Fare Alerts & Promotions')}
            </h3>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              {t(
                'Receba semanalmente reduções de tarifas aéreas a partir de Maputo e pacotes sazonais.',
                'Receive weekly airfare drops from Maputo and seasonal holiday packages.',
              )}
            </p>
            <form onSubmit={handleNewsletter} className="space-y-2.5">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                {t('Endereço de e-mail', 'Email address')}
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('o.seu@email.co.mz', 'your@email.co.mz')}
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#14A8FF]"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full px-4 py-2.5 rounded-lg bg-[#14A8FF] hover:bg-[#0B84D1] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
              >
                {status === 'loading' ? t('A registar...', 'Subscribing...') : t('Subscrever Alertas', 'Subscribe to Alerts')}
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
                href={buildWhatsAppUrl(
                  t(
                    'Olá Dolphin Viagens! Gostaria de falar com um consultor de viagens.',
                    'Hello Dolphin Viagens! I would like to speak with a travel consultant.',
                  ),
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', {location: 'footer'})}
                className="text-xs font-medium text-[#14A8FF] hover:text-white transition-colors"
              >
                {t('Atendimento direto via WhatsApp →', 'Direct WhatsApp Support →')}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} Dolphin Viagens, Turismo e Serviços · Maputo.{' '}
            {t('Todos os direitos reservados.', 'All rights reserved.')}
          </p>
          <p>{t(CONTACT_INFO.hours, CONTACT_INFO.hoursEn)}</p>
        </div>
      </div>
    </footer>
  );
}
