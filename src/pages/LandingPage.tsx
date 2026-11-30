import {CheckCircle2, MessageCircle, Phone} from 'lucide-react';
import {Link, useParams} from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import QuoteForm from '../components/QuoteForm';
import {CONTACT_INFO, LANDING_PAGES, buildWhatsAppUrl, formatMzn} from '../data/travelData';
import {useSeo} from '../lib/seo';
import {trackEvent} from '../lib/tracking';

export default function LandingPage() {
  const {slug} = useParams<{slug: string}>();
  const config = (slug && LANDING_PAGES[slug]) || LANDING_PAGES['bilhetes-lisboa'];

  useSeo({
    title: config.titleTag,
    description: config.metaDescription,
    canonicalPath: `/lp/${config.slug}`,
    ogImage: config.image,
    faqs: config.faqs,
    breadcrumbs: [
      {name: 'Início', url: '/'},
      {name: 'Campanhas de Voos', url: '/voos-internacionais'},
      {name: config.destinationName, url: `/lp/${config.slug}`},
    ],
  });

  return (
    <main>
      {/* Above-the-Fold Conversion Hero */}
      <section className="relative bg-[#0B1B2B] text-white overflow-hidden">
        <img
          src={config.image}
          alt={config.destinationName}
          referrerPolicy="no-referrer"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B1B2B]/95 via-[#0B1B2B]/85 to-[#0B1B2B]/75"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-5 pt-2">
            <Breadcrumbs
              dark
              items={[
                {name: 'Início', url: '/'},
                {name: 'Voos', url: '/voos-internacionais'},
                {name: config.destinationName, url: `/lp/${config.slug}`},
              ]}
            />
            <p className="text-xs font-semibold text-[#14A8FF]">{config.eyebrow}</p>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight text-white">
              {config.headline}
            </h1>
            <p className="text-base text-slate-200 leading-relaxed">{config.subheadline}</p>

            {/* Key Fare Summary Strip */}
            <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/15">
              <div>
                <div className="text-xs text-slate-400">Tarifa desde</div>
                <div className="text-lg font-bold text-[#14A8FF] tabular-nums">
                  {formatMzn(config.startingPriceMzn)}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-400">Duração média</div>
                <div className="text-sm font-semibold text-white tabular-nums">{config.flightTime}</div>
              </div>
              <div>
                <div className="text-xs text-slate-400">Bagagem</div>
                <div className="text-sm font-semibold text-white">{config.baggage}</div>
              </div>
            </div>

            <ul className="space-y-2.5 text-sm text-slate-200">
              {config.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#14A8FF] shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={buildWhatsAppUrl(
                  `Olá Dolphin Viagens! Vi a campanha de ${config.destinationName} e gostaria de cotação rápida.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', {landing_slug: config.slug})}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#428386] hover:bg-[#326669] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                Cotar no WhatsApp
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                onClick={() => trackEvent('phone_click', {landing_slug: config.slug})}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-semibold transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4" />
                {CONTACT_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <QuoteForm
              source={`gads_lp_${config.slug}`}
              prefill={{
                origin: 'Maputo (MPM)',
                destination:
                  config.destinationCode === 'PROMO' || config.destinationCode === '24H'
                    ? 'Lisboa (LIS)'
                    : `${config.destinationName.split(',')[0]} (${config.destinationCode})`,
              }}
              title={`Pedir Cotação · ${config.destinationName}`}
              subtitle="Resposta prioritária garantida com bloqueio temporário de tarifa."
            />
          </div>
        </div>
      </section>

      {/* Fare Comparison Table */}
      <section className="py-14 bg-white border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#428386] mb-1">Comparativo Transparente</p>
            <h2 className="text-2xl font-bold text-[#0B1B2B]">
              Opções Tarifárias para {config.destinationName}
            </h2>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-4">Categoria de Tarifa</th>
                  <th className="py-3.5 px-4">Companhias</th>
                  <th className="py-3.5 px-4">Bagagem</th>
                  <th className="py-3.5 px-4 text-right">Estimativa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {config.fareRows.map((row) => (
                  <tr key={row.label}>
                    <td className="py-4 px-4 font-semibold text-[#0B1B2B]">{row.label}</td>
                    <td className="py-4 px-4 text-slate-600">{row.airline}</td>
                    <td className="py-4 px-4 text-slate-600">{row.baggage}</td>
                    <td className="py-4 px-4 text-right font-bold text-[#14A8FF] tabular-nums">
                      {row.estimate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-14 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl font-bold text-[#0B1B2B]">
            Perguntas Frequentes sobre {config.destinationName}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {config.faqs.map((faq) => (
              <div key={faq.question} className="bg-white p-6 rounded-xl border border-slate-200 space-y-2">
                <h3 className="text-sm font-bold text-[#0B1B2B]">{faq.question}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200">
            <span className="text-xs text-slate-500">
              Outras campanhas ativas:
            </span>
            <div className="flex flex-wrap gap-3 text-xs font-semibold">
              {Object.values(LANDING_PAGES)
                .filter((lp) => lp.slug !== config.slug)
                .map((lp) => (
                  <Link
                    key={lp.slug}
                    to={`/lp/${lp.slug}`}
                    className="text-[#14A8FF] hover:underline"
                  >
                    {lp.destinationName}
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
