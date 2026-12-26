(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const language = $('#language');
  const search = $('#query');
  const storageKey = 'catchtest-language';
  const catalogue = $('#games');
  const translations = $('#translated-games');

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
  function createCard(game, container) {
    const node = $('#card').content.firstElementChild.cloneNode(true);
    const art = node.querySelector('img');
    portalImages.observe(art, 'games/' + game.image);
    node.querySelector('.year').textContent = game.endYear ? game.year + '–' + game.endYear : game.year;
    const icon = game.platform === 'mobile' ? 'phone' : game.platform === 'Nintendo DS' ? 'ds' : 'monitor';
    node.querySelector('.details use').setAttribute('href', '#' + icon);
    const developer = game.resource ? externalLink() : document.createElement('span');
    node.querySelector('.developer').append(developer);
    if (game.guide) {
      const guide = externalLink();
      guide.className = 'guide';
      guide.href = game.guide;
      guide.dataset.text = 'guide';
      node.querySelector('.langs').append(guide);
    }
    container.append(node);
    return { node, game, developer };
  }

  function renderSection(entries, container) {
    return [...entries].sort((a, b) => a.year - b.year).map(game => createCard(game, container));
  }

  const archives = renderSection(games, catalogue);
  const localized = renderSection(translatedGames, translations);
  const cards = [...archives, ...localized];

  function setMeta(selector, value) {
    document.head.querySelectorAll(selector).forEach(tag => tag.content = value);
  }

  function destination(paths, code) {
    if (!paths) return 'zh-Hant';
    if (Object.hasOwn(paths, code)) return code;
    if (code === 'zh-Hant' && 'zh-Hans' in paths) return 'zh-Hans';
    if (code === 'zh-Hans' && 'zh-Hant' in paths) return 'zh-Hant';
    return 'en' in paths ? 'en' : 'zh-Hant';
  }

  const shortNames = { 'zh-Hant': '繁中', 'zh-Hans': '简中', ja: '日本語', ko: '한국어' };
  function showLanguages(node, game, target, t) {
    const codes = Object.keys(game.paths || {});
    let caption = t.single;
    if (codes.length) {
      const visible = codes.slice(0, 4);
      if (!visible.includes(target)) visible[3] = target;
      caption = visible.map(code => shortNames[code] || code.toUpperCase()).join(' · ');
      if (codes.length > visible.length) caption += ' +' + (codes.length - visible.length);
    }
    const langs = node.querySelector('.langs');
    langs.querySelector('span').textContent = game.translationDate ? caption + ' · ' + game.translationDate : caption;
    const names = codes.map(code => locales[code].label);
    langs.title = game.translationDate ? t.translation : [t.languages, ...names].join(' · ');
  }

  function translate(code) {
    const t = locales[code];
    document.documentElement.lang = code;
    document.title = t.pageTitle;
    setMeta('[property="og:site_name"], [property="og:title"], [name="twitter:title"]', document.title);
    setMeta('[name="description"], [property="og:description"], [name="twitter:description"]', t.description);
    setMeta('[property="og:image:alt"], [name="twitter:image:alt"]', t.shareAlt);
    document.head.querySelectorAll('meta[property^="og:locale"]').forEach(tag => {
      tag.setAttribute('property', tag.content === t.og ? 'og:locale' : 'og:locale:alternate');
    });

    $('.hero h1').setAttribute('aria-label', document.title);
    $('.brand').setAttribute('aria-label', t.top);
    language.value = code;
    language.title = t.language;
    language.setAttribute('aria-label', t.language);
    document.querySelectorAll('[data-text]').forEach(el => el.textContent = t[el.dataset.text]);
    search.placeholder = t.search;
    search.setAttribute('aria-label', t.search);
    for (const view of ['grid', 'list']) {
      const button = $('#' + view);
      button.title = t[view];
      button.setAttribute('aria-label', t[view]);
    }
    for (const { node, game, developer } of cards) {
      const link = node.querySelector('h3 a');
      const target = destination(game.paths, code);
      link.href = game.url + (game.paths?.[target] || '');
      link.hreflang = target;
      link.lang = game.names[code] ? code : 'en';
      link.textContent = game.names[code] || game.names.en;
      node.querySelector('.platform').textContent = game.platform === 'mobile' ? t.mobile : game.platform;
      node.querySelector('.genre').textContent = t[game.genre];
      node.querySelector('p').textContent = t.summaries[game.id];
      developer.textContent = game.developers[code] || game.developers.en;
      node.querySelector('.developer').title = t.developer;
      if (game.resource) {
        const resource = game.resource;
        developer.href = code.startsWith('zh') && resource.zh ? resource.zh : resource.url;
        developer.title = link.textContent + ' · ' + t[resource.type];
        developer.setAttribute('aria-label', developer.textContent + ' · ' + developer.title);
      }
      showLanguages(node, game, target, t);
    }
  }

  function filterCards(group, text) {
    let count = 0;
    for (const card of group) {
      if (text) card.terms ??= searchTerms(card.game);
      card.node.hidden = !!text && !card.terms.includes(text);
      if (!card.node.hidden) count++;
    }
    return count;
  }

  function filter() {
    const text = normalize(search.value);
    const hits = filterCards(archives, text);
    const translatedHits = filterCards(localized, text);
    $('#count').textContent = hits;
    $('#translation-count').textContent = translatedHits;
    $('#empty').hidden = hits + translatedHits !== 0;
    catalogue.hidden = hits === 0;
    $('#translations').hidden = translatedHits === 0;
  }

  function setList(enabled) {
    catalogue.classList.toggle('rows', enabled);
    translations.classList.toggle('rows', enabled);
    $('#list').setAttribute('aria-pressed', String(enabled));
    $('#grid').setAttribute('aria-pressed', String(!enabled));
  }

  for (const view of ['grid', 'list']) {
    $('#' + view).addEventListener('click', () => {
      setList(view === 'list');
      saveSetting('catchtest-view', view);
    });
  }
  search.addEventListener('input', filter);
  $('nav a[href="#translations"]').addEventListener('click', () => {
    if ($('#translations').hidden) {
      search.value = '';
      filter();
    }
  });
  $('#empty button').addEventListener('click', () => {
    search.value = '';
    filter();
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
  setList(readSetting('catchtest-view') === 'list');
  filter();
  document.body.classList.add('ready');
})();
