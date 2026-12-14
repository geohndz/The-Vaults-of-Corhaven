/* Wrath of the Deep redeem. Scan screen, or the NFC cold start at /redeem/wrath. */
(function () {
  'use strict';

  const WORDMARK = 'assets/skins/wrath-wordmark.svg';
  const LOGO = 'assets/main-logo.svg?v=3';
  const bubbleCount = 22;
  const logoRippleStartMs = 2650;
  const skinRippleStartMs = 3450;
  const rippleDurationMs = 1400;
  const rippleStartScale = 46;
  const logoRestingScale = 5;
  const actionsReadyMs = 5100;
  const equipDelayMs = 900;
  const confirmFocusMs = 1300;
  const readBeatMs = 1400;
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  const copy = {
    equipped: {
      eyebrow: 'Equipped',
      line: 'Tidereach will wear it the next time you play.',
      announcement: 'Equipped. Tidereach will wear Wrath of the Deep the next time you play.'
    },
    saved: {
      eyebrow: 'Saved to your collection',
      line: 'You can equip it for Tidereach whenever you play.',
      announcement: 'Saved to your collection. You can equip it for Tidereach whenever you play.'
    }
  };

  const timers = [];
  let root = null;
  let mode = null;
  let reading = false;
  let built = false;

  function route() {
    const path = decodeURIComponent(location.pathname).replace(/\/+$/, '') || '/';
    if (path === '/redeem/wrath' || path.endsWith('/redeem/wrath')) return 'wrath';
    if (path === '/redeem' || path.endsWith('/redeem')) return 'scan';
    const q = new URLSearchParams(location.search).get('redeem');
    if (q === 'wrath' || q === 'scan') return q;
    return null;
  }

  function writeRoute(next) {
    const url = new URL(location.href);
    const path = decodeURIComponent(location.pathname).replace(/\/+$/, '') || '/';
    if (path === '/' || path === '/redeem' || path === '/redeem/wrath') {
      url.pathname = next === 'wrath' ? '/redeem/wrath' : '/redeem';
      url.searchParams.delete('redeem');
    } else {
      url.searchParams.set('redeem', next);
    }
    history.pushState({ redeem: next }, '', url);
  }

  function clearRoute() {
    const url = new URL(location.href);
    const path = decodeURIComponent(location.pathname).replace(/\/+$/, '') || '/';
    url.searchParams.delete('redeem');
    if (path === '/redeem' || path === '/redeem/wrath') url.pathname = '/';
    history.pushState({ redeem: null }, '', url);
  }

  function schedule(fn, ms) {
    timers.push(window.setTimeout(fn, reducedMotionQuery.matches ? 0 : ms));
  }

  function clearTimers() {
    timers.forEach(window.clearTimeout);
    timers.length = 0;
  }

  function announce(message) {
    const el = root.querySelector('.redeem-announce');
    if (el) el.textContent = message;
  }

  function seal() {
    document.dispatchEvent(new Event('corhaven-seal'));
  }

  function playRipple(displacement, restingScale) {
    const start = performance.now();
    function step(now) {
      const progress = Math.min(1, (now - start) / rippleDurationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      displacement.setAttribute('scale', (restingScale + (rippleStartScale - restingScale) * (1 - eased)).toFixed(2));
      if (progress < 1) window.requestAnimationFrame(step);
    }
    displacement.setAttribute('scale', String(rippleStartScale));
    window.requestAnimationFrame(step);
  }

  function bubbles() {
    const box = root.querySelector('.redeem-bubbles');
    for (let i = 0; i < bubbleCount; i++) {
      const bubble = document.createElement('span');
      bubble.className = 'bubble';
      bubble.style.setProperty('--x', (Math.random() * 96).toFixed(1) + '%');
      bubble.style.setProperty('--size', (4 + Math.random() * 10).toFixed(1) + 'px');
      bubble.style.setProperty('--duration', (2.6 + Math.random() * 3).toFixed(2) + 's');
      bubble.style.setProperty('--delay', (Math.random() * 3).toFixed(2) + 's');
      bubble.style.setProperty('--sway', ((Math.random() - 0.5) * 30).toFixed(1) + 'px');
      box.appendChild(bubble);
    }
  }

  function tryArt() {
    if (!window.CorhavenKings) return;
    CorhavenKings.mount(root.querySelector('.figure-skin'), 'wrath', { className: 'redeem-king', fit: 'contain' });
    CorhavenKings.mount(root.querySelector('.confirm-portrait-img'), 'wrath', { className: 'redeem-king', fit: 'cover' });
  }

  function build() {
    if (built) return;
    built = true;
    root = document.createElement('div');
    root.id = 'redeem';
    root.hidden = true;
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-labelledby', 'redeemScanTitle');
    root.innerHTML =
      '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">' +
        '<filter id="redeem-ripple-logo" x="-10%" y="-10%" width="120%" height="120%">' +
          '<feTurbulence type="fractalNoise" baseFrequency="0.012 0.045" numOctaves="2" seed="4" result="noise">' +
            '<animate attributeName="baseFrequency" values="0.012 0.045; 0.015 0.052; 0.011 0.04; 0.012 0.045" dur="7s" repeatCount="indefinite"></animate>' +
          '</feTurbulence>' +
          '<feDisplacementMap class="js-ripple-logo" in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G"></feDisplacementMap>' +
        '</filter>' +
        '<filter id="redeem-ripple-skin" x="-10%" y="-5%" width="120%" height="110%">' +
          '<feTurbulence type="fractalNoise" baseFrequency="0.015 0.04" numOctaves="2" seed="9" result="noise"></feTurbulence>' +
          '<feDisplacementMap class="js-ripple-skin" in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G"></feDisplacementMap>' +
        '</filter>' +
      '</svg>' +
      '<div class="redeem-screen">' +
        '<section class="launch" aria-labelledby="redeemLaunchTitle">' +
          '<div class="launch-logo-wrap"><img class="launch-logo" src="' + LOGO + '" alt="The Vaults of Corhaven"></div>' +
          '<div class="launch-status">' +
            '<div class="scan-target" aria-hidden="true"><span class="scan-ring"></span><span class="scan-ring"></span><span class="scan-ring"></span><span class="scan-diamond"></span></div>' +
            '<p class="launch-title" id="redeemLaunchTitle">Reading card</p>' +
            '<p class="launch-line">Checking your card…</p>' +
          '</div>' +
          '<span></span>' +
        '</section>' +
        '<section class="scan" aria-labelledby="redeemScanTitle">' +
          '<p class="scan-eyebrow">Redeem</p>' +
          '<div class="scan-center">' +
            '<div class="scan-target" aria-hidden="true"><span class="scan-ring"></span><span class="scan-ring"></span><span class="scan-ring"></span><span class="scan-diamond"></span></div>' +
            '<h2 class="scan-title" id="redeemScanTitle">Tap your card</h2>' +
            '<p class="scan-hint">Hold the card flat against the back of your phone.</p>' +
          '</div>' +
          '<button type="button" class="btn btn--ghost btn--sm scan-cancel"><span class="btn-label">Cancel</span></button>' +
        '</section>' +
        '<div class="water" aria-hidden="true"><span class="wave wave--back"></span><span class="wave wave--front"></span><span class="water-body"></span><span class="redeem-bubbles"></span></div>' +
        '<div class="deep" aria-hidden="true"><span class="deep-rays"></span></div>' +
        '<section class="reveal" aria-labelledby="redeemRevealTitle" aria-hidden="true">' +
          '<p class="reveal-eyebrow">New skin unlocked</p>' +
          '<h2 class="reveal-logo" id="redeemRevealTitle"><img src="' + WORDMARK + '" alt="Wrath of the Deep"></h2>' +
          '<div class="figure">' +
            '<div class="figure-lockup">' +
              '<span class="figure-glow" aria-hidden="true"></span>' +
              '<span class="figure-diamond" aria-hidden="true"></span>' +
              '<span class="figure-burst" aria-hidden="true"></span>' +
              '<span class="figure-skin" data-skin-slot="wrath"></span>' +
            '</div>' +
          '</div>' +
          '<div class="reveal-info">' +
            '<span class="reveal-divider" aria-hidden="true"></span>' +
            '<p class="reveal-kingdom">Tidereach</p>' +
            '<p class="reveal-line">Added to your collection.</p>' +
            '<div class="reveal-actions">' +
              '<button type="button" class="btn btn--primary btn--lg redeem-equip" style="--i:0"><span class="btn-label">Equip now</span><span class="btn-loader" aria-hidden="true"><span></span><span></span><span></span></span></button>' +
              '<button type="button" class="btn btn--ghost btn--sm redeem-later" style="--i:1"><span class="btn-label">Not now</span></button>' +
            '</div>' +
          '</div>' +
        '</section>' +
        '<section class="confirm" aria-labelledby="redeemConfirmTitle" aria-hidden="true">' +
          '<p class="confirm-eyebrow">Equipped</p>' +
          '<div class="confirm-portrait" aria-hidden="true"><span class="confirm-portrait-frame"><span class="confirm-portrait-img"></span></span></div>' +
          '<p class="confirm-logo"><img src="' + WORDMARK + '" alt=""></p>' +
          '<p class="confirm-line"></p>' +
          '<span class="confirm-divider" aria-hidden="true"></span>' +
          '<h2 class="confirm-heading" id="redeemConfirmTitle">Play Corhaven on</h2>' +
          '<ul class="devices">' +
            '<li class="device" style="--i:0"><span class="device-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M9 20h6M12 16v4"/></svg></span><span class="device-name">PC</span></li>' +
            '<li class="device" style="--i:1"><span class="device-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M11 18.5h2"/></svg></span><span class="device-name">Tablet</span></li>' +
            '<li class="device" style="--i:2"><span class="device-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h15A1.5 1.5 0 0 1 21 8.5v6a1.5 1.5 0 0 1-1.5 1.5h-4l-2-2.5h-3l-2 2.5h-4A1.5 1.5 0 0 1 3 14.5z"/><path d="M7 7l1.5-2.5h7L17 7"/></svg></span><span class="device-name">VR headset</span></li>' +
          '</ul>' +
          '<button type="button" class="btn btn--primary btn--lg confirm-done"><span class="btn-label">Done</span></button>' +
        '</section>' +
        '<p class="sr-only redeem-announce" role="status"></p>' +
      '</div>';
    document.body.appendChild(root);
    bubbles();
    tryArt();

    root.querySelector('.redeem-screen').addEventListener('click', function (event) {
      if (event.target.closest('button')) return;
      if (mode !== 'scan' || reading || root.classList.contains('is-redeeming')) return;
      onCardRead();
    });
    root.querySelector('.scan-cancel').addEventListener('click', function (event) {
      event.stopPropagation();
      close();
    });
    root.querySelector('.redeem-equip').addEventListener('click', function (event) {
      event.stopPropagation();
      const button = event.currentTarget;
      if (button.classList.contains('is-loading')) return;
      button.classList.add('is-loading');
      button.setAttribute('aria-busy', 'true');
      schedule(function () {
        button.classList.remove('is-loading');
        button.removeAttribute('aria-busy');
        if (window.CorhavenSkins) CorhavenSkins.setEquipped('wrath');
        showConfirmation('equipped');
      }, equipDelayMs);
    });
    root.querySelector('.redeem-later').addEventListener('click', function (event) {
      event.stopPropagation();
      if (window.CorhavenSkins) CorhavenSkins.setEquipped('classic');
      showConfirmation('saved');
    });
    root.querySelector('.confirm-done').addEventListener('click', function (event) {
      event.stopPropagation();
      close();
    });
  }

  function showConfirmation(kind) {
    const text = copy[kind];
    const reveal = root.querySelector('.reveal');
    const confirm = root.querySelector('.confirm');
    root.querySelector('.confirm-eyebrow').textContent = text.eyebrow;
    root.querySelector('.confirm-line').textContent = text.line;
    reveal.setAttribute('aria-hidden', 'true');
    reveal.inert = true;
    confirm.setAttribute('aria-hidden', 'false');
    root.classList.add('is-confirming');
    document.dispatchEvent(new CustomEvent('corhaven-redeem-fx', { detail: { playing: false } }));
    root.setAttribute('aria-labelledby', 'redeemConfirmTitle');
    announce(text.announcement);
    schedule(function () {
      root.querySelector('.confirm-done').focus({ preventScroll: true });
    }, confirmFocusMs);
  }

  function onCardRead() {
    if (reading) return;
    reading = true;
    const reveal = root.querySelector('.reveal');
    const instant = reducedMotionQuery.matches;
    root.classList.add('is-redeeming');
    document.dispatchEvent(new CustomEvent('corhaven-redeem-fx', { detail: { playing: true } }));
    reveal.setAttribute('aria-hidden', 'false');
    root.setAttribute('aria-labelledby', 'redeemRevealTitle');
    announce('Card read. Unlocking Wrath of the Deep.');
    if (navigator.vibrate) navigator.vibrate([40, 60, 90]);
    if (!instant) {
      schedule(function () { playRipple(root.querySelector('.js-ripple-logo'), logoRestingScale); }, logoRippleStartMs);
      schedule(function () { playRipple(root.querySelector('.js-ripple-skin'), 0); }, skinRippleStartMs);
    }
    schedule(function () {
      announce('Wrath of the Deep unlocked for Tidereach. Added to your collection.');
      root.querySelector('.redeem-equip').focus({ preventScroll: true });
    }, instant ? 0 : actionsReadyMs);
  }

  function resetView() {
    clearTimers();
    reading = false;
    document.dispatchEvent(new CustomEvent('corhaven-redeem-fx', { detail: { playing: false } }));
    root.classList.remove('is-redeeming', 'is-confirming', 'is-launching', 'is-from-chip', 'is-scan');
    const reveal = root.querySelector('.reveal');
    const confirm = root.querySelector('.confirm');
    reveal.setAttribute('aria-hidden', 'true');
    reveal.inert = false;
    confirm.setAttribute('aria-hidden', 'true');
    root.querySelectorAll('.js-ripple-logo, .js-ripple-skin').forEach(function (node) {
      node.setAttribute('scale', '0');
    });
    const equip = root.querySelector('.redeem-equip');
    equip.classList.remove('is-loading');
    equip.removeAttribute('aria-busy');
    announce('');
  }

  function open(next, options) {
    options = options || {};
    build();
    resetView();
    mode = next === 'wrath' ? 'wrath' : 'scan';
    root.hidden = false;
    document.documentElement.classList.add('redeem-route');
    document.body.classList.add('redeem-open');
    if (mode === 'wrath') {
      root.classList.add('is-from-chip', 'is-launching');
      root.setAttribute('aria-labelledby', 'redeemLaunchTitle');
      announce('The Vaults of Corhaven. Reading card.');
      schedule(onCardRead, readBeatMs);
    } else {
      root.classList.add('is-scan');
      root.setAttribute('aria-labelledby', 'redeemScanTitle');
      schedule(function () {
        const cancel = root.querySelector('.scan-cancel');
        if (cancel) cancel.focus({ preventScroll: true });
      }, 30);
    }
    if (!options.silent) writeRoute(mode);
    seal();
    document.dispatchEvent(new CustomEvent('corhaven-redeem-fx', { detail: { preload: true } }));
  }

  function close(options) {
    options = options || {};
    if (!root) return;
    resetView();
    mode = null;
    root.hidden = true;
    document.documentElement.classList.remove('redeem-route');
    document.body.classList.remove('redeem-open');
    if (!options.silent) clearRoute();
    seal();
    const play = document.getElementById('btnPlay');
    if (play) play.focus({ preventScroll: true });
  }

  function boot() {
    build();
    const next = route();
    if (next) open(next, { silent: true });
    window.addEventListener('popstate', function () {
      const nextRoute = route();
      if (nextRoute) open(nextRoute, { silent: true });
      else if (root && !root.hidden) close({ silent: true });
    });
  }

  window.CorhavenRedeem = { open: open, close: close, boot: boot };
})();
