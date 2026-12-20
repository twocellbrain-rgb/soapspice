import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { indexablePaths, staticPaths, pageSeo, sitemapXml, soapmakingLibraryResources, publishedSoapmakingPosts, render, buildFirstBatchShoppingList, firstBatchSupplies, getAmazonLink, loadPrintableFormula, savePrintableFormula, createStarterFormula, renderFormulaResults } from '../dist/prerender/entry-server.mjs';

const output = new URL('../dist/public/', import.meta.url);
const escape = value => value.replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);
const htmlFor = route => readFile(new URL(`${route === '/' ? '' : route.slice(1) + '/'}index.html`, output), 'utf8');
const visibleMarkup = html => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');

test('every route contains real React-rendered HTML, unique metadata, and one canonical URL', async () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const route of staticPaths) {
    const html = await htmlFor(route);
    const seo = pageSeo(route);
    assert.equal((html.match(/https:\/\/www\.googletagmanager\.com\/gtm\.js\?id=GTM-PQ92DJ5B/g) ?? []).length, 1, `Google tag should appear exactly once: ${route}`);
    assert.match(html, /<head>\s*<script async src="https:\/\/www\.googletagmanager\.com\/gtm\.js\?id=GTM-PQ92DJ5B"><\/script>/, `Google tag should load immediately after <head>: ${route}`);
    assert.ok(html.includes("gtag('js', new Date());"), `Google tag initialization missing: ${route}`);
    assert.match(html, /<div id="root"><(?:link|div|section|main)/, route);
    assert.match(html, /<h1[\s>]/, route);
    assert.ok(html.includes(`<title>${escape(seo.title)}</title>`), route);
    assert.ok(html.includes(`name="description" content="${escape(seo.description)}"`), route);
    assert.ok(html.includes(`name="robots" content="${seo.robots}"`), route);
    assert.ok(html.includes('name="p:domain_verify" content="898863bfb0800c87b2c353e7d46ed960"'), route);
    assert.ok(html.includes(`rel="canonical" href="${escape(seo.canonical)}"`), route);
    assert.ok(html.includes(`property="og:url" content="${escape(seo.canonical)}"`), route);
    assert.ok(html.includes('property="og:site_name" content="SoapSpice"'), route);
    assert.ok(html.includes('property="og:locale" content="en_US"'), route);
    assert.ok(html.includes(`property="og:image" content="${seo.image}"`), route);
    assert.ok(html.includes('name="twitter:card" content="summary_large_image"'), route);
    assert.ok(html.includes(`name="twitter:image" content="${seo.image}"`), route);
    assert.equal((html.match(/rel="canonical"/g) ?? []).length, 1, route);
    assert.equal((html.match(/<title>/g) ?? []).length, 1, route);
    assert.ok(!html.includes('janeway.replit.dev'), route);
    for (const image of html.matchAll(/<img\b[^>]*>/gi)) {
      assert.match(image[0], /\balt=/, `Image alt text missing: ${route}`);
      assert.match(image[0], /\bwidth=["']\d+["']/, `Image width missing: ${route}`);
      assert.match(image[0], /\bheight=["']\d+["']/, `Image height missing: ${route}`);
    }
    assert.ok(!titles.has(seo.title), `Duplicate title: ${route}`);
    assert.ok(!descriptions.has(seo.description), `Duplicate description: ${route}`);
    if (seo.indexable) {
      assert.ok(seo.description.length >= 130 && seo.description.length <= 160, `Description should be concise but useful: ${route}`);
    }
    titles.add(seo.title);
    descriptions.add(seo.description);
    for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      const graph = JSON.parse(match[1]);
      assert.ok(graph['@graph'].some(entity => entity.url === seo.canonical), route);
      assert.ok(graph['@graph'].some(entity =>
        entity['@type'] === 'Organization'
        && entity.email === 'contactus@soapspice.com'
        && entity.contactPoint?.url === 'https://soapspice.com/contact/'
      ), route);
      assert.ok(graph['@graph'].some(entity => entity['@type'] === 'WebSite' && entity.about?.['@id'] === 'https://soapspice.com/about/'), route);
    }
  }
});

test('the social sharing image is present and is a usable JPEG', async () => {
  const image = await readFile(new URL('images/soapspice-social-card.jpg', output));
  assert.ok(image.length > 30_000, 'Social card image should contain the complete card');
  assert.deepEqual([...image.subarray(0, 3)], [0xff, 0xd8, 0xff]);
});

test('public pages allow search snippets and identify the soap making calculator', async () => {
  for (const route of indexablePaths) {
    const seo = pageSeo(route);
    assert.match(seo.robots, /^index, follow,/);
    assert.ok(seo.robots.includes('max-snippet:-1'), route);
    assert.doesNotMatch(seo.robots, /noindex|nosnippet|max-snippet:0/);
  }
  const home = (await htmlFor('/')).replace(/<[^>]+>/g, ' ');
  assert.match(home, /Soap making\s+calculator\./);
  assert.match(pageSeo('/').title, /^Soap Making Calculator for Cold-Process Soap/);
  assert.match(pageSeo('/calculators/cold-process-soap').title, /Soap Making Calculator/);
});

test('calculator offers a four-step guide with working jump links', async () => {
  const html = await htmlFor('/calculators/cold-process-soap');
  assert.ok(html.includes('aria-label="Calculator steps"'));
  assert.ok(html.includes('Build your formula in four steps'));
  for (const step of ['oils', 'liquid', 'fragrance', 'validate']) {
    assert.ok(html.includes(`href="#calculator-step-${step}"`), step);
    assert.ok(html.includes(`id="calculator-step-${step}"`), step);
  }
  assert.ok(html.includes('Add each oil and enter its weight.'));
  assert.ok(html.includes('Choose superfat and mixing liquid.'));
  assert.ok(html.includes('Check the exact supplier’s soap limit.'));
  assert.ok(html.includes('Check the amounts and safety notes.'));
});

test('calculator omits the removed review and fragrance callouts', async () => {
  const formHtml = await htmlFor('/calculators/cold-process-soap');
  assert.doesNotMatch(formHtml, /notice-sap-review|Source-linked, not yet administrator reviewed|Reference SAP values still need administrator review/);
  assert.doesNotMatch(formHtml, /Check before making\./);

  const resultHtml = await htmlFor('/calculators/cold-process-soap/results');
  assert.doesNotMatch(resultHtml, /still need administrator review/);
  assert.match(resultHtml, /Supplier specifications can vary/);
});

test('all 42 ingredient pages expose names, SAP values, and source citations without JavaScript', async () => {
  const catalog = JSON.parse(await readFile(new URL('../src/data/ingredient-catalog.json', import.meta.url)));
  const notes = JSON.parse(await readFile(new URL('../src/data/ingredient-soapmaking-notes.json', import.meta.url)));
  assert.equal(catalog.length, 42);
  assert.deepEqual(Object.keys(notes).sort(), catalog.map(({ id }) => id).sort());
  const catalogHtml = (await htmlFor('/ingredients')).replace(/<!--[\s\S]*?-->/g, '').replace(/&#x27;/g, "'");
  assert.ok(!/review pending|values need administrator review/i.test(catalogHtml));
  for (const ingredient of catalog) {
    assert.ok(catalogHtml.includes(notes[ingredient.id].coldProcessEffect), `Catalog card effect missing: ${ingredient.id}`);
  }
  for (const ingredient of catalog) {
    const html = await htmlFor(`/ingredients/${ingredient.id}`);
    const renderedText = html
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/&#x27;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, '&');
    const note = notes[ingredient.id];
    assert.ok(html.includes(escape(ingredient.name)), ingredient.id);
    assert.ok(html.includes(ingredient.naohSap.toFixed(3)), ingredient.id);
    assert.ok(html.includes(escape(ingredient.sapSourceTitle)), ingredient.id);
    assert.ok(html.includes(`href="${escape(ingredient.sapSourceUrl)}"`), `SAP source link missing: ${ingredient.id}`);
    assert.ok(html.includes('Use in calculator'), ingredient.id);
    assert.ok(renderedText.includes(note.coldProcessEffect), `Soap effect missing: ${ingredient.id}`);
    assert.ok(renderedText.includes(note.workabilityNote), `Workability note missing: ${ingredient.id}`);
    assert.ok(renderedText.includes(`How ${ingredient.name} affects cold-process soap`), ingredient.id);
    assert.ok(renderedText.includes(note.workabilityLevel), ingredient.id);
    assert.ok(!/review pending|values need administrator review/i.test(renderedText), `Review status should not appear on catalog details: ${ingredient.id}`);
  }
});

test('generated sitemap includes every indexable canonical page and excludes session pages', async () => {
  const sitemap = await readFile(new URL('sitemap.xml', output), 'utf8');
  assert.equal(sitemap, sitemapXml());
  assert.match(sitemap, /^<\?xml/);
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  const lastmods = [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(match => match[1]);
  assert.deepEqual(urls, indexablePaths.map(route => pageSeo(route).canonical));
  assert.equal(new Set(urls).size, urls.length);
  assert.equal(lastmods.length, urls.length);
  assert.ok(lastmods.every(date => /^\d{4}-\d{2}-\d{2}$/.test(date)));
  assert.deepEqual([...new Set(lastmods)], ['2026-12-20'], 'keep sitemap dates aligned with the latest meaningful public content update');
  for (const route of staticPaths.filter(route => !indexablePaths.includes(route))) {
    assert.ok(!urls.includes(pageSeo(route).canonical), route);
  }
  const robots = await readFile(new URL('robots.txt', output), 'utf8');
  assert.ok(robots.includes('Sitemap: https://soapspice.com/sitemap.xml'));
  assert.ok(robots.includes('Allow: /'));
  assert.ok(robots.includes('Content-Signal: search=yes'));
  assert.doesNotMatch(robots, /^\s*Disallow:\s*\/\s*$/m);
});

test('About and Contact pages are linked, crawlable, and represented in llms.txt', async () => {
  const about = await htmlFor('/about');
  const contact = await htmlFor('/contact');
  const aboutText = about.replace(/<[^>]+>/g, ' ');
  const contactText = contact.replace(/<[^>]+>/g, ' ');
  assert.match(aboutText, /A clearer way to plan cold-process soap/);
  assert.match(contactText, /contactus@soapspice\.com/);
  assert.ok(about.includes('href="/contact"'));
  assert.ok(about.includes('rel="about"'));
  assert.ok(about.includes('rel="contact"'));
  assert.ok(contact.includes('href="mailto:contactus@soapspice.com"'));
  const aboutSchema = JSON.parse(about.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const contactSchema = JSON.parse(contact.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.ok(aboutSchema['@graph'].some(entity => entity['@type'] === 'AboutPage'));
  assert.ok(contactSchema['@graph'].some(entity => entity['@type'] === 'ContactPage'));
  const llms = await readFile(new URL('llms.txt', output), 'utf8');
  assert.ok(llms.includes('https://soapspice.com/about/'));
  assert.ok(llms.includes('https://soapspice.com/contact/'));
  assert.ok(llms.includes('https://soapspice.com/soapmaking-library/'));
});

test('the public soapmaking library is crawlable and displays cited resources with local images', async () => {
  const html = await htmlFor('/soapmaking-library');
  assert.equal((html.match(/<main(?:\s|>)/g) ?? []).length, 1, 'the page should not nest main landmarks');
  assert.ok(html.includes('Search DuckDuckGo'));
  assert.ok(html.includes('Private to this browser'));
  assert.ok(html.includes('External publisher'));
  for (const resource of soapmakingLibraryResources) {
    assert.ok(html.includes(escape(resource.title)), resource.id);
    assert.ok(html.includes(escape(resource.summary)), resource.id);
    if (resource.contentMode === 'source-link') {
      assert.ok(html.includes(`href="${resource.href}"`), `External publisher link missing: ${resource.id}`);
    } else {
      assert.ok(html.includes(`href="${resource.href}"`), resource.id);
    }
    assert.ok(html.includes(resource.image.replace(/^images\//, '/images/')), resource.id);
    await readFile(new URL(resource.image, output));
  }
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const page = schema['@graph'].find(entity => entity.url === pageSeo('/soapmaking-library').canonical);
  assert.equal(page['@type'], 'CollectionPage');
  assert.equal(page.mainEntity['@type'], 'ItemList');
  assert.equal(page.mainEntity.itemListElement.length, soapmakingLibraryResources.length);
});

test('only the two newest articles hide Further reading; other citations remain linked', async () => {
  const latestArticleSlugs = new Set(
    [...publishedSoapmakingPosts]
      .filter(post => post.kind === 'article')
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
      .slice(0, 2)
      .map(post => post.slug),
  );
  assert.equal(latestArticleSlugs.size, 2);
  for (const slug of latestArticleSlugs) {
    const article = await htmlFor(`/recipes/${slug}`);
    assert.ok(!article.includes('data-testid="post-citations"'), `${slug} should hide the entire Further reading section`);
    assert.ok(!article.includes('Further reading'), `${slug} should not show a Further reading heading`);
  }
  const otherCitedPosts = publishedSoapmakingPosts.filter(
    post => post.citations?.length && !latestArticleSlugs.has(post.slug),
  );
  for (const post of otherCitedPosts) {
    const article = await htmlFor(`/recipes/${post.slug}`);
    for (const citation of post.citations) {
      assert.ok(article.includes(`href="${escape(citation.url)}"`), `Citation link missing: ${citation.title}`);
      assert.ok(article.includes(escape(citation.title)), `Citation title missing: ${citation.title}`);
    }
  }
});

test('recipes index is crawlable and article shopping links follow the article body', async () => {
  const index = await htmlFor('/recipes');
  const post = publishedSoapmakingPosts[0];
  const articleRoute = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes('/recipes'));
  assert.ok(staticPaths.includes('/recipes'));
  assert.ok(indexablePaths.includes(articleRoute));
  assert.ok(staticPaths.includes(articleRoute));
  assert.match(index, /Recipes &amp; articles/);
  assert.ok(index.includes(`data-testid="card-published-post-${post.slug}"`));
  assert.ok(index.includes(`href="${articleRoute}"`));
  assert.ok(index.includes(post.title));
  assert.ok(!index.includes('data-testid="empty-published-posts"'));
  assert.equal((index.match(/<main(?:\s|>)/g) ?? []).length, 1);

  const article = await htmlFor(articleRoute);
  const articleSeo = pageSeo(articleRoute);
  assert.equal(articleSeo.title, 'Beginner Cold Process Soap Recipe | SoapSpice');
  assert.ok(articleSeo.title.length <= 60);
  assert.equal(articleSeo.description, post.seoDescription);
  assert.ok(articleSeo.description.length >= 130 && articleSeo.description.length <= 160);
  assert.equal(articleSeo.canonical, `https://soapspice.com${articleRoute}/`);
  assert.equal(articleSeo.image, 'https://soapspice.com/images/beginner-cold-process-soap-swirl.webp');
  assert.ok(article.includes(`<title>${escape(articleSeo.title)}</title>`));
  assert.ok(article.includes(`name="description" content="${escape(articleSeo.description)}"`));
  assert.ok(article.includes(`property="og:image" content="${articleSeo.image}"`));
  assert.ok(article.includes(`name="twitter:image" content="${articleSeo.image}"`));
  assert.ok(article.includes(post.title));
  assert.ok(article.includes('Cold-process soap formula'));
  assert.ok(article.includes('200 g'));
  assert.ok(article.includes('70.66 g'));
  assert.ok(article.includes('160.95 g'));
  assert.ok(article.includes('not physically batch-tested'));
  assert.ok(article.includes('Always add sodium hydroxide slowly to the water'));
  assert.ok(article.includes('4–6 weeks'));
  assert.ok(article.includes('data-testid="recipe-formula"'));
  assert.ok(article.includes('data-testid="recipe-validation-note"'));
  assert.ok(article.includes('data-testid="link-recipe-calculator"'));
  assert.ok(article.includes('id="post-shopping"'));
  assert.ok(article.indexOf('id="post-shopping"') > article.indexOf('</article>'));
  for (const item of [...post.ingredients, ...post.equipment]) {
    assert.ok(article.includes(`data-testid="shopping-item-${post.ingredients.includes(item) ? 'ingredient' : 'equipment'}-${item.id}"`), item.id);
  }
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('tag=soapspice1-20'));
  assert.ok(article.includes('sponsored nofollow noopener'));
  const articleSchema = JSON.parse(article.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.ok(articleSchema['@graph'].some(entity => entity['@type'] === 'Article' && entity.headline === post.title && entity.image === articleSeo.image));
  const catalog = JSON.parse(await readFile(new URL('../src/data/ingredient-catalog.json', import.meta.url)));
  const oilRows = [
    { id: 'olive-oil', name: 'Olive oil' },
    { id: 'palm-oil', name: 'Palm oil (regular palm)' },
    { id: 'coconut-oil-76', name: 'Coconut oil (76°)' },
    { id: 'castor-oil', name: 'Castor oil' },
  ];
  const oils = oilRows.map(({ id, name }) => {
    const formulaLine = post.recipeDetails.formula.find(item => item.name === name);
    return { sap: catalog.find(item => item.id === id).naohSap, grams: Number.parseFloat(formulaLine.amount) };
  });
  const calculatedNaohExact = oils.reduce((sum, oil) => sum + oil.grams * oil.sap, 0) * 0.95;
  const calculatedNaoh = Number(calculatedNaohExact.toFixed(2));
  const calculatedWater = Number(((500 + calculatedNaohExact) * 0.22 / 0.78).toFixed(2));
  assert.equal(calculatedNaoh, 70.66, 'the recipe NaOH amount should match SoapSpice SAP data at 5% superfat');
  assert.equal(calculatedWater, 160.95, 'the recipe liquid amount should match SoapSpice’s disclosed 22% baseline');
  const heroImage = await readFile(new URL('images/beginner-cold-process-soap-swirl.webp', output));
  assert.deepEqual([...heroImage.subarray(0, 4)], [0x52, 0x49, 0x46, 0x46]);
  assert.equal((article.match(/<main(?:\s|>)/g) ?? []).length, 1);

  const testPost = {
    slug: 'test-olive-oil-soap-recipe',
    title: 'A practical olive oil soap recipe',
    kind: 'recipe',
    excerpt: 'Plan a small cold-process soap recipe with helpful ingredient notes, clear equipment guidance, careful preparation steps, and practical safety context for home soap makers.',
    publishedAt: '2026-11-15',
    author: 'SoapSpice',
    body: [{
      heading: 'Plan the batch',
      paragraphs: ['Use a tested formula and check the materials with your suppliers.'],
      steps: ['Review the formula.', 'Prepare protective equipment.'],
    }],
    ingredients: [{ id: 'olive-oil', name: 'Olive oil', searchTerm: 'olive oil cold process soapmaking' }],
    equipment: [{ id: 'scale', name: 'Digital scale', searchTerm: 'digital scale soap making' }],
    citations: [{ title: 'A source for soapmaking safety', url: 'https://example.org/soap-safety' }],
  };
  publishedSoapmakingPosts.push(testPost);
  try {
    const seo = pageSeo(`/recipes/${testPost.slug}`);
    assert.ok(seo.indexable);
    assert.ok(seo.title.includes('SoapSpice'));
    assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
    assert.ok(seo.structuredData['@graph'].some(entity => entity['@type'] === 'Article' && entity.headline === testPost.title));

    const detail = render(`/recipes/${testPost.slug}`);
    assert.ok(detail.includes(testPost.title));
    assert.ok(detail.includes('Plan the batch'));
    assert.ok(detail.includes('Find what you need at Amazon'));
    assert.equal((detail.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
    assert.ok(!detail.includes('Check Amazon for price'));
    assert.ok(!detail.includes('data-testid="link-amazon-ingredient-'));
    assert.ok(!detail.includes('data-testid="link-amazon-equipment-'));
    assert.ok(detail.includes('Affiliate link'));
    assert.ok(detail.includes('As an Amazon Associate I earn from qualifying purchases.'));
    assert.ok(detail.includes('tag=soapspice1-20'));
    assert.ok(detail.includes('sponsored nofollow noopener'));
    assert.ok(detail.indexOf('id="post-shopping"') > detail.indexOf('</article>'));
    assert.equal((detail.match(/<main(?:\s|>)/g) ?? []).length, 1);
  } finally {
    publishedSoapmakingPosts.pop();
  }
});

test('lavender drop-swirl recipe is indexable and uses one Amazon article link', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'lavender-drop-swirl-cold-process-soap');
  assert.ok(post);
  const route = `/recipes/${post.slug}`;
  const index = await htmlFor('/recipes');
  const article = await htmlFor(route);
  const seo = pageSeo(route);

  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok(index.includes(`data-testid="card-published-post-${post.slug}"`));
  assert.ok(sitemapXml().includes(`https://soapspice.com${route}/`));
  assert.equal(seo.title, 'Lavender Drop Swirl Soap Recipe | SoapSpice');
  assert.ok(seo.title.length <= 60);
  assert.equal(seo.description, post.seoDescription);
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.ok(article.includes(`<title>${escape(seo.title)}</title>`));
  assert.ok(article.includes('Cream-colored soap bars with deep plum and soft lilac drop swirls'));
  assert.ok(article.includes('200 g'));
  assert.ok(article.includes('70.66 g'));
  assert.ok(article.includes('160.95 g'));
  assert.ok(article.includes('Use the final calculator amount'));
  assert.ok(article.includes('light, medium, or strong'));
  assert.ok(article.includes('IFRA maximums'));
  assert.ok(article.includes('Slowly sprinkle the weighed NaOH into the distilled water'));
  assert.ok(article.includes('Pour the lilac stream closer to the surface'));
  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.ok(!article.includes('data-testid="link-amazon-ingredient-'));
  assert.ok(!article.includes('data-testid="link-amazon-equipment-'));
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('Affiliate link'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.indexOf('id="post-shopping"') > article.indexOf('</article>'));

  const heroImage = await readFile(new URL('images/lavender-drop-swirl.jpeg', output));
  assert.deepEqual([...heroImage.subarray(0, 3)], [0xff, 0xd8, 0xff]);
});

test('Caribbean sunset layered recipe is indexable and uses one Amazon article link', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'caribbean-sunset-layered-cold-process-soap');
  assert.ok(post);
  const route = `/recipes/${post.slug}`;
  const index = await htmlFor('/recipes');
  const article = await htmlFor(route);
  const seo = pageSeo(route);

  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok(index.includes(`data-testid="card-published-post-${post.slug}"`));
  assert.ok(sitemapXml().includes(`https://soapspice.com${route}/`));
  assert.equal(seo.title, 'Caribbean Sunset Layered Soap Recipe | SoapSpice');
  assert.ok(seo.title.length <= 60);
  assert.equal(seo.description, post.seoDescription);
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.ok(article.includes(`<title>${escape(seo.title)}</title>`));
  assert.ok(article.includes('Illustration of three soap bars with coral-pink, golden-yellow, and creamy layered colors'));
  assert.ok(article.includes('200 g'));
  assert.ok(article.includes('70.66 g'));
  assert.ok(article.includes('160.95 g'));
  assert.ok(article.includes('About ¼ tsp'));
  assert.ok(article.includes('Unscented'));
  assert.ok(article.includes('never pour water onto dry NaOH'));
  assert.ok(article.includes('Hold a spoon close to the surface and pour the gold batter over its back'));
  assert.ok(article.includes('4–6 weeks'));
  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.ok(!article.includes('data-testid="link-amazon-ingredient-'));
  assert.ok(!article.includes('data-testid="link-amazon-equipment-'));
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('Affiliate link'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.indexOf('id="post-shopping"') > article.indexOf('</article>'));
  const schema = JSON.parse(article.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.ok(schema['@graph'].some(entity => entity['@type'] === 'Article' && entity.headline === post.title && entity.image === seo.image));
  assert.ok(sitemapXml().includes('<lastmod>2026-12-20</lastmod>'));

  const heroImage = await readFile(new URL('images/caribbean-sunset-layered-soap.jpg', output));
  assert.deepEqual([...heroImage.subarray(0, 3)], [0xff, 0xd8, 0xff]);
});

test('unscented oatmeal recipe is indexable and uses one Amazon article link', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'unscented-oatmeal-cold-process-soap');
  assert.ok(post);
  const route = `/recipes/${post.slug}`;
  const index = await htmlFor('/recipes');
  const article = await htmlFor(route);
  const seo = pageSeo(route);

  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok(index.includes(`data-testid="card-published-post-${post.slug}"`));
  assert.ok(sitemapXml().includes(`https://soapspice.com${route}/`));
  assert.equal(seo.title, 'Unscented Oatmeal Soap Recipe | SoapSpice');
  assert.ok(seo.title.length <= 60);
  assert.equal(seo.description, post.seoDescription);
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.ok(article.includes(`<title>${escape(seo.title)}</title>`));
  assert.ok(article.includes('Illustration of unscented oatmeal soap bars with colloidal oatmeal alongside'));
  assert.ok(article.includes('70.66 g'));
  assert.ok(article.includes('160.95 g'));
  assert.ok(article.includes('Colloidal oatmeal'));
  assert.ok(article.includes('5 g'));
  assert.ok(article.includes('This recipe is unscented and uncolored'));
  assert.ok(article.includes('never pour water onto dry NaOH'));
  assert.ok(article.includes('Stir in the oatmeal slurry until evenly distributed'));
  assert.ok(article.includes('Weigh colloidal oatmeal separately at 1% of total oil weight'));
  assert.ok(article.includes('4–6 weeks'));
  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.ok(!article.includes('data-testid="link-amazon-ingredient-'));
  assert.ok(!article.includes('data-testid="link-amazon-equipment-'));
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('Affiliate link'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.indexOf('id="post-shopping"') > article.indexOf('</article>'));
  assert.equal((article.match(/data-testid="article-step-image"/g) ?? []).length, 8, 'all eight step illustrations from the uploaded PDF should appear in the article');
  const schema = JSON.parse(article.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.ok(schema['@graph'].some(entity => entity['@type'] === 'Article' && entity.headline === post.title && entity.image === seo.image));

  const imagePaths = [
    'images/unscented-oatmeal-soap.jpg',
    'images/oatmeal-soap-prepare-colloidal-oatmeal.jpg',
    'images/oatmeal-soap-mix-lye-solution.jpg',
    'images/oatmeal-soap-combine-oils.jpg',
    'images/oatmeal-soap-blend-to-trace.jpg',
    'images/oatmeal-soap-stir-oatmeal-slurry.jpg',
    'images/oatmeal-soap-pour-mold.jpg',
    'images/oatmeal-soap-cut-loaf.jpg',
    'images/oatmeal-soap-cure-bars.jpg',
  ];
  for (const imagePath of imagePaths) {
    const image = await readFile(new URL(imagePath, output));
    assert.deepEqual([...image.subarray(0, 3)], [0xff, 0xd8, 0xff], `${imagePath} should be a valid JPEG`);
  }
});

test('soapmaking oils article preserves its citations, images, and Amazon affiliate link', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'soapmaking-oils-explained');
  assert.ok(post);
  const route = `/recipes/${post.slug}`;
  const article = await htmlFor(route);
  const index = await htmlFor('/recipes');
  const seo = pageSeo(route);

  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok(index.includes(`data-testid="card-published-post-${post.slug}"`));
  assert.ok(index.includes(`href="${route}"`));
  assert.ok(sitemapXml().includes(`https://soapspice.com${route}/`));
  assert.equal(seo.title, 'Soapmaking Oils for Cold-Process Soap | SoapSpice');
  assert.ok(seo.title.length <= 60);
  assert.equal(seo.description, post.seoDescription);
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.ok(article.includes(`<title>${escape(seo.title)}</title>`));
  assert.ok(article.includes(`name="description" content="${escape(seo.description)}"`));
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.ok(article.includes(`property="og:image" content="${seo.image}"`));
  assert.ok(article.includes(post.title));
  assert.ok(article.includes('Five ingredients, different jobs'));
  assert.ok(article.includes('Build an example in SoapSpice'));
  assert.ok(article.includes('Olive oil'));
  assert.ok(article.includes('Coconut oil (76°)'));
  assert.ok(article.includes('69.52 g'));
  assert.ok(article.includes('160.63 g'));
  assert.ok(article.includes('Soap Queen’s beginner guide'));
  assert.ok(article.includes('data-testid="post-citations"'));
  assert.ok(article.includes('Further reading'));
  assert.equal((article.match(/data-testid="article-section-image"/g) ?? []).length, 5);
  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.ok(!article.includes('data-testid="link-amazon-ingredient-'));
  assert.ok(!article.includes('data-testid="link-amazon-equipment-'));
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('Affiliate link'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('tag=soapspice1-20'));
  assert.ok(article.includes('sponsored nofollow noopener'));

  const catalog = JSON.parse(await readFile(new URL('../src/data/ingredient-catalog.json', import.meta.url)));
  const oilWeights = [
    ['olive-oil', 225],
    ['palm-oil', 150],
    ['coconut-oil-76', 100],
    ['castor-oil', 25],
  ];
  const rawNaoh = oilWeights.reduce((sum, [id, grams]) => (
    sum + grams * catalog.find(entry => entry.id === id).naohSap
  ), 0);
  const calculatedNaoh = Number((rawNaoh * 0.95).toFixed(2));
  const calculatedWater = Number(((500 + rawNaoh * 0.95) * 0.22 / 0.78).toFixed(2));
  assert.equal(calculatedNaoh, 69.52);
  assert.equal(calculatedWater, 160.63);

  const schema = JSON.parse(article.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.ok(schema['@graph'].some(entity => entity['@type'] === 'Article' && entity.headline === post.title && entity.image === seo.image));
});

test('soft soap troubleshooting article includes its full guidance, PDF images, and one Amazon link', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'why-is-my-soap-still-soft');
  assert.ok(post);
  const route = `/recipes/${post.slug}`;
  const article = await htmlFor(route);
  const index = await htmlFor('/recipes');
  const seo = pageSeo(route);

  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok(index.includes(`data-testid="card-published-post-${post.slug}"`));
  assert.ok(index.includes(`href="${route}"`));
  assert.ok(sitemapXml().includes(`https://soapspice.com${route}/`));
  assert.equal(seo.title, 'Why Is My Soap Still Soft? 7 Causes | SoapSpice');
  assert.ok(seo.title.length <= 60);
  assert.equal(seo.description, post.seoDescription);
  assert.ok(seo.description.length >= 130 && seo.description.length <= 157);
  assert.ok(article.includes(`<title>${escape(seo.title)}</title>`));
  assert.ok(article.includes(`name="description" content="${escape(seo.description)}"`));
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.ok(article.includes(`property="og:image" content="${seo.image}"`));
  assert.ok(article.includes(post.title));
  for (const heading of [
    'Start with three checks',
    '1. You may be checking too soon',
    '2. The batch may contain more water',
    '3. The oil blend may set slowly',
    '4. More oil may have stayed in the recipe',
    '5. The batter may have reached false trace',
    'What should light trace look like?',
    '6. The weighed batch may differ from the formula',
    '7. Moisture may not escape easily',
    'Already cured, then turned mushy?',
    'Check the recipe in SoapSpice',
    'Keep a useful next-batch record',
  ]) assert.ok(article.includes(heading), heading);
  assert.ok(article.includes('Softness or firmness alone cannot establish that a batch is suitable for use.'));
  assert.ok(article.includes('Keep a seeping or separated batch away from skin, children, and pets.'));
  assert.ok(article.includes('extra sodium hydroxide is not a water-removal shortcut'));
  assert.ok(article.includes('a calculator result does not diagnose an existing loaf.'));
  assert.ok(article.includes('69.52 g'));
  assert.ok(article.includes('160.63 g'));
  assert.equal((article.match(/data-testid="article-section-image"/g) ?? []).length, 7);
  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.ok(!article.includes('data-testid="link-amazon-ingredient-'));
  assert.ok(!article.includes('data-testid="link-amazon-equipment-'));
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('Affiliate link'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('tag=soapspice1-20'));
  assert.ok(article.includes('sponsored nofollow noopener'));
  assert.ok(article.indexOf('id="post-shopping"') > article.indexOf('</article>'));
  const catalog = JSON.parse(await readFile(new URL('../src/data/ingredient-catalog.json', import.meta.url)));
  const oilWeights = [
    ['olive-oil', 225],
    ['palm-oil', 150],
    ['coconut-oil-76', 100],
    ['castor-oil', 25],
  ];
  const rawNaoh = oilWeights.reduce((sum, [id, grams]) => (
    sum + grams * catalog.find(entry => entry.id === id).naohSap
  ), 0);
  const calculatedNaoh = Number((rawNaoh * 0.95).toFixed(2));
  const calculatedWater = Number(((500 + rawNaoh * 0.95) * 0.22 / 0.78).toFixed(2));
  assert.equal(calculatedNaoh, 69.52);
  assert.equal(calculatedWater, 160.63);

  const schema = JSON.parse(article.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.ok(schema['@graph'].some(entity => entity['@type'] === 'Article' && entity.headline === post.title && entity.image === seo.image));
});

test('all illustrations from uploaded recipe PDFs appear with accessible captions', async () => {
  const sourceImagesBySlug = {
    'beginner-cold-process-soap-recipe': [
      '/images/beginner-cold-process-soap-swirl.webp',
    ],
    'one-oil-olive-oil-castile-soap': [
      '/images/olive-castile-step-weigh-ingredients.jpg',
      '/images/olive-castile-step-mix-lye-solution.jpg',
      '/images/olive-castile-step-blend-trace.jpg',
      '/images/olive-castile-step-pour-mold.jpg',
      '/images/olive-castile-step-unmold-slice.jpg',
      '/images/olive-castile-step-cure-rack.jpg',
    ],
    'lavender-drop-swirl-cold-process-soap': [
      '/images/lavender-drop-swirl.jpeg',
      '/images/lavender-drop-step-prepare-colorants.jpg',
      '/images/lavender-drop-step-mix-lye-solution.jpg',
      '/images/lavender-drop-step-combine-oils.jpg',
      '/images/lavender-drop-step-blend-fragrance.jpg',
      '/images/lavender-drop-step-divide-color.jpg',
      '/images/lavender-drop-step-pour-swirl.jpg',
      '/images/lavender-drop-step-cut-bars.jpg',
      '/images/lavender-drop-step-cure-rack.jpg',
    ],
    'caribbean-sunset-layered-cold-process-soap': [
      '/images/caribbean-sunset-layered-soap.jpg',
      '/images/caribbean-sunset-step-prepare-colors.jpg',
      '/images/caribbean-sunset-step-mix-lye.jpg',
      '/images/caribbean-sunset-step-combine-oils.jpg',
      '/images/caribbean-sunset-step-blend-batter.jpg',
      '/images/caribbean-sunset-step-divide-colors.jpg',
      '/images/caribbean-sunset-step-pour-coral.jpg',
      '/images/caribbean-sunset-step-pour-gold.jpg',
      '/images/caribbean-sunset-step-pour-cream.jpg',
      '/images/caribbean-sunset-step-cut-loaf.jpg',
      '/images/caribbean-sunset-step-cure-bars.jpg',
    ],
    'unscented-oatmeal-cold-process-soap': [
      '/images/unscented-oatmeal-soap.jpg',
      '/images/oatmeal-soap-prepare-colloidal-oatmeal.jpg',
      '/images/oatmeal-soap-mix-lye-solution.jpg',
      '/images/oatmeal-soap-combine-oils.jpg',
      '/images/oatmeal-soap-blend-to-trace.jpg',
      '/images/oatmeal-soap-stir-oatmeal-slurry.jpg',
      '/images/oatmeal-soap-pour-mold.jpg',
      '/images/oatmeal-soap-cut-loaf.jpg',
      '/images/oatmeal-soap-cure-bars.jpg',
    ],
    'soapmaking-oils-explained': [
      '/images/soapmaking-oils-explained-cover.jpg',
      '/images/soapmaking-oils-olive-oil.jpg',
      '/images/soapmaking-oils-coconut-oil.jpg',
      '/images/soapmaking-oils-palm-oil.jpg',
      '/images/soapmaking-oils-castor-oil.jpg',
      '/images/soapmaking-oils-shea-butter.jpg',
    ],
    'why-is-my-soap-still-soft': [
      '/images/why-is-my-soap-still-soft-cover.jpg',
      '/images/soft-soap-extra-water.jpg',
      '/images/soft-soap-oil-blend.jpg',
      '/images/soft-soap-extra-oil.jpg',
      '/images/soft-soap-false-trace.jpg',
      '/images/soft-soap-weighing-record.jpg',
      '/images/soft-soap-curing-rack.jpg',
    ],
  };
  const expectedStepImageCounts = {
    'beginner-cold-process-soap-recipe': 0,
    'one-oil-olive-oil-castile-soap': 6,
    'lavender-drop-swirl-cold-process-soap': 8,
    'caribbean-sunset-layered-cold-process-soap': 10,
    'unscented-oatmeal-cold-process-soap': 8,
    'soapmaking-oils-explained': 0,
    'why-is-my-soap-still-soft': 0,
  };
  const expectedSectionImageCounts = {
    'soapmaking-oils-explained': 5,
    'why-is-my-soap-still-soft': 7,
  };
  const expectedImagePlacementCounts = {
    'why-is-my-soap-still-soft': 8,
  };

  for (const [slug, expectedPaths] of Object.entries(sourceImagesBySlug)) {
    const post = publishedSoapmakingPosts.find(entry => entry.slug === slug);
    assert.ok(post, `Missing published article: ${slug}`);
    const route = `/recipes/${slug}`;
    const article = await htmlFor(route);
    const stepImages = post.body.flatMap(section => section.steps?.flatMap(step =>
      typeof step === 'string' ? [] : step.images ?? []
    ) ?? []);
    const sectionImages = post.body.flatMap(section => section.images ?? []);
    const allImages = [...(post.image ? [post.image] : []), ...sectionImages, ...stepImages];
    const sourceImages = allImages.filter(image => expectedPaths.includes(image.src));

    assert.equal(stepImages.length, expectedStepImageCounts[slug], `${slug} step illustrations`);
    assert.equal(sectionImages.length, expectedSectionImageCounts[slug] ?? 0, `${slug} section illustrations`);
    assert.equal(sourceImages.length, expectedImagePlacementCounts[slug] ?? expectedPaths.length, `${slug} should preserve the PDF's image placements`);
    assert.equal(new Set(sourceImages.map(image => image.src)).size, expectedPaths.length, `${slug} should include each unique source image`);

    for (const image of sourceImages) {
      assert.ok(article.includes(`src="${image.src}"`), `${slug} HTML is missing ${image.src}`);
      assert.ok(article.includes(`alt="${escape(image.alt)}"`), `${slug} image needs descriptive alt text`);
      assert.ok(article.includes(escape(image.caption)), `${slug} image needs a visible caption`);
    }

    for (const expectedPath of expectedPaths) {
      const bytes = await readFile(new URL(expectedPath.slice(1), output));
      if (expectedPath.endsWith('.webp')) {
        assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', `${expectedPath} should be WebP`);
        assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', `${expectedPath} should be WebP`);
      } else {
        assert.deepEqual([...bytes.subarray(0, 3)], [0xff, 0xd8, 0xff], `${expectedPath} should be JPEG`);
      }
    }
  }
});

test('the first-batch shopping list uses calculator weights and links each item', () => {
  const formula = {
    name: 'Starter batch',
    oils: [
      { id: 'olive-oil', name: 'Olive Oil', percentage: 70, weight: 350, sap: 0.135 },
      { id: 'coconut-oil-76', name: 'Coconut Oil (76°)', percentage: 20, weight: 100, sap: 0.183 },
    ],
    oilInputUnit: 'g',
    fragrances: [{ id: 'lavender', name: 'Lavender fragrance oil', amount: 8, unit: 'g' }],
    result: {
      naoh: 65,
      naohBeforeSuperfat: 68.4,
      liquid: 205,
      total: 270,
      fragranceTotalGrams: 8,
      batchTotal: 663,
      ingredientLye: [],
    },
    liquidName: 'Distilled water',
    superfat: 5,
    generatedAt: '2026-11-08T00:00:00.000Z',
  };
  const list = buildFirstBatchShoppingList(formula);
  const oliveOilItem = list.materials.find((item) => item.id === 'olive-oil');
  assert.equal(oliveOilItem?.href, 'https://link.amazon/B05XVs4dh');
  assert.equal(oliveOilItem?.isAffiliate, true);
  const coconutOilItem = list.materials.find((item) => item.id === 'coconut-oil-76');
  assert.equal(coconutOilItem?.href, 'https://link.amazon/B0ftBOaqY');
  assert.equal(coconutOilItem?.isAffiliate, true);
  const glovesItem = list.safety.find((item) => item.id === 'first-batch-gloves');
  assert.equal(glovesItem?.href, 'https://link.amazon/B03TSUJhI');
  assert.equal(glovesItem?.isAffiliate, true);
  const amounts = new Map(list.materials.map((item) => [item.id, item.amount]));
  assert.equal(amounts.get('olive-oil'), '350.00 g');
  assert.equal(amounts.get('coconut-oil-76'), '100.00 g');
  assert.equal(amounts.get('sodium-hydroxide'), '65.00 g');
  assert.equal(amounts.get('mixing-liquid-distilled-water'), '205.00 g');
  assert.equal(amounts.get('fragrance-lavender'), '8.00 g');
  assert.equal(list.fragranceSelected, true);
  assert.equal(list.tools.length + list.safety.length, firstBatchSupplies.length);
  for (const item of [...list.materials, ...list.tools, ...list.safety]) {
    const url = new URL(item.href);
    assert.equal(url.protocol, 'https:');
    assert.ok(['www.amazon.com', 'amazon.com', 'amzn.to', 'link.amazon'].includes(url.hostname), item.id);
    assert.equal(item.isAffiliate, true, item.id);
    if (['olive-oil', 'coconut-oil-76', 'sodium-hydroxide', 'first-batch-lye-pitcher', 'first-batch-mold', 'first-batch-gloves'].includes(item.id)) {
      const expectedUrl = {
        'olive-oil': 'https://link.amazon/B05XVs4dh',
        'coconut-oil-76': 'https://link.amazon/B0ftBOaqY',
        'sodium-hydroxide': 'https://link.amazon/B0auKg6My',
        'first-batch-lye-pitcher': 'https://link.amazon/B0cE7Qk6r',
        'first-batch-mold': 'https://link.amazon/B0a6mpTMx',
        'first-batch-gloves': 'https://link.amazon/B03TSUJhI',
      }[item.id];
      assert.equal(url.href, expectedUrl);
      assert.equal(url.searchParams.get('tag'), null);
    } else {
      assert.equal(url.searchParams.get('tag'), 'soapspice1-20', item.id);
      assert.ok(url.searchParams.get('k'), `Product-specific search missing: ${item.id}`);
    }
  }
  const zeroDose = buildFirstBatchShoppingList({
    ...formula,
    fragrances: [{ id: 'unknown-limit', name: 'Unscreened scent', amount: 0, unit: 'g' }],
  });
  assert.equal(zeroDose.materials.find((item) => item.id === 'fragrance-unknown-limit')?.level, 'verify');
});

test('the owner olive-oil Special Link covers all olive-oil placements without changing other items', async () => {
  const oliveOilUrl = 'https://link.amazon/B05XVs4dh';
  for (const [id, search] of [
    ['olive-oil', 'Olive Oil soap making'],
    ['soapspice-post-spring-bloom-layered-soap-recipe-formula-0', 'regular olive oil for cold process soap making'],
  ]) {
    assert.deepEqual(getAmazonLink(id, search), { href: oliveOilUrl, isAffiliate: true });
  }

  const nonOliveLink = getAmazonLink('fragrance-lavender', 'lavender fragrance oil for soap making');
  const nonOliveUrl = new URL(nonOliveLink.href);
  assert.equal(nonOliveLink.isAffiliate, true);
  assert.equal(nonOliveUrl.hostname, 'www.amazon.com');
  assert.equal(nonOliveUrl.searchParams.get('tag'), 'soapspice1-20');
  assert.match(await htmlFor('/recipes/spring-bloom-layered-soap-recipe'), /class="amazon-price-button scp-ingredient-amazon" href="https:\/\/link\.amazon\/B05XVs4dh"/);
});

test('the owner pomace olive-oil link takes precedence over the general olive-oil link', () => {
  const link = getAmazonLink('olive-oil-pomace', 'Olive Oil (pomace) soap making');
  assert.deepEqual(link, { href: 'https://link.amazon/B0j0Ovfqe', isAffiliate: true });
});

test('the owner coconut-oil Special Link covers regular coconut oil but not fractionated oil', () => {
  const coconutOilUrl = 'https://link.amazon/B0ftBOaqY';
  for (const [id, search] of [
    ['coconut-oil-76', '76 degree coconut oil for soap making'],
    ['soapspice-post-spring-bloom-layered-soap-recipe-formula-2', 'coconut oil (76°F) for soap making'],
  ]) {
    assert.deepEqual(getAmazonLink(id, search), { href: coconutOilUrl, isAffiliate: true });
  }

  const fractionatedLink = getAmazonLink('fractionated-coconut-oil', 'fractionated coconut oil for soap making');
  assert.deepEqual(fractionatedLink, { href: 'https://link.amazon/B083Ba6Rs', isAffiliate: true });
});

test('the owner palm-oil Special Link excludes palm-kernel products', () => {
  const regularPalm = getAmazonLink('palm-oil', 'regular palm oil for soap making');
  assert.deepEqual(regularPalm, { href: 'https://link.amazon/B0dSC1T4M', isAffiliate: true });

  const palmKernel = getAmazonLink('palm-kernel-oil', 'palm kernel oil for soap making');
  assert.deepEqual(palmKernel, { href: 'https://link.amazon/B0g4Z4mhy', isAffiliate: true });
});

test('the owner sodium-hydroxide Special Link covers lye products but not lye equipment or safety searches', () => {
  const sodiumHydroxideUrl = 'https://link.amazon/B0auKg6My';
  for (const [id, search] of [
    ['sodium-hydroxide', 'sodium hydroxide beads for soap making'],
    ['naoh-beads', 'NaOH beads for soap making'],
    ['lye-beads', 'lye beads for soap making'],
  ]) {
    assert.deepEqual(getAmazonLink(id, search), { href: sodiumHydroxideUrl, isAffiliate: true });
  }

  const lyePitcher = getAmazonLink('lye-pitcher', 'heat resistant lye safe plastic pitcher soap making');
  assert.equal(lyePitcher.href, 'https://link.amazon/B0cE7Qk6r');
  assert.notEqual(lyePitcher.href, sodiumHydroxideUrl);

  for (const [id, search] of [['lye-burn-first-aid', 'lye burn first aid']]) {
    const equipmentOrSafetyLink = getAmazonLink(id, search);
    assert.notEqual(equipmentOrSafetyLink.href, sodiumHydroxideUrl);
    assert.equal(new URL(equipmentOrSafetyLink.href).hostname, 'www.amazon.com');
  }
});

test('the owner glove Special Link covers glove links without replacing goggles or aprons', async () => {
  const gloveUrl = 'https://link.amazon/B03TSUJhI';
  for (const [id, search] of [
    ['chemical-gloves', 'chemical resistant gloves sodium hydroxide'],
    ['first-batch-gloves', 'chemical resistant gloves sodium hydroxide lye soap making'],
    ['tool-alkali-resistant-gloves', 'alkali resistant gloves for cold process soap making'],
  ]) {
    assert.deepEqual(getAmazonLink(id, search), { href: gloveUrl, isAffiliate: true });
  }

  for (const [id, search] of [
    ['splash-goggles', 'chemical splash safety goggles sodium hydroxide lye'],
    ['protective-apron', 'chemical resistant apron soap making lye'],
  ]) {
    const otherSafetyLink = getAmazonLink(id, search);
    assert.notEqual(otherSafetyLink.href, gloveUrl);
    assert.equal(new URL(otherSafetyLink.href).hostname, 'www.amazon.com');
    assert.equal(new URL(otherSafetyLink.href).searchParams.get('tag'), 'soapspice1-20');
  }

  const recipe = await htmlFor('/recipes/spring-bloom-layered-soap-recipe');
  assert.ok(recipe.includes('href="https://link.amazon/B03TSUJhI"'));
});

test('the owner lye-vessel Special Link covers lye pitchers and vessels but not batter pitchers', () => {
  const lyeVesselUrl = 'https://link.amazon/B0cE7Qk6r';
  for (const [id, search] of [
    ['lye-pitcher', 'heat resistant lye safe plastic pitcher soap making'],
    ['first-batch-lye-pitcher', 'HDPE #2 lye mixing pitcher soap making'],
    ['lye-safe-cups', 'soap making lye safe pouring cups'],
  ]) {
    assert.deepEqual(getAmazonLink(id, search), { href: lyeVesselUrl, isAffiliate: true });
  }

  const batterPitchers = getAmazonLink('batter-pitchers', 'soap making batter pitchers');
  assert.notEqual(batterPitchers.href, lyeVesselUrl);
  assert.equal(new URL(batterPitchers.href).hostname, 'www.amazon.com');
});

test('the owner soap-mold and cutting Special Link covers molds and soap-cutting tools', () => {
  const moldAndCuttingUrl = 'https://link.amazon/B0a6mpTMx';
  for (const [id, search] of [
    ['first-batch-mold', 'small silicone loaf soap mold'],
    ['loaf-mold', '800 g silicone loaf mold cold process soap making'],
    ['soap-cutter', 'soap loaf cutter straight knife soap making'],
    ['cutting-board-knife', 'cutting board kitchen knife soap making embeds'],
  ]) {
    assert.deepEqual(getAmazonLink(id, search), { href: moldAndCuttingUrl, isAffiliate: true });
  }

  const unrelatedKnife = getAmazonLink('kitchen-knife', 'kitchen knife');
  assert.notEqual(unrelatedKnife.href, moldAndCuttingUrl);
  assert.equal(new URL(unrelatedKnife.href).hostname, 'www.amazon.com');
});

test('the owner mica Special Link covers mica ingredients but not tools', () => {
  const micaUrl = 'https://link.amazon/B0evx9jDG';
  for (const [id, search] of [
    ['sapphire-blue-mica', 'sapphire blue mica cold process soap colorant'],
    ['soapspice-post-article-formula-8', 'sapphire-blue cosmetic mica for soap making'],
    ['lilac-mica', 'lilac mica for soapmaking'],
  ]) {
    assert.deepEqual(getAmazonLink(id, search), { href: micaUrl, isAffiliate: true });
  }

  const micaTool = getAmazonLink('mica-mixing-spoon', 'mica mixing spoon for soap making');
  assert.notEqual(micaTool.href, micaUrl);
  assert.equal(new URL(micaTool.href).hostname, 'www.amazon.com');
});

test('Amazon shopping pages disclose paid links and do not mislabel them as untracked', async () => {
  for (const route of ['/first-batch-shopping-list', '/how-to-start-soapmaking']) {
    const html = (await htmlFor(route)).replaceAll('<!-- -->', '');
    assert.ok(html.includes('As an Amazon Associate I earn from qualifying purchases.'), route);
    assert.ok(html.includes('amazon-price-button'), route);
    assert.match(html, /amazon-price-button[\s\S]*?<\/a>\s*<span class="amazon-affiliate-note">Affiliate link<\/span>/, route);
    assert.ok(html.includes('We may earn a commission when you buy through links marked “Affiliate link.”'), route);
    assert.doesNotMatch(html, /#ad/);
    assert.doesNotMatch(html, /paid link/i, route);
    assert.ok(html.includes('sponsored nofollow noopener'), route);
    assert.doesNotMatch(html, /untracked search|do not earn SoapSpice a commission/);
    assert.ok(html.includes('tag=soapspice1-20'), route);
  }
});

test('the first-batch list route is private to the browser session and excluded from the sitemap', async () => {
  const route = '/first-batch-shopping-list';
  assert.ok(staticPaths.includes(route));
  assert.equal(pageSeo(route).robots, 'noindex, follow');
  assert.ok(!sitemapXml().includes(`${pageSeo(route).canonical}`));
  const html = await htmlFor(route);
  assert.ok(html.includes('noindex, follow'));
  assert.ok(html.includes('notice-starter-example'));
  assert.ok(html.includes('Your first-batch planning guide'));
  assert.ok(html.includes('Calculator-generated example'));
  assert.ok(html.includes('cold-process starting estimate'));
  assert.ok(html.includes('calculator assumes 100% NaOH'));
  assert.ok(!/\buntested\b|not a tested recipe/i.test(html));
});

test('first-batch display units convert every weight without changing the formula', () => {
  const starter = createStarterFormula();
  for (const oilInputUnit of ['g', 'oz', 'percent']) {
    const formula = {
      ...starter,
      oilInputUnit,
      fragrances: [
        { id: 'grams', name: 'Grams scent', amount: 5, unit: 'g' },
        { id: 'ounces', name: 'Ounces scent', amount: 0.1, unit: 'oz' },
        { id: 'percent', name: 'Percentage scent', amount: 1, unit: 'percent' },
        { id: 'zero', name: 'Zero scent', amount: 0, unit: 'g' },
      ],
    };
    const original = JSON.stringify(formula);
    assert.equal(buildFirstBatchShoppingList(formula).unit, oilInputUnit === 'oz' ? 'oz' : 'g');
    for (const unit of ['g', 'oz', 'g']) {
      const list = buildFirstBatchShoppingList(formula, unit);
      assert.equal(list.unit, unit);
      for (const item of list.materials) {
        const expected = unit === 'oz' ? item.weightGrams / 28.349523125 : item.weightGrams;
        assert.equal(item.amount, `${expected.toFixed(2)} ${unit}`, item.id);
      }
      const byId = new Map(list.materials.map((item) => [item.id, item]));
      assert.equal(byId.get('fragrance-grams').weightGrams, 5);
      assert.equal(byId.get('fragrance-percent').weightGrams, 5);
      assert.equal(byId.get('fragrance-ounces').weightGrams, 0.1 * 28.349523125);
      assert.equal(byId.get('fragrance-zero').level, 'verify');
      assert.equal(JSON.stringify(formula), original);
    }
  }
});

test('first-batch page has an accessible ingredient table, unit choice, and a complete starter method', async () => {
  const html = (await htmlFor('/first-batch-shopping-list')).replaceAll('<!-- -->', '');
  assert.match(html, /<table[^>]*data-testid="table-materials"/);
  assert.match(html, /<caption>/);
  assert.match(html, /<th scope="col">Weight \(g\)/);
  assert.match(html, /<th scope="row"/);
  assert.match(html, /type="radio"[^>]*data-testid="radio-unit-g"[^>]*checked/);
  assert.match(html, /type="radio"[^>]*data-testid="radio-unit-oz"/);
  for (let index = 1; index <= 10; index++) assert.ok(html.includes(`data-testid="first-batch-step-${index}"`));
  assert.ok(html.includes('Always add NaOH to water'));
  assert.ok(html.includes('Cure the bars for 4–6 weeks'));
  assert.ok(html.includes('does not correct a weighing mistake'));
});

test('home First Batch button opens a useful calculator-derived starter list', async () => {
  const home = await htmlFor('/');
  assert.match(home, /<a(?=[^>]*href="\/first-batch-shopping-list")(?=[^>]*data-testid="link-home-first-batch")[^>]*>/);
  const formula = createStarterFormula();
  assert.equal(formula.oils.reduce((sum, oil) => sum + oil.weight, 0), 500);
  assert.equal(formula.superfat, 5);
  assert.equal(formula.fragrances.length, 0);
  assert.ok(Math.abs(formula.result.naoh - (350 * .135 + 100 * .183 + 50 * .128) * .95) < 1e-9);
  assert.equal(buildFirstBatchShoppingList(formula).materials.length, 5);
});

test('validated results show only the selected unit and the essential batch amounts', () => {
  const starter = createStarterFormula();
  for (const oilInputUnit of ['g', 'oz', 'percent']) {
    const unit = oilInputUnit === 'oz' ? 'oz' : 'g';
    const formula = {
      ...starter,
      oilInputUnit,
      fragrances: [{ id: 'test-scent', name: 'Test fragrance', amount: 5, unit: 'g', ifraMaxPercent: 2 }],
      result: { ...starter.result, fragranceTotalGrams: 5 },
    };
    const html = renderFormulaResults(formula);
    const display = (grams) => `${(unit === 'oz' ? grams / 28.349523125 : grams).toFixed(2)} ${unit}`;
    for (const [id, grams] of [
      ['result-oils-total', 500],
      ['result-naoh', formula.result.naoh],
      ['result-liquid', formula.result.liquid],
      ['result-fragrance-total', 5],
    ]) {
      assert.ok(html.includes(`data-testid="${id}">${display(grams)}</td>`), `${id}: ${unit}`);
    }
    assert.ok(html.includes('5% superfat'));
    assert.ok(html.includes(display(350)));
    assert.ok(html.includes(display(5)));
    assert.ok(!html.includes(unit === 'g' ? ' oz' : ' g<'));
    assert.ok(!html.includes('before superfat'));
    assert.ok(!html.includes('0% SF'));
    assert.ok(!html.includes('Combined NaOH'));
    assert.ok(!html.includes('Pounds'));
    assert.ok(!html.includes('oz/lb'));
    assert.ok(!html.includes('min-w-['));
    assert.ok(html.includes('result-ifra-test-scent'));
  }
  const unscented = renderFormulaResults(starter);
  assert.ok(unscented.includes('Fragrance · unscented'));
  assert.ok(!unscented.includes('table-fragrance-inputs'));
});

test('validated formula snapshot survives navigation into the shopping list', () => {
  const previousWindow = globalThis.window;
  const previousSessionStorage = globalThis.sessionStorage;
  const previousLocalStorage = globalThis.localStorage;
  const storage = new Map();
  globalThis.window = { location: { search: '' } };
  globalThis.sessionStorage = {
    getItem: (key) => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, String(value)),
  };
  globalThis.localStorage = { getItem: () => null };
  try {
    const draftId = savePrintableFormula({
      name: 'Test batch',
      oils: [{ id: 'olive-oil', name: 'Olive Oil', percentage: 100, weight: 500, sap: 0.135 }],
      oilInputUnit: 'g',
      fragrances: [],
      result: {
        naoh: 64.125,
        naohBeforeSuperfat: 67.5,
        liquid: 203,
        total: 267.125,
        fragranceTotalGrams: 0,
        batchTotal: 767.125,
        ingredientLye: [{ id: 'olive-oil', theoreticalNaoh: 67.5 }],
      },
      liquidName: 'Distilled water',
      superfat: 5,
    });
    assert.ok(draftId);
    globalThis.window.location.search = `?draft=${draftId}`;
    const loaded = loadPrintableFormula();
    assert.equal(loaded?.name, 'Test batch');
    assert.equal(loaded?.result.naoh, 64.125);
    assert.equal(loaded?.result.liquid, 203);
  } finally {
    if (previousWindow === undefined) delete globalThis.window;
    else globalThis.window = previousWindow;
    if (previousSessionStorage === undefined) delete globalThis.sessionStorage;
    else globalThis.sessionStorage = previousSessionStorage;
    if (previousLocalStorage === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = previousLocalStorage;
  }
});

test('the colorful branded SVG favicon is present in the deployment output', async () => {
  const index = await readFile(new URL('index.html', output), 'utf8');
  const icon = await readFile(new URL('favicon.svg', output), 'utf8');
  assert.match(index, /rel="icon" type="image\/svg\+xml" href="\/favicon\.svg\?v=2" sizes="any"/);
  assert.match(icon, /viewBox="0 0 64 64"/);
  assert.ok(icon.includes('#21484A') && icon.includes('#F47A24') && icon.includes('>S</text>'));
});

test('404 and unknown ingredients are noindex; Apache no longer returns the homepage for unknown paths', async () => {
  const html = await readFile(new URL('404.html', output), 'utf8');
  assert.ok(html.includes('name="robots" content="noindex, follow"'));
  assert.equal(pageSeo('/ingredients/not-a-real-ingredient').indexable, false);
  assert.equal(pageSeo('/ingredients/olive-oil/?tracking=anything').canonical, 'https://soapspice.com/ingredients/olive-oil/');
  const htaccess = await readFile(new URL('.htaccess', output), 'utf8');
  assert.match(htaccess, /ErrorDocument 404 \/404.html/);
  assert.ok(htaccess.includes('RewriteCond %{HTTP_HOST} ^www\\.soapspice\\.com$ [NC]'));
  assert.ok(htaccess.includes('RewriteRule ^ https://soapspice.com%{REQUEST_URI} [R=301,L]'));
  assert.ok(!htaccess.includes('RewriteRule ^ index.html'));
});

test('Hostinger static hosting emits baseline browser security headers', async () => {
  const htaccess = await readFile(new URL('.htaccess', output), 'utf8');
  assert.match(htaccess, /Content-Security-Policy "default-src 'self'/);
  assert.match(htaccess, /Strict-Transport-Security "max-age=31536000" env=HTTPS/);
  assert.match(htaccess, /X-Content-Type-Options "nosniff"/);
  assert.match(htaccess, /X-Frame-Options "SAMEORIGIN"/);
  assert.match(htaccess, /Referrer-Policy "strict-origin-when-cross-origin"/);
  assert.match(htaccess, /Permissions-Policy "camera=\(\), microphone=\(\), geolocation=\(\)"/);
});

test('mango and coral swirl recipe is crawlable and uses every supplied illustration', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'mango-coral-swirl-cold-process-soap');
  assert.ok(post, 'the owner-provided recipe should be published');
  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok((await readFile(new URL('sitemap.xml', output), 'utf8')).includes(pageSeo(route).canonical));

  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, 'Mango & Coral Swirl Soap Recipe | SoapSpice');
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.equal(seo.image, 'https://soapspice.com/images/mango-coral-swirl-cover.jpeg');
  assert.ok(article.includes(post.title));
  assert.ok(article.includes('69.52 g'));
  assert.ok(article.includes('160.63 g'));
  assert.ok(article.includes('30.2% lye concentration'));
  assert.ok(article.includes('always lye into water'));
  assert.match(article, /unscented/i);
  assert.ok(article.includes('data-testid="link-amazon-article-shopping"'));
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.equal((article.match(/data-testid="article-step-image"/g) ?? []).length, 8);

  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 9, 'the cover and all eight supplied process illustrations should be included');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered recipe: ${image.src}`);
    await readFile(new URL(`.${image.src}`, output));
  }

  const catalog = JSON.parse(await readFile(new URL('../src/data/ingredient-catalog.json', import.meta.url)));
  const oils = [
    ['olive-oil', 225],
    ['palm-oil', 150],
    ['coconut-oil-76', 100],
    ['castor-oil', 25],
  ];
  const exactNaoh = oils.reduce((sum, [id, grams]) => {
    const ingredient = catalog.find(item => item.id === id);
    return sum + ingredient.naohSap * grams;
  }, 0) * 0.95;
  assert.equal(Number(exactNaoh.toFixed(2)), 69.52, 'listed NaOH should match current SoapSpice SAP data at 5% superfat');
  assert.equal(Number(((500 + exactNaoh) * 0.22 / 0.78).toFixed(2)), 160.63, 'listed water should match the calculator baseline');
});

test('soap batter thickening guide is crawlable, cautious, and includes every supplied image', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'soap-batter-thickening-too-fast');
  assert.ok(post, 'the uploaded troubleshooting guide should be published');
  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok((await readFile(new URL('sitemap.xml', output), 'utf8')).includes(pageSeo(route).canonical));

  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, 'Soap Batter Thickening Too Fast? | SoapSpice');
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.equal(seo.image, 'https://soapspice.com/images/soap-batter-thickening-cover.jpeg');
  for (const phrase of [
    'Possible false trace',
    'Possible ricing',
    'Separation or incomplete emulsion',
    'Raw soap remains caustic',
    'do not touch, taste',
    'Do not add unmeasured water, oil, alcohol, or extra lye',
    'Curing does not neutralize excess lye',
    'soap-mold',
  ]) assert.ok(article.includes(phrase), `Troubleshooting guidance missing: ${phrase}`);
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);

  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 6, 'the cover and all five illustration placements should be included');
  assert.equal(new Set(images.map(image => image.src)).size, 5, 'all distinct illustrations supplied in the PDF should be used');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered guide: ${image.src}`);
    await readFile(new URL(`.${image.src}`, output));
  }
});

test('Christmas ribbon swirl recipe includes its formula, safety steps, Amazon link, and every PDF image', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'christmas-ribbon-swirl-soap-recipe');
  assert.ok(post, 'the uploaded Christmas recipe should be published');
  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok((await readFile(new URL('sitemap.xml', output), 'utf8')).includes(pageSeo(route).canonical));

  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, 'Christmas Ribbon Swirl Soap Recipe | SoapSpice');
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.equal(seo.image, 'https://soapspice.com/images/christmas-ribbon-swirl-cover.jpeg');
  for (const phrase of [
    '225 g',
    '150 g',
    '100 g',
    '25 g',
    '69.52 g',
    '160.63 g',
    '4–6 weeks',
    'never pour water onto dry NaOH',
    'one broad, gentle sweep',
    'The recipe is unscented',
  ]) assert.ok(article.includes(phrase), `Recipe content missing: ${phrase}`);

  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('tag=soapspice1-20'));
  assert.ok(article.includes('sponsored nofollow noopener'));
  assert.ok(!article.includes('data-testid="link-amazon-ingredient-'));
  assert.ok(!article.includes('data-testid="link-amazon-equipment-'));

  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 11, 'the cover and all ten process illustrations should be included');
  assert.equal(new Set(images.map(image => image.src)).size, 11, 'all eleven supplied images should be used once');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered recipe: ${image.src}`);
    await readFile(new URL(`.${image.src}`, output));
  }
});

test('Christmas confetti recipe separates cured chips from its lye formula and includes every PDF image', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'christmas-confetti-soap-recipe');
  assert.ok(post, 'the uploaded confetti recipe should be published');
  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok((await readFile(new URL('sitemap.xml', output), 'utf8')).includes(pageSeo(route).canonical));

  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, 'Christmas Confetti Soap Recipe | SoapSpice');
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.equal(seo.image, 'https://soapspice.com/images/christmas-confetti-soap-cover.jpeg');
  for (const phrase of [
    '500 g fresh base oils',
    '69.52 g',
    '160.63 g',
    '25 g red and 25 g green',
    '780.15 g',
    'at least 900 g',
    'Do not enter them in the calculator',
    'do not calculate new NaOH for them',
    'fully cured soap',
    'never water onto NaOH',
    'cure the whole batch for 4–6 weeks',
  ]) assert.ok(article.includes(phrase), `Confetti recipe guidance missing: ${phrase}`);

  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('tag=soapspice1-20'));
  assert.ok(article.includes('sponsored nofollow noopener'));
  assert.ok(!article.includes('data-testid="link-amazon-ingredient-'));
  assert.ok(!article.includes('data-testid="link-amazon-equipment-'));

  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 9, 'the cover and all eight step illustrations should be included');
  assert.equal(new Set(images.map(image => image.src)).size, 9, 'all nine distinct PDF images should be used once');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered recipe: ${image.src}`);
    await readFile(new URL(`.${image.src}`, output));
  }
});

test('gingerbread-inspired oatmeal recipe includes its formula, safe method, affiliate link, and all PDF images', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'gingerbread-inspired-oatmeal-soap-recipe');
  assert.ok(post, 'the uploaded oatmeal recipe should be published');
  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok((await readFile(new URL('sitemap.xml', output), 'utf8')).includes(pageSeo(route).canonical));

  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, 'Gingerbread Oatmeal Soap Recipe | SoapSpice');
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.equal(seo.image, 'https://soapspice.com/images/gingerbread-oatmeal-cover.jpeg');
  for (const phrase of [
    '500 g',
    '225 g',
    '150 g',
    '100 g',
    '25 g',
    '69.52 g',
    '160.63 g',
    '2 g cosmetic colloidal oatmeal',
    '15 g olive oil reserved from the measured 225 g',
    '5 g of that same measured olive oil',
    'never pour water onto dry NaOH',
    'unscented',
    '4–6 weeks',
  ]) assert.ok(article.includes(phrase), `Gingerbread oatmeal recipe guidance missing: ${phrase}`);
  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('tag=soapspice1-20'));
  assert.ok(article.includes('sponsored nofollow noopener'));
  assert.ok(!article.includes('data-testid="link-amazon-ingredient-'));
  assert.ok(!article.includes('data-testid="link-amazon-equipment-'));

  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 9, 'the cover and all eight process illustrations should be included');
  assert.equal(new Set(images.map(image => image.src)).size, 9, 'all nine distinct PDF images should be used once');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered recipe: ${image.src}`);
    await readFile(new URL(`.${image.src}`, output));
  }
});

test('candy-cane stripe soap recipe includes its five-layer formula, safe method, affiliate link, and all PDF images', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'candy-cane-stripe-soap-recipe');
  assert.ok(post, 'the uploaded candy-cane stripe recipe should be published');
  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok((await readFile(new URL('sitemap.xml', output), 'utf8')).includes(pageSeo(route).canonical));

  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, 'Candy Cane Stripe Soap Recipe | SoapSpice');
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.equal(seo.image, 'https://soapspice.com/images/candy-cane-stripe-cover.jpeg');
  for (const phrase of [
    '500 g',
    '225 g',
    '150 g',
    '100 g',
    '25 g',
    '69.52 g',
    '160.63 g',
    '5 g from the measured 225 g olive oil',
    '60% ivory and 40% red',
    'ivory, red, ivory, red, ivory',
    'never pour water onto dry NaOH',
    '0 g — unscented',
    '4–6 weeks',
    'A layer sinks or breaks through',
  ]) assert.ok(article.includes(phrase), `Candy-cane stripe recipe guidance missing: ${phrase}`);

  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('tag=soapspice1-20'));
  assert.ok(article.includes('sponsored nofollow noopener'));
  assert.ok(!article.includes('data-testid="link-amazon-ingredient-'));
  assert.ok(!article.includes('data-testid="link-amazon-equipment-'));

  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 9, 'the cover and all eight process illustrations should be included');
  assert.equal(new Set(images.map(image => image.src)).size, 9, 'all nine distinct PDF images should be used once');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered recipe: ${image.src}`);
    await readFile(new URL(`.${image.src}`, output));
  }
});

test('midnight snowbank soap recipe includes its three-color formula, safe method, affiliate link, and all PDF images', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'midnight-snowbank-soap-recipe');
  assert.ok(post, 'the uploaded midnight snowbank recipe should be published');
  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok((await readFile(new URL('sitemap.xml', output), 'utf8')).includes(pageSeo(route).canonical));

  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, 'Midnight Snowbank Soap Recipe | SoapSpice');
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.equal(seo.image, 'https://soapspice.com/images/midnight-snowbank-cover.jpeg');
  for (const phrase of [
    '500 g',
    '225 g',
    '150 g',
    '100 g',
    '25 g',
    '69.52 g',
    '160.63 g',
    '25% ivory, 25% pale blue, and 50% navy',
    '5 g portions of olive oil reserved from the measured 225 g',
    'never pour water onto dry NaOH',
    'do not use vinegar',
    '0 g — unscented',
    '4–6 weeks',
    'Snowbanks disappear',
  ]) assert.ok(article.includes(phrase), `Midnight snowbank recipe guidance missing: ${phrase}`);

  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('tag=soapspice1-20'));
  assert.ok(article.includes('sponsored nofollow noopener'));
  assert.ok(!article.includes('data-testid="link-amazon-ingredient-'));
  assert.ok(!article.includes('data-testid="link-amazon-equipment-'));

  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 9, 'the cover and all eight process illustrations should be included');
  assert.equal(new Set(images.map(image => image.src)).size, 9, 'all nine distinct PDF images should be used once');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered recipe: ${image.src}`);
    await readFile(new URL(`.${image.src}`, output));
  }
});

test('Three Kings gold and myrrh recipe includes its exact formula, scent cautions, Amazon link, and every PDF image', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'three-kings-gold-myrrh-soap-recipe');
  assert.ok(post, 'the uploaded Three Kings recipe should be published');
  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok((await readFile(new URL('sitemap.xml', output), 'utf8')).includes(pageSeo(route).canonical));

  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, 'Three Kings Gold & Myrrh Soap Recipe | SoapSpice');
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.equal(seo.image, 'https://soapspice.com/images/three-kings-gold-myrrh-cover.jpeg');
  for (const phrase of [
    '500 g',
    '250 g',
    '125 g',
    '100 g',
    '25 g',
    '67.69 g',
    '164.61 g',
    '15.92 g',
    '11.14 g',
    '4.78 g',
    'V000177',
    '26.20%',
    'current supplier certificate',
    'never pour water onto dry NaOH',
    'do not apply vinegar to skin',
    '4–6 weeks',
    'The whole bar looks gray-brown',
  ]) assert.ok(article.includes(phrase), `Three Kings recipe guidance missing: ${phrase}`);

  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('tag=soapspice1-20'));
  assert.ok(article.includes('sponsored nofollow noopener'));
  assert.ok(!article.includes('data-testid="link-amazon-ingredient-'));
  assert.ok(!article.includes('data-testid="link-amazon-equipment-'));

  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 9, 'the cover and all eight process illustrations should be included');
  assert.equal(new Set(images.map(image => image.src)).size, 9, 'all nine distinct PDF images should be used once');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered recipe: ${image.src}`);
    await readFile(new URL(`.${image.src}`, output));
  }
});

test('Cranberry Velvet Christmas recipe includes its formula, fragrance cautions, Amazon link, and every PDF image', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'cranberry-velvet-christmas-soap-recipe');
  assert.ok(post, 'the uploaded Cranberry Velvet recipe should be published');
  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok((await readFile(new URL('sitemap.xml', output), 'utf8')).includes(pageSeo(route).canonical));

  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, 'Cranberry Velvet Christmas Soap Recipe | SoapSpice');
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.equal(seo.image, 'https://soapspice.com/images/cranberry-velvet-cover.jpeg');
  for (const phrase of [
    '500 g',
    '225 g',
    '150 g',
    '100 g',
    '25 g',
    '69.52 g',
    '165.14 g',
    '15.97 g',
    '7.99 g',
    '7.98 g',
    'V000373',
    '5.80%',
    'Category 9',
    'current certificate',
    'mild acceleration',
    'never pour water onto dry NaOH',
    'do not apply vinegar to skin',
    '4–6 weeks',
    'The pattern turns uniformly pink',
  ]) assert.ok(article.includes(phrase), `Cranberry Velvet recipe guidance missing: ${phrase}`);

  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('tag=soapspice1-20'));
  assert.ok(article.includes('sponsored nofollow noopener'));
  assert.ok(!article.includes('data-testid="link-amazon-ingredient-'));
  assert.ok(!article.includes('data-testid="link-amazon-equipment-'));

  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 9, 'the cover and all eight process illustrations should be included');
  assert.equal(new Set(images.map(image => image.src)).size, 9, 'all nine distinct PDF images should be used once');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered recipe: ${image.src}`);
    await readFile(new URL(`.${image.src}`, output));
  }
});

test('Evergreen Christmas ombre recipe includes all PDF images and subtle affiliate searches for each ingredient', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'pine-scented-evergreen-ombre-christmas-soap');
  assert.ok(post, 'the uploaded evergreen ombre recipe should be published');
  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok((await readFile(new URL('sitemap.xml', output), 'utf8')).includes(pageSeo(route).canonical));

  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, 'Evergreen Ombré Christmas Soap Recipe | SoapSpice');
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.equal(seo.image, 'https://soapspice.com/images/evergreen-ombre-cover.jpeg');
  for (const phrase of [
    '500 g',
    '225 g',
    '150 g',
    '100 g',
    '25 g',
    '69.52 g',
    '165.14 g',
    '15.97 g',
    '5.32 g',
    '5.33 g',
    'V000363',
    '28.80%',
    'Category 9',
    'not a dose target',
    'current certificate',
    'never water onto dry NaOH',
    'do not apply vinegar to skin',
    '4–6 weeks',
  ]) assert.ok(article.includes(phrase), `Evergreen ombre recipe guidance missing: ${phrase}`);

  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.equal((article.match(/data-testid="link-amazon-formula-pine-scented-evergreen-ombre-christmas-soap-/g) ?? []).length, post.recipeDetails.formula.length);
  assert.equal((article.match(/class="scp-ingredient-affiliate"/g) ?? []).length, post.recipeDetails.formula.length);
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('Find on Amazon'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('tag=soapspice1-20'));
  assert.match(article, /class="amazon-price-button scp-ingredient-amazon" href="https:\/\/link\.amazon\/B05XVs4dh"/);
  assert.match(article, /class="amazon-price-button scp-ingredient-amazon" href="https:\/\/link\.amazon\/B0ftBOaqY"/);
  assert.ok(article.includes('sponsored nofollow noopener'));

  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 9, 'the cover and all eight process illustrations should be included');
  assert.equal(new Set(images.map(image => image.src)).size, 9, 'all nine distinct PDF images should be used once');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered recipe: ${image.src}`);
    await readFile(new URL(`.${image.src}`, output));
  }
});

test('Spring Bloom recipe includes the checked formula, all PDF artwork, and subtle ingredient Amazon searches', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'spring-bloom-layered-soap-recipe');
  assert.ok(post, 'the Spring Bloom recipe should be published');
  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok((await readFile(new URL('sitemap.xml', output), 'utf8')).includes(pageSeo(route).canonical));

  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, 'Spring Bloom Layered Soap Recipe (500 g) | SoapSpice');
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.equal(seo.image, 'https://soapspice.com/images/spring-bloom-layered-cover.webp');
  for (const phrase of [
    '500 g',
    '225 g',
    '125 g',
    '100 g',
    '25 g',
    '69.18 g',
    '160.54 g',
    '5% superfat',
    '0 g · unscented',
    '0.30 g each',
    'never pour water onto dry NaOH',
    'Never apply vinegar to skin',
    '4–6 weeks',
    'not a physically batch-tested formula',
  ]) assert.ok(article.includes(phrase), `Spring Bloom recipe guidance missing: ${phrase}`);

  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.equal((article.match(/data-testid="link-amazon-formula-spring-bloom-layered-soap-recipe-/g) ?? []).length, post.recipeDetails.formula.length);
  assert.equal((article.match(/class="scp-ingredient-affiliate"/g) ?? []).length, post.recipeDetails.formula.length);
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('Find on Amazon'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('tag=soapspice1-20'));

  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 6, 'the cover and all five process/setup illustrations should be included');
  assert.equal(new Set(images.map(image => image.src)).size, 6, 'all six PDF images should be distinct');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered recipe: ${image.src}`);
    await readFile(new URL(`.${image.src}`, output));
  }
});

test('every published recipe or article links each listed ingredient once', async () => {
  for (const post of publishedSoapmakingPosts) {
    const route = `/recipes/${post.slug}`;
    const article = await htmlFor(route);
    const formulaLinks = article.match(new RegExp(`data-testid="link-amazon-formula-${post.slug}-\\d+"`, 'g')) ?? [];
    const shoppingIngredientLinks = article.match(new RegExp(`data-testid="link-amazon-article-ingredient-${post.slug}-[^"]+"`, 'g')) ?? [];
    const expectedFormulaLinks = post.recipeDetails?.formula.length ?? 0;
    const expectedShoppingIngredientLinks = post.recipeDetails ? 0 : post.ingredients.length;

    assert.equal(formulaLinks.length, expectedFormulaLinks, `${post.slug}: formula rows should each have one link`);
    assert.equal(shoppingIngredientLinks.length, expectedShoppingIngredientLinks, `${post.slug}: listed article ingredients should each have one link`);
    assert.equal(
      (article.match(/class="amazon-price-button scp-ingredient-amazon"/g) ?? []).length,
      expectedFormulaLinks + expectedShoppingIngredientLinks,
      `${post.slug}: avoid duplicate ingredient links`,
    );
    assert.equal(
      (article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length,
      post.ingredients.length || post.equipment.length ? 1 : 0,
      `${post.slug}: preserve the single general shopping link`,
    );
    assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'), `${post.slug}: keep the affiliate disclosure`);
    if (expectedFormulaLinks + expectedShoppingIngredientLinks > 0) {
      assert.ok(article.includes('Affiliate link'), `${post.slug}: identify affiliate ingredient links`);
      assert.ok(article.includes('sponsored nofollow noopener'), `${post.slug}: mark paid links appropriately`);
    }
  }
});

test('public pages omit the supplier name from visible text', async () => {
  for (const route of staticPaths) {
    const html = visibleMarkup(await htmlFor(route))
      .replace(/\b(?:href|src|content)="[^"]*"/gi, ' ')
      .replace(/<[^>]*>/g, ' ');
    assert.doesNotMatch(html, /bramble\s*berry|brambleberry/i, route);
  }
});

test('Icicle Cascade recipe includes its exact formula, all PDF images, and Amazon links', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'icicle-cascade-dark-blue-soap-recipe');
  assert.ok(post, 'the uploaded Icicle Cascade recipe should be published');
  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok((await readFile(new URL('sitemap.xml', output), 'utf8')).includes(pageSeo(route).canonical));

  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, 'Icicle Cascade Soap Recipe (500 g) | SoapSpice');
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.equal(seo.image, 'https://soapspice.com/images/icicle-cascade-soap-cover.jpeg');
  for (const phrase of [
    '500 g',
    '225 g',
    '125 g',
    '100 g',
    '25 g',
    '69.18 g',
    '160.54 g',
    '5% superfat',
    '0 g · unscented',
    '0.25 g',
    '60%',
    '40%',
    'Never pour water onto dry NaOH',
    '4–6 weeks',
    'Ivory stays on top',
  ]) assert.ok(article.includes(phrase), `Icicle Cascade recipe guidance missing: ${phrase}`);

  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.equal((article.match(/data-testid="link-amazon-formula-icicle-cascade-dark-blue-soap-recipe-/g) ?? []).length, post.recipeDetails.formula.length);
  assert.equal((article.match(/class="scp-ingredient-affiliate"/g) ?? []).length, post.recipeDetails.formula.length);
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('Find on Amazon'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('tag=soapspice1-20'));
  for (const url of [
    'https://link.amazon/B05XVs4dh',
    'https://link.amazon/B0dSC1T4M',
    'https://link.amazon/B0ftBOaqY',
    'https://link.amazon/B0auKg6My',
    'https://link.amazon/B0evx9jDG',
  ]) assert.ok(article.includes(`href="${url}"`), `Expected the owner's product link ${url}`);

  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 5, 'the cover and all four process/design illustrations should be included');
  assert.equal(new Set(images.map(image => image.src)).size, 5, 'all five supplied PDF images should be used once');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered recipe: ${image.src}`);
    await readFile(new URL(`.${image.src}`, output));
  }
});

test('recipe illustrations preserve their full image ratio and center single-image sections', async () => {
  const css = await readFile(new URL('../src/bright-crafted.css', import.meta.url), 'utf8');
  const pageSource = await readFile(new URL('../src/pages/published-soapmaking-post.tsx', import.meta.url), 'utf8');
  assert.match(css, /\.scp-article-figure img\s*\{[^}]*height:\s*auto[^}]*object-fit:\s*contain/s);
  assert.match(css, /\.scp-step-image img\s*\{[^}]*height:\s*auto[^}]*aspect-ratio:\s*auto[^}]*object-fit:\s*contain/s);
  assert.match(pageSource, /section\.images\.length > 1 \? ' is-multi' : ''/);

  const article = await htmlFor('/recipes/icicle-cascade-dark-blue-soap-recipe');
  assert.ok(article.includes('class="scp-step-images" role="group"'), 'a single technique image should use the centered one-column layout');
});

test('eight creative uses article includes every PDF image and a sticky Amazon product rail', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'creative-uses-for-handmade-soap-beyond-bathing');
  assert.ok(post, 'the eight creative uses article should be published');
  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok((await readFile(new URL('sitemap.xml', output), 'utf8')).includes(pageSeo(route).canonical));

  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, '8 Creative Uses for Handmade Soap | SoapSpice');
  assert.ok(seo.description.length >= 140 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.ok(article.includes('8 Creative Uses for Handmade Soap Beyond Bathing'));
  for (const heading of [
    'Create a small seasonal art display',
    'Make a gentle drawer-fragrance sachet',
    'Add a handmade accent to place cards',
    'Turn a wrapped bar into a gift topper',
    'Give an adult Advent calendar a craft surprise',
    'Display a mini bar as a hanging ornament',
    'Make a small bathroom fragrance hamper',
    'Make a thoughtful party favor or thank-you keepsake',
    'Keep the beauty: care, scent, and presentation',
  ]) assert.ok(article.includes(heading), `Missing article section: ${heading}`);

  assert.ok(article.includes('class="scp-article-layout has-sidebar-products"'));
  assert.ok(article.includes('data-testid="article-sidebar-products"'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('Affiliate link'));
  assert.ok(!article.includes('data-testid="link-amazon-article-shopping"'), 'the custom product rail should not add a generic shopping link');
  for (const [id, url] of [
    ['soap-package-boxes', 'https://link.amazon/B06o3pivg'],
    ['soap-package-mesh-exfoliating-bags', 'https://link.amazon/B0bxvNjDg'],
    ['soap-package-drawstring-bags', 'https://link.amazon/B02D9io4E'],
  ]) {
    assert.ok(article.includes(`data-testid="link-amazon-sidebar-${post.slug}-${id}"`), `Missing sidebar button for ${id}`);
    assert.ok(article.includes(`href="${url}"`), `Missing direct owner link ${url}`);
  }

  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 9, 'include the cover and each of the eight article images');
  assert.equal(new Set(images.map(image => image.src)).size, 8, 'the PDF reuses the cover image for the first use');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered article: ${image.src}`);
    await readFile(new URL(`.${image.src}`, output));
  }

  const css = await readFile(new URL('../src/bright-crafted.css', import.meta.url), 'utf8');
  assert.match(css, /\.scp-article-aside\s*\{\s*position:sticky/);
  assert.match(css, /\.scp-article-aside-shopping\s*\{[^}]*max-height:calc\(100vh - 128px\)[^}]*overflow-y:auto/s);
  assert.match(css, /\.scp-article-layout\.has-recipe-formula \.scp-article-aside\s*\{[^}]*grid-column:2; grid-row:2/s);
  assert.match(css, /\.scp-article-layout\.has-recipe-formula \.scp-recipe-formula\s*\{[^}]*grid-column:1; grid-row:1/s);
  assert.match(css, /\.scp-article-layout:not\(\.has-recipe-formula\) \.scp-article-intro\s*\{[^}]*grid-column:1; grid-row:1/s);
  assert.match(css, /@media\(max-width:700px\)[\s\S]*?\.scp-article-layout > \* \{ grid-column:1 !important; grid-row:auto !important; \}/);
});

test('every article has a relevant Amazon sidebar after its ingredients or opening section', async () => {
  const css = await readFile(new URL('../src/bright-crafted.css', import.meta.url), 'utf8');
  for (const post of publishedSoapmakingPosts) {
    const article = await htmlFor(`/recipes/${post.slug}`);
    const sidebar = article.indexOf('data-testid="article-sidebar-products"');
    assert.notEqual(sidebar, -1, `Missing article affiliate sidebar: ${post.slug}`);
    assert.equal((article.match(/data-testid="article-sidebar-products"/g) ?? []).length, 1);
    assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
    assert.ok(article.includes('Affiliate link'));

    if (post.recipeDetails) {
      assert.ok(sidebar > article.indexOf('data-testid="recipe-formula"'), `Sidebar should follow ingredients for ${post.slug}`);
    } else if (post.body.length) {
      assert.ok(sidebar > article.indexOf(`id="article-${post.slug}-section-1"`), `Sidebar should follow the article opening for ${post.slug}`);
    }

    const ingredientItems = post.ingredients.length
      ? post.ingredients
      : (post.recipeDetails?.formula ?? []).map((item, index) => ({
        id: /\b(?:sodium hydroxide|naoh|lye)\b/i.test(item.name)
          ? 'sodium-hydroxide'
          : `soapspice-post-${post.slug}-formula-${index}`,
        name: item.name,
        searchTerm: item.amazonSearchTerm ?? `${item.name} for soap making`,
      }));
    const groups = post.sidebarProducts?.length
      ? [{ id: 'packaging', items: post.sidebarProducts }]
      : [
        ...(ingredientItems.length ? [{ id: 'ingredients', items: ingredientItems }] : []),
        ...(post.equipment.length ? [{ id: 'equipment', items: post.equipment }] : []),
      ];
    assert.ok(groups.length, `Every article should have relevant sidebar links: ${post.slug}`);
    for (const group of groups) {
      for (const item of group.items) {
        const linkTestId = `data-testid="link-amazon-sidebar-${post.slug}-${group.id === 'packaging' ? '' : `${group.id}-`}${item.id}"`;
        assert.ok(article.includes(linkTestId), `Missing sidebar link for ${post.slug}: ${item.id}`);
      }
    }
  }

  assert.match(css, /\.scp-article-layout\.has-recipe-formula \.scp-article-aside\s*\{[^}]*grid-row:2/s);
  assert.match(css, /\.scp-article-layout\.has-recipe-formula \.scp-article-body\s*\{[^}]*grid-column:1; grid-row:2/s);
  assert.match(css, /\.scp-article-layout:not\(\.has-recipe-formula\) \.scp-article-aside\s*\{[^}]*grid-column:2; grid-row:2/s);
});

test('Fresh Start Sage Swirl is in the 2027 collection with all PDF images and matching affiliate links', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'fresh-start-sage-green-swirl-soap-recipe');
  assert.ok(post, 'the Fresh Start recipe should be published');
  assert.equal(post.collection, 'SoapSpice 2027 Recipes');
  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  const sitemap = await readFile(new URL('sitemap.xml', output), 'utf8');
  assert.ok(sitemap.includes(pageSeo(route).canonical));

  const index = await htmlFor('/recipes');
  const collection2027Start = index.indexOf('data-testid="post-collection-soapspice-2027-recipes"');
  const journalCollectionStart = index.indexOf('data-testid="post-collection-soapspice-journal"');
  assert.notEqual(collection2027Start, -1);
  assert.notEqual(journalCollectionStart, -1);
  assert.ok(collection2027Start < journalCollectionStart);
  assert.ok(index.includes('SoapSpice 2027 Recipes'));
  assert.ok(index.includes(`href="${route}"`));

  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, 'Sage Green Swirl Soap Recipe (500 g) | SoapSpice');
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.equal(seo.image, 'https://soapspice.com/images/fresh-start-sage-swirl-cover.jpg');
  for (const phrase of [
    '500 g',
    '225 g',
    '125 g',
    '25 g',
    '68.83 g',
    '160.44 g',
    '68.6 g NaOH',
    '139.3 g water',
    '33% lye concentration',
    '22%-of-complete-batch',
    '0.5 g',
    'a broad, relaxed sweep',
    'never pour water onto dry NaOH',
    'do not try to neutralize skin with vinegar',
    '4–6 weeks',
  ]) assert.ok(article.includes(phrase), `Fresh Start recipe guidance missing: ${phrase}`);
  assert.ok(article.includes('SoapSpice 2027 Recipes'));
  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.equal((article.match(/href="https:\/\/link\.amazon\/B02mN4Vg5"/g) ?? []).length, 2, 'the supplied fragrance link should appear in the formula and article shopping list');
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('tag=soapspice1-20'));
  for (const specialLink of [
    'https://link.amazon/B05XVs4dh',
    'https://link.amazon/B0ftBOaqY',
    'https://link.amazon/B0auKg6My',
    'https://link.amazon/B0evx9jDG',
    'https://link.amazon/B03TSUJhI',
    'https://link.amazon/B0cE7Qk6r',
    'https://link.amazon/B0a6mpTMx',
  ]) assert.ok(article.includes(`href="${specialLink}"`), `Missing supplied Amazon Special Link: ${specialLink}`);
  const otherRecipe = await htmlFor('/recipes/beginner-cold-process-soap-recipe');
  assert.ok(!otherRecipe.includes('href="https://link.amazon/B02mN4Vg5"'), 'the article-specific fragrance link must not affect other recipes');
  const schema = JSON.parse(article.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.ok(schema['@graph'].some(entity => entity['@type'] === 'Article' && entity.articleSection === 'SoapSpice 2027 Recipes'));

  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 8, 'the cover and all seven process illustrations should be included');
  assert.equal(new Set(images.map(image => image.src)).size, 8, 'all eight extracted PDF images should be used once');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered recipe: ${image.src}`);
    await readFile(new URL(`.${image.src}`, output));
  }
});

test('January Sky ombre recipe joins the 2027 collection with every PDF image and relevant Amazon links', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'january-sky-blue-lavender-ombre-soap-recipe');
  assert.ok(post, 'the January Sky recipe should be published');
  assert.equal(post.collection, 'SoapSpice 2027 Recipes');
  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  const sitemap = await readFile(new URL('sitemap.xml', output), 'utf8');
  assert.ok(sitemap.includes(pageSeo(route).canonical));

  const index = await htmlFor('/recipes');
  assert.ok(index.includes('SoapSpice 2027 Recipes'));
  assert.ok(index.includes(`href="${route}"`));
  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, 'Blue & Lavender Ombre Soap Recipe (500 g) | SoapSpice');
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.equal(seo.image, 'https://soapspice.com/images/january-sky-ombre-cover.jpg');
  for (const phrase of [
    '500 g',
    '225 g',
    '125 g',
    '68.83 g',
    '160.44 g',
    '68.6 g NaOH',
    '139.3 g water',
    '33% lye concentration',
    '22%-of-complete-batch',
    '0.8 g total',
    '0.2 g total',
    'four nearly equal portions',
    'never pour water onto dry NaOH',
    'Do not neutralize skin with vinegar',
    '4–6 weeks',
    'SoapSpice 2027 Recipes',
  ]) assert.ok(article.includes(phrase), `January Sky recipe guidance missing: ${phrase}`);

  assert.equal(post.recipeDetails.formula.length, 9);
  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('tag=soapspice1-20'));
  for (const specialLink of [
    'https://link.amazon/B05XVs4dh',
    'https://link.amazon/B0ftBOaqY',
    'https://link.amazon/B0auKg6My',
    'https://link.amazon/B0evx9jDG',
    'https://link.amazon/B03TSUJhI',
    'https://link.amazon/B0cE7Qk6r',
    'https://link.amazon/B0a6mpTMx',
  ]) assert.ok(article.includes(`href="${specialLink}"`), `Missing supplied Amazon Special Link: ${specialLink}`);
  assert.equal((article.match(/href="https:\/\/link\.amazon\/B0evx9jDG"/g) ?? []).length, 4, 'both mica shades should use the owner link in the formula and ingredient list');
  assert.ok(!article.includes('https://link.amazon/B02mN4Vg5'), 'the Fresh Start fragrance Special Link should not be reused for this different optional scent');

  const schema = JSON.parse(article.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.ok(schema['@graph'].some(entity => entity['@type'] === 'Article' && entity.articleSection === 'SoapSpice 2027 Recipes'));
  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 7, 'the cover and all six process illustrations should be included');
  assert.equal(new Set(images.map(image => image.src)).size, 7, 'all seven extracted PDF images should be used once');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered recipe: ${image.src}`);
    await readFile(new URL(`.${image.src}`, output));
  }
});

test('Midnight Reset joins the 2027 collection with all PDF images, source formula, and relevant Amazon links', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'midnight-reset-charcoal-lavender-soap-recipe');
  assert.ok(post, 'the Midnight Reset recipe should be published');
  assert.equal(post.collection, 'SoapSpice 2027 Recipes');
  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok((await readFile(new URL('sitemap.xml', output), 'utf8')).includes(pageSeo(route).canonical));

  const index = await htmlFor('/recipes');
  assert.ok(index.includes('data-testid="post-collection-soapspice-2027-recipes"'));
  assert.ok(index.includes(`href="${route}"`));
  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, 'Charcoal & Lavender Soap Recipe (500 g) | SoapSpice');
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.equal(seo.image, 'https://soapspice.com/images/midnight-reset-charcoal-lavender-cover.jpg');
  assert.ok(article.includes(`<title>${escape(seo.title)}</title>`));
  assert.ok(article.includes(`name="description" content="${escape(seo.description)}"`));
  for (const phrase of [
    '500 g',
    '225 g',
    '125 g',
    '68.6 g',
    '139.3 g',
    '33% lye concentration',
    '65% ivory / 25% charcoal / 10% lavender',
    '8 g for the charcoal and 2 g for the mica',
    '1.0 g',
    '0.3 g',
    'never pour water onto dry NaOH',
    'do not neutralize skin with vinegar',
    'one broad U-shaped sweep',
    '4–6 weeks',
    'not photographs of a physically tested batch',
    'No detoxifying, therapeutic, or skin-treatment claims are made.',
    'SoapSpice 2027 Recipes',
  ]) assert.ok(article.includes(phrase), `Midnight Reset recipe guidance missing: ${phrase}`);

  assert.equal(post.recipeDetails.formula.length, 9);
  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.equal((article.match(new RegExp(`data-testid="link-amazon-formula-${post.slug}-\\d+"`, 'g')) ?? []).length, post.recipeDetails.formula.length);
  assert.equal((article.match(/class="scp-ingredient-affiliate"/g) ?? []).length, post.recipeDetails.formula.length);
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('Find on Amazon'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('Affiliate link'));
  assert.ok(article.includes('tag=soapspice1-20'));
  for (const [url, expectedCount] of [
    ['https://link.amazon/B05XVs4dh', 2],
    ['https://link.amazon/B0ftBOaqY', 2],
    ['https://link.amazon/B0auKg6My', 2],
    ['https://link.amazon/B0evx9jDG', 2],
    ['https://link.amazon/B03TSUJhI', 1],
    ['https://link.amazon/B0cE7Qk6r', 1],
    ['https://link.amazon/B0a6mpTMx', 2],
  ]) {
    assert.equal((article.match(new RegExp(`href="${escape(url)}"`, 'g')) ?? []).length, expectedCount, `Unexpected use of owner-supplied Special Link ${url}`);
  }

  const schema = JSON.parse(article.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.ok(schema['@graph'].some(entity => entity['@type'] === 'Article' && entity.articleSection === 'SoapSpice 2027 Recipes'));
  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 8, 'the cover and all seven distinct process illustrations should be included');
  assert.equal(new Set(images.map(image => image.src)).size, 8, 'every extracted PDF image should be used once');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered recipe: ${image.src}`);
    await readFile(new URL(`.${image.src}`, output));
  }
});

test('Soapmaking Essentials joins the 2027 collection with all PDF images and relevant Amazon links', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'soapmaking-essentials-calculator-safety-curing');
  assert.ok(post, 'the Soapmaking Essentials guide should be published');
  assert.equal(post.kind, 'article');
  assert.equal(post.collection, 'SoapSpice 2027 Recipes');
  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok((await readFile(new URL('sitemap.xml', output), 'utf8')).includes(pageSeo(route).canonical));

  const index = await htmlFor('/recipes');
  assert.ok(index.includes('data-testid="post-collection-soapspice-2027-recipes"'));
  assert.ok(index.includes(`href="${route}"`));

  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, 'Soapmaking Essentials: Calculator & Safety | SoapSpice');
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.equal(seo.image, 'https://soapspice.com/images/soapmaking-essentials-cover.jpeg');
  for (const phrase of [
    'SoapSpice 2027 Recipes',
    'not a complete soap recipe',
    'Sodium hydroxide (NaOH)',
    'potassium hydroxide (KOH)',
    'Water-to-lye ratio',
    '70 × (1 − 0.33) ÷ 0.33',
    'Tare the empty vessel',
    'chemical splash goggles',
    'never pour water onto dry NaOH',
    'Do not use aluminum',
    'Do not use vinegar or another chemical',
    '4–6 weeks',
    'Do not rely on pH strips alone',
    'batch record',
  ]) assert.ok(article.includes(phrase), `Soapmaking Essentials guidance missing: ${phrase}`);

  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('Affiliate link'));
  assert.ok(article.includes('tag=soapspice1-20'));
  for (const specialLink of [
    'https://link.amazon/B0auKg6My',
    'https://link.amazon/B03TSUJhI',
    'https://link.amazon/B0cE7Qk6r',
    'https://link.amazon/B0a6mpTMx',
  ]) assert.ok(article.includes(`href="${specialLink}"`), `Missing supplied Amazon Special Link: ${specialLink}`);

  const schema = JSON.parse(article.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.ok(schema['@graph'].some(entity =>
    entity['@type'] === 'Article'
    && entity.headline === post.title
    && entity.articleSection === 'SoapSpice 2027 Recipes'
    && entity.image === seo.image
  ));
  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 7, 'the cover and all six included PDF illustrations should be used');
  assert.equal(new Set(images.map(image => image.src)).size, 7, 'each extracted PDF image should be used once');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered guide: ${image.src}`);
    await readFile(new URL(`.${image.src}`, output));
  }
});

test('Spring Meadow Lavender joins the 2027 collection with its full formula, PDF art, and affiliate links', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'spring-meadow-lavender-swirl-soap-recipe');
  assert.ok(post, 'the Spring Meadow recipe should be published');
  assert.equal(post.kind, 'recipe');
  assert.equal(post.collection, 'SoapSpice 2027 Recipes');
  assert.equal(post.recipeDetails.oilWeight, '500 g');
  assert.equal(post.recipeDetails.formula.length, 11);
  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok((await readFile(new URL('sitemap.xml', output), 'utf8')).includes(pageSeo(route).canonical));

  const index = await htmlFor('/recipes');
  assert.ok(index.includes('data-testid="post-collection-soapspice-2027-recipes"'));
  assert.ok(index.includes(`href="${route}"`));

  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, 'Lavender Swirl Soap Recipe (500 g) | SoapSpice');
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.equal(seo.image, 'https://soapspice.com/images/spring-meadow-lavender-cover.jpg');
  for (const phrase of [
    'SoapSpice 2027 Recipes',
    '69.02 g NaOH',
    '164.99 g water',
    '15.95 g lavender fragrance',
    'Reserve 12 g',
    'one broad, relaxed sweep',
    'Never pour water onto dry lye',
    'IFRA Category 9',
    '4–6 weeks',
  ]) assert.ok(article.includes(phrase), `Spring Meadow recipe content missing: ${phrase}`);

  assert.equal((article.match(new RegExp(`data-testid="link-amazon-formula-${post.slug}-\\d+"`, 'g')) ?? []).length, post.recipeDetails.formula.length);
  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('Affiliate link'));
  for (const specialLink of [
    'https://link.amazon/B05XVs4dh',
    'https://link.amazon/B0ftBOaqY',
    'https://link.amazon/B0auKg6My',
    'https://link.amazon/B02mN4Vg5',
    'https://link.amazon/B0evx9jDG',
    'https://link.amazon/B03TSUJhI',
    'https://link.amazon/B0cE7Qk6r',
    'https://link.amazon/B0a6mpTMx',
  ]) assert.ok(article.includes(`href="${specialLink}"`), `Missing supplied Amazon Special Link: ${specialLink}`);

  const schema = JSON.parse(article.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.ok(schema['@graph'].some(entity =>
    entity['@type'] === 'Article'
    && entity.headline === post.title
    && entity.articleSection === 'SoapSpice 2027 Recipes'
    && entity.image === seo.image
  ));
  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 8, 'the cover and all seven process illustrations should be included');
  assert.equal(new Set(images.map(image => image.src)).size, 8, 'every extracted PDF image should be used once');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered recipe: ${image.src}`);
    await readFile(new URL(`.${image.src}`, output));
  }
});

test('Blush Ribbon Lavender joins the 2027 collection with its PDF images and requested Amazon links', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'blush-ribbon-two-oil-lavender-soap-recipe');
  assert.ok(post, 'the Blush Ribbon recipe should be published');
  assert.equal(post.kind, 'recipe');
  assert.equal(post.collection, 'SoapSpice 2027 Recipes');
  assert.equal(post.recipeDetails.oilWeight, '500 g');
  assert.equal(post.recipeDetails.formula.length, 6);
  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok((await readFile(new URL('sitemap.xml', output), 'utf8')).includes(pageSeo(route).canonical));

  const index = await htmlFor('/recipes');
  assert.ok(index.includes('data-testid="post-collection-soapspice-2027-recipes"'));
  assert.ok(index.includes(`href="${route}"`));

  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, 'Two-Oil Lavender Soap Recipe (500 g) | SoapSpice');
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.equal(seo.image, 'https://soapspice.com/images/blush-ribbon-lavender-p1.jpeg');
  for (const phrase of [
    'SoapSpice 2027 Recipes',
    '400 g olive oil',
    '100 g regular 76° coconut oil',
    '68.68 g',
    '164.89 g',
    '15.94 g',
    '0.4 g rose-pink mica',
    'Never pour water onto dry lye',
    'IFRA Category 9',
    '6–8 weeks',
  ]) assert.ok(article.includes(phrase), `Blush Ribbon recipe content missing: ${phrase}`);

  assert.equal((article.match(new RegExp(`data-testid="link-amazon-formula-${post.slug}-\\d+"`, 'g')) ?? []).length, post.recipeDetails.formula.length);
  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('Affiliate link'));
  for (const specialLink of [
    'https://link.amazon/B05XVs4dh',
    'https://link.amazon/B0ftBOaqY',
    'https://link.amazon/B0auKg6My',
    'https://link.amazon/B02mN4Vg5',
    'https://link.amazon/B0evx9jDG',
    'https://link.amazon/B03TSUJhI',
    'https://link.amazon/B0cE7Qk6r',
    'https://link.amazon/B0a6mpTMx',
  ]) assert.ok(article.includes(`href="${specialLink}"`), `Missing supplied Amazon Special Link: ${specialLink}`);

  const schema = JSON.parse(article.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.ok(schema['@graph'].some(entity =>
    entity['@type'] === 'Article'
    && entity.headline === post.title
    && entity.articleSection === 'SoapSpice 2027 Recipes'
    && entity.image === seo.image
  ));
  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 5, 'the cover and all four additional PDF image assets should be included');
  assert.equal(new Set(images.map(image => image.src)).size, 5, 'each embedded PDF image should be used once');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered recipe: ${image.src}`);
    await readFile(new URL(`.${image.src}`, output));
  }
});

test('Sea Glass Spoon Swirl joins the 2027 collection with every PDF image and supplied Amazon links', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'sea-glass-spoon-swirl-two-oil-lavender-soap-recipe');
  assert.ok(post, 'the Sea Glass recipe should be published');
  assert.equal(post.kind, 'recipe');
  assert.equal(post.collection, 'SoapSpice 2027 Recipes');
  assert.equal(post.recipeDetails.oilWeight, '500 g');
  assert.equal(post.recipeDetails.superfat, '5%');
  assert.equal(post.recipeDetails.formula.length, 6);

  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok(sitemapXml().includes(pageSeo(route).canonical));

  const index = await htmlFor('/recipes');
  assert.ok(index.includes('data-testid="post-collection-soapspice-2027-recipes"'));
  assert.ok(index.includes(`href="${route}"`));
  assert.ok(index.includes(post.title));

  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, 'Sea Glass Spoon Swirl Soap Recipe | SoapSpice');
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.equal(seo.image, 'https://soapspice.com/images/sea-glass-spoon-swirl-cover.jpeg');
  for (const phrase of [
    'SoapSpice 2027 Recipes',
    '400 g olive oil',
    '100 g regular 76° coconut oil',
    '68.68 g',
    '164.89 g',
    '15.94 g',
    '0.5 g aqua mica',
    'Never pour water onto dry lye',
    'IFRA Category 9',
    '6–8 weeks',
  ]) assert.ok(article.includes(phrase), `Sea Glass recipe content missing: ${phrase}`);

  assert.equal((article.match(new RegExp(`data-testid="link-amazon-formula-${post.slug}-\\d+"`, 'g')) ?? []).length, post.recipeDetails.formula.length);
  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('Affiliate link'));
  for (const specialLink of [
    'https://link.amazon/B05XVs4dh',
    'https://link.amazon/B0ftBOaqY',
    'https://link.amazon/B0auKg6My',
    'https://link.amazon/B02mN4Vg5',
    'https://link.amazon/B0evx9jDG',
    'https://link.amazon/B03TSUJhI',
    'https://link.amazon/B0cE7Qk6r',
    'https://link.amazon/B0a6mpTMx',
  ]) assert.ok(article.includes(`href="${specialLink}"`), `Missing supplied Amazon Special Link: ${specialLink}`);

  const schema = JSON.parse(article.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.ok(schema['@graph'].some(entity =>
    entity['@type'] === 'Article'
    && entity.headline === post.title
    && entity.articleSection === 'SoapSpice 2027 Recipes'
    && entity.image === seo.image
  ));
  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 5, 'the cover and all four additional PDF image assets should be included');
  assert.equal(new Set(images.map(image => image.src)).size, 5, 'each embedded PDF image should be used once');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered recipe: ${image.src}`);
    const localImage = await readFile(new URL(`.${image.src}`, output));
    assert.deepEqual([...localImage.subarray(0, 3)], [0xff, 0xd8, 0xff]);
  }
});

test('Violet Trio joins the 2027 collection with all PDF illustrations and supplied Amazon links', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'violet-trio-two-oil-lavender-soap-recipe');
  assert.ok(post, 'the Violet Trio recipe should be published');
  assert.equal(post.kind, 'recipe');
  assert.equal(post.collection, 'SoapSpice 2027 Recipes');
  assert.equal(post.recipeDetails.oilWeight, '500 g');
  assert.equal(post.recipeDetails.superfat, '5%');
  assert.equal(post.recipeDetails.formula.length, 7);

  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok(sitemapXml().includes(pageSeo(route).canonical));

  const index = await htmlFor('/recipes');
  assert.ok(index.includes('data-testid="post-collection-soapspice-2027-recipes"'));
  assert.ok(index.includes(`href="${route}"`));
  assert.ok(index.includes(post.title));

  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, 'Violet Trio Cold Process Soap Recipe | SoapSpice');
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.equal(seo.image, 'https://soapspice.com/images/violet-trio-lavender-cover.jpeg');
  for (const phrase of [
    'SoapSpice 2027 Recipes',
    '400 g olive oil',
    '100 g regular 76° coconut oil',
    '68.68 g',
    '164.89 g',
    '15.94 g',
    '0.5 g violet mica',
    '0.2 g lilac mica',
    'Never pour water onto dry lye',
    'IFRA Category 9',
    '6–8 weeks',
  ]) assert.ok(article.includes(phrase), `Violet Trio recipe content missing: ${phrase}`);

  assert.equal((article.match(new RegExp(`data-testid="link-amazon-formula-${post.slug}-\\d+"`, 'g')) ?? []).length, post.recipeDetails.formula.length);
  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('Affiliate link'));
  for (const specialLink of [
    'https://link.amazon/B05XVs4dh',
    'https://link.amazon/B0ftBOaqY',
    'https://link.amazon/B0auKg6My',
    'https://link.amazon/B02mN4Vg5',
    'https://link.amazon/B0evx9jDG',
    'https://link.amazon/B03TSUJhI',
    'https://link.amazon/B0cE7Qk6r',
    'https://link.amazon/B0a6mpTMx',
  ]) assert.ok(article.includes(`href="${specialLink}"`), `Missing supplied Amazon Special Link: ${specialLink}`);

  const schema = JSON.parse(article.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.ok(schema['@graph'].some(entity =>
    entity['@type'] === 'Article'
    && entity.headline === post.title
    && entity.articleSection === 'SoapSpice 2027 Recipes'
    && entity.image === seo.image
  ));
  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 4, 'the cover and all three additional embedded PDF illustrations should be used');
  assert.equal(new Set(images.map(image => image.src)).size, 4, 'each extracted PDF image should be used once');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered recipe: ${image.src}`);
    const localImage = await readFile(new URL(`.${image.src}`, output));
    assert.deepEqual([...localImage.subarray(0, 3)], [0xff, 0xd8, 0xff]);
  }
});

test('First Light Arch joins the 2027 collection with both batches, all PDF images, and relevant Amazon links', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'first-light-arch-apricot-sunrise-soap-recipe');
  assert.ok(post, 'the First Light Arch recipe should be published');
  assert.equal(post.kind, 'recipe');
  assert.equal(post.collection, 'SoapSpice 2027 Recipes');
  assert.equal(post.recipeDetails.oilWeight, '100 g insert batch + 500 g body batch');
  assert.equal(post.recipeDetails.formula.length, 7);

  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok(sitemapXml().includes(pageSeo(route).canonical));

  const index = await htmlFor('/recipes');
  assert.ok(index.includes('data-testid="post-collection-soapspice-2027-recipes"'));
  assert.ok(index.includes(`href="${route}"`));
  assert.ok(index.includes(post.title));

  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, 'First Light Arch Cold Process Soap Recipe | SoapSpice');
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.equal(seo.image, 'https://soapspice.com/images/first-light-arch-cover.jpeg');
  for (const phrase of [
    'SoapSpice 2027 Recipes',
    '45.00 g',
    '225.00 g',
    '13.90 g',
    '69.52 g',
    '32.13 g',
    '160.63 g',
    '100 g insert batch',
    '500 g body batch',
    'never water onto dry NaOH',
    'Unscented',
    '4–6 weeks',
    'half-round',
  ]) assert.ok(article.includes(phrase), `First Light Arch recipe content missing: ${phrase}`);
  assert.ok(article.includes('Separate batches: cream insert first / apricot body second'));
  assert.ok(article.includes('Never combine lye or water amounts across the two sessions.'));

  assert.equal((article.match(new RegExp(`data-testid="link-amazon-formula-${post.slug}-\\d+"`, 'g')) ?? []).length, post.recipeDetails.formula.length);
  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('Affiliate link'));
  for (const specialLink of [
    'https://link.amazon/B05XVs4dh',
    'https://link.amazon/B0dSC1T4M',
    'https://link.amazon/B0ftBOaqY',
    'https://link.amazon/B0auKg6My',
    'https://link.amazon/B0evx9jDG',
    'https://link.amazon/B03TSUJhI',
    'https://link.amazon/B0cE7Qk6r',
    'https://link.amazon/B0a6mpTMx',
  ]) assert.ok(article.includes(`href="${specialLink}"`), `Missing supplied Amazon Special Link: ${specialLink}`);

  const schema = JSON.parse(article.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.ok(schema['@graph'].some(entity =>
    entity['@type'] === 'Article'
    && entity.headline === post.title
    && entity.articleSection === 'SoapSpice 2027 Recipes'
    && entity.image === seo.image
  ));
  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 7, 'the cover and all six unique instructional PDF images should be used');
  assert.equal(new Set(images.map(image => image.src)).size, 7, 'each extracted PDF image should be used once');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered recipe: ${image.src}`);
    const localImage = await readFile(new URL(`.${image.src}`, output));
    assert.deepEqual([...localImage.subarray(0, 3)], [0xff, 0xd8, 0xff]);
  }
});

test('Clean Slate joins the 2027 collection with its formula, all PDF images, and relevant Amazon links', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'clean-slate-unscented-diagonal-layer-soap-recipe');
  assert.ok(post, 'the Clean Slate recipe should be published');
  assert.equal(post.kind, 'recipe');
  assert.equal(post.collection, 'SoapSpice 2027 Recipes');
  assert.equal(post.recipeDetails.oilWeight, '500 g oils');
  assert.equal(post.recipeDetails.formula.length, 7);

  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok(sitemapXml().includes(pageSeo(route).canonical));

  const index = await htmlFor('/recipes');
  assert.ok(index.includes('data-testid="post-collection-soapspice-2027-recipes"'));
  assert.ok(index.includes(`href="${route}"`));
  assert.ok(index.includes(post.title));

  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, 'Clean Slate Cold-Process Soap Recipe | SoapSpice');
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.equal(seo.image, 'https://soapspice.com/images/clean-slate-cover.jpeg');
  for (const phrase of [
    'SoapSpice 2027 Recipes',
    '225 g',
    '150 g',
    '100 g',
    '25 g',
    '69.52 g',
    '160.63 g',
    '0.40 g',
    '500 g oils',
    'never add water onto dry NaOH',
    'Unscented',
    '4–6 weeks',
    '20–25 degree tilt',
    'diagonal',
  ]) assert.ok(article.includes(phrase), `Clean Slate recipe content missing: ${phrase}`);
  assert.ok(article.includes('One unscented 500 g oil batch'));
  assert.ok(article.includes('This is a planning recipe, not a physically batch-tested or certified safety assessment.'));

  assert.equal((article.match(new RegExp(`data-testid="link-amazon-formula-${post.slug}-\\d+"`, 'g')) ?? []).length, post.recipeDetails.formula.length);
  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('Affiliate link'));
  for (const specialLink of [
    'https://link.amazon/B05XVs4dh',
    'https://link.amazon/B0dSC1T4M',
    'https://link.amazon/B0ftBOaqY',
    'https://link.amazon/B0auKg6My',
    'https://link.amazon/B0evx9jDG',
    'https://link.amazon/B03TSUJhI',
    'https://link.amazon/B0cE7Qk6r',
    'https://link.amazon/B0a6mpTMx',
  ]) assert.ok(article.includes(`href="${specialLink}"`), `Missing supplied Amazon Special Link: ${specialLink}`);
  assert.ok(article.includes('href="https://www.amazon.com/s?k=pure+castor+oil+for+cold+process+soap+making&amp;tag=soapspice1-20"'));
  assert.ok(article.includes('href="https://www.amazon.com/s?k=distilled+water+for+cold+process+soap+making&amp;tag=soapspice1-20"'));
  assert.ok(!article.includes('Bramble Berry'));

  const schema = JSON.parse(article.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.ok(schema['@graph'].some(entity =>
    entity['@type'] === 'Article'
    && entity.headline === post.title
    && entity.articleSection === 'SoapSpice 2027 Recipes'
    && entity.image === seo.image
  ));
  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 8, 'the cover and all seven instructional PDF images should be used');
  assert.equal(new Set(images.map(image => image.src)).size, 8, 'each extracted PDF image should be used once');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered recipe: ${image.src}`);
    const localImage = await readFile(new URL(`.${image.src}`, output));
    assert.deepEqual([...localImage.subarray(0, 3)], [0xff, 0xd8, 0xff]);
  }
});

test('Citrus Confetti joins the 2027 collection with both batch formulas, all PDF images, and relevant Amazon links', async () => {
  const post = publishedSoapmakingPosts.find(entry => entry.slug === 'citrus-confetti-cold-process-soap-recipe');
  assert.ok(post, 'the Citrus Confetti recipe should be published');
  assert.equal(post.kind, 'recipe');
  assert.equal(post.collection, 'SoapSpice 2027 Recipes');
  assert.equal(post.publishedAt, '2026-12-20');
  assert.equal(post.recipeDetails.oilWeight, '500 g fresh oils');
  assert.equal(post.recipeDetails.formula.length, 7);

  const route = `/recipes/${post.slug}`;
  assert.ok(indexablePaths.includes(route));
  assert.ok(staticPaths.includes(route));
  assert.ok(sitemapXml().includes(pageSeo(route).canonical));
  assert.ok(sitemapXml().includes('<lastmod>2026-12-20</lastmod>'));

  const index = await htmlFor('/recipes');
  assert.ok(index.includes('data-testid="post-collection-soapspice-2027-recipes"'));
  assert.ok(index.includes(`href="${route}"`));
  assert.ok(index.includes(post.title));

  const article = await htmlFor(route);
  const seo = pageSeo(route);
  assert.equal(seo.title, 'Citrus Confetti Soap Recipe | SoapSpice');
  assert.ok(seo.title.length <= 60);
  assert.equal(seo.description, post.seoDescription);
  assert.ok(seo.description.length >= 130 && seo.description.length <= 160);
  assert.equal(seo.canonical, `https://soapspice.com${route}/`);
  assert.equal(seo.image, 'https://soapspice.com/images/citrus-confetti-cover.jpeg');
  for (const phrase of [
    'Citrus Confetti Cold-Process Soap Recipe',
    '500 g fresh oils',
    '225.00 g',
    '150.00 g',
    '100.00 g',
    '25.00 g',
    '69.52 g',
    '160.63 g',
    '20.85 g reference',
    '48.19 g reference',
    '50.00 g orange',
    '0.10 g',
    'never water to dry NaOH',
    '4–6 weeks',
    'already-saponified',
    'physical trial',
  ]) assert.ok(article.includes(phrase), `Citrus Confetti recipe content missing: ${phrase}`);

  assert.equal((article.match(new RegExp(`data-testid="link-amazon-formula-${post.slug}-\\d+"`, 'g')) ?? []).length, post.recipeDetails.formula.length);
  assert.equal((article.match(/data-testid="link-amazon-article-shopping"/g) ?? []).length, 1);
  assert.ok(article.includes('Find what you need at Amazon'));
  assert.ok(article.includes('As an Amazon Associate I earn from qualifying purchases.'));
  assert.ok(article.includes('Affiliate link'));
  for (const specialLink of [
    'https://link.amazon/B05XVs4dh',
    'https://link.amazon/B0dSC1T4M',
    'https://link.amazon/B0ftBOaqY',
    'https://link.amazon/B0auKg6My',
    'https://link.amazon/B0evx9jDG',
    'https://link.amazon/B03TSUJhI',
    'https://link.amazon/B0cE7Qk6r',
    'https://link.amazon/B0a6mpTMx',
  ]) assert.ok(article.includes(`href="${specialLink}"`), `Missing supplied Amazon Special Link: ${specialLink}`);
  assert.ok(article.includes('href="https://www.amazon.com/s?k=pure+castor+oil+for+cold+process+soap+making&amp;tag=soapspice1-20"'));
  assert.ok(article.includes('href="https://www.amazon.com/s?k=distilled+water+for+cold+process+soap+making&amp;tag=soapspice1-20"'));

  const schema = JSON.parse(article.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.ok(schema['@graph'].some(entity =>
    entity['@type'] === 'Article'
    && entity.headline === post.title
    && entity.articleSection === 'SoapSpice 2027 Recipes'
    && entity.image === seo.image
  ));
  const images = [
    post.image,
    ...post.body.flatMap(section => [
      ...(section.images ?? []),
      ...(section.steps ?? []).flatMap(step => typeof step === 'string' ? [] : step.images ?? []),
    ]),
  ];
  assert.equal(images.length, 7, 'the cover and all six instructional PDF images should appear');
  assert.equal(new Set(images.map(image => image.src)).size, 7, 'each extracted PDF image should appear once');
  for (const image of images) {
    assert.ok(article.includes(`src="${image.src}"`), `Image should appear in the rendered recipe: ${image.src}`);
    const localImage = await readFile(new URL(`.${image.src}`, output));
    assert.deepEqual([...localImage.subarray(0, 3)], [0xff, 0xd8, 0xff]);
  }

  const catalog = JSON.parse(await readFile(new URL('../src/data/ingredient-catalog.json', import.meta.url)));
  const sap = new Map(catalog.map(item => [item.id, item.naohSap]));
  const mainNaoh = (
    225 * sap.get('olive-oil')
    + 150 * sap.get('palm-oil')
    + 100 * sap.get('coconut-oil-76')
    + 25 * sap.get('castor-oil')
  ) * 0.95;
  const smallNaoh = (
    67.5 * sap.get('olive-oil')
    + 45 * sap.get('palm-oil')
    + 30 * sap.get('coconut-oil-76')
    + 7.5 * sap.get('castor-oil')
  ) * 0.95;
  assert.equal(Number(mainNaoh.toFixed(2)), 69.52);
  assert.equal(Number(((500 + mainNaoh) * 0.22 / 0.78).toFixed(2)), 160.63);
  assert.equal(Number(smallNaoh.toFixed(2)), 20.85);
  assert.equal(Number(((150 + smallNaoh) * 0.22 / 0.78).toFixed(2)), 48.19);
});
