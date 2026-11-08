import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { ADSTERRA_ENABLED, ADSTERRA_CATEGORY_CONFIRMATION } from '../src/lib/adsterra.ts';
import { buildAdDocument } from './generate-ad-documents.mjs';

const root = path.resolve('out');
const adsterraServing = ADSTERRA_ENABLED && Boolean(ADSTERRA_CATEGORY_CONFIRMATION);
const adsenseLine = 'google.com, pub-1700177065699672, DIRECT, f08c47fec0942fa0';
const blockedSdk = /al5sm\.com\/tag\.min\.js|ezojs\.com\/ezoic|ezoicanalytics\.com|gatekeeperconsent\.com|resources\.infolinks\.com|acscdn\.com\/script\/aclib\.js|quge5\.com|n6wxm\.com|bauval\.org|araplhn\.org|data-adsterra/i;
let checked = 0;

async function verify(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await verify(filename);
    } else if (entry.name.endsWith('.js')) {
      const javascript = await readFile(filename, 'utf8');
      assert.doesNotMatch(javascript, blockedSdk, `Unapproved ad SDK in ${filename}`);
    } else if (entry.name.endsWith('.html')) {
      const html = await readFile(filename, 'utf8');
      const route = path.relative(root, filename);
      if (route.replaceAll('\\', '/') === 'advertising/display.html') {
        assert.equal(html, buildAdDocument(ADSTERRA_ENABLED, ADSTERRA_CATEGORY_CONFIRMATION), 'Advertisement document differs from reviewed fixed-unit generator');
        assert.match(html, /noindex,nofollow/);
        continue;
      }
      assert.doesNotMatch(html, blockedSdk, `Old advertising integration on ${route}`);
      if (/^yandex_[\da-f]+\.html$/.test(route)) continue;
      const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1];
      assert.ok(head, `Missing head on ${route}`);
      assert.match(
        head,
        /<meta name="google-adsense-account" content="ca-pub-1700177065699672"\/?>/,
        `AdSense account meta missing from ${route}`,
      );
      assert.doesNotMatch(html, /ezoic-pub-ad-placeholder-|showAds\s*\(/, `Legacy ad placeholder on ${route}`);
      if (!adsterraServing) {
        assert.doesNotMatch(html, /<aside[^>]*\badsterra-placement\b|<iframe[^>]*\/advertising\/display/i, `Adsterra placement on ${route} while serving is disabled`);
      }
      checked++;
    }
  }
}

await verify(root);
assert.ok(checked > 0, 'No exported application pages checked');

const ads = await readFile(path.join(root, 'ads.txt'), 'utf8');
assert.ok(ads.includes(adsenseLine), 'ads.txt must authorize the AdSense publisher');
assert.doesNotMatch(ads, /infolinks|ezoic|adsterra|adcash/i, 'ads.txt still authorizes a removed ad network');

const redirects = await readFile(path.join(root, '_redirects'), 'utf8');
assert.doesNotMatch(redirects, /^\/ads\.txt\s/m, 'ads.txt must be served locally, not redirected to Ezoic');

console.log(`Verified advertising export: ${checked} application pages without vendor SDKs; isolated fixed-unit document ${adsterraServing ? 'enabled' : 'disabled'}; local ads.txt.`);
