(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const language = $('#language');
  const search = $('#query');
  const storageKey = 'catchtest-language';
  const template = $('#card').content.firstElementChild;
  const empty = $('#empty');
  const views = [$('#grid'), $('#list')];
  const heroTitle = $('.hero h1');
  const brand = $('.brand');

  function readSetting(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function saveSetting(key, value) {
    try { localStorage.setItem(key, value); } catch { /* Storage may be disabled. */ }
  }

  // Match browser preferences in order. Explicit scripts override the region.
  function browserLanguage() {
    for (const tag of [...(navigator.languages || []), navigator.language]) {
      if (!tag) continue;
      try {
        const locale = new Intl.Locale(tag.replaceAll('_', '-'));
        const code = locale.language;
        if (code === 'zh' || code === 'yue') {
          return locale.maximize().script === 'Hant' ? 'zh-Hant' : 'zh-Hans';
        }
        if (code === 'pt') return 'pt-BR';
        if (Object.hasOwn(locales, code)) return code;
      } catch { /* Try the next preference if this tag is invalid. */ }
    }
    return 'zh-Hant';
  }

  for (const [code, text] of Object.entries(locales)) {
    const option = new Option(text.label, code);
    option.lang = code;
    language.add(option);
  }

  // Fold Latin diacritics without removing Japanese voicing marks.
  function normalize(text) {
    return text.normalize('NFKD').toLowerCase()
      .replace(/(\p{Script=Latin})\p{M}+/gu, '$1').replaceAll('đ', 'd').replaceAll('ł', 'l')
      .normalize('NFC').replace(/[\p{P}\p{Z}\s]+/gu, '');
  }

  function searchTerms(game) {
    const terms = [...Object.values(game.names), ...Object.values(game.developers),
      game.keywords, game.year, game.endYear, game.platform];
    for (const text of Object.values(locales)) {
      terms.push(text[game.genre], text.summaries[game.id]);
      if (game.platform === 'mobile') terms.push(text.mobile);
    }
    return normalize(terms.join('|'));
  }

  // Fusion Pixel has 12 cells per em. Snap both title lines to physical pixels.
  function syncPixelGrid() {
    const scale = window.devicePixelRatio || 1;
    document.documentElement.style.setProperty('--pixel-em', 12 / scale + 'px');
    matchMedia('(resolution: ' + scale + 'dppx)').addEventListener('change', syncPixelGrid, { once: true });
  }
  syncPixelGrid();

  function externalLink() {
    const link = document.createElement('a');
    link.target = '_blank';
    link.rel = 'noopener';
    return link;
  }

  // Build the links and load each cover just once, including on file://.
  function createCard(game) {
    const node = template.cloneNode(true);
    const art = node.querySelector('img');
    portalImages.observe(art, 'games/' + game.image);
    node.querySelector('.year').textContent = game.endYear ? game.year + '–' + game.endYear : game.year;
    const icon = game.platform === 'mobile' ? 'phone' : game.platform === 'Nintendo DS' ? 'ds' : 'monitor';
    node.querySelector('.details use').setAttribute('href', '#' + icon);
    const developerRow = node.querySelector('.developer');
    const developer = game.resource ? externalLink() : document.createElement('span');
    developerRow.append(developer);
    const langs = node.querySelector('.langs');
    if (game.guide) {
      const guide = externalLink();
      guide.className = 'guide';
      guide.href = game.guide;
      guide.dataset.text = 'guide';
      langs.append(guide);
    }
    return {
      node, game, developerRow, developer, langs,
      caption: langs.querySelector('span'),
      link: node.querySelector('h3 a'),
      platform: node.querySelector('.platform'),
      genre: node.querySelector('.genre'),
      summary: node.querySelector('p')
    };
  }

  function renderSection(id, entries) {
    const section = $(id);
    const container = section.querySelector('.cards');
    const cards = [...entries].sort((a, b) => a.year - b.year).map(createCard);
    container.append(...cards.map(card => card.node));
    // Keep the search toolbar accessible even when only translations match.
    const results = section.contains(search) ? container : section;
    $('nav a[href="' + id + '"]').addEventListener('click', () => {
      if (results.hidden) clearSearch();
    });
    return { cards, container, results, count: section.querySelector('.count') };
  }

  const sections = [renderSection('#archive', games), renderSection('#translations', translatedGames)];
  const labels = document.querySelectorAll('[data-text]');
  const metadata = {
    pageTitle: document.head.querySelectorAll('[property="og:site_name"], [property="og:title"], [name="twitter:title"]'),
    description: document.head.querySelectorAll('[name="description"], [property="og:description"], [name="twitter:description"]'),
    shareAlt: document.head.querySelectorAll('[property="og:image:alt"], [name="twitter:image:alt"]')
  };
  const localeTags = document.head.querySelectorAll('meta[property^="og:locale"]');

  function destination(paths, code) {
    if (!paths) return 'zh-Hant';
    if (Object.hasOwn(paths, code)) return code;
    if (code === 'zh-Hant' && 'zh-Hans' in paths) return 'zh-Hans';
    if (code === 'zh-Hans' && 'zh-Hant' in paths) return 'zh-Hant';
    return 'en' in paths ? 'en' : 'zh-Hant';
  }

  const shortNames = { 'zh-Hant': '繁中', 'zh-Hans': '简中', ja: '日本語', ko: '한국어' };
  function showLanguages({ game, langs, caption }, target, t) {
    const codes = Object.keys(game.paths || {});
    let text = t.single;
    if (codes.length) {
      const visible = codes.slice(0, 4);
      if (!visible.includes(target)) visible[3] = target;
      text = visible.map(code => shortNames[code] || code.toUpperCase()).join(' · ');
      if (codes.length > visible.length) text += ' +' + (codes.length - visible.length);
    }
    caption.textContent = game.translationDate ? text + ' · ' + game.translationDate : text;
    const names = codes.map(code => locales[code].label);
    langs.title = game.translationDate ? t.translation : [t.languages, ...names].join(' · ');
  }

  function translateCard(card, code, t) {
    const { game, link, developer } = card;
    const target = destination(game.paths, code);
    link.href = game.url + (game.paths?.[target] || '');
    link.hreflang = target;
    link.lang = game.names[code] ? code : 'en';
    link.textContent = game.names[link.lang];
    card.platform.textContent = game.platform === 'mobile' ? t.mobile : game.platform;
    card.genre.textContent = t[game.genre];
    card.summary.textContent = t.summaries[game.id];
    developer.textContent = game.developers[code] || game.developers.en;
    card.developerRow.title = t.developer;
    const resource = game.resource;
    if (resource) {
      developer.href = code.startsWith('zh') && resource.zh ? resource.zh : resource.url;
      developer.title = link.textContent + ' · ' + t[resource.type];
      developer.setAttribute('aria-label', developer.textContent + ' · ' + developer.title);
    }
    showLanguages(card, target, t);
  }

  function translate(code) {
    const t = locales[code];
    document.documentElement.lang = code;
    document.title = t.pageTitle;
    for (const [key, tags] of Object.entries(metadata)) {
      for (const tag of tags) tag.content = t[key];
    }
    localeTags.forEach(tag => {
      tag.setAttribute('property', tag.content === t.og ? 'og:locale' : 'og:locale:alternate');
    });

    heroTitle.setAttribute('aria-label', document.title);
    brand.setAttribute('aria-label', t.top);
    language.value = code;
    language.title = t.language;
    language.setAttribute('aria-label', t.language);
    labels.forEach(el => el.textContent = t[el.dataset.text]);
    search.placeholder = t.search;
    search.setAttribute('aria-label', t.search);
    for (const button of views) {
      button.title = t[button.id];
      button.setAttribute('aria-label', button.title);
    }
    for (const { cards } of sections) {
      for (const card of cards) translateCard(card, code, t);
    }
  }

  function filter() {
    const text = normalize(search.value);
    let total = 0;
    for (const { cards, results, count } of sections) {
      let hits = 0;
      for (const card of cards) {
        if (text) card.terms ??= searchTerms(card.game);
        const hidden = !!text && !card.terms.includes(text);
        if (card.node.hidden !== hidden) card.node.hidden = hidden;
        if (!hidden) hits++;
      }
      if (count.textContent !== String(hits)) count.textContent = hits;
      results.hidden = hits === 0;
      total += hits;
    }
    empty.hidden = total !== 0;
  }

  function clearSearch() {
    search.value = '';
    filter();
  }

  function setView(view) {
    for (const { container } of sections) container.classList.toggle('rows', view === 'list');
    for (const button of views) button.setAttribute('aria-pressed', String(button.id === view));
  }

  for (const button of views) {
    button.addEventListener('click', () => {
      setView(button.id);
      saveSetting('catchtest-view', button.id);
    });
  }
  search.addEventListener('input', filter);
  $('#empty button').addEventListener('click', () => {
    clearSearch();
    search.focus();
  });
  const saved = readSetting(storageKey);
  let manual = Object.hasOwn(locales, saved);
  language.addEventListener('change', () => {
    manual = true;
    translate(language.value);
    saveSetting(storageKey, language.value);
  });
  window.addEventListener('languagechange', () => {
    if (!manual) translate(browserLanguage());
  });

  translate(manual ? saved : browserLanguage());
  setView(readSetting('catchtest-view') === 'list' ? 'list' : 'grid');
  filter();
  document.body.classList.add('ready');
})();
