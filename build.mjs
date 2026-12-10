// Static site builder: node build.mjs  ->  dist/ (JP at /, EN at /en/)
// Set NOINDEX=0 at launch to remove the noindex tag.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { SITE, ASSETS, HERO, PORTRAIT, NEWS, CONCERTS, BIO, ALBUMS, SERIES, VIDEOS, CONTACTS } from './data.mjs';

const NOINDEX = process.env.NOINDEX !== '0';
const OUT = 'dist';
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'en'), { recursive: true });
for (const f of ['style.css', 'app.js']) fs.copyFileSync(path.join('assets', f), path.join(OUT, 'assets', f));
const ver = f => crypto.createHash('md5').update(fs.readFileSync(path.join('assets', f))).digest('hex').slice(0, 8);
fs.writeFileSync(path.join(OUT, 'assets', 'manifest.json'), JSON.stringify(ASSETS, null, 1));
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const P = (arr, cls = '') => arr.filter(Boolean).map(t => `<p${cls ? ` class="${cls}"` : ''}>${esc(t)}</p>`).join('');

const UI = {
  ja: {
    lang: 'ja', htmlLang: 'ja', brand: '柴田智子', brandSub: 'Tomoko Shibata',
    title: '柴田智子 | ソプラノ・ヴォーカル（デザイン提案サンプル）',
    desc: 'ソプラノ歌手・柴田智子のウェブサイト（デザイン提案サンプル）。公演情報、ニュース、プロフィール、ディスコグラフィー、映像、お問い合わせ。',
    nav: [['concerts', '公演'], ['biography', 'プロフィール'], ['news', 'ニュース'], ['videos', '映像'], ['discography', 'ディスコグラフィー'], ['series', 'シリーズ']],
    contactNav: 'お問い合わせ', role: 'ソプラノ／ヴォーカル', tagline: '「今を生きる喜び」を、歌にのせて。',
    heroBtn1: '次回公演', heroBtn2: 'お問い合わせ', scroll: 'Scroll',
    next: '次回公演', details: '詳細を見る', inquire: 'メールで問い合わせ', call: '電話する', store: 'オンラインストア',
    secConcerts: ['Concerts', '公演情報'], secNews: ['News & Media', 'ニュース'], secBio: ['Biography', 'プロフィール'],
    secDisco: ['Discography', 'ディスコグラフィー'], secSeries: ['Concert Projects', 'コンサートシリーズ'], secVideos: ['Sound Archives', '映像アーカイブ'], secContact: ['Contact', 'お問い合わせ'],
    upcoming: '開催予定', close: '閉じる', prev: '前へ', nextCard: '次へ', venue: '会場', cast: '出演', time: '時間', cat: '品番／レーベル', artists: 'アーティスト', tracks: '収録曲（抜粋）',
    readOrig: '元のお知らせを見る', watch: 'YouTubeで見る', play: '再生', readMore: '詳しく見る',
    contactLead: 'コンサートへの出演、取材のご依頼、その他のご連絡は、下記までお願いいたします。',
    tel: 'Tel', mail: 'E-mail', hint: '※ お問い合わせは電話またはメールで承ります。',
    foot: { orig: '現在の公式サイト', blog: 'ブログ「柴田智子のフリーダムな旅」', tspi: 'T.S.P.I.', note: 'このサイトは Silver Fox Production ATL, Inc. によるデザイン提案サンプルです。掲載内容は既存の公式サイトを元に再構成しています。' },
    credit: 'Website designed by', creditUrl: 'https://silverfoxpro.com/jap/', other: 'English', otherHref: 'en/', otherCode: 'EN', thisCode: 'JA',
    bioLabel: 'Soprano / Vocal', releases: '年', album: 'アルバム', open: '開く',
    dateFmt: d => { const x = new Date(d + 'T00:00:00Z'); return `${x.getUTCFullYear()}年${x.getUTCMonth() + 1}月${x.getUTCDate()}日`; },
    short: d => { const x = new Date(d + 'T00:00:00Z'); return `${x.getUTCFullYear()}.${String(x.getUTCMonth() + 1).padStart(2, '0')}.${String(x.getUTCDate()).padStart(2, '0')}`; },
    dow: c => `（${c.dow.ja}）`,
  },
  en: {
    lang: 'en', htmlLang: 'en', brand: 'Tomoko Shibata', brandSub: '柴田智子',
    title: 'Tomoko Shibata | Soprano and Vocalist (Design Sample)',
    desc: 'Website for soprano Tomoko Shibata (design proposal sample). Concerts, news, biography, discography, videos and contact.',
    nav: [['concerts', 'Concerts'], ['biography', 'Biography'], ['news', 'News'], ['videos', 'Videos'], ['discography', 'Discography'], ['series', 'Series']],
    contactNav: 'Contact', role: 'Soprano / Vocal', tagline: 'The joy of being alive at this moment, carried in song.',
    heroBtn1: 'Next concert', heroBtn2: 'Contact', scroll: 'Scroll',
    next: 'Next performance', details: 'View details', inquire: 'Email us', call: 'Call', store: 'Online store',
    secConcerts: ['Concerts', 'Concerts & Events'], secNews: ['News & Media', 'News & Media'], secBio: ['Biography', 'Biography'],
    secDisco: ['Discography', 'Discography'], secSeries: ['Concert Projects', 'Concert Series'], secVideos: ['Sound Archives', 'Video Archive'], secContact: ['Contact', 'Contact'],
    upcoming: 'Upcoming', close: 'Close', prev: 'Previous', nextCard: 'Next', venue: 'Venue', cast: 'Performers', time: 'Time', cat: 'Catalog / Label', artists: 'Artists', tracks: 'Selected tracks',
    readOrig: 'Read the original post', watch: 'Watch on YouTube', play: 'Play', readMore: 'Read more',
    contactLead: 'For bookings, interviews and other inquiries, please contact the offices below.',
    tel: 'Tel', mail: 'Email', hint: 'Inquiries are handled by phone or email.',
    foot: { orig: 'Current official site', blog: 'Blog "Tomoko\'s Freedom Trip"', tspi: 'T.S.P.I.', note: 'This site is a design proposal sample by Silver Fox Production ATL, Inc. Content is reorganized from the existing official site.' },
    credit: 'Website designed by', creditUrl: 'https://silverfoxpro.com/', other: '日本語', otherHref: '../', otherCode: 'JA', thisCode: 'EN',
    bioLabel: 'Soprano / Vocal', releases: '', album: 'Album', open: 'Open',
    dateFmt: d => new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric', year: 'numeric' }).format(new Date(d + 'T00:00:00Z')),
    short: d => new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(d + 'T00:00:00Z')),
    dow: c => `, ${c.dow.en}`,
  },
};

const pick = (o, l) => (o && typeof o === 'object' && !Array.isArray(o) ? o[l] : o);
const img = (src, alt, w, h, extra = '') => `<img src="${esc(src)}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async" draggable="false"${extra}>`;

function head(l, u, prefix, sub) {
  const url = SITE.repoBase + (l === 'en' ? 'en/' : '') + (sub ? 'profile/' : '');
  if (sub) u = { ...u, title: l === 'ja' ? 'プロフィール | 柴田智子（デザイン提案サンプル）' : 'Biography | Tomoko Shibata (Design Sample)', desc: l === 'ja' ? 'ソプラノ歌手・柴田智子のプロフィール全文。' : 'The full biography of soprano Tomoko Shibata.' };
  const ev = CONCERTS.find(c => c.upcoming);
  const ld = [
    { '@context': 'https://schema.org', '@type': 'Person', name: 'Tomoko Shibata', alternateName: '柴田智子', jobTitle: 'Soprano', url: SITE.orig + '/', sameAs: [SITE.blog, SITE.tspi], description: u.desc },
  ];
  if (ev) ld.push({ '@context': 'https://schema.org', '@type': 'MusicEvent', name: ev.title.en, startDate: `${ev.date}T15:00:00+09:00`, eventStatus: 'https://schema.org/EventScheduled', location: { '@type': 'Place', name: 'New York Living Room at Opera House', address: { '@type': 'PostalAddress', addressRegion: 'Tokyo', addressCountry: 'JP' } }, performer: { '@type': 'Person', name: 'Tomoko Shibata' }, organizer: { '@type': 'Organization', name: 'T.S.PROJECT INTERNATIONAL INC.', url: SITE.tspi }, offers: [{ '@type': 'Offer', name: 'Premium seat', price: 11500, priceCurrency: 'JPY' }, { '@type': 'Offer', name: 'General', price: 8500, priceCurrency: 'JPY' }, { '@type': 'Offer', name: 'Student', price: 4000, priceCurrency: 'JPY' }], image: SITE.repoBase + CONCERTS[0].img });
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(u.title)}</title>
<meta name="description" content="${esc(u.desc)}">
${NOINDEX ? '<meta name="robots" content="noindex, nofollow">' : '<meta name="robots" content="index, follow">'}
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="ja" href="${SITE.repoBase}${sub ? 'profile/' : ''}">
<link rel="alternate" hreflang="en" href="${SITE.repoBase}en/${sub ? 'profile/' : ''}">
<link rel="alternate" hreflang="x-default" href="${SITE.repoBase}${sub ? 'profile/' : ''}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(u.title)}"><meta property="og:description" content="${esc(u.desc)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${SITE.repoBase}${HERO[0].src}"><meta property="og:locale" content="${l === 'ja' ? 'ja_JP' : 'en_US'}">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#ffffff"/><text x="32" y="43" font-size="30" text-anchor="middle" fill="#c9a45e" font-family="Georgia,serif">TS</text></svg>')}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@200;300;400;500;700&display=swap">
<link rel="preload" as="image" href="${prefix}${HERO[0].src}">
<link rel="stylesheet" href="${prefix}assets/style.css?v=${ver('style.css')}">
<script type="application/ld+json">${JSON.stringify(ld)}</script>`;
}

const sec = (id, [en, local], l, inner, cls = '') => `<section class="sec ${cls}" id="${id}" aria-labelledby="${id}-h">
<div class="wrap"><header class="sec-head reveal"><p class="eyebrow">${esc(en)}</p><h2 id="${id}-h">${esc(l === 'ja' ? local : en === local ? en : local)}</h2><span class="rule" aria-hidden="true"></span></header>${inner}</div></section>`;

function detailWrap({ media, body, ar, layout, label }) {
  return `<div class="detail" hidden data-layout="${layout}" data-label="${esc(label)}">${media ? `<div class="d-media"${ar ? ` style="--ar:${ar}"` : ''}>${media}</div>` : ''}<div class="d-body">${body}</div></div>`;
}
const btn = (href, label, cls = '', ext = false) => `<a class="btn ${cls}" href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ''}>${esc(label)}</a>`;

function concertCard(c, i, l, u, prefix) {
  const title = pick(c.title, l), dateLine = u.dateFmt(c.date) + u.dow(c);
  const card = `<button class="card-btn" type="button" data-open aria-haspopup="dialog">
<span class="c-img">${img(prefix + c.img, '', 656, 1000)}${c.upcoming ? `<span class="badge">${u.upcoming}</span>` : ''}</span>
<span class="c-txt"><time datetime="${c.date}">${esc(dateLine)}</time><strong>${esc(title)}</strong><span class="c-sub">${esc(pick(c.venue, l))}</span></span></button>`;
  const rows = [[u.time, pick(c.time, l)], [u.venue, pick(c.venue, l)], [u.cast, pick(c.cast, l)]].filter(r => r[1]).map(r => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join('');
  const body = `<p class="kicker"><time datetime="${c.date}">${esc(dateLine)}</time></p><h3>${esc(title)}</h3><dl class="facts">${rows}</dl>${P(c.extra[l])}<div class="actions">${btn('mailto:' + SITE.mail, u.inquire)}${btn('tel:' + SITE.telHref, u.call + ' ' + SITE.tel, 'ghost')}</div>`;
  return `<li class="card${c.upcoming ? ' dup' : ''} k-concert${c.upcoming ? ' is-next' : ''}">${card}${detailWrap({ media: img(prefix + c.img, title, 656, 1000, ' data-lazy-src'), body, layout: 'split', label: title })}</li>`;
}

function newsCard(n, l, u) {
  const title = pick(n.title, l);
  const body = `<p class="kicker">${esc(n.date)}</p><h3>${esc(title)}</h3>${P(n.body[l])}<div class="actions">${btn(n.url, u.readOrig, 'ghost', true)}</div>`;
  return `<li class="card k-news"><button class="card-btn" type="button" data-open aria-haspopup="dialog"><time>${esc(n.date)}</time><strong>${esc(title)}</strong><span class="more" aria-hidden="true">${esc(u.readMore)} →</span></button>${detailWrap({ media: '', body, layout: 'text', label: title })}</li>`;
}

function albumCard(a, l, u, prefix) {
  const title = pick(a.title, l);
  const trk = a.tracks && !Array.isArray(a.tracks) ? a.tracks[l] : a.tracks;
  const tr = trk ? `<h4>${esc(u.tracks)}</h4><ol class="tracks">${trk.map(t => `<li>${esc(t)}</li>`).join('')}</ol>` : '';
  const body = `<p class="kicker">${esc([a.year, a.cat].filter(Boolean).join('　·　'))}</p><h3>${esc(title)}</h3><p class="who">${esc(pick(a.who, l))}</p>${P(a.notes[l])}${tr}`;
  return `<li class="card k-album"><button class="card-btn" type="button" data-open aria-haspopup="dialog"><span class="a-img">${img(prefix + a.img, '', 170, 170)}</span><span class="a-txt"><strong>${esc(title)}</strong><span class="c-sub">${esc(a.year || a.cat.split(' / ')[0])}</span></span></button>${detailWrap({ media: img(prefix + a.img, title, 170, 170), body, layout: 'split-sq', label: title })}</li>`;
}

function seriesCard(s, l, u, prefix) {
  const title = pick(s.title, l);
  const body = `<h3>${esc(title)}</h3>${P([pick(s.text, l)])}`;
  return `<li class="card k-series"><button class="card-btn" type="button" data-open aria-haspopup="dialog">${img(prefix + s.img, '', 655, 180)}<span class="s-shade" aria-hidden="true"></span><strong>${esc(title)}</strong></button>${detailWrap({ media: img(prefix + s.img, title, 655, 180), ar: '655 / 180', body, layout: 'stack', label: title })}</li>`;
}

function videoCard(v, l, u, prefix) {
  const title = pick(v.title, l);
  const thumb = prefix + v.img;
  const media = `<button class="yt-play" type="button" data-yt="${v.id}" aria-label="${esc(u.play + ': ' + title)}">${img(thumb, title, 480, 360)}<span class="play-icon" aria-hidden="true"></span></button>`;
  const body = `<p class="kicker">${esc(v.date)}</p><h3>${esc(title)}</h3><div class="actions">${btn('https://www.youtube.com/watch?v=' + v.id, u.watch, 'ghost', true)}</div>`;
  return `<li class="card k-video"><button class="card-btn" type="button" data-open aria-haspopup="dialog"><span class="v-img">${img(thumb, '', 480, 360)}<span class="play-icon" aria-hidden="true"></span><span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span></span><span class="v-txt"><time>${esc(v.date)}</time><strong>${esc(title)}</strong></span></button>${detailWrap({ media, ar: '16 / 9', body, layout: 'stack', label: title })}</li>`;
}

function limited(listHtml, block, l) {
  let n = 0;
  const html = listHtml.replace(/<li class="card( dup)?/g, (m, d) => { if (d) return m; const i = n++; return '<li class="card' + (i >= (block === 'concerts' ? 3 : 2) ? ' x-m' : '') + (i >= (block === 'concerts' ? 6 : 4) ? ' x-d' : ''); });
  const lab = { concerts: ['公演をもっと見る', 'See more concerts'], news: ['ニュースをもっと見る', 'See more news'], videos: ['映像をもっと見る', 'See more videos'] }[block][l === 'ja' ? 0 : 1];
  const less = l === 'ja' ? '閉じる' : 'Show fewer';
  return html + `<div class="more-wrap"><button type="button" class="more-btn" data-expand="${block}" data-more="${esc(lab)}" data-less="${less}" aria-expanded="false"><span class="ml">${esc(lab)}</span></button></div>`;
}
function page(l, sub = false) {
  const u = { ...UI[l] }, prefix = (l === 'en' ? '../' : '') + (sub ? '../' : '');
  const home = sub ? (l === 'en' ? prefix + 'en/' : prefix) : '';
  if (sub) u.otherHref = l === 'en' ? '../../profile/' : '../en/profile/';
  const next = CONCERTS.find(c => c.upcoming);
  const nextIdx = CONCERTS.indexOf(next);
  const nav = u.nav.map(([id, t]) => `<li><a href="${home}#${id}" data-nav="${id}">${esc(t)}</a></li>`).join('');
  const slides = HERO.map((h, i) => `<div class="slide${i === 0 ? ' on' : ''}" style="--pos:${h.pos};--pos-t:${h.pos.split(' ')[0]} ${Math.max(0, parseFloat(h.pos.split(" ")[1]) - 45)}%"><img src="${prefix}${h.src}" alt="" width="2560" height="500" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" draggable="false"></div>`).join('');
  const nextCard = next ? `<div class="next-card reveal" id="next" aria-label="${esc(u.next)}">
<div class="next-img">${img(prefix + next.img, pick(next.title, l), 656, 1000)}</div>
<div class="next-body"><p class="eyebrow">${esc(u.next)}</p><p class="next-date"><time datetime="${next.date}">${esc(u.dateFmt(next.date) + u.dow(next))}</time></p><p class="count" data-date="${next.date}" data-today="${l === 'ja' ? '本日開催' : 'Today'}" data-one="${l === 'ja' ? 'あと{n}日' : '{n} day to go'}" data-many="${l === 'ja' ? 'あと{n}日' : '{n} days to go'}" hidden></p>
<h2>${esc(pick(next.title, l))}</h2>
<p class="next-meta">${esc(pick(next.time, l))}<br>${esc(pick(next.venue, l))}</p><p class="next-cast">${esc(pick(next.cast, l))}</p>
<div class="actions"><button class="btn" type="button" data-open-card="concerts:${nextIdx}">${esc(u.details)}</button>${btn('mailto:' + SITE.mail, u.inquire, 'ghost')}${btn('tel:' + SITE.telHref, u.call + ' ' + SITE.tel, 'ghost')}</div></div></div>` : '';

  const bioParas = (sub ? BIO[l] : BIO[l].slice(0, 1)).map((p, i) => `<p${i === 0 ? ' class="lead"' : ''}>${esc(p)}</p>`).join('');
  const bio = `<div class="bio${sub ? '' : ' short'}"><figure class="bio-fig reveal">${img(prefix + PORTRAIT, 'Tomoko Shibata', 214, 320)}<figcaption>${esc(u.bioLabel)}</figcaption></figure>
<div class="bio-text reveal"><blockquote class="pull">${esc(BIO.quote[l])}</blockquote><div class="cols">${bioParas}</div><p class="bio-role">${esc(BIO.roles[l])}</p>${sub ? `<div class="actions bio-back">${btn(home || './', l === 'ja' ? '← トップへ戻る' : '← Back to top', 'ghost')}</div>` : `<div class="actions bio-go">${btn('profile/', l === 'ja' ? '続きを読む →' : 'Read more →', 'ghost')}</div>`}</div></div>`;

  const contacts = CONTACTS.map(c => `<li class="panel reveal"><h3>${esc(pick(c.name, l))}</h3>${c.lines[l].map(t => `<p>${esc(t)}</p>`).join('')}<p><span class="lbl">${u.tel}</span> <a href="tel:${c.telHref}">${esc(c.tel)}</a></p><p><span class="lbl">${u.mail}</span> <a href="mailto:${c.mail}">${esc(c.mail)}</a></p>${c.url ? `<p><a href="${c.url}" target="_blank" rel="noopener">${esc(c.url.replace(/^https?:\/\//, ''))}</a></p>` : ''}</li>`).join('');

  const html = `<!doctype html>
<html lang="${u.htmlLang}" data-lang="${l}">
<head>
${head(l, UI[l], prefix, sub)}
</head>
<body>
<div class="curtain" aria-hidden="true"><i></i><i></i><div class="valance"></div><div class="ct-title"><small>${esc(u.role)}</small><span>${esc(l === 'ja' ? '柴田智子' : 'Tomoko Shibata')}</span><em>${l === 'ja' ? 'Tomoko Shibata' : '柴田智子'}</em></div><b class="cn" style="--x:22%;--d:.4s">♪</b><b class="cn" style="--x:36%;--d:1s">♫</b><b class="cn" style="--x:50%;--d:.2s">♩</b><b class="cn" style="--x:64%;--d:.8s">♪</b><b class="cn" style="--x:78%;--d:1.3s">♫</b><span class="ct-skip">${l === 'ja' ? 'タップでスキップ' : 'Tap to skip'}</span></div>
<a class="skip" href="#main">${l === 'ja' ? '本文へ' : 'Skip to content'}</a>
<header class="site-header" id="siteHeader"><div class="hbar">
<a class="brand" href="${home}#top" aria-label="${esc(u.brand)}"><span class="mark" aria-hidden="true">TS</span><span class="bn"><b>${esc(u.brand)}</b><i>${esc(u.brandSub)}</i></span></a>
<nav class="gnav" aria-label="${l === 'ja' ? 'メインメニュー' : 'Main menu'}"><ul>${nav}</ul></nav>
<a class="hcta" href="${home}#contact" data-nav="contact">${esc(u.contactNav)}</a>
<a class="lang" href="${u.otherHref}" hreflang="${l === 'ja' ? 'en' : 'ja'}" lang="${l === 'ja' ? 'en' : 'ja'}" data-lang-switch><span class="cur">${u.thisCode}</span><span class="sep">/</span><span>${u.otherCode}</span></a>
</div></header>
<main id="main">
<section class="hero" id="top" aria-label="${esc(u.brand)}">
<div class="slides" aria-hidden="true">${slides}</div><div class="hero-shade" aria-hidden="true"></div>
<div class="hero-inner"><p class="eyebrow">${esc(u.role)}</p><h1><span class="h1-main">${esc(l === 'ja' ? '柴田智子' : 'Tomoko Shibata')}</span><span class="h1-sub" lang="${l === 'ja' ? 'en' : 'ja'}">${esc(l === 'ja' ? 'Tomoko Shibata' : '柴田智子')}</span></h1>
<p class="tagline">${esc(u.tagline)}</p></div>
<div class="staff" aria-hidden="true"><svg class="wv" viewBox="0 0 1200 78" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke"><path d="M0 8Q75 -4 150 8T300 8T450 8T600 8T750 8T900 8T1050 8T1200 8"/><path d="M0 22Q75 10 150 22T300 22T450 22T600 22T750 22T900 22T1050 22T1200 22"/><path d="M0 36Q75 24 150 36T300 36T450 36T600 36T750 36T900 36T1050 36T1200 36"/><path d="M0 50Q75 38 150 50T300 50T450 50T600 50T750 50T900 50T1050 50T1200 50"/><path d="M0 64Q75 52 150 64T300 64T450 64T600 64T750 64T900 64T1050 64T1200 64"/></svg><span class="n" style="--x:6%;--l:1;--d:0ms">♪</span><span class="n" style="--x:15%;--l:3;--d:160ms">♫</span><span class="n" style="--x:24%;--l:0;--d:320ms">♪</span><span class="n" style="--x:33%;--l:2;--d:480ms">♩</span><span class="n" style="--x:43%;--l:4;--d:640ms">♪</span><span class="n" style="--x:52%;--l:1;--d:800ms">♫</span><span class="n" style="--x:61%;--l:3;--d:960ms">♪</span><span class="n" style="--x:71%;--l:0;--d:1120ms">♩</span><span class="n" style="--x:80%;--l:2;--d:1280ms">♫</span><span class="n" style="--x:90%;--l:4;--d:1440ms">♪</span></div>
<a class="scroll" href="#concerts" aria-label="${u.scroll}"><span></span></a>
</section>
${sec('concerts', u.secConcerts, l, `${nextCard}${limited(`<ul class="grid g-concert" data-block="concerts">${CONCERTS.map((c, i) => concertCard(c, i, l, u, prefix)).join('')}</ul>`, 'concerts', l)}`)}
${sec('biography', u.secBio, l, bio, 'alt')}
${sec('news', u.secNews, l, `${limited(`<ul class="grid g-news" data-block="news">${NEWS.map(n => newsCard(n, l, u)).join('')}</ul>`, 'news', l)}`)}
${sec('videos', u.secVideos, l, `${limited(`<ul class="grid g-video" data-block="videos">${VIDEOS.map(v => videoCard(v, l, u, prefix)).join('')}</ul>`, 'videos', l)}`, 'alt')}
${sec('discography', u.secDisco, l, `<ul class="grid g-album" data-block="albums">${ALBUMS.map(a => albumCard(a, l, u, prefix)).join('')}</ul>`)}
${sec('series', u.secSeries, l, `<ul class="grid g-series" data-block="series">${SERIES.map(s => seriesCard(s, l, u, prefix)).join('')}</ul>`, 'alt')}
${sec('contact', u.secContact, l, `<p class="lead-in reveal">${esc(u.contactLead)}</p><ul class="contacts">${contacts}</ul><div class="actions reveal">${btn('mailto:' + SITE.mail, u.inquire)}${btn('tel:' + SITE.telHref, u.call + ' ' + SITE.tel, 'ghost')}${btn(SITE.store, u.store, 'ghost', true)}</div>`)}
</main>
<footer class="site-footer"><div class="wrap">
<p class="f-thanks">${l === 'ja' ? 'お聴きくださり、ありがとうございます。' : 'Thank you for listening.'}</p>
<div class="f-top"><a class="brand" href="#top"><span class="mark" aria-hidden="true">TS</span><span class="bn"><b>${esc(u.brand)}</b><i>${esc(u.brandSub)}</i></span></a>
<ul class="f-links"><li><a href="${SITE.orig}/" target="_blank" rel="noopener">${esc(u.foot.orig)}</a></li><li><a href="${SITE.blog}" target="_blank" rel="noopener">${esc(u.foot.blog)}</a></li><li><a href="${SITE.tspi}" target="_blank" rel="noopener">${esc(u.foot.tspi)}</a></li></ul></div>
<p class="f-note">${esc(u.foot.note)}</p>
<div class="f-bottom"><p class="copy">Copyright © 2009 T.S. PROJECT INTERNATIONAL Inc. All Rights Reserved.</p>
<p class="credit">${esc(u.credit)} <a href="${u.creditUrl}" target="_blank" rel="noopener"><strong>Silver Fox Production ATL, Inc.</strong></a></p></div>
</div></footer>
<div class="viewer" id="viewer" hidden><div class="v-back" data-close></div>
<div class="vcard" role="dialog" aria-modal="true" aria-label=""><div class="v-slot"></div></div>
<button class="v-nav prev" type="button" aria-label="${esc(u.prev)}"><span aria-hidden="true">‹</span></button><button class="v-nav next" type="button" aria-label="${esc(u.nextCard)}"><span aria-hidden="true">›</span></button></div>
<script>window.__T=${JSON.stringify({ close: u.close, play: u.play })};</script>
<script src="${prefix}assets/app.js?v=${ver('app.js')}" defer></script>
</body></html>`;
  if (!sub) return html;
  return html.replace(/<div class="curtain"[^\n]*\n/, '').replace(/<main id="main">[\s\S]*<\/main>/, `<main id="main" class="sub-main"><span id="top"></span>${sec('biography', u.secBio, l, bio, 'alt')}</main>`);
}

fs.mkdirSync(path.join(OUT, 'profile'), { recursive: true }); fs.mkdirSync(path.join(OUT, 'en', 'profile'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'profile', 'index.html'), page('ja', true));
fs.writeFileSync(path.join(OUT, 'en', 'profile', 'index.html'), page('en', true));
fs.writeFileSync(path.join(OUT, 'index.html'), page('ja'));
fs.writeFileSync(path.join(OUT, 'en', 'index.html'), page('en'));
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE.repoBase}sitemap.xml\n`);
const lm = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${[['', ''], ['en/', ''], ['profile/', 'profile/'], ['en/profile/', 'profile/']].map(([p, q]) => `<url><loc>${SITE.repoBase}${p}</loc><lastmod>${lm}</lastmod><xhtml:link rel="alternate" hreflang="ja" href="${SITE.repoBase}${q}"/><xhtml:link rel="alternate" hreflang="en" href="${SITE.repoBase}en/${q}"/></url>`).join('\n')}\n</urlset>\n`);
console.log('built', Object.keys(ASSETS).length, 'assets referenced; noindex =', NOINDEX);
