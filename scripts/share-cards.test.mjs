import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { loadLocalTypeScript } from './load-local-typescript.mjs';
import { sharingResources } from './social-resources.mjs';
import { readCorpus } from '../src/lib/help/corpus.mjs';
const { getShareCard } = loadLocalTypeScript('src/lib/marketing/share-cards.ts');
const { getMarketingMetadata, getContentMetadata } = loadLocalTypeScript('src/lib/seo.ts');
const resources = sharingResources();

test('sharing images distinguish resources and languages while retaining the actual page subject', () => {
  const cards = ['fr','he','en'].flatMap(lang=>['/demos/kitchen','/tools/food-cost-calculator','/solutions/online-ordering'].map(route=>getShareCard(lang,route,'Page title')));
  assert.equal(new Set(cards.map(card=>card.image)).size,9);
  assert.equal(getShareCard('fr','/demos/kitchen','Ignored search title').title,'Démo en cuisine | Foody POS');
  for (const card of cards) {
    assert.ok(card.image.startsWith('/assets/sharing/' + card.lang + '/'));
    assert.match(card.image, card.photo ? /-v3-[a-f0-9]{8}\.jpg$/ : /-v2-[a-f0-9]{8}\.png$/);
    assert.ok(card.alt.includes(card.photo?.subject ?? card.title.replace(/\s+/g,' ')));
  }
});

test('content changes version the image URL and encoded route segments cannot escape the asset directory', () => {
  const a=getShareCard('fr','/help/kitchen/example','Première procédure');
  const b=getShareCard('fr','/help/kitchen/example','Procédure mise à jour');
  assert.notEqual(a.image,b.image);
  assert.deepEqual(a,getShareCard('fr','/help/kitchen/example','Première procédure'));
  const unusual=getShareCard('fr','/../folder?query=private','Title');
  assert.ok(path.resolve('public','.'+unusual.image).startsWith(path.resolve('public/assets/sharing')+path.sep));
});

test('home uses the same full-height photo and white caption treatment as the POS card', async () => {
  for (const lang of ['he', 'fr', 'en']) {
    const home = getShareCard(lang, '', 'Home');
    assert.ok(home.photo.subject.trim(), lang);
    assert.equal(home.photo.scene, 'homeOrder');
    assert.match(home.alt, /8/);
    assert.equal(getShareCard(lang, '/solutions/online-ordering', '').photo.scene, 'online');
    const pos = getShareCard(lang, '/solutions/pos', 'POS');
    assert.notEqual(home.image, pos.image);
    // Both cards have the same register picture. A white footer would break this crop.
    const crop = { left: 312, top: 490, width: 80, height: 32 };
    const sample = card => sharp(path.join('public', card.image)).extract(crop).greyscale().raw().toBuffer();
    const [a, b] = await Promise.all([sample(home), sample(pos)]);
    const mean = bytes => bytes.reduce((sum, value) => sum + value, 0) / bytes.length;
    assert.ok(mean(a) < 100 && Math.abs(mean(a) - mean(b)) < 10, lang);
  }
});

test('the supplier worksheet has its own localized sharing images and subject', () => {
  for (const lang of ['fr', 'he', 'en']) {
    const supplier = getShareCard(lang, '/tools/supplier-variance-calculator', 'Supplier calculator');
    const food = getShareCard(lang, '/tools/food-cost-calculator', 'Food-cost calculator');
    assert.notEqual(supplier.image, food.image);
    assert.notEqual(supplier.title, food.title);
    assert.equal(supplier.kind, 'calculator');
  }
});

test('search titles are independent of localized social titles and Open Graph and Twitter agree', () => {
  const home=getMarketingMetadata('fr','home');
  assert.equal(home.title, 'Logiciel de gestion de restaurant en Israël | Foody POS');
  assert.notEqual(home.openGraph.title, home.title);
  assert.match(home.openGraph.images[0].url, /^\/assets\/sharing\/fr\/home-v3-[a-f0-9]{8}\.jpg$/);
  const he = getMarketingMetadata('he','home');
  assert.match(he.openGraph.title, /^קופה למסעדה/);
  assert.match(he.openGraph.description, /ניהול מסעדה/);
  const kitchen=getMarketingMetadata('fr','kitchen');
  assert.ok(kitchen.title.includes('Foody'));
  assert.equal(kitchen.openGraph.images[0].url,kitchen.twitter.images[0].url);
  assert.notEqual(kitchen.openGraph.images[0].url,home.openGraph.images[0].url);
  const article=getContentMetadata('en','/help/kitchen/food-cost','Recipe cost','Original English source');
  assert.equal(article.alternates.canonical,'https://foody-pos.co.il/en/help/kitchen/food-cost');
  assert.equal(article.openGraph.images[0].url,getShareCard('en','/help/kitchen/food-cost','Recipe cost').image);
});

test('every published help source and current marketing resource has its exact generated sharing image in the artifact input', async () => {
  const keys=new Set(resources.map(resource=>`${resource.lang}:${resource.path}`));
  for (const article of readCorpus()) assert.ok(keys.has(`${article.lang}:/help/${article.topic}/${article.slug}`),article.url);
  assert.equal(new Set(resources.map(resource=>resource.card.image)).size,resources.length);
  for (const resource of resources) {
    const { openGraph, twitter } = resource.metadata;
    const image = openGraph.images[0];
    const commercial = /^(?:$|\/(?:solutions|sectors|demos)\/|\/(?:pricing|contact|about)$)/.test(resource.path);
    assert.equal(Boolean(resource.card.photo), commercial, resource.path);
    assert.equal(openGraph.title, twitter.title);
    assert.equal(openGraph.description, twitter.description);
    assert.equal(image.url, twitter.images[0].url);
    assert.equal(image.type, commercial ? 'image/jpeg' : 'image/png');
    if (commercial) {
      assert.equal(openGraph.title, resource.card.photo.title);
      assert.equal(openGraph.description, resource.card.photo.description);
    }
    assert.equal(image.url,resource.card.image,`${resource.lang}:${resource.path}`);
    assert.equal(image.alt,resource.card.alt);
    const file=path.join('public',image.url);
    assert.ok(fs.existsSync(file),image.url);
    const metadata=await sharp(file).metadata();
    assert.equal(metadata.width,1200,image.url);assert.equal(metadata.height,630,image.url);assert.equal(metadata.format,commercial ? 'jpeg' : 'png');
    if (commercial) assert.ok(fs.statSync(file).size <= 300_000, image.url);
  }
});
