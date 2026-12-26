(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const language = $('#language');
  const search = $('#query');
  const storageKey = 'catchtest-language';
  const normalize = text => text.normalize('NFKC').toLowerCase().replace(/[\p{P}\p{Z}\s]+/gu, '');
  const catalogue = $('#games');
  const translations = $('#translated-games');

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
    const terms = normalize([...game.names, game.keywords || '', game.year, game.endYear, game.platform,
      ...game.developers, ...messages[game.genre], ...game.summaries].join(' '));
    return { node, game, developer, terms };
  }

  function renderSection(entries, container) {
    return [...entries].sort((a, b) => a.year - b.year).map(game => createCard(game, container));
  }

  const archives = renderSection(games, catalogue);
  const localized = renderSection(translatedGames, translations);
  const cards = [...archives, ...localized];

  function translate(index) {
    const t = key => messages[key][index];
    document.documentElement.lang = locales[index];
    document.title = t('owner') + (locales[index] === 'en' ? ' ' : '') + t('title');
    $('.hero h1').setAttribute('aria-label', document.title);
    $('.brand').setAttribute('aria-label', t('top'));
    language.value = locales[index];
    language.setAttribute('aria-label', t('language'));
    document.querySelectorAll('[data-text]').forEach(el => el.textContent = t(el.dataset.text));
    search.placeholder = t('search');
    search.setAttribute('aria-label', t('search'));
    for (const view of ['grid', 'list']) {
      const button = $('#' + view);
      button.title = t(view);
      button.setAttribute('aria-label', t(view));
    }
    for (const { node, game, developer } of cards) {
      const link = node.querySelector('h3 a');
      link.href = game.url + (game.paths?.[index] || '');
      link.textContent = game.names[index];
      node.querySelector('.platform').textContent = game.platform === 'mobile' ? t('mobile') : game.platform;
      node.querySelector('.genre').textContent = t(game.genre);
      node.querySelector('p').textContent = game.summaries[index];
      developer.textContent = game.developers[index];
      node.querySelector('.developer').title = t('developer');
      if (game.resource) {
        const resource = game.resource;
        developer.href = locales[index].startsWith('zh') && resource.zh ? resource.zh : resource.url;
        developer.title = game.names[index] + ' · ' + t(resource.type);
        developer.setAttribute('aria-label', game.developers[index] + ' · ' + developer.title);
      }
      const lang = game.languages || t('single');
      node.querySelector('.langs span').textContent = game.translationDate ? lang + ' · ' + game.translationDate : lang;
      node.querySelector('.langs').title = t(game.translationDate ? 'translation' : 'languages');
    }
  }

  function filterCards(group, text) {
    let count = 0;
    for (const { node, terms } of group) {
      node.hidden = !terms.includes(text);
      if (!node.hidden) count++;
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

  $('#list').addEventListener('click', () => setList(true));
  $('#grid').addEventListener('click', () => setList(false));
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
  language.addEventListener('change', () => {
    translate(language.selectedIndex);
    try { localStorage.setItem(storageKey, language.value); } catch { /* Storage may be disabled. */ }
  });

  let saved;
  try { saved = localStorage.getItem(storageKey); } catch { /* file:// can disallow storage. */ }
  translate(Math.max(0, locales.indexOf(saved)));
  filter();
  document.body.classList.add('ready');
})();
