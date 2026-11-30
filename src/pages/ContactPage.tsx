import {CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send} from 'lucide-react';
import {FormEvent, useState} from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import MaputoOfficeMap from '../components/MaputoOfficeMap';
import {CONTACT_INFO, buildWhatsAppUrl} from '../data/travelData';
import {useSeo} from '../lib/seo';
import {trackEvent} from '../lib/tracking';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Cotação de Bilhete Aéreo');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [sentRef, setSentRef] = useState('');

  useSeo({
    title: 'Contactos | Dolphin Viagens Maputo — WhatsApp, Telefone e Localização',
    description:
      'Contacte a Dolphin Viagens, Turismo e Serviços em Maputo. WhatsApp Click-to-Chat, chamada direta, e-mail, mapa interativo e formulário de atendimento.',
    canonicalPath: '/contactos',
    breadcrumbs: [
      {name: 'Início', url: '/'},
      {name: 'Contactos', url: '/contactos'},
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
        setError(data.error || 'Verifique os campos obrigatórios.');
        return;
      }
      setSentRef(data.reference || 'DV-CONTACTO');
      trackEvent('generate_lead', {source: 'contact_page', subject});
    } catch {
      setError('Erro de ligação ao enviar a mensagem.');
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
              {name: 'Início', url: '/'},
              {name: 'Contactos', url: '/contactos'},
            ]}
          />
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Contacte a Dolphin Viagens em Maputo
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              Atendimento presencial na Baixa de Maputo, chamada direta ou resposta rápida por WhatsApp e e-mail.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Channels + Google Maps */}
          <div className="lg:col-span-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={buildWhatsAppUrl('Olá Dolphin Viagens! Gostaria de falar com um consultor.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', {location: 'contact_card'})}
                className="p-5 rounded-xl border border-[#428386]/40 bg-[#428386]/5 hover:bg-[#428386]/10 transition-colors space-y-2"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-[#428386]">
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Click-to-Chat
                </div>
                <div className="text-base font-bold text-[#0B1B2B] tabular-nums">
                  {CONTACT_INFO.phoneDisplay}
                </div>
                <p className="text-xs text-slate-600">Iniciar conversa imediata →</p>
              </a>

              <a
                href={CONTACT_INFO.phoneHref}
                onClick={() => trackEvent('phone_click', {location: 'contact_card'})}
                className="p-5 rounded-xl border border-slate-200 hover:border-[#14A8FF] transition-colors space-y-2"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-[#14A8FF]">
                  <Phone className="w-4 h-4" />
                  Telefone Direto
                </div>
                <div className="text-base font-bold text-[#0B1B2B] tabular-nums">
                  {CONTACT_INFO.phoneDisplay}
                </div>
                <p className="text-xs text-slate-600 tabular-nums">Fixo: {CONTACT_INFO.secondaryPhone}</p>
              </a>

              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="p-5 rounded-xl border border-slate-200 hover:border-[#14A8FF] transition-colors space-y-2"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-[#14A8FF]">
                  <Mail className="w-4 h-4" />
                  E-mail Comercial
                </div>
                <div className="text-sm font-bold text-[#0B1B2B] break-all">
                  {CONTACT_INFO.email}
                </div>
                <p className="text-xs text-slate-600">Cotações e contas corporativas</p>
              </a>

              <div className="p-5 rounded-xl border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#428386]">
                  <Clock className="w-4 h-4" />
                  Horário de Balcão
                </div>
                <div className="text-xs font-semibold text-[#0B1B2B] leading-relaxed">
                  {CONTACT_INFO.hours}
                </div>
                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  Baixa de Maputo
                </p>
              </div>
            </div>

            {/* Interactive Google Map */}
            <div className="space-y-2">
              <h2 className="text-base font-bold text-[#0B1B2B]">
                Localização no Mapa — Maputo, Moçambique
              </h2>
              <MaputoOfficeMap />
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-6">
            {sentRef ? (
              <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#428386]/10 text-[#428386] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-[#0B1B2B]">Mensagem Recebida</h2>
                <p className="text-sm text-slate-600">
                  Referência <strong className="tabular-nums">{sentRef}</strong>. Um consultor responderá em breve.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSentRef('');
                    setMessage('');
                  }}
                  className="px-5 py-2.5 rounded-lg bg-[#14A8FF] text-white text-xs font-semibold cursor-pointer"
                >
                  Enviar Nova Mensagem
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5"
                noValidate
              >
                <div>
                  <h2 className="text-xl font-bold text-[#0B1B2B]">Envie a sua Mensagem</h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Para viagens em grupo, acordos empresariais ou dúvidas sobre reservas.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Nome *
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
                      Telefone / WhatsApp
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      E-mail *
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
                      Assunto
                    </label>
                    <select
                      id="c-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm"
                    >
                      <option value="Cotação de Bilhete Aéreo">Cotação de Bilhete Aéreo</option>
                      <option value="Pacotes Turísticos">Pacotes Turísticos</option>
                      <option value="Conta Corporativa">Conta Corporativa / Empresa</option>
                      <option value="Apoio a Vistos">Apoio a Vistos e Seguro de Viagem</option>
                      <option value="Outro Assunto">Outro Assunto</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="c-msg" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Mensagem *
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Indique datas, número de passageiros ou detalhes do seu pedido."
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
                  {submitting ? 'A enviar...' : 'Enviar Mensagem'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
