/* Mount Canvas UI Cloth on mode-card banners. A failed mount leaves the banner still. */
(function (root) {
  'use strict';

  const instances = new Set();

  function api() {
    return root.CanvasUICloth;
  }

  function hostIn(entry, rootEl) {
    if (!rootEl) return true;
    return !!(entry.host && rootEl.contains(entry.host));
  }

  function release(entry) {
    const flag = entry.fallback;
    const host = entry.host;
    try {
      if (entry.instance) entry.instance.destroy();
    } catch (e) {}
    if (flag && host) {
      const surface = host.querySelector('.mode-card-flag-surface');
      if (surface) while (surface.firstChild) flag.appendChild(surface.firstChild);
      if (host.parentNode) host.parentNode.replaceChild(flag, host);
    }
    instances.delete(entry);
  }

  function destroyAll(rootEl) {
    instances.forEach(function (entry) {
      if (!hostIn(entry, rootEl)) return;
      release(entry);
    });
  }

  function mountFlag(flag) {
    const cloth = api();
    if (!cloth || !cloth.supportsHtmlInCanvas || !cloth.supportsHtmlInCanvas()) return;
    if (!flag.isConnected || flag.classList.contains('mode-card-flag--cloth')) return;

    const waiting = [...flag.querySelectorAll('img')].filter(function (img) { return !img.complete; });
    if (waiting.length) {
      waiting.forEach(function (img) {
        img.addEventListener('load', function () { mountFlag(flag); }, { once: true });
        img.addEventListener('error', function () { mountFlag(flag); }, { once: true });
      });
      return;
    }

    const parent = flag.parentElement;
    if (!parent) return;

    /* Read this before the flag leaves the card. closest() is null once it is detached. */
    const squareTop = flag.dataset.pin === 'top' || !!(flag.closest('.kingdom-card') || flag.closest('.modehang'));

    const host = document.createElement('span');
    host.className = flag.className + ' mode-card-flag--cloth';
    host.setAttribute('aria-hidden', flag.getAttribute('aria-hidden') || 'true');

    const source = document.createElement('canvas');
    source.className = 'cloth-source';
    source.setAttribute('layoutsubtree', 'true');

    const output = document.createElement('canvas');
    output.className = 'cloth-output';
    output.setAttribute('aria-hidden', 'true');
    output.style.background = 'transparent';

    const content = document.createElement('div');
    content.className = 'mode-card-flag-surface';
    while (flag.firstChild) content.appendChild(flag.firstChild);

    source.appendChild(content);
    host.appendChild(source);
    host.appendChild(output);
    parent.replaceChild(host, flag);

    const opts = {
      pin: squareTop ? 'top' : 'corners',
      wind: 1.35,
      stiffness: 0.22,
      drag: false,
    };
    /* Square-topped silhouettes. The default cloth radius rounds those corners. */
    if (squareTop) opts.cornerRadius = 0;
    const instance = cloth.createCloth(
      { source: source, content: content, output: output },
      opts,
    );

    if (!instance) {
      parent.replaceChild(flag, host);
      while (content.firstChild) flag.appendChild(content.firstChild);
      const tries = +(flag.dataset.clothTries || 0);
      if (tries < 2) {
        flag.dataset.clothTries = String(tries + 1);
        requestAnimationFrame(function () { mountFlag(flag); });
      }
      return;
    }

    const entry = { instance: instance, host: host, fallback: flag };
    output.addEventListener('webglcontextlost', function (event) {
      event.preventDefault();
      release(entry);
    });
    instances.add(entry);
  }

  function mountModeCards(rootEl) {
    const scope = rootEl || document;
    destroyAll(rootEl || null);
    const cloth = api();
    if (!cloth || !cloth.supportsHtmlInCanvas || !cloth.supportsHtmlInCanvas()) return;
    scope.querySelectorAll('.mode-card-flag:not(.mode-card-flag--cloth)').forEach(mountFlag);
  }

  root.CorhavenCloth = { mountModeCards: mountModeCards, destroyAll: destroyAll };
})(typeof globalThis !== 'undefined' ? globalThis : window);