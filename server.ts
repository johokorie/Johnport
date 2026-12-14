import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const RECIPIENT_EMAIL = 'ameachijohn01@gmail.com';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

const ipSubmissions = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipSubmissions.get(ip);
  if (!entry || entry.resetAt <= now) {
    ipSubmissions.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || 'unknown';
}

function sanitizeHeaderText(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

async function sendViaResend(
  apiKey: string,
  name: string,
  email: string,
  message: string
): Promise<{ ok: boolean; error?: string }> {
  const from = process.env.RESEND_FROM?.trim() || 'Portfolio Contact <onboarding@resend.dev>';
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [RECIPIENT_EMAIL],
      reply_to: email,
      subject: sanitizeHeaderText(`Portfolio inquiry from ${name}`),
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    }),
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    const errBody = await response.text().catch(() => '');
    return { ok: false, error: errBody || `Resend failed (${response.status})` };
  }
  return { ok: true };
}

async function sendViaSmtp(
  user: string,
  pass: string,
  name: string,
  email: string,
  message: string
): Promise<{ ok: boolean; error?: string }> {
  const host = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT?.trim() || '465');
  const transporter = nodemailer.createTransport({
    host,
    port: Number.isFinite(port) ? port : 465,
    secure: port === 465,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"${sanitizeHeaderText(name)}" <${user}>`,
    to: RECIPIENT_EMAIL,
    replyTo: email,
    subject: sanitizeHeaderText(`Portfolio inquiry from ${name}`),
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
  });

  return { ok: true };
}

async function sendViaWeb3Forms(
  accessKey: string,
  name: string,
  email: string,
  message: string
): Promise<{ ok: boolean; error?: string }> {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: accessKey,
      name,
      email,
      message,
      subject: sanitizeHeaderText(`Portfolio inquiry from ${name}`),
      from_name: sanitizeHeaderText(name),
      replyto: email,
    }),
    signal: AbortSignal.timeout(10000),
  });

  const data = (await response.json().catch(() => null)) as {
    success?: boolean;
    message?: string;
  } | null;

  if (!response.ok || !data?.success) {
    return {
      ok: false,
      error: data?.message || `Web3Forms failed (${response.status})`,
    };
  }
  return { ok: true };
}

async function sendViaFormSubmit(
  originUrl: string,
  name: string,
  email: string,
  message: string
): Promise<{ ok: boolean; error?: string }> {
  const response = await fetch(
    `https://formsubmit.co/ajax/${encodeURIComponent(RECIPIENT_EMAIL)}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: originUrl,
        Referer: `${originUrl}/`,
      },
      body: JSON.stringify({
        name,
        email,
        message,
        _subject: sanitizeHeaderText(`Portfolio inquiry from ${name}`),
        _replyto: email,
        _template: 'table',
        _captcha: 'false',
      }),
      signal: AbortSignal.timeout(8000),
    }
  );

  const data = (await response.json().catch(() => null)) as {
    success?: boolean | string;
    message?: string;
  } | null;

  const isConfirmed = data?.success === true || data?.success === 'true';
  if (!response.ok || !isConfirmed) {
    return {
      ok: false,
      error: data?.message || `FormSubmit failed (${response.status})`,
    };
  }
  return { ok: true };
}

async function createApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = getClientIp(req);
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        message: 'Too many messages sent recently. Please try again in a few minutes.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, message: 'Invalid request payload.' });
      return;
    }

    const honeypot = typeof body._honey === 'string' ? body._honey.trim() : '';
    if (honeypot) {
      res.json({ ok: true });
      return;
    }

    const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : '';
    const email = typeof body.email === 'string' ? body.email.trim().slice(0, 254) : '';
    const message = typeof body.message === 'string' ? body.message.trim().slice(0, 5000) : '';

    if (!name || !email || !message) {
      res.status(400).json({
        ok: false,
        message: 'Please fill in your name, email address, and message.',
      });
      return;
    }

    if (!EMAIL_PATTERN.test(email)) {
      res.status(400).json({
        ok: false,
        message: 'Please enter a valid email address.',
      });
      return;
    }

    const resendKey = process.env.RESEND_API_KEY?.trim();
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();
    const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();

    try {
      if (resendKey) {
        const result = await sendViaResend(resendKey, name, email, message);
        if (result.ok) {
          res.json({ ok: true });
          return;
        }
        console.error('Resend error:', result.error);
      }

      if (smtpUser && smtpPass) {
        const result = await sendViaSmtp(smtpUser, smtpPass, name, email, message);
        if (result.ok) {
          res.json({ ok: true });
          return;
        }
      }

      if (web3FormsKey) {
        const result = await sendViaWeb3Forms(web3FormsKey, name, email, message);
        if (result.ok) {
          res.json({ ok: true });
          return;
        }
        console.error('Web3Forms error:', result.error);
      }

      const fallbackOrigin =
        process.env.APP_URL?.trim() || `${req.protocol}://${req.get('host') || 'localhost:3000'}`;
      const formSubmitResult = await sendViaFormSubmit(fallbackOrigin, name, email, message);
      if (formSubmitResult.ok) {
        res.json({ ok: true });
        return;
      }

      console.error('Contact relay unavailable:', formSubmitResult.error);
      const hasConfiguredProvider = Boolean(resendKey || (smtpUser && smtpPass) || web3FormsKey);
      res.status(503).json({
        ok: false,
        needsSetup: !hasConfiguredProvider,
        message: hasConfiguredProvider
          ? 'Email delivery failed on the configured provider. Please check your mail credentials or email directly.'
          : 'Mail relay is temporarily unavailable. Add WEB3FORMS_ACCESS_KEY, RESEND_API_KEY, or SMTP credentials in Secrets, or email directly below.',
      });
    } catch (err) {
      console.error('Contact handler error:', err);
      res.status(500).json({
        ok: false,
        message: 'Unable to send your message right now. Please email me directly below.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.use(/.*/, (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

createApp();
