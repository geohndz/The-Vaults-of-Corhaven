/* Mount Canvas UI Cloth on mode-card banners. A failed mount leaves the banner still. */
(function (root) {
  'use strict';

  const instances = new Set();
  let suppress = false;

  function api() {
    return root.CanvasUICloth;
  }

  /* Quest Browser only keeps the presenting WebGL context happy. A cloth
     banner is another WebGL2 context, and that both blanks the banner and
     ends the immersive session on the first frame. */
  function stillBanners() {
    return suppress || /Quest|OculusBrowser/i.test(navigator.userAgent || '');
  }

  function loseCanvas(canvas) {
    if (!canvas || !canvas.getContext) return;
    try {
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      const ext = gl && gl.getExtension && gl.getExtension('WEBGL_lose_context');
      if (ext) ext.loseContext();
    } catch (e) {}
  }

  function hostIn(entry, rootEl) {
    if (!rootEl) return true;
    return !!(entry.host && rootEl.contains(entry.host));
  }

  function release(entry) {
    const flag = entry.fallback;
    const host = entry.host;
    const output = host && host.querySelector('canvas.cloth-output');
    try {
      if (entry.instance) entry.instance.destroy();
    } catch (e) {}
    loseCanvas(output);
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
    if (stillBanners()) return;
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
    if (stillBanners()) {
      destroyAll(rootEl || null);
      return;
    }
    destroyAll(rootEl || null);
    const cloth = api();
    if (!cloth || !cloth.supportsHtmlInCanvas || !cloth.supportsHtmlInCanvas()) return;
    scope.querySelectorAll('.mode-card-flag:not(.mode-card-flag--cloth)').forEach(mountFlag);
  }

  root.CorhavenCloth = {
    mountModeCards: mountModeCards,
    destroyAll: destroyAll,
    get suppress() { return suppress; },
    set suppress(value) { suppress = !!value; }
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
