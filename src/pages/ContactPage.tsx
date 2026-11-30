import {CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send} from 'lucide-react';
import {FormEvent, useState} from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import MaputoOfficeMap from '../components/MaputoOfficeMap';
import {CONTACT_INFO, buildWhatsAppUrl} from '../data/travelData';
import {useLanguage} from '../lib/i18n';
import {useSeo} from '../lib/seo';
import {trackEvent} from '../lib/tracking';

export default function ContactPage() {
  const {t} = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Cotação de Bilhete Aéreo');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [sentRef, setSentRef] = useState('');

  useSeo({
    title: t(
      'Contactos | Dolphin Viagens Maputo — WhatsApp, Telefone e Localização',
      'Contacts | Dolphin Viagens Maputo — WhatsApp, Phone & Location',
    ),
    description: t(
      'Contacte a Dolphin Viagens na Av. da Marginal nº 3487, CoworkLab Business Center, 3º andar, Maputo. WhatsApp, telefone +258 844418992 e reservas@dolphin.co.mz.',
      'Contact Dolphin Viagens at Av. da Marginal nº 3487, CoworkLab Business Center, 3rd floor, Maputo. WhatsApp, phone +258 844418992 and reservas@dolphin.co.mz.',
    ),
    canonicalPath: '/contactos',
    breadcrumbs: [
      {name: t('Início', 'Home'), url: '/'},
      {name: t('Contactos', 'Contacts'), url: '/contactos'},
    ],
  });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({name, email, phone, subject, message}),
      });
      const data = (await res.json()) as {reference?: string; error?: string};
      if (!res.ok) {
        setError(data.error || t('Verifique os campos obrigatórios.', 'Please check the required fields.'));
        return;
      }
      setSentRef(data.reference || 'DV-CONTACTO');
      trackEvent('generate_lead', {source: 'contact_page', subject});
    } catch {
      setError(t('Erro de ligação ao enviar a mensagem.', 'Connection error sending message.'));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <section className="bg-[#0B1B2B] text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            dark
            items={[
              {name: t('Início', 'Home'), url: '/'},
              {name: t('Contactos', 'Contacts'), url: '/contactos'},
            ]}
          />
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              {t('Contacte a Dolphin Viagens em Maputo', 'Contact Dolphin Viagens in Maputo')}
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              {t(
                'Atendimento presencial na Av. da Marginal nº 3487 (CoworkLab Business Center, 3º andar), chamada direta ou resposta rápida por WhatsApp e e-mail.',
                'Visit us at Av. da Marginal nº 3487 (CoworkLab Business Center, 3rd floor), call us directly, or reach out via WhatsApp and email.',
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={buildWhatsAppUrl(
                  t(
                    'Olá Dolphin Viagens! Gostaria de falar com um consultor.',
                    'Hello Dolphin Viagens! I would like to speak with a travel consultant.',
                  ),
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', {location: 'contact_card'})}
                className="p-5 rounded-xl border border-[#14A8FF]/40 bg-[#14A8FF]/5 hover:bg-[#14A8FF]/10 transition-colors space-y-2"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-[#14A8FF]">
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Click-to-Chat
                </div>
                <div className="text-base font-bold text-[#0B1B2B] tabular-nums">
                  {CONTACT_INFO.phoneDisplay}
                </div>
                <p className="text-xs text-slate-600">{t('Iniciar conversa imediata →', 'Start instant chat →')}</p>
              </a>

              <a
                href={CONTACT_INFO.phoneHref}
                onClick={() => trackEvent('phone_click', {location: 'contact_card'})}
                className="p-5 rounded-xl border border-slate-200 hover:border-[#14A8FF] transition-colors space-y-2"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-[#14A8FF]">
                  <Phone className="w-4 h-4" />
                  {t('Telefone Direto', 'Direct Phone')}
                </div>
                <div className="text-base font-bold text-[#0B1B2B] tabular-nums">
                  {CONTACT_INFO.phoneDisplay}
                </div>
                <p className="text-xs text-slate-600">{t('Atendimento em português e inglês', 'Support in Portuguese & English')}</p>
              </a>

              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="p-5 rounded-xl border border-slate-200 hover:border-[#14A8FF] transition-colors space-y-2"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-[#14A8FF]">
                  <Mail className="w-4 h-4" />
                  {t('E-mail Comercial', 'Booking Email')}
                </div>
                <div className="text-sm font-bold text-[#0B1B2B] break-all">
                  {CONTACT_INFO.email}
                </div>
                <p className="text-xs text-slate-600">{t('Cotações e contas corporativas', 'Quotes & corporate accounts')}</p>
              </a>

              <div className="p-5 rounded-xl border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#14A8FF]">
                  <Clock className="w-4 h-4" />
                  {t('Horário & Escritório', 'Hours & Office')}
                </div>
                <div className="text-xs font-semibold text-[#0B1B2B] leading-relaxed">
                  {t(CONTACT_INFO.hours, CONTACT_INFO.hoursEn)}
                </div>
                <p className="text-xs text-slate-500 flex items-start gap-1">
                  <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{t(CONTACT_INFO.address, CONTACT_INFO.addressEn)}</span>
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-base font-bold text-[#0B1B2B]">
                {t(
                  'Localização no Mapa — Av. da Marginal nº 3487, CoworkLab Business Center, 3º andar',
                  'Map Location — Av. da Marginal nº 3487, CoworkLab Business Center, 3rd floor',
                )}
              </h2>
              <MaputoOfficeMap />
            </div>
          </div>

          <div className="lg:col-span-6">
            {sentRef ? (
              <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#14A8FF]/10 text-[#14A8FF] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-[#0B1B2B]">{t('Mensagem Recebida', 'Message Received')}</h2>
                <p className="text-sm text-slate-600">
                  {t('Referência', 'Reference')} <strong className="tabular-nums">{sentRef}</strong>.{' '}
                  {t('Um consultor responderá em breve.', 'A consultant will reply shortly.')}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSentRef('');
                    setMessage('');
                  }}
                  className="px-5 py-2.5 rounded-lg bg-[#14A8FF] text-white text-xs font-semibold cursor-pointer"
                >
                  {t('Enviar Nova Mensagem', 'Send Another Message')}
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5"
                noValidate
              >
                <div>
                  <h2 className="text-xl font-bold text-[#0B1B2B]">{t('Envie a sua Mensagem', 'Send Us a Message')}</h2>
                  <p className="text-sm text-slate-600 mt-1">
                    {t(
                      'Para viagens em grupo, acordos empresariais ou dúvidas sobre reservas.',
                      'For group travel, corporate accounts, or booking inquiries.',
                    )}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {t('Nome *', 'Name *')}
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {t('Telefone / WhatsApp', 'Phone / WhatsApp')}
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+258 844418992"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {t('E-mail *', 'Email *')}
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-subject" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {t('Assunto', 'Subject')}
                    </label>
                    <select
                      id="c-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm"
                    >
                      <option value="Cotação de Bilhete Aéreo">{t('Cotação de Bilhete Aéreo', 'Flight Ticket Quote')}</option>
                      <option value="Pacotes Turísticos">{t('Pacotes Turísticos', 'Tour Packages')}</option>
                      <option value="Conta Corporativa">{t('Conta Corporativa / Empresa', 'Corporate Account')}</option>
                      <option value="Apoio a Vistos">{t('Apoio a Vistos e Seguro de Viagem', 'Visa & Travel Insurance Support')}</option>
                      <option value="Outro Assunto">{t('Outro Assunto', 'Other')}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="c-msg" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t('Mensagem *', 'Message *')}
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t(
                      'Indique datas, número de passageiros ou detalhes do seu pedido.',
                      'Please include travel dates, passenger count, or request details.',
                    )}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-rose-600">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#14A8FF] hover:bg-[#0B84D1] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? t('A enviar...', 'Sending...') : t('Enviar Mensagem', 'Send Message')}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
