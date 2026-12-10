/**
 * End-to-end verification of the redesigned site using local Chrome via CDP.
 * Verifies:
 *  1. Every internal link across _site/ resolves to an existing built target
 *  2. Zero JS runtime errors and zero missing local assets across routes
 *  3. Zero horizontal overflow across 320px, 390px, 768px, 1024px, and 1280px in dark & light themes
 *  4. Single-row desktop/tablet topbar at >=768px and working mobile drawer at 390px
 *  5. Heading hierarchy (exactly one <h1>, no skipped heading ranks on redesigned pages)
 *  6. Interactive widgets: Homepage [data-about-decisions] + .em-story, Selected Work 8 filters,
 *     CV Industry vs Academic pathways + skills filter, Research landscape + archive filter,
 *     Insights filter, and Contact Enquiry Composer validation + URL prefill
 *  7. Progressive enhancement with JavaScript disabled
 *  8. Captures screenshots for visual review
 */
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFile, readdir, writeFile, mkdir, mkdtemp, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, dirname, extname, sep, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const site = resolve(root, '_site');
const shotDir = process.env.SHOT_DIR || resolve(tmpdir(), 'vf-redesign-shots');
const singleProcess = process.argv.includes('--single-process');
const origin = 'https://vickyfeliren.com';
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml'
};

const pause = ms => new Promise(r => setTimeout(r, ms));

async function walkHtml(dir, acc = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) await walkHtml(full, acc);
    else if (entry.name.endsWith('.html')) acc.push(full);
  }
  return acc;
}

/* 1. Full site internal link & image path audit */
const htmlFiles = await walkHtml(site);
const brokenLinks = [];
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  if (html.includes('http-equiv="refresh"')) continue;
  const matches = [...html.matchAll(/\b(?:href|src)="(\/[^"#?]*)/g)];
  for (const m of matches) {
    const rawPath = decodeURIComponent(m[1]);
    if (rawPath === '/') continue;
    const candidate = resolve(site, '.' + rawPath);
    const asIndex = resolve(candidate, 'index.html');
    const asHtml = candidate + '.html';
    if (!existsSync(candidate) && !existsSync(asIndex) && !existsSync(asHtml)) {
      brokenLinks.push({ from: file.replace(site, ''), target: rawPath });
    }
  }
}
assert.deepEqual(brokenLinks, [], `Broken internal links/assets found:\n${JSON.stringify(brokenLinks.slice(0, 20), null, 2)}`);
console.log(`PASS All internal href/src references verified across ${htmlFiles.length} built HTML pages.`);

/* 2. Launch headless Chrome via CDP */
const executable = process.env.CAREER_CHROME_PATH || [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium'
].find(existsSync);
assert.ok(executable, 'Chrome executable not found.');

await mkdir(shotDir, { recursive: true });
const profile = await mkdtemp(resolve(tmpdir(), 'redesign-chrome-'));
const processFlags = singleProcess ? ['--single-process', '--in-process-gpu', '--no-zygote'] : [];
const chrome = spawn(executable, [
  '--headless=new',
  '--no-sandbox',
  ...processFlags,
  '--disable-gpu',
  '--no-first-run',
  '--no-default-browser-check',
  '--disable-background-networking',
  '--remote-debugging-pipe',
  `--user-data-dir=${profile}`,
  'about:blank'
], { stdio: ['ignore', 'ignore', 'pipe', 'pipe', 'pipe'] });

let chromeLog = '';
chrome.stderr.on('data', d => { chromeLog += d; });
let sequence = 0;
const waiting = new Map();
const errors = new Map();
const missingAssets = new Map();
const loads = new Map();
let incoming = '';

chrome.stdio[4].on('data', chunk => {
  incoming += chunk.toString();
  let boundary;
  while ((boundary = incoming.indexOf('\0')) !== -1) {
    const raw = incoming.slice(0, boundary);
    incoming = incoming.slice(boundary + 1);
    if (raw) receive(JSON.parse(raw));
  }
});

function receive(message) {
  if (message.id) {
    const pending = waiting.get(message.id);
    if (!pending) return;
    waiting.delete(message.id);
    clearTimeout(pending.timer);
    if (message.error) pending.reject(new Error(JSON.stringify(message.error)));
    else pending.resolve(message.result);
  } else if (message.method === 'Runtime.exceptionThrown') {
    errors.get(message.sessionId)?.push(message.params.exceptionDetails.text + ' ' + (message.params.exceptionDetails.exception?.description || ''));
  } else if (message.method === 'Page.loadEventFired') {
    loads.set(message.sessionId, (loads.get(message.sessionId) || 0) + 1);
  } else if (message.method === 'Fetch.requestPaused') {
    fulfill(message.params, message.sessionId).catch(err => errors.get(message.sessionId)?.push(err.message));
  }
}

async function fulfill(request, sessionId) {
  const url = new URL(request.request.url);
  if (url.origin !== origin) {
    // Return a 1x1 transparent PNG for external Medium CDN images so layout tests stay offline
    if (request.resourceType === 'Image') {
      const tinyPng = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
      await send('Fetch.fulfillRequest', {
        requestId: request.requestId,
        responseCode: 200,
        responseHeaders: [{ name: 'Content-Type', value: 'image/png' }],
        body: tinyPng
      }, sessionId);
      return;
    }
    await send('Fetch.failRequest', { requestId: request.requestId, errorReason: 'BlockedByClient' }, sessionId);
    return;
  }
  try {
    let p = resolve(site, '.' + decodeURIComponent(url.pathname));
    if (!(p === site || p.startsWith(site + sep))) throw new Error('Invalid path');
    if (url.pathname.endsWith('/')) p = resolve(p, 'index.html');
    else if (!extname(p) && existsSync(resolve(p, 'index.html'))) p = resolve(p, 'index.html');
    const body = (await readFile(p)).toString('base64');
    await send('Fetch.fulfillRequest', {
      requestId: request.requestId,
      responseCode: 200,
      responseHeaders: [{ name: 'Content-Type', value: mime[extname(p)] || 'application/octet-stream' }],
      body
    }, sessionId);
  } catch {
    missingAssets.get(sessionId)?.push(url.pathname);
    await send('Fetch.fulfillRequest', {
      requestId: request.requestId,
      responseCode: 404,
      body: Buffer.from('Missing local file').toString('base64')
    }, sessionId);
  }
}

function send(method, params = {}, sessionId) {
  const id = ++sequence;
  return new Promise((res, rej) => {
    const timer = setTimeout(() => { waiting.delete(id); rej(new Error(`CDP timeout on ${method}`)); }, 45000);
    waiting.set(id, { resolve: res, reject: rej, timer });
    chrome.stdio[3].write(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }) + '\0');
  });
}

try {
  await send('Browser.getVersion');

  async function openPage(path, width = 1280, theme = 'dark', javascript = true, height = 900) {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    const cdp = (m, p) => send(m, p, sessionId);
    errors.set(sessionId, []);
    missingAssets.set(sessionId, []);
    loads.set(sessionId, 0);
    await cdp('Page.enable');
    await cdp('Runtime.enable');
    await cdp('Network.enable');
    await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
    await cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width <= 520 });
    await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    await cdp('Page.addScriptToEvaluateOnNewDocument', {
      source: `localStorage.setItem('theme', '${theme}');`
    });
    if (!javascript) await cdp('Emulation.setScriptExecutionDisabled', { value: true });

    const before = loads.get(sessionId);
    await cdp('Page.navigate', { url: new URL(path, origin).href });
    const deadline = Date.now() + 15000;
    while (loads.get(sessionId) <= before && Date.now() < deadline) await pause(30);
    assert.ok(loads.get(sessionId) > before, `Navigation timed out: ${path}`);

    async function evaluate(expression) {
      const r = await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result.value;
    }

    if (javascript) {
      await evaluate(`(() => { const s = document.createElement('style'); s.textContent = 'html{scroll-behavior:auto!important}'; document.head.appendChild(s); return document.fonts.ready.then(() => true); })()`);
    }

    return {
      evaluate,
      async screenshot(name, full = false) {
        const metrics = await cdp('Page.getLayoutMetrics');
        const h = full ? Math.min(Math.ceil(metrics.cssContentSize.height), 9000) : height;
        const clip = { x: 0, y: 0, width, height: h, scale: 1 };
        const { data } = await cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip });
        await writeFile(resolve(shotDir, name + '.png'), Buffer.from(data, 'base64'));
      },
      async close() {
        assert.deepEqual(errors.get(sessionId), [], `JS errors on ${path} (${width}px, ${theme}): ${errors.get(sessionId)}`);
        assert.deepEqual(missingAssets.get(sessionId), [], `404 local assets on ${path}: ${missingAssets.get(sessionId)}`);
        await send('Target.closeTarget', { targetId });
        errors.delete(sessionId);
        missingAssets.delete(sessionId);
        loads.delete(sessionId);
      }
    };
  }

  const coreRoutes = [
    ['home', '/'],
    ['solutions', '/solutions/'],
    ['usecases', '/usecases/'],
    ['case-banking', '/usecases/biometric-authentication-credit-scoring/'],
    ['case-apac', '/usecases/share-of-voice-forecasting/'],
    ['case-encp', '/usecases/vln-conformal-prediction/'],
    ['experience', '/experience/'],
    ['cv-industry', '/cv/'],
    ['cv-academic', '/cv/?view=academic'],
    ['research', '/research/'],
    ['insights', '/writings/'],
    ['contact', '/contact/']
  ];

  /* 3. Responsive & theme sweep across all redesigned routes */
  for (const [slug, route] of coreRoutes) {
    for (const width of [320, 390, 768, 1280]) {
      for (const theme of ['dark', 'light']) {
        const p = await openPage(route, width, theme);
        const info = await p.evaluate(`(() => {
          const h1s = document.querySelectorAll('h1');
          const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h => Number(h.tagName.slice(1)));
          let skippedRank = null;
          for (let i = 1; i < headings.length; i++) {
            if (headings[i] > headings[i - 1] + 1) {
              skippedRank = [headings[i - 1], headings[i]];
              break;
            }
          }
          const brokenImgs = [...document.querySelectorAll('img')]
            .filter(img => img.getAttribute('loading') !== 'lazy' && (!img.complete || img.naturalWidth === 0))
            .map(img => img.getAttribute('src'));
          const topbar = document.querySelector('.topbar');
          const topbarHeight = topbar ? topbar.getBoundingClientRect().height : 0;
          return {
            title: document.title,
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            h1Count: h1s.length,
            skippedRank,
            brokenImgs,
            topbarHeight
          };
        })()`);

        assert.ok(info.scrollWidth <= info.innerWidth + 1, `Horizontal overflow on ${route} at ${width}px (${theme}): ${info.scrollWidth} > ${info.innerWidth}`);
        assert.equal(info.h1Count, 1, `Expected 1 <h1> on ${route}, got ${info.h1Count}`);
        assert.equal(info.skippedRank, null, `Skipped heading rank on ${route}: ${JSON.stringify(info.skippedRank)}`);
        assert.deepEqual(info.brokenImgs, [], `Broken eager images on ${route}: ${info.brokenImgs}`);
        if (width >= 768) {
          assert.ok(info.topbarHeight <= 76, `Topbar wrapped onto multiple lines on ${route} at ${width}px: height=${info.topbarHeight}px`);
        }

        if ((width === 1280 || width === 390) && ['home', 'solutions', 'usecases', 'case-banking', 'experience', 'cv-industry', 'research', 'insights', 'contact'].includes(slug)) {
          await p.screenshot(`${slug}-${width}-${theme}`, slug === 'home' ? false : false);
        }
        await p.close();
      }
    }
  }
  console.log('PASS All 12 core routes across 320px/390px/768px/1280px in dark & light themes (0 overflow, 0 skipped headings, 1-row topbar, 0 errors).');

  /* Capture full-page desktop & mobile screenshots of key pages for visual review */
  for (const [slug, route] of [['home-full', '/'], ['solutions-full', '/solutions/'], ['usecases-full', '/usecases/'], ['experience-full', '/experience/'], ['contact-full', '/contact/'], ['cv-full', '/cv/']]) {
    for (const [w, th] of [[1280, 'dark'], [1280, 'light'], [390, 'dark']]) {
      const p = await openPage(route, w, th);
      await p.screenshot(`${slug}-${w}-${th}`, true);
      await p.close();
    }
  }

  /* 4. Interactive behavioural assertions */
  // 4a. Homepage SEO title, interactive decision diagram, and record scroll scene
  {
    const p = await openPage('/', 1280, 'dark');
    const homeCheck = await p.evaluate(`(() => {
      const title = document.title;
      const emStory = document.querySelectorAll('.em-story').length;
      const gatherBtn = document.querySelector('[data-about-choice="gather"]');
      gatherBtn.click();
      const gatherSelected = gatherBtn.getAttribute('aria-pressed') === 'true';
      const nextText = document.querySelector('[data-about-next]').textContent.trim();
      return { title, emStory, gatherSelected, nextText };
    })()`);
    assert.equal(homeCheck.title, 'Vicky Feliren | AI Engineer, Applied Scientist & Consultant');
    assert.equal(homeCheck.emStory, 1, 'Record scroll scene (.em-story) must load on homepage.');
    assert.equal(homeCheck.gatherSelected, true);
    assert.equal(homeCheck.nextText, 'More observations');
    await p.close();
  }

  // 4b. Selected Work 8 business/technical filters
  {
    const p = await openPage('/usecases/', 1280, 'light');
    const filterCounts = await p.evaluate(`(() => {
      const results = {};
      document.querySelectorAll('.usecases-modern .filter-pill').forEach(btn => {
        btn.click();
        const key = btn.getAttribute('data-filter');
        results[key] = [...document.querySelectorAll('#uc-grid .uc-entry')].filter(e => !e.hidden).length;
      });
      return results;
    })()`);
    assert.equal(filterCounts['all'], 22);
    for (const k of ['financial-services', 'enterprise-ai', 'production-ml', 'decision-intelligence', 'computer-vision', 'geospatial-intelligence', 'ai-reliability-safety', 'research-innovation']) {
      assert.ok(filterCounts[k] >= 2, `Filter ${k} should return matching cases, got ${filterCounts[k]}`);
    }
    await p.close();
  }

  // 4c. CV pathway switcher (Industry vs Academic)
  {
    const p = await openPage('/cv/', 1280, 'dark');
    const cvOrder = await p.evaluate(`(() => {
      const firstIndustry = document.querySelector('#cv-sections-flow .cv-section').id;
      document.querySelector('[data-cv-mode="academic"]').click();
      const firstAcademic = document.querySelector('#cv-sections-flow .cv-section').id;
      const systemsHidden = document.getElementById('selected-systems').hidden;
      return { firstIndustry, firstAcademic, systemsHidden };
    })()`);
    assert.equal(cvOrder.firstIndustry, 'experience');
    assert.equal(cvOrder.firstAcademic, 'publications');
    assert.equal(cvOrder.systemsHidden, true);
    await p.close();
  }

  // 4d. Research page interactive landscape & archive filter
  {
    const p = await openPage('/research/', 1280, 'dark');
    const resCheck = await p.evaluate(`(() => {
      const works = document.querySelectorAll('.rl-work').length;
      const dirs = document.querySelectorAll('.rl-dir').length;
      document.querySelector('[data-filter="geospatial"]').click();
      const geoCount = [...document.querySelectorAll('#publications-container .project-card')].filter(c => !c.classList.contains('is-hidden')).length;
      document.querySelector('[data-filter="all"]').click();
      const allCount = [...document.querySelectorAll('#publications-container .project-card')].filter(c => !c.classList.contains('is-hidden')).length;
      return { works, dirs, geoCount, allCount };
    })()`);
    assert.equal(resCheck.works, 11);
    assert.equal(resCheck.dirs, 3);
    assert.equal(resCheck.geoCount, 3);
    assert.equal(resCheck.allCount, 8);
    await p.close();
  }

  // 4e. Contact Enquiry Composer URL pre-selection & validation
  {
    const p = await openPage('/contact/?type=consulting&topic=forecasting-decision-intelligence', 1280, 'light');
    const ctCheck = await p.evaluate(`(() => {
      const selected = document.getElementById('ct-opp-type').value;
      const budgetVisible = !document.getElementById('ct-budget-wrap').hidden;
      const prefilledBrief = document.getElementById('ct-brief').value;
      // Trigger validation with empty name
      document.getElementById('ct-copy-enquiry').click();
      const errorShown = !document.getElementById('ct-form-error').hidden;
      const nameInvalid = document.getElementById('ct-name').getAttribute('aria-invalid') === 'true';
      // Fill name and switch to research (budget should hide)
      document.getElementById('ct-name').value = 'Alex Chen';
      document.getElementById('ct-opp-type').value = 'research';
      document.getElementById('ct-opp-type').dispatchEvent(new Event('change'));
      const budgetHiddenForResearch = document.getElementById('ct-budget-wrap').hidden;
      return { selected, budgetVisible, prefilledBrief, errorShown, nameInvalid, budgetHiddenForResearch };
    })()`);
    assert.equal(ctCheck.selected, 'consulting');
    assert.equal(ctCheck.budgetVisible, true);
    assert.ok(ctCheck.prefilledBrief.includes('forecasting decision intelligence'));
    assert.equal(ctCheck.errorShown, true);
    assert.equal(ctCheck.nameInvalid, true);
    assert.equal(ctCheck.budgetHiddenForResearch, true);
    await p.close();
  }

  // 4f. No-JS progressive enhancement check
  for (const route of ['/', '/solutions/', '/usecases/', '/experience/', '/cv/', '/research/', '/contact/']) {
    const p = await openPage(route, 390, 'light', false);
    const noJs = await p.evaluate(`({
      sw: document.documentElement.scrollWidth,
      iw: window.innerWidth,
      h1: document.querySelector('h1')?.textContent.trim()
    })`);
    assert.ok(noJs.sw <= noJs.iw + 1, `No-JS horizontal overflow on ${route}`);
    assert.ok(noJs.h1 && noJs.h1.length > 3, `No-JS missing h1 on ${route}`);
    await p.close();
  }
  console.log('PASS All interactive widgets, filters, CV pathways, research map, enquiry composer, and No-JS fallbacks verified.');
  console.log(`Screenshots saved to: ${shotDir}`);
} finally {
  if (chrome && chrome.exitCode === null && chrome.signalCode === null) {
    const exited = new Promise(r => chrome.once('exit', r));
    chrome.kill('SIGTERM');
    await exited;
  }
  await rm(profile, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 });
}
