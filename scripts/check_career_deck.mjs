/** Verify the built career deck with installed Chrome and Node's native CDP client.
 * Run `node scripts/check_career_deck.mjs`; add --export to save the two PDFs.
 * No package install or browser download is required.
 */
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFile, writeFile, mkdir, mkdtemp, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, dirname, extname, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const site = resolve(root, '_site');
const exportFiles = process.argv.includes('--export');
const singleProcess = process.argv.includes('--single-process');
const checkSnapshots = process.argv.includes('--snapshots');
const snapshotURLs = new Set(['preview.html', 'one-page-preview.html'].map(name => pathToFileURL(resolve(root, 'docs/career-deck', name)).href));
const output = exportFiles ? resolve(root, 'assets/career-deck') : tmpdir();
const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.pdf': 'application/pdf' };
// Request interception keeps verification offline while preserving public PDF links.
const origin = 'https://vickyfeliren.com';
let chrome;
let profile;
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));

try {
  assert.ok(existsSync(resolve(site, 'career-deck/index.html')), 'The career deck route must be built.');
  const executable = process.env.CAREER_CHROME_PATH || ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(existsSync);
  assert.ok(executable, 'Set CAREER_CHROME_PATH to an installed Chrome or Chromium executable.');
  profile = await mkdtemp(resolve(tmpdir(), 'career-deck-chrome-'));
  const processFlags = singleProcess ? ['--single-process', '--in-process-gpu', '--no-zygote'] : [];
  chrome = spawn(executable, ['--headless=new', '--no-sandbox', ...processFlags, '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--disable-background-networking', '--remote-debugging-pipe', `--user-data-dir=${profile}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe', 'pipe', 'pipe'] });
  let chromeLog = '';
  chrome.stderr.on('data', data => { chromeLog += data; });
  let sequence = 0;
  const waiting = new Map();
  const errors = new Map();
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
  chrome.on('exit', code => {
    for (const pending of waiting.values()) {
      clearTimeout(pending.timer);
      pending.reject(new Error(`Chrome exited with ${code}. ${chromeLog.slice(-400)}`));
    }
    waiting.clear();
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
      errors.get(message.sessionId)?.push(message.params.exceptionDetails.text);
    } else if (message.method === 'Page.loadEventFired') {
      loads.set(message.sessionId, (loads.get(message.sessionId) || 0) + 1);
    } else if (message.method === 'Fetch.requestPaused') {
      fulfill(message.params, message.sessionId).catch(error => errors.get(message.sessionId)?.push(error.message));
    }
  }
  async function fulfill(request, sessionId) {
    const url = new URL(request.request.url);
    const cleanURL = new URL(url);
    cleanURL.search = '';
    cleanURL.hash = '';
    const snapshot = checkSnapshots && snapshotURLs.has(cleanURL.href);
    if (url.origin !== origin && !snapshot) {
      await send('Fetch.failRequest', { requestId: request.requestId, errorReason: 'BlockedByClient' }, sessionId);
      return;
    }
    try {
      let path = snapshot ? fileURLToPath(cleanURL) : resolve(site, '.' + decodeURIComponent(url.pathname));
      if (!snapshot && !(path === site || path.startsWith(site + sep))) throw new Error('Invalid path');
      if (url.pathname.endsWith('/')) path = resolve(path, 'index.html');
      const body = (await readFile(path)).toString('base64');
      await send('Fetch.fulfillRequest', { requestId: request.requestId, responseCode: 200,
        responseHeaders: [{ name: 'Content-Type', value: mime[extname(path)] || 'application/octet-stream' }], body }, sessionId);
    } catch {
      await send('Fetch.fulfillRequest', { requestId: request.requestId, responseCode: 404, body: Buffer.from('Missing local file').toString('base64') }, sessionId);
    }
  }
  function send(method, params = {}, sessionId) {
    const id = ++sequence;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => { waiting.delete(id); reject(new Error(`CDP timed out on ${method}`)); }, 60000);
      waiting.set(id, { resolve, reject, timer });
      chrome.stdio[3].write(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }) + '\0');
    });
  }
  await send('Browser.getVersion');
  async function page(path = '/career-deck/', width = 1440, theme = 'light', javascript = true, height = 1000) {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    const cdp = (method, params) => send(method, params, sessionId);
    errors.set(sessionId, []);
    loads.set(sessionId, 0);
    await cdp('Page.enable');
    await cdp('Runtime.enable');
    await cdp('Network.enable');
    await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
    await cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    await cdp('Page.addScriptToEvaluateOnNewDocument', { source: `localStorage.setItem('theme', '${theme}');` });
    if (!javascript) await cdp('Emulation.setScriptExecutionDisabled', { value: true });
    async function evaluate(expression) {
      const r = await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result.value;
    }
    async function until(expression) {
      const deadline = Date.now() + 8000;
      while (Date.now() < deadline) { if (await evaluate(expression)) return; await pause(80); }
      throw new Error(`Condition failed: ${expression}`);
    }
    async function navigate(url) {
      const before = loads.get(sessionId);
      await cdp('Page.navigate', { url: new URL(url, origin).href });
      await waitForLoad(before);
    }
    async function waitForLoad(before) {
      const deadline = Date.now() + 15000;
      while (loads.get(sessionId) <= before && Date.now() < deadline) await pause(30);
      assert.ok(loads.get(sessionId) > before, 'Navigation must finish loading.');
      await evaluate('document.fonts.ready.then(() => true)');
    }
    await navigate(path);
    return {
      cdp, evaluate, until, navigate,
      async click(selector) {
        const before = loads.get(sessionId);
        const navigates = await evaluate(`document.querySelector(${JSON.stringify(selector)}).tagName === 'A'`);
        await evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
        if (navigates) await waitForLoad(before);
      },
      async reload() {
        const before = loads.get(sessionId);
        await cdp('Page.reload');
        await waitForLoad(before);
      },
      async key(key, code) {
        await cdp('Input.dispatchKeyEvent', { type: 'keyDown', key, code: key, windowsVirtualKeyCode: code });
        await cdp('Input.dispatchKeyEvent', { type: 'keyUp', key, code: key, windowsVirtualKeyCode: code });
      },
      async screenshot(name, full = false) {
        const metrics = await cdp('Page.getLayoutMetrics');
        const clip = full ? { x: 0, y: 0, width, height: Math.ceil(metrics.cssContentSize.height), scale: 1 } : undefined;
        const { data } = await cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, ...(clip ? { clip } : {}) });
        await writeFile(resolve(tmpdir(), name + '.png'), Buffer.from(data, 'base64'));
      },
      async close() { assert.deepEqual(errors.get(sessionId), [], 'The page must not throw JavaScript errors.'); await send('Target.closeTarget', { targetId }); errors.delete(sessionId); loads.delete(sessionId); }
    };
  }
  const decks = [
    {
      name: 'industry',
      path: '/career-deck/',
      alias: '/career-deck/industry/',
      pdf: 'vicky-feliren-career-deck.pdf',
      slides: ['introduction', 'track-record', 'production-systems', 'decision-intelligence', 'how-i-work', 'first-90-days']
    },
    {
      name: 'research',
      path: '/career-deck/research/',
      pdf: 'vicky-feliren-career-deck-research.pdf',
      slides: ['introduction', 'motivation', 'encp', 'pillars', 'record', 'collaboration']
    },
    {
      name: 'consulting',
      path: '/career-deck/consulting/',
      pdf: 'vicky-feliren-career-deck-consulting.pdf',
      slides: ['introduction', 'client-proof', 'offerings', 'flagship-delivery', 'credibility', 'engagement-model']
    }
  ];

  const overflow = async (p, label = '') => {
    const info = await p.evaluate('({sw: document.documentElement.scrollWidth, iw: innerWidth, bad: [...document.querySelectorAll("*")].filter(n => n.getBoundingClientRect().right > innerWidth + 1).slice(0, 5).map(n => n.tagName + "." + n.className + ":" + Math.round(n.getBoundingClientRect().right))})');
    assert.ok(info.sw <= info.iw + 1, `The page must fit its viewport (${label}): ${JSON.stringify(info)}`);
  };
  const p = await page('/career-deck/');
  await p.until("document.body.classList.contains('is-presenting')");
  await p.key('ArrowRight', 39);
  await p.until("document.querySelector('section.deck-slide.present')?.id === 'track-record'");
  await p.click('[data-deck-next]');
  await p.until("location.hash.includes('production-systems')");
  await p.reload();
  await p.until("document.querySelector('section.deck-slide.present')?.id === 'production-systems'");
  await p.click('[data-deck-previous]');
  await p.until("document.querySelector('section.deck-slide.present')?.id === 'track-record'");
  await p.click('[data-deck-overview]');
  await p.until("document.querySelector('.career-document').classList.contains('overview')");
  await p.key('Escape', 27);
  await p.until("!document.querySelector('.career-document').classList.contains('overview')");
  await p.click('[data-deck-read]');
  await p.until("location.search.includes('view=read') && document.body && !document.body.classList.contains('is-presenting')");
  assert.ok(await p.evaluate("location.hash.includes('track-record')"), 'Mode changes must preserve the current section.');
  await p.evaluate("document.getElementById('decision-intelligence').scrollIntoView({behavior:'instant'})");
  await p.until("location.hash.includes('decision-intelligence')");
  await p.click('[data-deck-present]');
  await p.until("document.querySelector('section.deck-slide.present')?.id === 'decision-intelligence'");
  await overflow(p);
  await p.close();
  console.log('PASS Keyboard, controls, deep links, overview, and reading mode.');

  for (const deck of decks) {
    for (const width of [320, 390, 768, 1024]) {
      for (const theme of ['light', 'dark']) {
        const p = await page(deck.path + '?view=read', width, theme);
        assert.equal(await p.evaluate("[...document.querySelectorAll('section.deck-slide')].filter(n => n.getBoundingClientRect().height > 0).length"), deck.slides.length);
        assert.ok(await p.evaluate("[...document.querySelectorAll('section.deck-slide img')].every(n => n.complete && n.naturalWidth > 0)"), `Artwork must load on ${deck.name}.`);
        if (width <= 390) {
          assert.ok(await p.evaluate(`document.querySelector('.deck-cover-main').getBoundingClientRect().width >= ${width * .7}`), 'Phone copy must use a readable share of the viewport.');
        }
        await overflow(p);
        await p.close();
      }
    }
  }
  for (const javascript of [true, false]) {
    const p = await page('/career-deck/industry/', 390, 'light', javascript);
    assert.equal(await p.evaluate("[...document.querySelectorAll('section.deck-slide')].filter(n => n.getBoundingClientRect().height > 0).length"), 6, 'Phones and browsers without JavaScript must expose all six sections.');
    await overflow(p);
    await p.close();
  }
  console.log('PASS Responsive reading layouts, both themes, and JavaScript fallback across all 3 decks.');
  for (const width of [390, 1280]) {
    const p = await page('/career-deck/one-page/', width);
    assert.equal(await p.evaluate("document.querySelectorAll('[data-summary-proof]').length"), 3);
    await overflow(p);
    await p.screenshot(`career-deck-summary-${width}`, true);
    await p.close();
  }
  console.log('PASS One-page summary on mobile and desktop.');
  for (const deck of decks) {
    for (const size of [[1440, 1000], [1280, 720]]) {
      const p = await page(deck.path, size[0], 'light', true, size[1]);
      await p.until("document.body.classList.contains('is-presenting')");
      for (const id of deck.slides) {
        await p.evaluate(`location.hash = '/${id}'`);
        await p.until(`document.querySelector('section.deck-slide.present')?.id === '${id}'`);
        const clipped = await p.evaluate(`(() => {
          const slide = document.querySelector('section.deck-slide.present'), box = slide.getBoundingClientRect();
          return [...slide.querySelectorAll('h1,h2,h3,p,li,figure,footer')].filter(n => {
            if (!n.getClientRects().length || n.closest('aside.notes')) return false;
            const r = n.getBoundingClientRect();
            return r.bottom > box.bottom + 3 || r.right > box.right + 3 || r.left < box.left - 3;
          }).map(n => n.textContent.slice(0, 80));
        })()`);
        if (size[0] === 1440) await p.screenshot(`career-deck-${deck.name}-${id}`);
        assert.deepEqual(clipped, [], `${deck.name}/${id} must fit at ${size.join('×')}.`);
      }
      await p.close();
    }
  }
  console.log('PASS All slides across Industry, Research, and Consulting fit desktop and laptop screens.');
  await mkdir(output, { recursive: true });
  const pdfJobs = [
    ...decks.map(d => [d.path + '?print-pdf', d.pdf, d.slides.length]),
    ['/career-deck/one-page/', 'vicky-feliren-one-page.pdf', 1]
  ];
  for (const [path, filename, expectedPages] of pdfJobs) {
    const p = await page(path);
    if (path.includes('print-pdf')) await p.until("document.querySelector('.career-document')?.dataset.pdfReady === 'true'");
    await p.cdp('Emulation.setEmulatedMedia', { media: 'print' });
    // Print dialogs can evaluate media queries at Letter width before applying @page.
    await p.cdp('Emulation.setDeviceMetricsOverride', { width: 816, height: 1056, deviceScaleFactor: 1, mobile: false });
    await p.evaluate('new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))');
    if (path.includes('print-pdf')) {
      assert.equal(await p.evaluate("getComputedStyle(document.querySelector('section.deck-slide:not(.deck-cover)')).paddingLeft"), '56px', 'The PDF must preserve slide gutters.');
    }
    const printOverflow = await p.evaluate(`(() => {
      const containers = [...document.querySelectorAll('section.deck-slide, .career-one-page')];
      return containers.flatMap(container => {
        const box = container.getBoundingClientRect();
        return [...container.querySelectorAll('h1,h2,h3,p,li,figure,footer,img')].filter(node => {
          if (!node.getClientRects().length || node.closest('aside.notes')) return false;
          const rect = node.getBoundingClientRect();
          return rect.left < box.left - 2 || rect.right > box.right + 2 || rect.top < box.top - 2 || rect.bottom > box.bottom + 2;
        }).map(node => ({section: container.id || 'summary', text: node.textContent.slice(0, 70)}));
      });
    })()`);
    assert.deepEqual(printOverflow, [], `Printed content must fit inside its page (${filename}).`);
    if (!path.includes('print-pdf')) {
      assert.ok(await p.evaluate("document.querySelector('.one-page-contact').getBoundingClientRect().top >= document.querySelector('.one-page-body').getBoundingClientRect().bottom"), 'Summary contacts must follow the evidence without overlap.');
    }
    assert.ok(await p.evaluate("getComputedStyle(document.querySelector('.career-toolbar')).display === 'none'"), 'Print must omit controls.');
    const { data } = await p.cdp('Page.printToPDF', { printBackground: true, preferCSSPageSize: true });
    const pdf = Buffer.from(data, 'base64');
    const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length;
    assert.equal(pages, expectedPages, `The PDF (${filename}) must have ${expectedPages} pages.`);
    const links = [...pdf.toString('latin1').matchAll(/\/URI\s*\(([^)]*)\)/g)].map(match => match[1]);
    assert.ok(links.some(link => link.startsWith('https://vickyfeliren.com/')), 'PDF links must point to the public website.');
    assert.ok(links.every(link => /^(https:\/\/|mailto:)/.test(link)), 'PDF links must remain useful outside the local preview.');
    await writeFile(resolve(output, filename), pdf);
    await p.close();
  }
  console.log('PASS All 4 PDF layouts exported (Industry, Research, Consulting, One-page).');
  if (checkSnapshots) {
    for (const url of snapshotURLs) {
      const p = await page(url);
      if (url.endsWith('/preview.html')) await p.until("document.body.classList.contains('is-presenting')");
      assert.ok(await p.evaluate("[...document.querySelectorAll('img')].every(n => n.complete && n.naturalWidth > 0)"), 'Offline preview images must load.');
      await p.close();
    }
    console.log('PASS Both offline HTML previews open directly from disk.');
  }
} finally {
  if (chrome && chrome.exitCode === null && chrome.signalCode === null) {
    const exited = new Promise(resolve => chrome.once('exit', resolve));
    chrome.kill('SIGTERM');
    await exited;
  }
  if (profile) await rm(profile, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 });
}
