// node build.mjs → index.html (ja) / en.html / zh.html
import { writeFileSync } from 'node:fs';
import { meta, guides, newCards } from './content.mjs';

const A = 'assets/v100';

const pages = [
  ['ja', 'index.html', 'ja'],
  ['en', 'en.html', 'en'],
  ['zh-Hant', 'zh.html', 'zh-Hant'],
];
const esc = s => String(s).replace(/&(?!amp;|lt;|gt;|quot;)/g, '&amp;').replace(/"/g, '&quot;');
const strip = s => String(s).replace(/<[^>]+>/g, '');
const ext = (href, label) => `<a href="${href}" target="_blank" rel="noopener">${label}<span class="ext" aria-hidden="true">↗</span></a>`;

const order = ['news', 'reinstall', 'start', 'workspace', 'menu', 'notes', 'faq', 'credits'];

function section(c, key, n, body, cls = '') {
  const s = c[key];
  const num = key === 'news' || key === 'reinstall' ? '' : `<span class="num">${String(n).padStart(2, '0')}</span>`;
  return `<section id="${s.id}" class="sec ${cls}"><h2>${num}${s.title}</h2>${body}</section>`;
}

function render(lang, file, htmlLang) {
  const c = guides[lang];
  const langs = pages.map(([l, f]) => `<a href="${f}"${l === lang ? ' aria-current="page"' : ''} hreflang="${pages.find(p => p[0] === l)[2]}">${guides[l].langName}</a>`).join('');
  let n = 0;
  const nums = {};
  for (const k of order) if (k !== 'news' && k !== 'reinstall') nums[k] = ++n;

  const toc = order.map(k => `<li><a href="#${c[k].id}">${nums[k] ? `<span class="num">${String(nums[k]).padStart(2, '0')}</span>` : '<span class="num">★</span>'}${c[k].nav}</a></li>`).join('');

  const news = c.news;
  const newsBody = `<p class="lead">${news.lead}</p>
<figure class="video"><video controls preload="none" playsinline poster="${A}/pv-poster.jpg" width="1280" height="720"><source src="${A}/pv.mp4" type="video/mp4"></video><figcaption>${news.video}</figcaption></figure>
<div class="cards">${news.cards.map(([h, p], i) => `<article class="card"><a class="zoom" href="${A}/${newCards[i]}.jpg" data-caption="${esc(strip(h))}"><img src="${A}/${newCards[i]}.jpg" alt="${esc(strip(h))}" width="1600" height="900" loading="lazy"></a><h3>${h}</h3><p>${p}</p></article>`).join('')}</div>
<ul class="more">${news.more.map(m => `<li>${m}</li>`).join('')}</ul>`;

  const r = c.reinstall;
  const reinstallBody = `<p class="note warn">${r.keep}</p>
<ol class="flow">${r.steps.map(s => `<li>${s}</li>`).join('')}</ol>
<p class="note">${r.tip}</p><p>${r.after}</p>`;

  const s = c.start;
  const startBody = `<p class="note env">${s.env}</p>
<ol class="steps">${s.steps.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>
<div class="cards"><article class="card"><a class="zoom" href="${A}/05_howto.jpg" data-caption="${esc(s.imageAlt)}"><img src="${A}/05_howto.jpg" alt="${esc(s.imageAlt)}" width="1600" height="900" loading="lazy"></a></article></div>
<p class="note">${s.free}</p>`;

  const w = c.workspace;
  const wsBody = `<p class="lead">${w.lead}</p>
<dl class="tabs">${w.tabs.map(([h, p]) => `<div><dt>${h}</dt><dd>${p}</dd></div>`).join('')}</dl>
<p class="note">${w.note}</p>`;

  const mn = c.menu;
  const menuBody = `<p class="lead">${mn.lead}</p>
<div class="split">${mn.groups.map(([h, when, items]) => `<div class="panel"><h3>${h}</h3><p class="muted">${when}</p><dl class="tabs">${items.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>`).join('')}</div>
<ul class="more">${mn.notes.map(m => `<li>${m}</li>`).join('')}</ul>`;

  const nt = c.notes;
  const notesBody = `<ul class="more">${nt.items.map(m => `<li>${m}</li>`).join('')}</ul>
<h3>${nt.uninstallTitle}</h3><ol class="steps compact">${nt.uninstall.map(p => `<li><p>${p}</p></li>`).join('')}</ol>`;

  const f = c.faq;
  const faqBody = `${f.items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
<p>${f.support} ${ext(meta.booth, 'BOOTH')}</p>`;

  const cr = c.credits;
  const crBody = `<p class="lead">${cr.lead}</p>
<ul class="more">${cr.items.map(m => `<li>${m}</li>`).join('')}</ul><p class="muted">${cr.avatar}</p>`;

  const bodies = { news: newsBody, reinstall: reinstallBody, start: startBody, workspace: wsBody, menu: menuBody, notes: notesBody, faq: faqBody, credits: crBody };
  const sections = order.map(k => section(c, k, nums[k], bodies[k], k === 'reinstall' ? 'alert' : '')).join('\n');

  const h = c.hero;
  return `<!doctype html>
<html lang="${htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${c.title}</title>
<meta name="description" content="${esc(c.description)}">
<meta name="color-scheme" content="dark">
<meta property="og:title" content="${esc(c.title)}">
<meta property="og:description" content="${esc(c.description)}">
<meta property="og:image" content="https://kuroneko11375.github.io/halo-loom-guide/assets/v100/main.jpg">
<meta property="og:type" content="website">
${pages.map(([, f, hl]) => `<link rel="alternate" hreflang="${hl}" href="https://kuroneko11375.github.io/halo-loom-guide/${f === 'index.html' ? '' : f}">`).join('\n')}
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="site.css">
<script src="gallery.js" defer></script>
</head>
<body id="top">
<a class="skip" href="#main">${c.skip}</a>
<header class="bar"><a class="brand" href="#top"><img src="favicon.svg" alt="" width="28" height="28">HaloLoom-Next <span>v${meta.version}</span></a><nav class="langs" aria-label="Language">${langs}</nav></header>
<div class="hero"><div class="sky" aria-hidden="true"></div>
<div class="hero-copy"><p class="eyebrow">${h.eyebrow}</p><h1>${h.headline}</h1><p class="lead">${h.lead}</p>
<div class="buttons"><a class="btn" href="#${c.start.id}">${h.start}</a><a class="btn ghost" href="${meta.booth}" target="_blank" rel="noopener">${h.booth} ↗</a></div>
<p class="badge">${h.badge}</p></div>
<a class="hero-art zoom" href="assets/v100/main.jpg" data-caption="${esc(h.imageAlt)}"><img src="assets/v100/main.jpg" alt="${esc(h.imageAlt)}" width="1200" height="1200" fetchpriority="high"></a></div>
<aside class="banner"><strong>${c.banner.title}</strong><span>${c.banner.text}</span><a href="#${c.reinstall.id}">${c.banner.link} →</a></aside>
<div class="layout">
<nav class="toc" aria-label="${esc(c.toc)}"><p>${c.toc}</p><ol>${toc}</ol></nav>
<main id="main">
${sections}
</main></div>
<footer class="foot"><p>黒猫Dev · HaloLoom-Next v${meta.version} · ${c.updatedLabel} ${meta.updated}</p><p>${c.footer}</p>
<p><a href="#${c.credits.id}">${c.credits.nav}</a> · ${ext(meta.booth, 'BOOTH')} · ${ext(meta.github, 'GitHub')} · <a href="#top">↑ ${c.top}</a></p></footer>
<dialog id="viewer" aria-label="${esc(c.enlarge)}"><button type="button" class="close" aria-label="${esc(c.close)}">×</button><figure><img alt=""><figcaption></figcaption></figure></dialog>
</body>
</html>
`;
}

for (const [lang, file, hl] of pages) writeFileSync(new URL(file, import.meta.url), render(lang, file, hl));
console.log('built', pages.map(p => p[1]).join(', '));
