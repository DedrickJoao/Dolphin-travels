import {ArrowLeft, ArrowRight} from 'lucide-react';
import {useMemo, useState} from 'react';
import {Link, useParams} from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import DestinationImage from '../components/DestinationImage';
import QuoteForm from '../components/QuoteForm';
import {BLOG_ARTICLES, type BlogArticle} from '../data/travelData';
import {useLanguage} from '../lib/i18n';
import {useSeo} from '../lib/seo';

const BLOG_CATEGORIES: Array<'Todos' | BlogArticle['category']> = [
  'Todos',
  'Voos',
  'Turismo',
  'Dicas de Viagem',
  'Vistos',
  'Promoções',
  'Destinos',
];

export default function BlogPage() {
  const {t} = useLanguage();
  const {slug} = useParams<{slug?: string}>();
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | BlogArticle['category']>('Todos');

  const activeArticle = useMemo(
    () => (slug ? BLOG_ARTICLES.find((a) => a.slug === slug) : undefined),
    [slug],
  );

  useSeo(
    activeArticle
      ? {
          title: `${activeArticle.title} | Blog Dolphin Viagens`,
          description: activeArticle.excerpt,
          canonicalPath: `/blog/${activeArticle.slug}`,
          ogImage: activeArticle.image,
          schemaType: 'Article',
          articleMeta: {
            headline: activeArticle.title,
            datePublished: '2026-11-18',
            author: 'Equipa Editorial Dolphin Viagens',
            category: activeArticle.category,
          },
          breadcrumbs: [
            {name: t('Início', 'Home'), url: '/'},
            {name: 'Blog', url: '/blog'},
            {name: activeArticle.title, url: `/blog/${activeArticle.slug}`},
          ],
        }
      : {
          title: t(
            'Blog de Viagens, Vistos e Promoções Aéreas | Dolphin Viagens',
            'Travel Blog, Visas & Flight Deals | Dolphin Viagens',
          ),
          description: t(
            'Guias práticos sobre voos baratos, turismo em Moçambique, requisitos de vistos, bagagem e promoções de passagens aéreas.',
            'Practical guides on cheap flights, Mozambique tourism, visa requirements, baggage rules, and airfare deals.',
          ),
          canonicalPath: '/blog',
          breadcrumbs: [
            {name: t('Início', 'Home'), url: '/'},
            {name: 'Blog', url: '/blog'},
          ],
        },
  );

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'Todos') return BLOG_ARTICLES;
    return BLOG_ARTICLES.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  function translateBlogCat(cat: 'Todos' | BlogArticle['category']) {
    if (cat === 'Todos') return t('Todos', 'All');
    if (cat === 'Voos') return t('Voos', 'Flights');
    if (cat === 'Turismo') return t('Turismo', 'Tourism');
    if (cat === 'Dicas de Viagem') return t('Dicas de Viagem', 'Travel Tips');
    if (cat === 'Vistos') return t('Vistos', 'Visas');
    if (cat === 'Promoções') return t('Promoções', 'Deals');
    if (cat === 'Destinos') return t('Destinos', 'Destinations');
    return cat;
  }

  if (activeArticle) {
    return (
      <main className="bg-white">
        <section className="bg-[#0B1B2B] text-white py-12 lg:py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              dark
              items={[
                {name: t('Início', 'Home'), url: '/'},
                {name: 'Blog', url: '/blog'},
                {name: translateBlogCat(activeArticle.category), url: '/blog'},
              ]}
            />
            <div className="text-xs text-[#14A8FF] font-semibold mb-3">
              {translateBlogCat(activeArticle.category)} <span aria-hidden="true">·</span> {activeArticle.publishedAt}{' '}
              <span aria-hidden="true">·</span> {activeArticle.readTime}
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight">
              {activeArticle.title}
            </h1>
          </div>
        </section>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          <DestinationImage
            src={activeArticle.image}
            alt={activeArticle.title}
            label={activeArticle.category}
            className="w-full h-72 sm:h-96 object-cover rounded-2xl"
          />

          <div className="space-y-5 text-base text-slate-700 leading-relaxed">
            <p className="text-lg font-medium text-[#0B1B2B]">{activeArticle.excerpt}</p>
            {activeArticle.content.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="pt-8 border-t border-slate-200">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#14A8FF] hover:text-[#0B84D1]"
            >
              <ArrowLeft className="w-4 h-4" />
              {t('Voltar para todos os artigos', 'Back to all articles')}
            </Link>
          </div>

          <div className="pt-4">
            <QuoteForm
              compact
              source={`blog_${activeArticle.slug}`}
              title={t('Precisa de ajuda para planear esta viagem?', 'Need help planning this trip?')}
              subtitle={t(
                'Peça uma cotação personalizada aos nossos consultores em Maputo.',
                'Request a tailored quote from our Maputo travel consultants.',
              )}
            />
          </div>
        </article>
      </main>
    );
  }

  return (
    <main>
      <section className="bg-[#0B1B2B] text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            dark
            items={[
              {name: t('Início', 'Home'), url: '/'},
              {name: 'Blog', url: '/blog'},
            ]}
          />
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              {t('Guias de Viagem, Vistos e Dicas de Voos', 'Travel Guides, Visas & Flight Tips')}
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              {t(
                'Conteúdo prático criado pela nossa equipa em Maputo para ajudar a poupar em passagens aéreas e preparar documentos sem imprevistos.',
                'Practical insights prepared by our Maputo team to help you save on airfares and prepare travel documents smoothly.',
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="py-7 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-lg w-fit">
            {BLOG_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-[#14A8FF] text-white'
                    : 'text-slate-600 hover:text-[#0B1B2B] hover:bg-slate-50'
                }`}
              >
                {translateBlogCat(category)}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredArticles.map((article) => (
            <article
              key={article.slug}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col"
            >
              <DestinationImage
                src={article.image}
                alt={article.title}
                label={article.category}
                className="w-full h-52 object-cover"
              />
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="text-xs text-slate-500">
                    <span className="font-semibold text-[#14A8FF]">{translateBlogCat(article.category)}</span>{' '}
                    <span aria-hidden="true">·</span> {article.publishedAt}{' '}
                    <span aria-hidden="true">·</span> {article.readTime}
                  </div>
                  <h2 className="text-lg font-bold text-[#0B1B2B] leading-snug">
                    <Link to={`/blog/${article.slug}`} className="hover:text-[#14A8FF] transition-colors">
                      {article.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{article.excerpt}</p>
                </div>

                <Link
                  to={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14A8FF] hover:text-[#0B84D1] pt-2"
                >
                  {t('Ler artigo completo', 'Read full article')}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
