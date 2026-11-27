import https from 'node:https';

const KEY = '38cc04654b86de7538e1a00504e2fbb6';
const HOST = 'irisproject.dpdns.org';
const BASE = `https://${HOST}`;

function fetchText(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, (res) => {
        let data = '';
        res.on('data', (c) => (data += c));
        res.on('end', () => resolve(data));
      })
      .on('error', reject);
  });
}

function sendIndexNow(endpoint, payload) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(endpoint);
    const req = https.request(
      {
        hostname: urlObj.hostname,
        path: urlObj.pathname,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Content-Length': Buffer.byteLength(payload),
        },
      },
      (res) => {
        let data = '';
        res.on('data', (c) => (data += c));
        res.on('end', () => {
          resolve({
            endpoint,
            status: res.statusCode,
            body: data || '(accepted)',
          });
        });
      }
    );
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

async function main() {
  const xml = await fetchText(`${BASE}/sitemap.xml`);
  const urls = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) => m[1]);
  console.log(`Extracted ${urls.length} URLs from live sitemap.xml.`);

  const payload = JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `${BASE}/${KEY}.txt`,
    urlList: urls,
  });

  const r1 = await sendIndexNow('https://api.indexnow.org/indexnow', payload);
  console.log('IndexNow result:', r1);
  const r2 = await sendIndexNow('https://www.bing.com/indexnow', payload);
  console.log('Bing result:', r2);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
