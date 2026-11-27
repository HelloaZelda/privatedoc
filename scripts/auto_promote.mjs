// Automated daily promotion script using official platform APIs
// Supports: Bluesky, Mastodon, Telegram Channel, and Dev.to
// Configure secrets in GitHub Repository -> Settings -> Secrets and variables -> Actions

import https from 'node:https';
import { readFileSync } from 'node:fs';

const SITE_URL = 'https://doc.irisproject.dpdns.org';

const PROMO_ITEMS = [
  {
    slug: '/convert/pdf-merge',
    title: 'Merge Multiple PDFs 100% Privately in Your Browser',
    pitch: 'Combine contracts, invoices, and scanned PDFs without uploading sensitive files to any remote server. Powered by client-side pdf-lib.',
    tags: ['pdf', 'privacy', 'webdev', 'productivity'],
  },
  {
    slug: '/convert/pdf-split',
    title: 'Split PDF Pages to ZIP Locally (Zero Uploads)',
    pitch: 'Extract every page of a PDF into separate files and download them in one ZIP archive — 100% offline-capable in your browser.',
    tags: ['pdf', 'privacy', 'opensource', 'tools'],
  },
  {
    slug: '/convert/pdf-to-markdown',
    title: 'Convert PDF to Clean Markdown for Obsidian & RAG',
    pitch: 'Reconstruct headings, paragraphs, and lists from PDFs directly in browser memory. Zero server uploads.',
    tags: ['markdown', 'obsidian', 'pdf', 'ai'],
  },
  {
    slug: '/convert/xlsx-to-markdown',
    title: 'Excel (.xlsx) to Markdown Table in Milliseconds',
    pitch: 'Drop any .xlsx or .xls spreadsheet and get a clean GFM Markdown table instantly without Microsoft Office.',
    tags: ['excel', 'markdown', 'devtools', 'productivity'],
  },
  {
    slug: '/convert/xlsx-to-json',
    title: 'Convert Excel Spreadsheets to JSON Locally',
    pitch: 'Turn business spreadsheets into structured JSON arrays directly inside your browser sandbox.',
    tags: ['excel', 'json', 'webdev', 'javascript'],
  },
  {
    slug: '/convert/webp-to-png',
    title: 'Lossless WebP to PNG Converter (No Size Limits)',
    pitch: 'Decode WebP images to transparent PNGs locally using HTML5 Canvas. No registration, no limits.',
    tags: ['webp', 'png', 'design', 'webdev'],
  },
  {
    slug: '/convert/docx-to-markdown',
    title: 'Clean Word (.docx) to Markdown Without Clutter',
    pitch: 'Strip messy styling from Word documents and export clean Markdown for Notion, GitHub, or Obsidian.',
    tags: ['word', 'markdown', 'writing', 'privacy'],
  },
];

function pickTodayItem() {
  const dayIndex = Math.floor(Date.now() / 86400000) % PROMO_ITEMS.length;
  return PROMO_ITEMS[dayIndex];
}

function requestJson(url, method, headers, bodyObj) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const body = bodyObj ? JSON.stringify(bodyObj) : '';
    const req = https.request(
      {
        hostname: u.hostname,
        path: u.pathname + u.search,
        method,
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'LocalDoc-AutoPromote/1.0',
          ...(body ? { 'Content-Length': Buffer.byteLength(body) } : {}),
          ...headers,
        },
      },
      (res) => {
        let data = '';
        res.on('data', (c) => (data += c));
        res.on('end', () => {
          resolve({ status: res.statusCode, body: data });
        });
      }
    );
    req.on('error', reject);
    if (body) req.write(body);
    req.end();
  });
}

async function postToBluesky(item) {
  const identifier = process.env.BSKY_HANDLE;
  const password = process.env.BSKY_APP_PASSWORD;
  if (!identifier || !password) return 'Skipped Bluesky (BSKY_HANDLE / BSKY_APP_PASSWORD not set)';

  const sessionRes = await requestJson(
    'https://bsky.social/xrpc/com.atproto.server.createSession',
    'POST',
    {},
    { identifier, password }
  );
  if (sessionRes.status !== 200) throw new Error(`Bluesky auth failed: ${sessionRes.body}`);
  const { accessJwt, did } = JSON.parse(sessionRes.body);

  const url = `${SITE_URL}${item.slug}`;
  const hashtags = item.tags.map((t) => `#${t}`).join(' ');
  const text = `${item.title}\n\n${item.pitch}\n\n${url}\n\n${hashtags}`;

  const postRes = await requestJson(
    'https://bsky.social/xrpc/com.atproto.repo.createRecord',
    'POST',
    { Authorization: `Bearer ${accessJwt}` },
    {
      repo: did,
      collection: 'app.bsky.feed.post',
      record: {
        $type: 'app.bsky.feed.post',
        text,
        createdAt: new Date().toISOString(),
      },
    }
  );
  return `Bluesky status ${postRes.status}`;
}

async function postToMastodon(item) {
  const instance = process.env.MASTODON_INSTANCE; // e.g. https://mastodon.social
  const token = process.env.MASTODON_ACCESS_TOKEN;
  if (!instance || !token) return 'Skipped Mastodon (MASTODON_INSTANCE / MASTODON_ACCESS_TOKEN not set)';

  const url = `${SITE_URL}${item.slug}`;
  const hashtags = item.tags.map((t) => `#${t}`).join(' ');
  const status = `${item.title}\n\n${item.pitch}\n\n${url}\n\n${hashtags}`;

  const res = await requestJson(
    `${instance.replace(/\/$/, '')}/api/v1/statuses`,
    'POST',
    { Authorization: `Bearer ${token}` },
    { status, visibility: 'public' }
  );
  return `Mastodon status ${res.status}`;
}

async function postToTelegram(item) {
  const botToken = process.env.TG_BOT_TOKEN;
  const chatId = process.env.TG_CHAT_ID;
  if (!botToken || !chatId) return 'Skipped Telegram (TG_BOT_TOKEN / TG_CHAT_ID not set)';

  const url = `${SITE_URL}${item.slug}`;
  const text = `*${item.title}*\n\n${item.pitch}\n\n[Try it now (100% Client-Side)](${url})`;

  const res = await requestJson(
    `https://api.telegram.org/bot${botToken}/sendMessage`,
    'POST',
    {},
    { chat_id: chatId, text, parse_mode: 'Markdown' }
  );
  return `Telegram status ${res.status}`;
}

async function main() {
  const item = pickTodayItem();
  console.log(`Selected today's promo item: ${item.title} (${SITE_URL}${item.slug})`);

  const results = await Promise.allSettled([
    postToBluesky(item),
    postToMastodon(item),
    postToTelegram(item),
  ]);

  for (const r of results) {
    console.log(r.status === 'fulfilled' ? r.value : `Error: ${r.reason}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
