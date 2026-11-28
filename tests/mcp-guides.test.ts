/**
 * The free MCP set-up guides (/automation/guides/claude, /codex, /gemini) and
 * the way into them from /automation.
 *
 * What these pin, each from a mistake caught before it shipped:
 *  - the Google servers read GOOGLE_CLOUD_PROJECT (GOOGLE_PROJECT_ID is ignored);
 *  - Windows PowerShell drops a bare `--` for tools npm installs, so every
 *    command writes it quoted, '--';
 *  - the two npm-installed servers start through `cmd /c` on Windows;
 *  - the Google Ads server is not read-only (asset and label tools), so the
 *    read-only step switches its write tools off along with Play's and
 *    RevenueCat's;
 *  - every help note leads to the contact form, and nothing asks for a key;
 *  - the guides say they are not the E2E Apps server.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { GUIDES, READ_TOOLS, CLAUDE_DENY, HELP_HREF } from '../src/data/mcp-guides.ts';
import { ACCOUNTS_OPEN } from '../src/data/automation.ts';

const DIST = path.resolve(import.meta.dirname, '..', 'dist');
const built = fs.existsSync(path.join(DIST, 'automation', 'guides', 'claude.html'));
const skip = !built && 'run `npm run build` first';
const read = (f: string) => fs.readFileSync(path.join(DIST, f), 'utf8');
const decode = (s: string) =>
  s
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
const body = (html: string) => html.slice(html.indexOf('<body'));
const text = (s: string) => decode(s.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const code = (html: string) => [...html.matchAll(/<pre class="guide-code"[^>]*><code>([\s\S]*?)<\/code><\/pre>/g)].map((m) => decode(m[1]!));

test('three guides, one per assistant', () => {
  assert.deepEqual(
    GUIDES.map((g) => g.slug),
    ['claude', 'codex', 'gemini'],
  );
  for (const g of GUIDES) assert.ok(g.title.length <= 60, `${g.slug}: title is ${g.title.length} characters`);
});

test('the commands are right as typed in PowerShell and in Terminal', () => {
  const all = JSON.stringify(GUIDES);
  assert.doesNotMatch(all, /GOOGLE_PROJECT_ID/, 'the Google servers read GOOGLE_CLOUD_PROJECT');
  assert.doesNotMatch(all, /GOOGLE_ADS_DEVELOPER_TOKEN/, 'developer tokens were retired on 9 September 2026');
  for (const g of GUIDES.filter((x) => x.slug !== 'gemini')) {
    for (const k of ['ads', 'ga4', 'admobMac', 'admobWin', 'playMac', 'playWin'] as const) {
      const cmd = g.s[k];
      assert.ok(!/ -- /.test(cmd), `${g.slug}.${k}: a bare -- is dropped by Windows PowerShell`);
      assert.match(cmd, / '--' /, `${g.slug}.${k}: the separator is not written '--'`);
    }
    assert.match(g.s.admobWin, /'--' cmd \/c npx -y admob-mcp-server$/);
    assert.match(g.s.playWin, /'--' cmd \/c google-play-developer-mcp$/);
  }
  const gem = GUIDES.find((x) => x.slug === 'gemini')!;
  assert.match(gem.s.admobWin, /"command": "cmd", "args": \["\/c", "npx", "-y", "admob-mcp-server"\]/);
  assert.match(gem.s.playWin, /"command": "cmd"/);
});

test('every server that can write is locked: allow lists in Codex and Gemini, a deny list in Claude', () => {
  // Claude Code can only deny. Every Google Ads write tool, and the Play and
  // RevenueCat tools that publish, refund, cancel, revoke or grant.
  const claude = GUIDES.find((g) => g.slug === 'claude')!;
  for (const t of CLAUDE_DENY.ads) assert.ok(claude.s.lock.includes(`"mcp__google-ads__${t}"`), `Claude: ${t}`);
  for (const t of CLAUDE_DENY.play) assert.ok(claude.s.lock.includes(`"mcp__google-play-developer__${t}"`), `Claude: ${t}`);
  for (const t of CLAUDE_DENY.revenuecat) assert.ok(claude.s.lock.includes(`"mcp__revenuecat__${t}"`), `Claude: ${t}`);
  for (const t of ['edits_commit', 'orders_refund', 'tracks_update', 'purchases_subscriptions_v2_revoke', 'reviews_reply'])
    assert.ok((CLAUDE_DENY.play as readonly string[]).includes(t), `Claude deny list misses Play ${t}`);
  // It says what it leaves on.
  assert.match(claude.lockGap, /does not name every tool/);
  assert.match(claude.lockGap, /view-only Play Console permission/);

  // Codex: enabled_tools under each heading, in the lock and in the full config.
  const codex = GUIDES.find((g) => g.slug === 'codex')!.s;
  for (const block of [codex.lock, codex.config]) {
    for (const [server, tools] of [['google-ads', READ_TOOLS.ads], ['google-play-developer', READ_TOOLS.play], ['revenuecat', READ_TOOLS.revenuecat]] as const) {
      const list = new RegExp(`\\[mcp_servers\\.${server}\\][^\\[]*enabled_tools = \\[([^\\]]*)\\]`).exec(block)?.[1] ?? '';
      assert.deepEqual(list.split(',').map((x) => x.trim().replace(/'/g, '')), [...tools], `Codex ${server}: allow list differs`);
    }
  }
  assert.doesNotMatch(codex.config, /disabled_tools/);

  // Gemini: includeTools on the same three, in the steps and in the config.
  const gem = GUIDES.find((g) => g.slug === 'gemini')!.s;
  const has = (block: string, tools: readonly string[]) => block.includes(`"includeTools": [${tools.map((t) => `"${t}"`).join(', ')}]`);
  assert.ok(has(gem.ads, READ_TOOLS.ads) && has(gem.config, READ_TOOLS.ads), 'Gemini: Google Ads allow list');
  assert.ok(has(gem.playMac, READ_TOOLS.play) && has(gem.playWin, READ_TOOLS.play) && has(gem.config, READ_TOOLS.play), 'Gemini: Play allow list');
  assert.ok(has(gem.rc, READ_TOOLS.revenuecat) && has(gem.config, READ_TOOLS.revenuecat), 'Gemini: RevenueCat allow list');
  assert.doesNotMatch(JSON.stringify(GUIDES), /"trust":\s*true/);

  // Allow lists hold reads only (Play's accounts_add writes a local file).
  for (const t of READ_TOOLS.revenuecat) assert.match(t, /^(get|list)-/, `RevenueCat allow list has ${t}`);
  for (const t of READ_TOOLS.play) assert.match(t, /(_list|_query|_search|^auth_status|^accounts_add)$/, `Play allow list has ${t}`);
});

test('the config blocks parse', () => {
  for (const g of GUIDES.filter((x) => x.slug !== 'codex')) {
    // A placeholder path is fine; the JSON around it must be valid.
    assert.doesNotThrow(() => JSON.parse(`{${g.s.config}}`), `${g.slug}: the config block is not valid JSON`);
  }
  assert.doesNotThrow(() => JSON.parse(GUIDES.find((g) => g.slug === 'claude')!.s.lock), 'the Claude deny list is not valid JSON');
});

test('each guide page is built, findable and says what it is', { skip }, () => {
  const sitemap = read('sitemap.xml');
  const llms = read('llms.txt');
  for (const g of GUIDES) {
    const file = path.join('automation', 'guides', `${g.slug}.html`);
    const html = read(file);
    const b = body(html);
    const words = text(b);

    assert.match(sitemap, new RegExp(`<loc>https://e2eapp\\.com/automation/guides/${g.slug}</loc>`), `${g.slug} is not in the sitemap`);
    assert.ok(llms.includes(`https://e2eapp.com/automation/guides/${g.slug}`), `${g.slug} is not in llms.txt`);
    assert.match(html, new RegExp(`og/automation-guides-${g.slug}\\.png`), `${g.slug} has no share image of its own`);
    assert.ok(fs.existsSync(path.resolve(import.meta.dirname, '..', 'public', 'og', `automation-guides-${g.slug}.png`)));

    assert.equal((b.match(/<h1\b/g) ?? []).length, 1);
    assert.ok(words.includes(g.heading), `${g.slug}: the h1 is not the guide's heading`);
    assert.match(words, /It is not our own server/, `${g.slug}: does not say it is not the E2E Apps server`);
    assert.match(words, /free/i);

    // Breadcrumb: Home › Automation › this guide.
    assert.match(html, /"name":"Automation","item":"https:\/\/e2eapp\.com\/automation"/);

    // The switcher names all three and marks this one.
    const sw = /<nav class="guide-switch"[\s\S]*?<\/nav>/.exec(b)?.[0] ?? '';
    for (const o of GUIDES) assert.match(sw, new RegExp(`href="/automation/guides/${o.slug}"`));
    assert.match(sw, new RegExp(`href="/automation/guides/${g.slug}"[^>]*aria-current="page"`));

    // Help: at least four notes, all to the contact form, and a closing section.
    const notes = [...b.matchAll(/<aside class="guide-help"[\s\S]*?<\/aside>/g)].map((m) => m[0]);
    assert.ok(notes.length >= 4, `${g.slug}: only ${notes.length} help notes`);
    for (const n of notes) assert.match(n, new RegExp(`href="${HELP_HREF}"`));
    assert.match(words, /Still not connected\? We will do it with you/);
    assert.match(words, /Never send a key, a token or a key file/);

    // What is in the code blocks is what the data says, character for character.
    const blocks = code(b);
    for (const k of ['ads', 'ga4', 'admobWin', 'admobMac', 'playWin', 'playMac', 'rc', 'config'] as const) {
      assert.ok(blocks.includes(g.s[k]), `${g.slug}: the ${k} block on the page differs from the data`);
    }
    assert.doesNotMatch(b, /GOOGLE_PROJECT_ID/);
  }
});

test('/automation leads to the guides while account connection is not open', { skip: skip || ACCOUNTS_OPEN }, () => {
  const html = body(read('automation.html'));
  const step = /<li\b[^>]*data-step="02"[^>]*>([\s\S]*?)<\/li>/.exec(html)?.[1] ?? '';
  assert.match(step, /href="#guides"/, 'step 02 does not lead to the guides');

  const block = /<div id="guides"[\s\S]*?<div class="ghelp"[\s\S]*?<\/a>/.exec(html)?.[0] ?? '';
  assert.ok(block, 'the guides block is missing');
  for (const g of GUIDES) assert.match(block, new RegExp(`href="/automation/guides/${g.slug}"`), `no card for ${g.slug}`);
  assert.match(block, /href="\/#contact"/, 'the help strip does not lead to the contact form');
  assert.match(text(block), /These guides do not use our server/, 'the block does not say the guides use other servers');
});
