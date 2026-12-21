/* Mobbin HTML Kit 1.0.0 — explicit data-mb-* hooks only. No remote dependencies. */
(function () {
  'use strict';
  if (window.MobbinHTML) return;
  const initialized = new WeakSet();
  const loadingButtons = new WeakMap();
  let sequence = 0;
  const icons = window.__MOBBIN_HTML_ICONS__ || {};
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
