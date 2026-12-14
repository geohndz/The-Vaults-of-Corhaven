/* Skin picker added onto the existing Tidereach kingdom card. */
(function () {
  'use strict';

  const SKIN_KEY = 'corhaven-tidereach-skin';
  const NEW_KEY = 'corhaven-wrath-new';
  const HOUSE = '3';
  const flipMs = 760;
  const swapRevealMs = 640;
  const glowAfterArriveMs = 1600;
  const bubbleCount = 14;
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  const skins = [
    { key: 'classic', name: 'Classic', available: true },
    { key: 'wrath', name: 'Wrath of the Deep', available: true, isNew: true },
    { key: 'locked-1', name: 'Locked', available: false },
    { key: 'locked-2', name: 'Locked', available: false },
    { key: 'locked-3', name: 'Locked', available: false },
    { key: 'locked-4', name: 'Locked', available: false }
  ];

  const cards = new WeakMap();

  function equipped() {
    try {
      return localStorage.getItem(SKIN_KEY) === 'wrath' ? 'wrath' : 'classic';
    } catch (e) {
      return 'classic';
    }
  }

  function wrathIsNew() {
    try {
      return localStorage.getItem(NEW_KEY) !== '0';
    } catch (e) {
      return true;
    }
  }

  function markSeen() {
    try { localStorage.setItem(NEW_KEY, '0'); } catch (e) {}
    skins.forEach(function (skin) { if (skin.key === 'wrath') skin.isNew = false; });
  }

  function writeEquipped(key) {
    const next = key === 'wrath' ? 'wrath' : 'classic';
    try { localStorage.setItem(SKIN_KEY, next); } catch (e) {}
    document.dispatchEvent(new CustomEvent('corhaven-skin', { detail: { key: next } }));
  }

  function stateFor(card) {
    let state = cards.get(card);
    if (!state) {
      const worn = equipped();
      state = { equipped: worn, selected: worn, flipped: false, timers: [] };
      cards.set(card, state);
    }
    return state;
  }

  function schedule(state, fn, ms) {
    state.timers.push(window.setTimeout(fn, reducedMotionQuery.matches ? 0 : ms));
  }

  function replay(el, className) {
    el.classList.remove(className);
    void el.offsetWidth;
    el.classList.add(className);
  }

  function skinBy(key) {
    return skins.find(function (skin) { return skin.key === key; });
  }

  function applyClasses(card, snap) {
    card.classList.add('is-tidereach');
    card.classList.toggle('skin-wrath', equipped() === 'wrath');
    if (!snap) return;
    card.classList.toggle('is-flipped', !!snap.flipped);
    card.classList.toggle('is-glowing', !!snap.glowing);
    card.classList.toggle('is-turning', !!snap.turning);
  }

  function snapshot(card) {
    return {
      flipped: card.classList.contains('is-flipped'),
      glowing: card.classList.contains('is-glowing'),
      turning: card.classList.contains('is-turning')
    };
  }

  function bubbles(deep) {
    for (let i = 0; i < bubbleCount; i++) {
      const bubble = document.createElement('span');
      bubble.className = 'kc-bubble';
      bubble.style.setProperty('--x', (Math.random() * 94).toFixed(1) + '%');
      bubble.style.setProperty('--size', (3 + Math.random() * 7).toFixed(1) + 'px');
      bubble.style.setProperty('--duration', (3 + Math.random() * 3).toFixed(2) + 's');
      bubble.style.setProperty('--delay', (Math.random() * 4).toFixed(2) + 's');
      deep.appendChild(bubble);
    }
  }

  function lockIcon() {
    const lock = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    lock.setAttribute('viewBox', '0 0 16 16');
    lock.setAttribute('class', 'skin-lock');
    lock.setAttribute('aria-hidden', 'true');
    path.setAttribute('fill', 'currentColor');
    path.setAttribute('d', 'M4 7V5a4 4 0 0 1 8 0v2h1v8H3V7h1Zm2 0h4V5a2 2 0 0 0-4 0v2Z');
    lock.appendChild(path);
    return lock;
  }

  function renderGrid(card) {
    const grid = card.querySelector('.skin-grid');
    const state = stateFor(card);
    grid.replaceChildren();
    skins.forEach(function (skin, index) {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'skin-tile';
      tile.dataset.skin = skin.key;
      tile.style.setProperty('--t', String(index));
      tile.setAttribute('role', 'radio');
      const thumb = document.createElement('span');
      thumb.className = 'skin-thumb';
      thumb.setAttribute('aria-hidden', 'true');
      if (skin.key === 'classic' || skin.key === 'wrath') thumb.dataset.look = skin.key;
      const equippedMark = document.createElement('span');
      equippedMark.className = 'skin-equipped';
      equippedMark.setAttribute('aria-hidden', 'true');
      const badge = document.createElement('span');
      badge.className = 'skin-badge';
      badge.setAttribute('aria-hidden', 'true');
      badge.textContent = '!';
      const name = document.createElement('span');
      name.className = 'skin-name';
      name.textContent = skin.name;
      const notch = document.createElement('span');
      notch.className = 'notch';
      notch.setAttribute('aria-hidden', 'true');
      tile.append(thumb, equippedMark, badge, name, notch);
      if (skin.key === 'wrath' && (skin.isNew || wrathIsNew())) tile.classList.add('has-badge');
      if (!skin.available) {
        tile.appendChild(lockIcon());
        tile.disabled = true;
        tile.setAttribute('aria-label', 'Locked skin, not available yet');
      }
      tile.addEventListener('click', function (event) {
        event.stopPropagation();
        selectSkin(card, skin.key);
      });
      grid.appendChild(tile);
    });
    updateGrid(card);
    state.equipped = equipped();
    state.selected = state.flipped ? state.selected : state.equipped;
    mountThumbs(card);
  }

  function mountThumbs(card) {
    if (!window.CorhavenKings) return;
    card.querySelectorAll('.skin-thumb[data-look]').forEach(function (thumb) {
      CorhavenKings.mount(thumb, thumb.dataset.look, { className: 'skin-live', fit: 'cover' });
    });
  }

  function updateGrid(card) {
    const state = stateFor(card);
    card.querySelectorAll('.skin-tile').forEach(function (tile) {
      const isSelected = tile.dataset.skin === state.selected;
      tile.setAttribute('aria-checked', String(isSelected));
      tile.tabIndex = isSelected ? 0 : -1;
      tile.classList.toggle('is-equipped', tile.dataset.skin === state.equipped);
      if (!tile.disabled) {
        const skin = skinBy(tile.dataset.skin);
        let label = skin.name;
        if (tile.dataset.skin === state.equipped) label += ', equipped';
        if (tile.classList.contains('has-badge')) label += ', new';
        tile.setAttribute('aria-label', label);
      }
    });
  }

  function updatePip(card) {
    const show = wrathIsNew();
    const pip = card.querySelector('.kc-new-pip');
    const text = card.querySelector('.kc-new-text');
    if (pip) pip.hidden = !show;
    if (text) text.hidden = !show;
  }

  function paintWorn(card) {
    const state = stateFor(card);
    state.equipped = equipped();
    card.classList.toggle('skin-wrath', state.equipped === 'wrath');
    updateGrid(card);
    updatePip(card);
    if (window.CorhavenKings) CorhavenKings.show(card, state.equipped);
  }

  function openSkins(card) {
    const state = stateFor(card);
    if (state.flipped) return;
    state.flipped = true;
    state.selected = state.equipped;
    updateGrid(card, false);
    replay(card, 'is-turning');
    card.classList.add('is-flipped');
    const front = card.querySelector('.kc-face-front');
    const back = card.querySelector('.kc-face-back');
    const control = card.querySelector('.kingdom-card-control');
    if (front) front.inert = true;
    if (back) back.inert = false;
    if (control) control.inert = true;
    schedule(state, function () {
      const tile = card.querySelector('.skin-tile[aria-checked="true"]');
      if (tile) tile.focus({ preventScroll: true });
    }, flipMs);
  }

  function selectSkin(card, key) {
    const state = stateFor(card);
    const skin = skinBy(key);
    if (!skin || !skin.available) return;
    if (skin.isNew || (key === 'wrath' && wrathIsNew())) {
      markSeen();
      const tile = card.querySelector('.skin-tile[data-skin="wrath"]');
      if (tile) tile.classList.remove('has-badge');
      updatePip(card);
    }
    const changed = state.selected !== key;
    state.selected = key;
    updateGrid(card, changed);
    card.classList.toggle('is-glowing', key !== state.equipped);
    if (changed && key !== state.equipped && !reducedMotionQuery.matches) replay(card, 'is-glow-pulse');
  }

  function closeSkins(card) {
    const state = stateFor(card);
    if (!state.flipped) return;
    const isNewSkin = state.selected !== state.equipped;
    state.flipped = false;
    if (isNewSkin) {
      card.querySelectorAll('.k-ruler').forEach(function (el) {
        el.classList.remove('is-arriving');
        el.classList.add('is-swapping');
      });
      state.equipped = state.selected;
      writeEquipped(state.equipped);
      card.classList.toggle('skin-wrath', state.equipped === 'wrath');
      updateGrid(card);
      if (window.CorhavenKings) CorhavenKings.show(card, state.equipped);
      card.querySelectorAll('.k-ruler').forEach(function (el) {
        el.classList.add('is-swapping');
      });
    }
    replay(card, 'is-turning');
    card.classList.remove('is-flipped');
    const front = card.querySelector('.kc-face-front');
    const back = card.querySelector('.kc-face-back');
    const control = card.querySelector('.kingdom-card-control');
    if (back) back.inert = true;
    if (front) front.inert = false;
    if (control) control.inert = false;
    schedule(state, function () {
      const change = card.querySelector('.kc-change');
      if (change) change.focus({ preventScroll: true });
      if (!isNewSkin) {
        card.classList.remove('is-glowing');
        return;
      }
      card.querySelectorAll('.k-ruler').forEach(function (el) {
        el.classList.remove('is-swapping');
        replay(el, 'is-arriving');
      });
      const burst = card.querySelector('.kc-burst');
      if (burst) replay(burst, 'is-bursting');
      schedule(state, function () { card.classList.remove('is-glowing'); }, glowAfterArriveMs);
    }, swapRevealMs);
  }

  function onBackKey(card, event) {
    const tiles = Array.from(card.querySelectorAll('.skin-tile'));
    const available = tiles.filter(function (tile) { return !tile.disabled; });
    const current = available.indexOf(document.activeElement);
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      closeSkins(card);
      return;
    }
    if (current < 0) return;
    let next = -1;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (current + 1) % available.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (current - 1 + available.length) % available.length;
    else if (event.key === 'Enter') {
      event.preventDefault();
      event.stopPropagation();
      closeSkins(card);
      return;
    } else return;
    event.preventDefault();
    event.stopPropagation();
    available[next].focus();
    selectSkin(card, available[next].dataset.skin);
  }

  function mount(card) {
    if (card.dataset.house !== HOUSE) return;
    if (card.dataset.skins === '1') {
      paintWorn(card);
      return;
    }
    const stage = card.querySelector('.kingdom-card-stage');
    if (!stage) return;

    const flip = document.createElement('div');
    flip.className = 'kc-flip';
    const front = document.createElement('div');
    front.className = 'kc-face kc-face-front';
    const back = document.createElement('div');
    back.className = 'kc-face kc-face-back';
    back.inert = true;
    card.insertBefore(flip, stage);
    front.appendChild(stage);
    flip.append(front, back);

    const deep = document.createElement('div');
    deep.className = 'kc-deep';
    deep.setAttribute('aria-hidden', 'true');
    stage.insertBefore(deep, stage.firstChild);
    bubbles(deep);

    const burst = document.createElement('span');
    burst.className = 'kc-burst';
    burst.setAttribute('aria-hidden', 'true');
    stage.appendChild(burst);

    const change = document.createElement('button');
    change.type = 'button';
    change.className = 'btn btn--secondary btn--sm kc-change';
    change.innerHTML = '<span class="btn-label"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h13l-3.5-3.5M20 15H7l3.5 3.5"/></svg>Change skin<span class="kc-new-pip" aria-hidden="true"></span><span class="sr-only kc-new-text">, new skin available</span></span>';
    front.appendChild(change);
    change.addEventListener('click', function (event) {
      event.stopPropagation();
      event.preventDefault();
      openSkins(card);
    });
    change.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') event.stopPropagation();
    });

    back.innerHTML =
      '<div class="back-inner">' +
        '<h3 class="back-title" style="--i:1">Choose a skin</h3>' +
        '<span class="mode-card-divider" aria-hidden="true" style="--i:2"></span>' +
        '<div class="skin-fit" style="--i:3"><div class="skin-grid" role="radiogroup" aria-label="Choose a skin"></div></div>' +
        '<button type="button" class="btn btn--primary back-done" style="--i:4"><span class="btn-label">Done</span></button>' +
      '</div>';
    back.addEventListener('click', function (event) { event.stopPropagation(); });
    back.addEventListener('keydown', function (event) { onBackKey(card, event); });
    back.querySelector('.back-done').addEventListener('click', function (event) {
      event.stopPropagation();
      closeSkins(card);
    });

    card.dataset.skins = '1';
    skins.forEach(function (skin) { if (skin.key === 'wrath') skin.isNew = wrathIsNew(); });
    const state = stateFor(card);
    state.equipped = equipped();
    state.selected = state.equipped;
    renderGrid(card);
    applyClasses(card, null);
    updatePip(card);
    if (window.CorhavenKings) CorhavenKings.show(card, state.equipped);
  }

  function mountAll(root) {
    if (!root) return;
    root.querySelectorAll('.kingdom-card[data-house="' + HOUSE + '"]').forEach(mount);
  }

  function setEquipped(key) {
    const next = key === 'wrath' ? 'wrath' : 'classic';
    writeEquipped(next);
    if (next === 'wrath') markSeen();
    document.querySelectorAll('.kingdom-card.is-tidereach').forEach(paintWorn);
  }

  window.CorhavenSkins = {
    mount: mount,
    mountAll: mountAll,
    snapshot: snapshot,
    applyClasses: applyClasses,
    setEquipped: setEquipped,
    equipped: equipped
  };
})();
