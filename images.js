// Keep the cache local to this page. A worker at / would also control other projects.
const portalImages = (() => {
  'use strict';
  // First 12 digits of each file's SHA-256. New or unversioned files load directly.
  const versions = {
    'dusk.webp': 'a32d56318b07',
    'nightfall.webp': '2a981c61da62',
    'games/appareden-box.webp': '81260f62ed5f',
    'games/aress.webp': 'b8f839cc8432',
    'games/azure.webp': 'f79719558b8f',
    'games/blast-intro.webp': '7064015d2f7f',
    'games/dawn.webp': 'ecd9b22edbc6',
    'games/mardek.webp': '0aca2f9cb059',
    'games/tdj.webp': '024be7efdd74',
    'games/tf1.webp': 'de815d6a5a64',
    'games/tf2.webp': '88a5090f7478',
    'games/underkeep.webp': '8725fdd1f602',
    'games/valkyrie.webp': 'bf2ffaa7fd8b'
  };
  const web = location.protocol === 'https:' || location.protocol === 'http:';
  const root = new URL('assets/', document.baseURI);
  const versioned = name => new URL(name + '?v=' + versions[name], root).href;

  async function openCache() {
    if (!web || !window.isSecureContext || !window.caches) return null;
    const cache = await caches.open('xiaoyun-portal:' + root.pathname);
    const current = new Set(Object.keys(versions).map(versioned));
    cache.keys().then(keys => Promise.all(keys.filter(key => !current.has(key.url))
      .map(key => cache.delete(key)))).catch(() => {});
    return cache;
  }
  const storage = openCache().catch(() => null);

  async function source(name) {
    if (!web || !versions[name]) return 'assets/' + name;
    const url = versioned(name);
    const cache = await storage;
    // Without Cache Storage, let the browser load and decode the image directly.
    if (!cache) return url;
    try {
      let response = await cache.match(url);
      if (!response) {
        response = await fetch(url, { cache: 'force-cache', priority: name === 'dusk.webp' ? 'high' : 'auto' });
        if (!response.ok || !response.headers.get('Content-Type')?.startsWith('image/')) return url;
        cache.put(url, response.clone()).catch(() => {});
      }
      return URL.createObjectURL(await response.blob());
    } catch {
      return url;
    }
  }

  async function load(image) {
    image.src = await source(image.dataset.asset);
  }
  const margin = matchMedia('(max-width: 680px)').matches ? '96px' : '180px';
  const observer = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      load(entry.target);
    }
  }, { rootMargin: navigator.connection?.saveData ? '0px' : margin + ' 0px' });

  function observe(image, name) {
    image.dataset.asset = name;
    if (observer) observer.observe(image);
    else load(image);
  }

  source('dusk.webp').then(url => {
    document.querySelector('.hero').style.setProperty('--landscape', 'url("' + url + '")');
  });
  observe(document.querySelector('.nightfall'), 'nightfall.webp');
  return { observe };
})();
