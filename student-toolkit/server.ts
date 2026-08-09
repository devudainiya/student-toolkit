import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';
import { SITE_CONFIG } from './src/config/siteConfig.ts';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { generateRobotsTxt } from './src/lib/seo/robotsTxt.ts';
import {
  generateSitemapIndexXML,
  generatePagesSitemapXML,
  generateCategorySitemapXML,
  generateToolsSitemapXML,
  generateImageSitemapXML,
  generateNewsSitemapXML,
} from './src/lib/seo/sitemaps.ts';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;
app.use(express.json());

// Helper to start server with fallback ports
function startListening(port: number, attempts = 5) {
  app
    .listen(port, '0.0.0.0')
    .once('listening', () => console.log(`[Student Toolkit] Express server listening on http://0.0.0.0:${port}`))
    .once('error', (err: any) => {
      if (err.code === 'EADDRINUSE' && attempts > 0) {
        console.warn(`Port ${port} in use – trying ${port + 1}`);
        startListening(port + 1, attempts - 1);
      } else {
        console.error('Failed to start server:', err);
        process.exit(1);
      }
    });
}

// Initialize Google Gemini API on server-side
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is required for server-side AI generation.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// 1. Health Endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', app: 'Student Toolkit SaaS - Technical SEO Engine', timestamp: new Date().toISOString() });
});

// AI endpoint rate limiter — since there are no user accounts yet, we limit by
// IP address. Without accounts, this is the only line of defense against
// someone scripting requests and running up your Gemini API bill.
const aiRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour window
  max: 15, // max 15 AI generations per IP per hour — tune this once you see real usage
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many AI requests from this device. Please try again later.' },
});

// 2. Server-side AI Generation Endpoint (Gemini 3.6 Flash)
app.post('/api/ai/generate', aiRateLimiter, async (req, res) => {
  try {
    const { prompt, systemInstruction } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction || 'You are an AI assistant in Student Toolkit helping students with academic productivity.',
      },
    });

    return res.json({ text: response.text });
  } catch (error: unknown) {
    console.error('[Server AI Error]', error);
    const message = error instanceof Error ? error.message : 'AI generation error';
    return res.status(500).json({ error: message });
  }
});

// Sample mock tool dataset for server sitemap rendering
const SAMPLE_TOOLS = [
  {
    id: 'gpa-calculator',
    slug: 'gpa-calculator',
    name: 'College GPA Calculator',
    shortDescription: 'Calculate college semester, cumulative, and target GPA.',
    category: 'calculators',
    status: 'active',
    isPopular: true,
  },
  {
    id: 'pdf-merger',
    slug: 'pdf-merger',
    name: 'Client-Side PDF Merger',
    shortDescription: 'Combine multiple PDF documents offline in your browser.',
    category: 'pdf-tools',
    status: 'active',
    isPopular: true,
  },
  {
    id: 'ai-essay-outliner',
    slug: 'ai-essay-outliner',
    name: 'Gemini AI Essay Outliner',
    shortDescription: 'Generate thesis statement and essay outline automatically.',
    category: 'ai-tools',
    status: 'active',
    isPopular: true,
  },
  {
    id: 'word-counter',
    slug: 'word-counter',
    name: 'Academic Word & Readability Counter',
    shortDescription: 'Analyze Flesch-Kincaid readability score and word count.',
    category: 'writing-tools',
    status: 'active',
    isPopular: true,
  },
  {
    id: 'pomodoro-timer',
    slug: 'pomodoro-timer',
    name: 'Pomodoro Study Timer',
    shortDescription: 'Scientifically backed 25/5 focus interval timer.',
    category: 'study-tools',
    status: 'active',
    isPopular: true,
  },
] as any[];

// 3. Technical XML Sitemap Feeds
app.get('/sitemap.xml', (req, res) => {
  res.header('Content-Type', 'application/xml');
  res.send(generateSitemapIndexXML());
});

app.get('/sitemap-pages.xml', (req, res) => {
  res.header('Content-Type', 'application/xml');
  res.send(generatePagesSitemapXML());
});

app.get('/sitemap-categories.xml', (req, res) => {
  res.header('Content-Type', 'application/xml');
  res.send(generateCategorySitemapXML());
});

app.get('/sitemap-tools.xml', (req, res) => {
  res.header('Content-Type', 'application/xml');
  res.send(generateToolsSitemapXML(SAMPLE_TOOLS));
});

app.get('/sitemap-images.xml', (req, res) => {
  res.header('Content-Type', 'application/xml');
  res.send(generateImageSitemapXML(SAMPLE_TOOLS));
});

app.get('/sitemap-news.xml', (req, res) => {
  res.header('Content-Type', 'application/xml');
  res.send(generateNewsSitemapXML());
});

// 4. Dynamic Robots.txt Endpoint
app.get('/robots.txt', (req, res) => {
  res.header('Content-Type', 'text/plain');
  res.send(generateRobotsTxt());
});

// Start Express Server with Vite integration
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  startListening(PORT);
}

startServer();