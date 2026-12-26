// Keep the cache local to this page. A worker at / would also control other projects.
const portalImages = (() => {
  'use strict';
  // First 12 digits of each file's SHA-256. New or unversioned files load directly.
  const versions = {
    'dusk.webp': 'a32d56318b07',
    'nightfall.webp': '2a981c61da62',
    'games/appareden-box.webp': '6f973a9c9256',
    'games/aress.jpg': '6dc537082b9a',
    'games/azure.jpg': '32c6d98c9e8b',
    'games/blast-intro.png': '991e443f9de6',
    'games/dawn.jpg': 'e72326798cf2',
    'games/mardek.jpg': 'fa1df48ba0ae',
    'games/tdj.jpg': '6f7616cfce8a',
    'games/tf1.webp': '5ce1d73f07bf',
    'games/tf2.jpg': '6eb175a36b40',
    'games/underkeep.jpg': 'b4f8ab080d61',
    'games/valkyrie.webp': '21218fc0c7b2'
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
