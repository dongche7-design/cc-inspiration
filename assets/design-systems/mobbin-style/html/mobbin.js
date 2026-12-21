/* Includes selected Lucide icons; see assets/icons/LICENSE. */
/* Selected Lucide SVG icons. Full attribution and license:
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
/* Mobbin HTML Kit 1.0.0 — explicit data-mb-* hooks only. No remote dependencies. */
(function () {
  'use strict';
  if (window.MobbinHTML) return;
  const initialized = new WeakSet();
  const loadingButtons = new WeakMap();
  let sequence = 0;
  const icons = {"alert-circle": "<circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\" />\n  <line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\" />", "arrow-left": "<path d=\"m12 19-7-7 7-7\" />\n  <path d=\"M19 12H5\" />", "arrow-up-right": "<path d=\"M7 7h10v10\" />\n  <path d=\"M7 17 17 7\" />", "bell": "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\" />\n  <path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" />", "bookmark": "<path d=\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\" />", "check-circle": "<circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"m16 9-5.5 5.5L8 12\" />", "check": "<path d=\"M20 6 9 17l-5-5\" />", "chevron-down": "<path d=\"m6 9 6 6 6-6\" />", "chevron-right": "<path d=\"m9 18 6-6-6-6\" />", "code": "<path d=\"m16 18 6-6-6-6\" />\n  <path d=\"m8 6-6 6 6 6\" />", "copy": "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" />\n  <path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" />", "download": "<path d=\"M12 15V3\" />\n  <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" />\n  <path d=\"m7 10 5 5 5-5\" />", "external-link": "<path d=\"M15 3h6v6\" />\n  <path d=\"M10 14 21 3\" />\n  <path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\" />", "eye": "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\" />\n  <circle cx=\"12\" cy=\"12\" r=\"3\" />", "file-text": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" />\n  <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" />\n  <path d=\"M10 9H8\" />\n  <path d=\"M16 13H8\" />\n  <path d=\"M16 17H8\" />", "filter": "<path d=\"M10 5H3\" />\n  <path d=\"M12 19H3\" />\n  <path d=\"M14 3v4\" />\n  <path d=\"M16 17v4\" />\n  <path d=\"M21 12h-9\" />\n  <path d=\"M21 19h-5\" />\n  <path d=\"M21 5h-7\" />\n  <path d=\"M8 10v4\" />\n  <path d=\"M8 12H3\" />", "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" />\n  <path d=\"M2 12h20\" />", "grid": "<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" />\n  <rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" />\n  <rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" />\n  <rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" />", "heart": "<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\" />", "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"M12 16v-4\" />\n  <path d=\"M12 8h.01\" />", "list": "<path d=\"M3 5h.01\" />\n  <path d=\"M3 12h.01\" />\n  <path d=\"M3 19h.01\" />\n  <path d=\"M8 5h13\" />\n  <path d=\"M8 12h13\" />\n  <path d=\"M8 19h13\" />", "loader": "<path d=\"M21 12a9 9 0 1 1-6.219-8.56\" />", "lock": "<circle cx=\"12\" cy=\"16\" r=\"1\" />\n  <rect x=\"3\" y=\"10\" width=\"18\" height=\"12\" rx=\"2\" />\n  <path d=\"M7 10V7a5 5 0 0 1 10 0v3\" />", "mail": "<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\" />\n  <rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\" />", "menu": "<path d=\"M4 5h16\" />\n  <path d=\"M4 12h16\" />\n  <path d=\"M4 19h16\" />", "more-horizontal": "<circle cx=\"12\" cy=\"12\" r=\"1\" />\n  <circle cx=\"19\" cy=\"12\" r=\"1\" />\n  <circle cx=\"5\" cy=\"12\" r=\"1\" />", "plus": "<path d=\"M5 12h14\" />\n  <path d=\"M12 5v14\" />", "search": "<path d=\"m21 21-4.34-4.34\" />\n  <circle cx=\"11\" cy=\"11\" r=\"8\" />", "settings": "<path d=\"M14 17H5\" />\n  <path d=\"M19 7h-9\" />\n  <circle cx=\"17\" cy=\"17\" r=\"3\" />\n  <circle cx=\"7\" cy=\"7\" r=\"3\" />", "trash": "<path d=\"M10 11v6\" />\n  <path d=\"M14 11v6\" />\n  <path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" />\n  <path d=\"M3 6h18\" />\n  <path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />", "user": "<circle cx=\"12\" cy=\"8\" r=\"5\" />\n  <path d=\"M20 21a8 8 0 0 0-16 0\" />", "x": "<path d=\"M18 6 6 18\" />\n  <path d=\"m6 6 12 12\" />"};
  const find = (root, selector) => [root.matches?.(selector) ? root : null, ...root.querySelectorAll(selector)].filter(Boolean);
  const emit = (node, name, detail, cancelable = false) => node.dispatchEvent(new CustomEvent(name, { bubbles: true, cancelable, detail }));
  function uniqueId(prefix) { let value; do { value = `mb-${prefix}-${++sequence}`; } while (document.getElementById(value)); return value; }

  function mountIcons(root) {
    for (const slot of find(root, '[data-mb-icon]')) {
      const name = slot.dataset.mbIcon;
      if (!icons[name] || slot.dataset.mbRendered === name) continue;
      const size = Math.min(256, Math.max(8, Number(slot.dataset.mbSize) || 20));
      slot.classList.add('mb-icon-slot');
      slot.innerHTML = `<svg class="mb-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${icons[name]}</svg>`;
      if (slot.dataset.mbLabel) { slot.setAttribute('role', 'img'); slot.setAttribute('aria-label', slot.dataset.mbLabel); }
      else if (!slot.hasAttribute('aria-label') && !slot.hasAttribute('aria-labelledby')) slot.setAttribute('aria-hidden', 'true');
      else slot.setAttribute('role', 'img');
      slot.dataset.mbRendered = name;
    }
  }

  function setLoading(button, active, label = '处理中') {
    if (!(button instanceof HTMLButtonElement)) throw new TypeError('setLoading requires a native button.');
    if (active) {
      if (loadingButtons.has(button)) return;
      const original = { disabled: button.disabled, label: button.getAttribute('aria-label'), busy: button.getAttribute('aria-busy') };
      let content = [...button.children].find(child => child.classList.contains('mb-button__content'));
      if (!content) { content = document.createElement('span'); content.className = 'mb-button__content'; content.append(...button.childNodes); button.append(content); }
      original.content = content;
      original.hidden = content.getAttribute('aria-hidden');
      content.classList.add('mb-button__content--hidden');
      content.setAttribute('aria-hidden', 'true');
      const spinner = document.createElement('span'); spinner.className = 'mb-button__loading'; spinner.setAttribute('aria-hidden', 'true');
      spinner.innerHTML = '<span data-mb-icon="loader" class="mb-spin"></span>';
      button.append(spinner); original.spinner = spinner; mountIcons(spinner);
      button.disabled = true; button.setAttribute('aria-busy', 'true'); button.setAttribute('aria-label', label);
      loadingButtons.set(button, original);
    } else {
      const original = loadingButtons.get(button); if (!original) return;
      original.content.classList.remove('mb-button__content--hidden');
      if (original.hidden === null) original.content.removeAttribute('aria-hidden'); else original.content.setAttribute('aria-hidden', original.hidden);
      original.spinner.remove(); button.disabled = original.disabled;
      for (const [name, value] of [['aria-label', original.label], ['aria-busy', original.busy]]) {
        if (value === null) button.removeAttribute(name); else button.setAttribute(name, value);
      }
      loadingButtons.delete(button);
    }
  }

  function syncSearch(search) {
    const input = search.querySelector('input[type="search"]'); if (!input) return;
    const clear = search.querySelector('[data-mb-clear]');
    const spinner = search.querySelector('[data-mb-search-loading]');
    const busy = search.dataset.mbLoading === 'true';
    if (clear) { clear.hidden = !input.value || busy; clear.disabled = input.disabled; }
    if (spinner) spinner.hidden = !busy;
    const control = search.querySelector('.mb-search__control');
    if (control) { control.toggleAttribute('data-disabled', input.disabled); control.toggleAttribute('data-invalid', input.getAttribute('aria-invalid') === 'true'); }
  }

  function setSearchState(search, state) {
    const input = search.querySelector('input[type="search"]'); if (!input) return;
    if ('loading' in state) { search.dataset.mbLoading = String(Boolean(state.loading)); input.setAttribute('aria-busy', String(Boolean(state.loading))); }
    if ('disabled' in state) input.disabled = Boolean(state.disabled);
    if ('error' in state || 'hint' in state) {
      let message = search.querySelector('[data-mb-search-message]');
      if (!message) { message = document.createElement('p'); message.dataset.mbSearchMessage = ''; search.append(message); }
      if (!message.id) message.id = uniqueId('search-message');
      if ('error' in state) { search.dataset.mbError = state.error || ''; input.setAttribute('aria-invalid', String(Boolean(state.error))); }
      if ('hint' in state) search.dataset.mbHint = state.hint || '';
      const error = search.dataset.mbError || '';
      message.textContent = error || search.dataset.mbHint || '';
      message.className = `mb-search__message${error ? ' mb-search__message--error' : ''}`;
      message.hidden = !message.textContent;
      if (error) message.setAttribute('role', 'alert'); else message.removeAttribute('role');
      const described = new Set((input.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean));
      described.delete(message.id); if (!message.hidden) described.add(message.id);
      if (described.size) input.setAttribute('aria-describedby', [...described].join(' ')); else input.removeAttribute('aria-describedby');
    }
    syncSearch(search);
  }

  function initSearch(search) {
    const input = search.querySelector('input[type="search"]'); if (!input) return;
    input.addEventListener('input', () => syncSearch(search));
    search.querySelector('[data-mb-clear]')?.addEventListener('click', () => {
      if (input.disabled || search.dataset.mbLoading === 'true') return;
      input.value = ''; input.dispatchEvent(new Event('input', { bubbles: true })); input.focus();
    });
    if (search.dataset.mbSubmit === 'event') input.addEventListener('keydown', event => {
      if (event.key !== 'Enter' || event.isComposing || event.defaultPrevented) return;
      event.preventDefault();
      if (!input.disabled && search.dataset.mbLoading !== 'true') emit(search, 'mb:search', { value: input.value });
    });
    syncSearch(search);
  }

  function initTabs(tabs) {
    const owned = selector => [...tabs.querySelectorAll(selector)].filter(node => node.closest('[data-mb-tabs]') === tabs);
    const triggers = owned('[data-mb-tab]'); const panels = owned('[data-mb-panel]');
    const list = owned('[role="tablist"]')[0]; if (!list || !triggers.length) return;
    for (const trigger of triggers) {
      const panel = panels.find(node => node.dataset.mbPanel === trigger.dataset.mbTab); if (!panel) continue;
      trigger.type = 'button'; trigger.setAttribute('role', 'tab'); if (!trigger.id) trigger.id = uniqueId('tab');
      if (!panel.id) panel.id = uniqueId('panel');
      trigger.setAttribute('aria-controls', panel.id); panel.setAttribute('aria-labelledby', trigger.id); panel.setAttribute('role', 'tabpanel');
      if (!panel.hasAttribute('tabindex')) panel.tabIndex = 0;
    }
    const select = (value, notify = true) => {
      const next = triggers.find(node => node.dataset.mbTab === value && !node.disabled);
      if (!next) return false;
      const previousValue = tabs.dataset.mbValue;
      tabs.dataset.mbValue = value;
      for (const trigger of triggers) { const selected = trigger === next; trigger.setAttribute('aria-selected', String(selected)); trigger.tabIndex = selected ? 0 : -1; }
      for (const panel of panels) panel.hidden = panel.dataset.mbPanel !== value;
      if (notify && value !== previousValue) emit(tabs, 'mb:tabchange', { value, previousValue });
      return true;
    };
    const requested = tabs.dataset.mbValue || triggers.find(node => node.getAttribute('aria-selected') === 'true')?.dataset.mbTab;
    if (!select(requested, false)) select(triggers.find(node => !node.disabled)?.dataset.mbTab, false);
    tabs.addEventListener('click', event => {
      const trigger = event.target.closest('[data-mb-tab]');
      if (event.defaultPrevented || !triggers.includes(trigger) || trigger.disabled) return;
      select(trigger.dataset.mbTab);
    });
    list.addEventListener('keydown', event => {
      if (event.defaultPrevented || !['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
      const available = triggers.filter(node => !node.disabled); const index = available.indexOf(event.target); if (index < 0) return;
      event.preventDefault();
      const rtl = getComputedStyle(list).direction === 'rtl';
      const step = (event.key === 'ArrowRight' ? 1 : -1) * (rtl ? -1 : 1);
      const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? available.length - 1 : (index + step + available.length) % available.length;
      available.forEach((node, position) => { node.tabIndex = position === nextIndex ? 0 : -1; });
      available[nextIndex].focus();
      if (tabs.dataset.mbActivation !== 'manual') select(available[nextIndex].dataset.mbTab);
    });
    tabs.addEventListener('mb:select', event => { if (event.target === tabs) select(event.detail?.value); });
  }

  function initHeader(header) {
    const toggle = header.querySelector('[data-mb-menu-toggle]'); const menu = header.querySelector('[data-mb-menu]');
    if (!toggle || !menu) return;
    if (!menu.id) menu.id = uniqueId('menu');
    toggle.setAttribute('aria-controls', menu.id);
    const setExpanded = expanded => { toggle.setAttribute('aria-expanded', String(expanded)); toggle.setAttribute('aria-label', expanded ? (toggle.dataset.mbCloseLabel || '关闭导航') : (toggle.dataset.mbOpenLabel || '打开导航')); menu.dataset.expanded = String(expanded); };
    setExpanded(false);
    toggle.addEventListener('click', () => setExpanded(toggle.getAttribute('aria-expanded') !== 'true'));
    header.addEventListener('keydown', event => { if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true' && !event.defaultPrevented) { setExpanded(false); toggle.focus(); } });
    const media = window.matchMedia('(min-width: 768px)');
    media.addEventListener('change', () => {
      if (media.matches) { if (document.activeElement === toggle) menu.querySelector('a,button')?.focus(); setExpanded(false); }
      else if (menu.contains(document.activeElement)) toggle.focus();
    });
    menu.addEventListener('click', event => { if (event.target.closest('a') && !event.defaultPrevented) { setExpanded(false); if (!media.matches) toggle.focus(); } });
  }

  function init(root = document) {
    mountIcons(root);
    const definitions = [['[data-mb-search]',initSearch],['[data-mb-tabs]',initTabs],['[data-mb-header]',initHeader]];
    for (const [selector, setup] of definitions) for (const node of find(root, selector)) { if (!initialized.has(node)) { initialized.add(node); setup(node); } }
    for (const dismiss of find(root, '[data-mb-dismiss]')) if (!initialized.has(dismiss)) {
      initialized.add(dismiss);
      dismiss.addEventListener('click', () => {
        const badge = dismiss.closest('.mb-badge'); if (!badge) return;
        if (!emit(badge, 'mb:beforedismiss', { badge }, true)) return;
        const next = badge.nextElementSibling;
        emit(badge, 'mb:dismiss', { text: badge.textContent.trim() }); badge.remove();
        if (next?.matches('button,a[href],input,[tabindex="0"]')) next.focus();
      });
    }
  }
  window.MobbinHTML = { version: '1.0.0', init, setLoading, setSearchState, iconNames: Object.keys(icons), selectTab: (tabs, value) => emit(tabs,'mb:select',{value}) };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => init(), { once: true }); else init();
})();
