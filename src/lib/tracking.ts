declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

const GA4_ID = import.meta.env.VITE_GA4_ID as string | undefined;
const GTM_ID = import.meta.env.VITE_GTM_ID as string | undefined;
const META_PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID as string | undefined;
const GADS_ID = import.meta.env.VITE_GADS_ID as string | undefined;
const GADS_LABEL = import.meta.env.VITE_GADS_CONVERSION_LABEL as string | undefined;

let initialized = false;

export function initTracking(): void {
  if (typeof window === 'undefined' || initialized) return;
  initialized = true;
  window.dataLayer = window.dataLayer || [];

  const gtagId = GA4_ID || GADS_ID;
  if (gtagId && gtagId.trim().length > 0) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gtagId.trim())}`;
    document.head.appendChild(script);

    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args as unknown as Record<string, unknown>);
    };
    window.gtag('js', new Date());
    if (GA4_ID) window.gtag('config', GA4_ID.trim());
    if (GADS_ID) window.gtag('config', GADS_ID.trim());
  }

  if (GTM_ID && GTM_ID.trim().length > 0) {
    window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
    const gtmScript = document.createElement('script');
    gtmScript.async = true;
    gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID.trim())}`;
    document.head.appendChild(gtmScript);
  }

  if (META_PIXEL_ID && META_PIXEL_ID.trim().length > 0) {
    const fbqFn = function (...args: unknown[]) {
      (fbqFn as unknown as {queue: unknown[]}).queue.push(args);
    };
    (fbqFn as unknown as {queue: unknown[]; loaded: boolean; version: string}).queue = [];
    (fbqFn as unknown as {loaded: boolean}).loaded = true;
    (fbqFn as unknown as {version: string}).version = '2.0';
    window.fbq = fbqFn;

    const fbScript = document.createElement('script');
    fbScript.async = true;
    fbScript.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(fbScript);

    window.fbq('init', META_PIXEL_ID.trim());
    window.fbq('track', 'PageView');
  }
}

export function trackPageView(path: string, title: string): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'page_view',
    page_path: path,
    page_title: title,
  });
  if (window.gtag && GA4_ID) {
    window.gtag('event', 'page_view', {page_path: path, page_title: title});
  }
  if (window.fbq && META_PIXEL_ID) {
    window.fbq('track', 'PageView');
  }
}

export function trackEvent(
  eventName: string,
  params: Record<string, string | number | boolean | undefined> = {},
): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({event: eventName, ...params});
  if (window.gtag) {
    window.gtag('event', eventName, params);
  }
  if (window.fbq) {
    const metaEvent =
      eventName === 'generate_lead'
        ? 'Lead'
        : eventName === 'flight_search'
          ? 'Search'
          : 'Contact';
    window.fbq('track', metaEvent, params);
  }
}

export function trackGoogleAdsConversion(valueMzn?: number, routeLabel?: string): void {
  if (typeof window === 'undefined') return;
  trackEvent('generate_lead', {
    currency: 'MZN',
    value: valueMzn || 0,
    route: routeLabel || 'general',
  });
  if (window.gtag && GADS_ID && GADS_LABEL) {
    window.gtag('event', 'conversion', {
      send_to: `${GADS_ID.trim()}/${GADS_LABEL.trim()}`,
      value: valueMzn || 0,
      currency: 'MZN',
    });
  }
}
