import {useEffect} from 'react';
import {trackPageView} from './tracking';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  keywords?: string[];
  ogImage?: string;
  breadcrumbs?: BreadcrumbItem[];
  faqs?: FaqItem[];
  schemaType?: 'TravelAgency' | 'Article' | 'Service';
  articleMeta?: {
    headline: string;
    datePublished: string;
    author: string;
    category: string;
  };
}

function setMetaTag(selector: string, attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useSeo(config: SeoConfig): void {
  useEffect(() => {
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${config.canonicalPath}`;
    const imageUrl = config.ogImage
      ? config.ogImage.startsWith('http')
        ? config.ogImage
        : `${origin}${config.ogImage}`
      : `${origin}/src/assets/images/hero_aviation_sky_1796032449894.jpg`;

    document.title = config.title;

    setMetaTag('meta[name="description"]', 'name', 'description', config.description);
    if (config.keywords?.length) {
      setMetaTag('meta[name="keywords"]', 'name', 'keywords', config.keywords.join(', '));
    }

    setMetaTag('meta[property="og:title"]', 'property', 'og:title', config.title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', config.description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', imageUrl);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', config.schemaType === 'Article' ? 'article' : 'website');

    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', config.title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', config.description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const schemas: Record<string, unknown>[] = [
      {
        '@context': 'https://schema.org',
        '@type': ['TravelAgency', 'LocalBusiness'],
        name: 'Dolphin Viagens, Turismo e Serviços',
        foundingDate: '2010',
        memberOf: {
          '@type': 'Organization',
          name: 'IATA (International Air Transport Association)',
        },
        url: origin,
        logo: `${origin}/assets/aistudio/dolphin-logo-transparente_2914a623.png`,
        telephone: '+258 844418992',
        email: 'reservas@dolphin.co.mz',
        priceRange: '$$',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Av. da Marginal nº 3487, CoworkLab Business Center, 3º andar',
          addressLocality: 'Maputo',
          addressRegion: 'Maputo Cidade',
          addressCountry: 'MZ',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: -25.9553,
          longitude: 32.6008,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '08:00',
            closes: '17:30',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Saturday'],
            opens: '08:30',
            closes: '13:00',
          },
        ],
        areaServed: ['MZ', 'PT', 'ZA', 'AE', 'GB', 'CN', 'BR'],
      },
    ];

    if (config.breadcrumbs && config.breadcrumbs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: config.breadcrumbs.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          item: `${origin}${item.url}`,
        })),
      });
    }

    if (config.faqs && config.faqs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: config.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    if (config.articleMeta) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: config.articleMeta.headline,
        datePublished: config.articleMeta.datePublished,
        author: {
          '@type': 'Organization',
          name: config.articleMeta.author,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Dolphin Viagens, Turismo e Serviços',
        },
        articleSection: config.articleMeta.category,
        image: imageUrl,
      });
    }

    let ldScript = document.head.querySelector<HTMLScriptElement>('script[data-dolphin-schema="true"]');
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.type = 'application/ld+json';
      ldScript.setAttribute('data-dolphin-schema', 'true');
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(schemas);

    trackPageView(config.canonicalPath, config.title);
  }, [config]);
}
