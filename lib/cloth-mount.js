/* Mount Canvas UI Cloth on mode-card banners; CSS flag sway when unavailable. */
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

  function destroyAll(rootEl) {
    instances.forEach(function (entry) {
      if (!hostIn(entry, rootEl)) return;
      try {
        entry.instance.destroy();
      } catch (e) {}
      if (entry.fallback && entry.host && entry.host.parentNode) {
        entry.host.parentNode.replaceChild(entry.fallback, entry.host);
      }
      instances.delete(entry);
    });
  }

  function mountFlag(flag) {
    const cloth = api();
    if (!cloth || !cloth.supportsHtmlInCanvas || !cloth.supportsHtmlInCanvas()) return;

    const parent = flag.parentElement;
    if (!parent) return;

    const host = document.createElement('span');
    host.className = flag.className + ' mode-card-flag--cloth';
    host.setAttribute('aria-hidden', flag.getAttribute('aria-hidden') || 'true');

    const source = document.createElement('canvas');
    source.className = 'cloth-source';
    source.setAttribute('layoutsubtree', 'true');

    const output = document.createElement('canvas');
    output.className = 'cloth-output';
    output.setAttribute('aria-hidden', 'true');

    const content = document.createElement('div');
    content.className = 'mode-card-flag-surface';
    while (flag.firstChild) content.appendChild(flag.firstChild);

    source.appendChild(content);
    host.appendChild(source);
    host.appendChild(output);
    parent.replaceChild(host, flag);

    const opts = { pin: 'corners', wind: 1.35, stiffness: 0.22, drag: false };
    /* Kingdom banners are a square-topped silhouette. The default cloth radius rounds those corners. */
    /* Square-topped silhouettes. The default cloth radius rounds those corners. */
    if (flag.closest('.kingdom-card') || flag.closest('.modehang')) opts.cornerRadius = 0;
    const instance = cloth.createCloth(
      { source: source, content: content, output: output },
      opts,
    );

    if (!instance) {
      parent.replaceChild(flag, host);
      while (content.firstChild) flag.appendChild(content.firstChild);
      return;
    }

    instances.add({ instance: instance, host: host, fallback: flag });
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