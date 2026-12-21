(() => {
  // designs/mobbin-motion-kit/core.js
  function reducedMotion(node) {
    return node.closest('[data-mb-reduced="true"]') !== null || Boolean(node.ownerDocument.defaultView?.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  }
  function observePreferences(node, callback) {
    const media = node.ownerDocument.defaultView?.matchMedia?.("(prefers-reduced-motion: reduce)");
    media?.addEventListener("change", callback);
    const observer = typeof MutationObserver === "undefined" ? null : new MutationObserver(callback);
    const scope = node.closest("[data-mb-motion-scope]") || node.ownerDocument.documentElement;
    observer?.observe(scope, { attributes: true, attributeFilter: ["data-mb-reduced"] });
    return () => {
      media?.removeEventListener("change", callback);
      observer?.disconnect();
    };
  }
  function tween(node, frames, options) {
    if (reducedMotion(node) || !node.animate) return { finished: Promise.resolve(), cancel() {
    } };
    const animation = node.animate(frames, { fill: "both", ...options });
    return { finished: animation.finished.catch(() => {
    }), cancel: () => animation.cancel() };
  }
  function dispatch(node, name, detail) {
    node.dispatchEvent(new CustomEvent(name, { bubbles: true, detail }));
  }
  function createReveal(node, options = {}) {
    let observer;
    let animation;
    let destroyed = false;
    let visible = false;
    const duration = options.duration ?? 1e3, delay = options.delay ?? 0;
    function finish() {
      visible = true;
      observer?.disconnect();
      animation?.cancel();
      node.dataset.mbRevealState = "visible";
    }
    function show(instant = false) {
      if (destroyed || visible) return;
      visible = true;
      observer?.disconnect();
      node.dataset.mbRevealState = "visible";
      if (!instant && !reducedMotion(node)) {
        animation = tween(node, [{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "translateY(0)" }], { duration, delay, easing: "cubic-bezier(0.19,1,0.22,1)" });
        const pending = animation;
        pending.finished.then(() => pending.cancel());
      }
    }
    function replay() {
      observer?.disconnect();
      animation?.cancel();
      visible = false;
      if (reducedMotion(node) || typeof IntersectionObserver === "undefined") {
        finish();
        return;
      }
      node.dataset.mbRevealState = "pending";
      observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) show();
      }, { threshold: options.threshold ?? 0.2 });
      observer.observe(node);
    }
    const onFocus = finish;
    node.addEventListener("focusin", onFocus);
    const stopPreferences = observePreferences(node, () => {
      if (reducedMotion(node)) finish();
    });
    replay();
    return { replay, finish, destroy() {
      destroyed = true;
      observer?.disconnect();
      animation?.cancel();
      stopPreferences();
      node.removeEventListener("focusin", onFocus);
      delete node.dataset.mbRevealState;
    } };
  }
  function createIconCycle(node, options = {}) {
    const layers = [...node.querySelectorAll("[data-mb-icon-layer]")];
    let index = 0;
    let timer;
    let animations = [];
    let inView = true;
    let hovering = false;
    let destroyed = false;
    const delay = options.firstDelay ?? 2540, interval = options.interval ?? 2040;
    const clear = () => {
      clearTimeout(timer);
      animations.forEach((animation) => animation.cancel());
      animations = [];
    };
    function schedule(wait = interval) {
      clearTimeout(timer);
      if (options.autoplay === false || destroyed || layers.length < 2 || !inView || hovering || node.ownerDocument.hidden || reducedMotion(node)) return;
      timer = setTimeout(() => {
        advance();
        schedule();
      }, wait);
    }
    function advance(instant = false) {
      if (layers.length < 2) return;
      clear();
      const previous = layers[index];
      index = (index + 1) % layers.length;
      const next = layers[index];
      layers.forEach((layer, position) => {
        layer.dataset.active = String(position === index);
      });
      if (!instant && !reducedMotion(node)) {
        animations = [
          tween(previous, [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.78)" }], { duration: 240, easing: "ease-out" }),
          tween(next, [{ opacity: 0, transform: "scale(.72)", offset: 0 }, { opacity: 1, transform: "scale(1.02)", offset: 0.45 }, { opacity: 1, transform: "scale(.995)", offset: 0.68 }, { opacity: 1, transform: "scale(1.001)", offset: 0.85 }, { opacity: 1, transform: "scale(1)", offset: 1 }], { duration: 440, easing: "ease-out" })
        ];
        const pending = animations;
        Promise.all(pending.map((animation) => animation.finished)).then(() => pending.forEach((animation) => animation.cancel()));
      }
    }
    layers.forEach((layer, position) => {
      layer.dataset.active = String(position === index);
      layer.setAttribute("aria-hidden", "true");
    });
    const click = (event) => {
      advance(event.detail === 0);
      schedule();
    };
    const pause = () => {
      hovering = true;
      clearTimeout(timer);
    };
    const resume = () => {
      hovering = false;
      schedule();
    };
    const visibility = () => node.ownerDocument.hidden ? clearTimeout(timer) : schedule();
    node.addEventListener("click", click);
    node.addEventListener("pointerenter", pause);
    node.addEventListener("pointerleave", resume);
    node.addEventListener("focusin", pause);
    node.addEventListener("focusout", resume);
    node.ownerDocument.addEventListener("visibilitychange", visibility);
    const stopPreferences = observePreferences(node, () => {
      clear();
      schedule();
    });
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver((entries) => {
      inView = entries.some((entry) => entry.isIntersecting);
      if (inView) schedule(delay);
      else clearTimeout(timer);
    });
    observer?.observe(node);
    schedule(delay);
    return { next: () => {
      advance();
      schedule();
    }, destroy() {
      destroyed = true;
      clear();
      observer?.disconnect();
      stopPreferences();
      node.removeEventListener("click", click);
      node.removeEventListener("pointerenter", pause);
      node.removeEventListener("pointerleave", resume);
      node.removeEventListener("focusin", pause);
      node.removeEventListener("focusout", resume);
      node.ownerDocument.removeEventListener("visibilitychange", visibility);
    } };
  }
  function createHero(node) {
    let destroyed = false;
    let cycles = [];
    let timer;
    let nextCycle = 0;
    let paused = false;
    let inView = true;
    const slots = [...node.querySelectorAll("[data-mb-cycle]")];
    node.querySelectorAll(".mb-hero-line").forEach((line, index) => line.style.setProperty("--mb-line-index", String(index)));
    node.querySelectorAll(".mb-hero-slot").forEach((slot, index) => slot.style.setProperty("--mb-slot-index", String(index)));
    function replay() {
      if (destroyed) return;
      clearTimeout(timer);
      cycles.forEach((cycle) => cycle.destroy());
      cycles = [];
      nextCycle = 0;
      delete node.dataset.mbHeroState;
      void node.offsetWidth;
      node.dataset.mbHeroState = reducedMotion(node) ? "static" : "playing";
      cycles = slots.map((cycle) => createIconCycle(cycle, { autoplay: false }));
      schedule(2540);
    }
    function schedule(delay = 2040) {
      clearTimeout(timer);
      if (destroyed || paused || !inView || !cycles.length || node.ownerDocument.hidden || reducedMotion(node)) return;
      timer = setTimeout(() => {
        cycles[nextCycle % cycles.length].next();
        nextCycle++;
        schedule();
      }, delay);
    }
    const pause = () => {
      paused = true;
      clearTimeout(timer);
    };
    const resume = () => {
      paused = false;
      schedule();
    };
    const visibility = () => node.ownerDocument.hidden ? clearTimeout(timer) : schedule();
    slots.forEach((slot) => {
      slot.addEventListener("pointerenter", pause);
      slot.addEventListener("pointerleave", resume);
      slot.addEventListener("focusin", pause);
      slot.addEventListener("focusout", resume);
    });
    node.ownerDocument.addEventListener("visibilitychange", visibility);
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver((entries) => {
      inView = entries.some((entry) => entry.isIntersecting);
      if (inView) schedule(nextCycle === 0 ? 2540 : 2040);
      else clearTimeout(timer);
    });
    observer?.observe(node);
    const stopPreferences = observePreferences(node, replay);
    replay();
    return { replay, destroy() {
      destroyed = true;
      clearTimeout(timer);
      cycles.forEach((cycle) => cycle.destroy());
      stopPreferences();
      observer?.disconnect();
      node.ownerDocument.removeEventListener("visibilitychange", visibility);
      slots.forEach((slot) => {
        slot.removeEventListener("pointerenter", pause);
        slot.removeEventListener("pointerleave", resume);
        slot.removeEventListener("focusin", pause);
        slot.removeEventListener("focusout", resume);
      });
      delete node.dataset.mbHeroState;
    } };
  }
  function createSceneDeck(node, options = {}) {
    const scenes = [...node.querySelectorAll("[data-mb-scene]")].filter((scene) => scene.closest("[data-mb-deck]") === node);
    let animations = [];
    let revision = 0;
    let destroyed = false;
    let value = options.value ?? node.dataset.mbValue ?? scenes.find((scene) => !scene.hidden)?.dataset.mbScene;
    if (!scenes.some((scene) => scene.dataset.mbScene === value)) value = scenes[0]?.dataset.mbScene;
    const setInactive = (scene, inactive) => {
      scene.setAttribute("aria-hidden", String(inactive));
      scene.inert = inactive;
      scene.toggleAttribute("inert", inactive);
    };
    function settle() {
      animations.forEach((animation) => animation.cancel());
      animations = [];
      scenes.forEach((scene) => {
        const inactive = scene.dataset.mbScene !== value;
        scene.hidden = inactive;
        setInactive(scene, inactive);
      });
      node.setAttribute("aria-busy", "false");
    }
    function focusScene(scene) {
      const heading = scene.querySelector("[data-mb-scene-focus],h1,h2,h3") || scene;
      const previous = heading.getAttribute("tabindex");
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      if (previous === null) heading.removeAttribute("tabindex");
      else heading.setAttribute("tabindex", previous);
    }
    async function go(nextValue, settings = {}) {
      nextValue = String(nextValue);
      const next = scenes.find((scene) => scene.dataset.mbScene === String(nextValue));
      if (destroyed || !next || nextValue === value) return false;
      const previous = scenes.find((scene) => scene.dataset.mbScene === value);
      const from = value, previousIndex = scenes.indexOf(previous), nextIndex = scenes.indexOf(next);
      const request = ++revision;
      const direction = settings.direction ?? (nextIndex >= previousIndex ? 1 : -1);
      animations.forEach((animation) => animation.cancel());
      animations = [];
      value = String(nextValue);
      node.dataset.mbValue = value;
      scenes.forEach((scene) => {
        scene.hidden = scene !== previous && scene !== next;
        setInactive(scene, scene !== next);
      });
      const mustMoveFocus = previous?.contains(node.ownerDocument.activeElement) || settings.focus;
      if (mustMoveFocus) focusScene(next);
      dispatch(node, "mb:scenechange", { from, value, direction });
      if (settings.instant || reducedMotion(node) || !next.animate) {
        settle();
        dispatch(node, "mb:sceneend", { value });
        return true;
      }
      node.setAttribute("aria-busy", "true");
      const showcase = (options.preset ?? node.dataset.mbPreset) === "showcase";
      const duration = options.duration ?? (showcase ? 500 : 360);
      const easing = showcase ? "cubic-bezier(0.22,1,0.36,1)" : "cubic-bezier(0.32,0.72,0,1)";
      const inTransform = showcase ? "translateY(8px) scale(.98)" : `translateX(${24 * direction}px)`;
      const outTransform = showcase ? "translateY(-8px) scale(.98)" : `translateX(${-12 * direction}px)`;
      animations = [tween(next, [{ opacity: 0, transform: inTransform }, { opacity: 1, transform: "none" }], { duration, easing })];
      if (previous) animations.push(tween(previous, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: outTransform }], { duration: showcase ? duration : Math.min(180, duration), easing: "ease-out" }));
      const pending = animations;
      await Promise.all(pending.map((animation) => animation.finished));
      if (destroyed || request !== revision) return false;
      settle();
      dispatch(node, "mb:sceneend", { value });
      return true;
    }
    const click = (event) => {
      const control = event.target.closest("[data-mb-go]");
      if (event.defaultPrevented || !control || control.closest("[data-mb-deck]") !== node || control.disabled) return;
      if (control.tagName === "A") return;
      const target = control.dataset.mbGo;
      const index = scenes.findIndex((scene) => scene.dataset.mbScene === value);
      const next = target === "next" ? scenes[index + 1] : target === "previous" ? scenes[index - 1] : scenes.find((scene) => scene.dataset.mbScene === target);
      if (next) go(next.dataset.mbScene, { instant: event.detail === 0, focus: control.dataset.mbFocus === "true" });
    };
    const stopPreferences = observePreferences(node, () => {
      if (reducedMotion(node)) {
        revision++;
        settle();
      }
    });
    node.dataset.mbValue = value ?? "";
    settle();
    if (options.controls !== false) node.addEventListener("click", click);
    return { go, get value() {
      return value;
    }, destroy() {
      destroyed = true;
      revision++;
      settle();
      stopPreferences();
      node.removeEventListener("click", click);
    } };
  }
  function createLoadGate(node, options = {}) {
    const overlay = node.querySelector("[data-mb-loader]"), content = node.querySelector("[data-mb-load-content]");
    let timeout;
    let animation;
    let version = 0;
    let destroyed = false;
    let restoreFocus;
    function unlock() {
      clearTimeout(timeout);
      animation?.cancel();
      if (overlay) overlay.hidden = true;
      if (content) {
        content.inert = false;
        content.removeAttribute("inert");
        content.removeAttribute("aria-busy");
      }
      node.dataset.mbLoadState = "ready";
      if (restoreFocus?.isConnected) restoreFocus.focus({ preventScroll: true });
      restoreFocus = null;
    }
    function start() {
      if (destroyed) return;
      version++;
      clearTimeout(timeout);
      animation?.cancel();
      node.dataset.mbLoadState = "loading";
      if (overlay) overlay.hidden = false;
      if (content) {
        if (content.contains(node.ownerDocument.activeElement)) {
          restoreFocus = node.ownerDocument.activeElement;
          overlay?.focus({ preventScroll: true });
        }
        content.inert = true;
        content.setAttribute("inert", "");
        content.setAttribute("aria-busy", "true");
      }
      timeout = setTimeout(() => {
        dispatch(node, "mb:loadtimeout", {});
        ready();
      }, options.maxWait ?? 1e4);
    }
    async function ready() {
      if (destroyed || node.dataset.mbLoadState === "ready") return;
      const request = ++version;
      clearTimeout(timeout);
      node.dataset.mbLoadState = "leaving";
      if (overlay) {
        animation = tween(overlay, [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(-12px)" }], { duration: options.exitDuration ?? 280, easing: "cubic-bezier(0.32,0.72,0,1)" });
        await animation.finished;
      }
      if (destroyed || request !== version) return;
      unlock();
      dispatch(node, "mb:ready", {});
    }
    async function waitFor(promise) {
      start();
      const request = version;
      await Promise.resolve(promise).catch((error) => dispatch(node, "mb:loaderror", { error }));
      if (request === version && !destroyed) await ready();
    }
    const stopPreferences = observePreferences(node, () => {
      if (reducedMotion(node) && node.dataset.mbLoadState === "leaving") {
        version++;
        unlock();
        dispatch(node, "mb:ready", {});
      }
    });
    unlock();
    return { start, ready, waitFor, destroy() {
      destroyed = true;
      version++;
      stopPreferences();
      unlock();
    } };
  }

  // designs/mobbin-motion-kit/html-entry.js
  var controllers = /* @__PURE__ */ new WeakMap();
  var matches = (root, selector) => [root.matches?.(selector) ? root : null, ...root.querySelectorAll(selector)].filter(Boolean);
  function init(root = document) {
    const definitions = [
      ["[data-mb-hero]", (node) => createHero(node)],
      ["[data-mb-reveal]", (node) => {
        const group = node.closest("[data-mb-reveal-group]");
        const siblings = group ? [...group.querySelectorAll("[data-mb-reveal]")].filter((item) => item.closest("[data-mb-reveal-group]") === group) : [];
        return createReveal(node, { delay: Number(node.dataset.mbDelay ?? Math.max(0, siblings.indexOf(node)) * Number(group?.dataset.mbStagger ?? 100)) });
      }],
      ["[data-mb-deck]", (node) => createSceneDeck(node)],
      ["[data-mb-load-gate]", (node) => {
        const gate = createLoadGate(node);
        if (node.dataset.mbAutoLoad === "true") gate.waitFor(Promise.all([document.fonts?.ready, document.readyState === "complete" ? Promise.resolve() : new Promise((resolve) => window.addEventListener("load", resolve, { once: true }))]));
        return gate;
      }],
      ["[data-mb-cycle]", (node) => node.closest("[data-mb-hero]") ? null : createIconCycle(node)]
    ];
    for (const [selector, create] of definitions) for (const node of matches(root, selector)) {
      if (controllers.has(node)) continue;
      const controller2 = create(node);
      if (controller2) controllers.set(node, controller2);
    }
  }
  function controller(node) {
    return controllers.get(node);
  }
  function destroy(root) {
    for (const node of matches(root, "[data-mb-hero],[data-mb-reveal],[data-mb-deck],[data-mb-load-gate],[data-mb-cycle]")) {
      controllers.get(node)?.destroy();
      controllers.delete(node);
    }
  }
  window.MobbinMotion = { version: "1.1.0", init, controller, destroy, createHero, createReveal, createSceneDeck, createLoadGate, reducedMotion };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => init(), { once: true });
  else init();
})();
