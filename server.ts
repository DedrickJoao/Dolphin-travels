import dotenv from 'dotenv';
import express, {Request, Response} from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const LEADS_FILE = path.resolve(DATA_DIR, 'leads.json');

interface LeadRecord {
  id: string;
  type: 'quote' | 'package' | 'contact' | 'newsletter';
  createdAt: string;
  payload: Record<string, unknown>;
}

function ensureDataStore(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, {recursive: true});
  }
  if (!fs.existsSync(LEADS_FILE)) {
    fs.writeFileSync(LEADS_FILE, JSON.stringify([], null, 2), 'utf-8');
  }
}

function saveLead(record: LeadRecord): void {
  ensureDataStore();
  if (!LEADS_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  let existing: LeadRecord[] = [];
  try {
    const raw = fs.readFileSync(LEADS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }
  existing.unshift(record);
  fs.writeFileSync(LEADS_FILE, JSON.stringify(existing.slice(0, 500), null, 2), 'utf-8');
}

function isValidEmail(email: unknown): email is string {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && email.length <= 160;
}

function sanitizeText(value: unknown, maxLen = 400): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function generateReferenceCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `DV-2026-${num}`;
}

function getBaseUrl(req: Request): string {
  if (process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL') {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  const proto = req.get('x-forwarded-proto') || req.protocol || 'https';
  const host = req.get('x-forwarded-host') || req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({limit: '100kb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({status: 'ok', service: 'dolphin-viagens'});
  });

  app.post('/api/quotes', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const name = sanitizeText(body.name, 120);
    const phone = sanitizeText(body.phone, 40);
    const email = sanitizeText(body.email, 160);
    const origin = sanitizeText(body.origin, 80);
    const destination = sanitizeText(body.destination, 80);
    const departureDate = sanitizeText(body.departureDate, 30);
    const returnDate = sanitizeText(body.returnDate, 30);
    const cabinClass = sanitizeText(body.cabinClass, 40);
    const passengers = Number(body.passengers) || 1;
    const notes = sanitizeText(body.notes, 800);
    const source = sanitizeText(body.source, 80) || 'website';
    const packageName = sanitizeText(body.packageName, 140);

    if (name.length < 2) {
      res.status(400).json({error: 'Por favor, indique o seu nome completo.'});
      return;
    }
    if (phone.length < 6 && !isValidEmail(email)) {
      res.status(400).json({error: 'Indique um número de telefone/WhatsApp ou e-mail válido.'});
      return;
    }
    if (email && !isValidEmail(email)) {
      res.status(400).json({error: 'Formato de e-mail inválido.'});
      return;
    }

    const reference = generateReferenceCode();
    saveLead({
      id: reference,
      type: packageName ? 'package' : 'quote',
      createdAt: new Date().toISOString(),
      payload: {
        name,
        phone,
        email,
        origin,
        destination,
        departureDate,
        returnDate,
        cabinClass,
        passengers: Math.min(Math.max(1, passengers), 20),
        packageName,
        notes,
        source,
      },
    });

    res.status(201).json({
      success: true,
      reference,
      message: 'Pedido de cotação registado com sucesso. A nossa equipa responde em até 15 minutos.',
    });
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const name = sanitizeText(body.name, 120);
    const email = sanitizeText(body.email, 160);
    const phone = sanitizeText(body.phone, 40);
    const subject = sanitizeText(body.subject, 120);
    const message = sanitizeText(body.message, 1200);

    if (name.length < 2 || !isValidEmail(email) || message.length < 5) {
      res.status(400).json({error: 'Preencha nome, e-mail válido e a sua mensagem.'});
      return;
    }

    const reference = generateReferenceCode();
    saveLead({
      id: reference,
      type: 'contact',
      createdAt: new Date().toISOString(),
      payload: {name, email, phone, subject, message},
    });

    res.status(201).json({
      success: true,
      reference,
      message: 'Mensagem enviada com sucesso. Entraremos em contacto brevemente.',
    });
  });

  app.post('/api/newsletter', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const email = sanitizeText(body.email, 160);
    const source = sanitizeText(body.source, 80) || 'newsletter';

    if (!isValidEmail(email)) {
      res.status(400).json({error: 'Por favor, insira um endereço de e-mail válido.'});
      return;
    }

    const reference = generateReferenceCode();
    saveLead({
      id: reference,
      type: 'newsletter',
      createdAt: new Date().toISOString(),
      payload: {email, source},
    });

    res.status(201).json({
      success: true,
      message: 'Subscrição confirmada! Receberá as melhores tarifas semanais da Dolphin Viagens.',
    });
  });

  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        `Sitemap: ${baseUrl}/sitemap.xml`,
      ].join('\n'),
    );
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const today = new Date().toISOString().split('T')[0];
    const routes = [
      {loc: '/', priority: '1.0', changefreq: 'daily'},
      {loc: '/voos-nacionais', priority: '0.9', changefreq: 'weekly'},
      {loc: '/voos-internacionais', priority: '0.9', changefreq: 'weekly'},
      {loc: '/pacotes-turisticos', priority: '0.9', changefreq: 'weekly'},
      {loc: '/sobre-nos', priority: '0.7', changefreq: 'monthly'},
      {loc: '/blog', priority: '0.8', changefreq: 'weekly'},
      {loc: '/contactos', priority: '0.8', changefreq: 'monthly'},
      {loc: '/lp/bilhetes-lisboa', priority: '0.85', changefreq: 'weekly'},
      {loc: '/lp/bilhetes-joanesburgo', priority: '0.85', changefreq: 'weekly'},
      {loc: '/lp/bilhetes-dubai', priority: '0.85', changefreq: 'weekly'},
      {loc: '/lp/bilhetes-londres', priority: '0.85', changefreq: 'weekly'},
      {loc: '/lp/promocoes-de-voos', priority: '0.85', changefreq: 'daily'},
      {loc: '/lp/ultima-hora', priority: '0.85', changefreq: 'daily'},
      {loc: '/blog/guia-bagagem-voos-internacionais-mocambique', priority: '0.7', changefreq: 'monthly'},
      {loc: '/blog/como-encontrar-bilhetes-baratos-maputo-lisboa', priority: '0.7', changefreq: 'monthly'},
      {loc: '/blog/requisitos-visto-portugal-dubai-londres-mocambicanos', priority: '0.7', changefreq: 'monthly'},
      {loc: '/blog/melhores-praias-bazaruto-vilankulo-mocambique', priority: '0.7', changefreq: 'monthly'},
      {loc: '/blog/promocoes-aereas-trimestre-maputo-johannesburg', priority: '0.7', changefreq: 'weekly'},
      {loc: '/blog/dicas-check-in-viagens-corporativas-africa-austral', priority: '0.7', changefreq: 'monthly'},
    ];

    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...routes.map(
        (r) =>
          `  <url>\n    <loc>${baseUrl}${r.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`,
      ),
      '</urlset>',
    ].join('\n');

    res.type('application/xml').send(xml);
  });

  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, {maxAge: '7d'}));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Dolphin Viagens server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
