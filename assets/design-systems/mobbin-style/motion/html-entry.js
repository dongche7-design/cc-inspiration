import { createHero, createIconCycle, createReveal, createSceneDeck, createLoadGate, reducedMotion } from './core.js';
const controllers = new WeakMap();
const matches = (root, selector) => [root.matches?.(selector) ? root : null, ...root.querySelectorAll(selector)].filter(Boolean);
export function init(root = document) {
  const definitions = [
    ['[data-mb-hero]', node => createHero(node)],
    ['[data-mb-reveal]', node => {
      const group = node.closest('[data-mb-reveal-group]');
      const siblings = group ? [...group.querySelectorAll('[data-mb-reveal]')].filter(item => item.closest('[data-mb-reveal-group]') === group) : [];
      return createReveal(node, { delay: Number(node.dataset.mbDelay ?? (Math.max(0, siblings.indexOf(node)) * Number(group?.dataset.mbStagger ?? 100))) });
    }],
    ['[data-mb-deck]', node => createSceneDeck(node)],
    ['[data-mb-load-gate]', node => {
      const gate = createLoadGate(node);
      if (node.dataset.mbAutoLoad === 'true') gate.waitFor(Promise.all([document.fonts?.ready, document.readyState === 'complete' ? Promise.resolve() : new Promise(resolve => window.addEventListener('load', resolve, { once: true }))]));
      return gate;
    }],
    ['[data-mb-cycle]', node => node.closest('[data-mb-hero]') ? null : createIconCycle(node)]
  ];
  for (const [selector, create] of definitions) for (const node of matches(root, selector)) {
    if (controllers.has(node)) continue;
    const controller = create(node); if (controller) controllers.set(node, controller);
  }
}
export function controller(node) { return controllers.get(node); }
export function destroy(root) { for (const node of matches(root, '[data-mb-hero],[data-mb-reveal],[data-mb-deck],[data-mb-load-gate],[data-mb-cycle]')) { controllers.get(node)?.destroy(); controllers.delete(node); } }
window.MobbinMotion = { version: '1.1.0', init, controller, destroy, createHero, createReveal, createSceneDeck, createLoadGate, reducedMotion };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => init(), { once: true }); else init();
