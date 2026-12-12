import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { askWoodraAdvisor } from './server/woodraAdvisor.ts';

const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = process.cwd();
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const IS_PRODUCTION =
  process.env.NODE_ENV === 'production' || process.env.npm_lifecycle_event === 'start';

async function startServer() {
  const app = express();
  app.disable('x-powered-by');

  app.use(express.json({ limit: '10mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  function sendAdvisorError(res: Response, error: unknown) {
    const err = error as { statusCode?: number; status?: number; message?: string };
    const rawMessage = err?.message || 'Unable to reach Woodra right now. Please try again.';
    let status = err?.statusCode || err?.status || 500;
    let userMessage = rawMessage;

    if (
      rawMessage.includes('API_KEY_INVALID') ||
      rawMessage.includes('PERMISSION_DENIED') ||
      rawMessage.includes('API key not valid')
    ) {
      status = 401;
      userMessage =
        'Your Gemini API key appears invalid or lacks permission. Please verify GEMINI_API_KEY in Settings > Secrets.';
    } else if (rawMessage.includes('RESOURCE_EXHAUSTED') || status === 429) {
      status = 429;
      userMessage =
        'Woodra is temporarily busy due to API rate limits. Please wait a moment and try again.';
    }

    console.error('[Woodra API Error]', rawMessage);
    res.set('Cache-Control', 'no-store');
    res.status(status >= 400 && status < 600 ? status : 500).json({ error: userMessage });
  }

  app.get('/api/woodra-bot/query', async (req: Request, res: Response) => {
    try {
      const q = typeof req.query.q === 'string' ? req.query.q : '';
      const result = await askWoodraAdvisor({ message: q });
      res.set('Cache-Control', 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400');
      res.json(result);
    } catch (error: unknown) {
      sendAdvisorError(res, error);
    }
  });

  app.post('/api/woodra-bot', async (req: Request, res: Response) => {
    try {
      const { message, imageBase64, imageMimeType, history } = req.body ?? {};
      const result = await askWoodraAdvisor({
        message: typeof message === 'string' ? message : '',
        imageBase64: typeof imageBase64 === 'string' ? imageBase64 : undefined,
        imageMimeType: typeof imageMimeType === 'string' ? imageMimeType : undefined,
        history: Array.isArray(history) ? history : undefined,
      });
      res.set('Cache-Control', 'no-store');
      res.json(result);
    } catch (error: unknown) {
      sendAdvisorError(res, error);
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
      },
      appType: 'spa',
    });

    // HMR is disabled in AI Studio preview; short-circuit Vite 8's client WebSocket connect
    // so it never attempts an unreachable :24678 WebSocket or throws an unhandled rejection.
    app.get('/@vite/client', async (_req: Request, res: Response, next: NextFunction) => {
      try {
        const transformed = await vite.transformRequest('/@vite/client');
        if (!transformed) return next();
        const safeCode = transformed.code.replaceAll(
          'await wsTransport.connect(handlers);',
          'return;',
        );
        res
          .status(200)
          .set({
            'Content-Type': 'application/javascript; charset=utf-8',
            'Cache-Control': 'no-store',
          })
          .send(safeCode);
      } catch (err) {
        next(err);
      }
    });

    app.use(vite.middlewares);

    app.use(async (req: Request, res: Response, next: NextFunction) => {
      if (req.method !== 'GET' || req.path.startsWith('/api/')) {
        return next();
      }
      try {
        const templatePath = path.resolve(ROOT_DIR, 'index.html');
        let html = fs.readFileSync(templatePath, 'utf-8');
        html = await vite.transformIndexHtml(req.originalUrl, html);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    app.use(
      '/assets',
      express.static(path.join(DIST_DIR, 'assets'), {
        maxAge: '1y',
        immutable: true,
      }),
    );
    app.use(
      express.static(DIST_DIR, {
        maxAge: '1h',
        setHeaders(res, filePath) {
          if (filePath.endsWith('index.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      }),
    );
    app.get('/{*splat}', (req: Request, res: Response, next: NextFunction) => {
      if (req.path.startsWith('/api/')) {
        return next();
      }
      res.set('Cache-Control', 'no-cache');
      res.sendFile(path.join(DIST_DIR, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Woodra server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[Woodra Server Startup Error]', err);
  process.exit(1);
});
