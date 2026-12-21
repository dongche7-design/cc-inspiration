// src/components/Button.tsx
import React from "react";

// src/components/Icon.tsx
import { jsx } from "react/jsx-runtime";
var iconBodies = {
  "search": '<path d="m21 21-4.34-4.34" />\n  <circle cx="11" cy="11" r="8" />',
  "x": '<path d="M18 6 6 18" />\n  <path d="m6 6 12 12" />',
  "check": '<path d="M20 6 9 17l-5-5" />',
  "plus": '<path d="M5 12h14" />\n  <path d="M12 5v14" />',
  "menu": '<path d="M4 5h16" />\n  <path d="M4 12h16" />\n  <path d="M4 19h16" />',
  "loader": '<path d="M21 12a9 9 0 1 1-6.219-8.56" />',
  "chevron-down": '<path d="m6 9 6 6 6-6" />',
  "chevron-right": '<path d="m9 18 6-6-6-6" />',
  "arrow-up-right": '<path d="M7 7h10v10" />\n  <path d="M7 17 17 7" />',
  "copy": '<rect width="14" height="14" x="8" y="8" rx="2" ry="2" />\n  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />',
  "download": '<path d="M12 15V3" />\n  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />\n  <path d="m7 10 5 5 5-5" />',
  "heart": '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />',
  "bookmark": '<path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />',
  "grid": '<rect width="7" height="7" x="3" y="3" rx="1" />\n  <rect width="7" height="7" x="14" y="3" rx="1" />\n  <rect width="7" height="7" x="14" y="14" rx="1" />\n  <rect width="7" height="7" x="3" y="14" rx="1" />',
  "list": '<path d="M3 5h.01" />\n  <path d="M3 12h.01" />\n  <path d="M3 19h.01" />\n  <path d="M8 5h13" />\n  <path d="M8 12h13" />\n  <path d="M8 19h13" />',
  "settings": '<path d="M14 17H5" />\n  <path d="M19 7h-9" />\n  <circle cx="17" cy="17" r="3" />\n  <circle cx="7" cy="7" r="3" />',
  "user": '<circle cx="12" cy="8" r="5" />\n  <path d="M20 21a8 8 0 0 0-16 0" />',
  "external-link": '<path d="M15 3h6v6" />\n  <path d="M10 14 21 3" />\n  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />',
  "alert-circle": '<circle cx="12" cy="12" r="10" />\n  <line x1="12" x2="12" y1="8" y2="12" />\n  <line x1="12" x2="12.01" y1="16" y2="16" />',
  "info": '<circle cx="12" cy="12" r="10" />\n  <path d="M12 16v-4" />\n  <path d="M12 8h.01" />',
  "check-circle": '<circle cx="12" cy="12" r="10" />\n  <path d="m16 9-5.5 5.5L8 12" />',
  "file-text": '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />\n  <path d="M14 2v5a1 1 0 0 0 1 1h5" />\n  <path d="M10 9H8" />\n  <path d="M16 13H8" />\n  <path d="M16 17H8" />',
  "globe": '<circle cx="12" cy="12" r="10" />\n  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />\n  <path d="M2 12h20" />',
  "code": '<path d="m16 18 6-6-6-6" />\n  <path d="m8 6-6 6 6 6" />',
  "more-horizontal": '<circle cx="12" cy="12" r="1" />\n  <circle cx="19" cy="12" r="1" />\n  <circle cx="5" cy="12" r="1" />',
  "filter": '<path d="M10 5H3" />\n  <path d="M12 19H3" />\n  <path d="M14 3v4" />\n  <path d="M16 17v4" />\n  <path d="M21 12h-9" />\n  <path d="M21 19h-5" />\n  <path d="M21 5h-7" />\n  <path d="M8 10v4" />\n  <path d="M8 12H3" />',
  "arrow-left": '<path d="m12 19-7-7 7-7" />\n  <path d="M19 12H5" />',
  "bell": '<path d="M10.268 21a2 2 0 0 0 3.464 0" />\n  <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />',
  "mail": '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />\n  <rect x="2" y="4" width="20" height="16" rx="2" />',
  "lock": '<circle cx="12" cy="16" r="1" />\n  <rect x="3" y="10" width="18" height="12" rx="2" />\n  <path d="M7 10V7a5 5 0 0 1 10 0v3" />',
  "eye": '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />\n  <circle cx="12" cy="12" r="3" />',
  "trash": '<path d="M10 11v6" />\n  <path d="M14 11v6" />\n  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />\n  <path d="M3 6h18" />\n  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />'
};
var iconNames = Object.keys(iconBodies);
function Icon({ name, size = 20, title, className = "", ...props }) {
  const labelled = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return /* @__PURE__ */ jsx("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": labelled ? void 0 : true, role: labelled ? "img" : void 0, "aria-label": props["aria-label"] || title, focusable: "false", ...props, className: `mb-icon ${className}`, dangerouslySetInnerHTML: { __html: iconBodies[name] } });
}

// src/components/Button.tsx
import { jsx as jsx2, jsxs } from "react/jsx-runtime";
var Button = React.forwardRef(function Button2({ variant = "primary", size = "md", loading = false, loadingLabel = "\u5904\u7406\u4E2D", disabled, children, className = "", type = "button", ...props }, ref) {
  return /* @__PURE__ */ jsxs("button", { ...props, ref, type, disabled: disabled || loading, "aria-busy": loading || void 0, className: `mb-button mb-button--${variant} mb-button--${size} ${className}`, children: [
    /* @__PURE__ */ jsx2("span", { "aria-hidden": loading || void 0, className: loading ? "mb-button__content mb-button__content--hidden" : "mb-button__content", children }),
    loading && /* @__PURE__ */ jsxs("span", { className: "mb-button__loading", children: [
      /* @__PURE__ */ jsx2(Icon, { name: "loader", className: "mb-spin" }),
      /* @__PURE__ */ jsx2("span", { className: "mb-sr-only", children: loadingLabel })
    ] })
  ] });
});
var IconButton = React.forwardRef(function IconButton2({ label, children, className = "", variant = "ghost", ...props }, ref) {
  return /* @__PURE__ */ jsx2(Button, { ...props, variant, ref, "aria-label": label, title: label, className: `mb-icon-button ${className}`, children });
});

// src/components/Card.tsx
import React2 from "react";
import { jsx as jsx3 } from "react/jsx-runtime";
var Card = React2.forwardRef(function Card2({ variant = "surface", selected = false, className = "", ...props }, ref) {
  return /* @__PURE__ */ jsx3("div", { ...props, ref, className: `mb-card mb-card--${variant} ${className}`, "data-selected": selected || void 0 });
});
function CardHeader({ className = "", ...props }) {
  return /* @__PURE__ */ jsx3("div", { ...props, className: `mb-card__header ${className}` });
}
function CardTitle({ className = "", ...props }) {
  return /* @__PURE__ */ jsx3("h3", { ...props, className: `mb-card__title ${className}` });
}
function CardDescription({ className = "", ...props }) {
  return /* @__PURE__ */ jsx3("p", { ...props, className: `mb-card__description ${className}` });
}
function CardContent({ className = "", ...props }) {
  return /* @__PURE__ */ jsx3("div", { ...props, className: `mb-card__content ${className}` });
}
function CardFooter({ className = "", ...props }) {
  return /* @__PURE__ */ jsx3("div", { ...props, className: `mb-card__footer ${className}` });
}
function Skeleton({ className = "", ...props }) {
  return /* @__PURE__ */ jsx3("div", { ...props, "aria-hidden": "true", className: `mb-skeleton ${className}` });
}

// src/components/SearchInput.tsx
import React3 from "react";
import { Fragment, jsx as jsx4, jsxs as jsxs2 } from "react/jsx-runtime";
var SearchInput = React3.forwardRef(function SearchInput2({ label, hideLabel = false, value, defaultValue = "", onValueChange, onSearch, loading = false, error, hint, clearLabel = "\u6E05\u7A7A\u641C\u7D22", containerClassName = "", className = "", id, disabled, onKeyDown, "aria-describedby": describedBy, ...props }, forwardedRef) {
  const generatedId = React3.useId();
  const inputId = id ?? `search-${generatedId}`;
  const inputRef = React3.useRef(null);
  React3.useImperativeHandle(forwardedRef, () => inputRef.current);
  const [internalValue, setInternalValue] = React3.useState(defaultValue);
  const currentValue = value ?? internalValue;
  const update = (nextValue) => {
    if (value === void 0) setInternalValue(nextValue);
    onValueChange?.(nextValue);
  };
  const message = error || hint;
  return /* @__PURE__ */ jsxs2("div", { className: `mb-search ${containerClassName}`, children: [
    /* @__PURE__ */ jsx4("label", { htmlFor: inputId, className: hideLabel ? "mb-sr-only" : "mb-search__label", children: label }),
    /* @__PURE__ */ jsxs2("div", { className: "mb-search__control", "data-disabled": disabled || void 0, "data-invalid": !!error || void 0, children: [
      /* @__PURE__ */ jsx4(Icon, { name: "search", className: "mb-search__prefix" }),
      /* @__PURE__ */ jsx4("input", { ...props, ref: inputRef, id: inputId, type: "search", value: currentValue, disabled, "aria-invalid": !!error || void 0, "aria-busy": loading || void 0, "aria-describedby": [describedBy, message ? `${inputId}-message` : ""].filter(Boolean).join(" ") || void 0, className: `mb-search__input ${className}`, onChange: (event) => update(event.target.value), onKeyDown: (event) => {
        onKeyDown?.(event);
        if (!event.defaultPrevented && event.key === "Enter" && !event.nativeEvent.isComposing && !loading) onSearch?.(currentValue);
      } }),
      /* @__PURE__ */ jsx4("span", { className: "mb-search__suffix", children: loading ? /* @__PURE__ */ jsxs2(Fragment, { children: [
        /* @__PURE__ */ jsx4(Icon, { name: "loader", className: "mb-spin" }),
        /* @__PURE__ */ jsx4("span", { className: "mb-sr-only", role: "status", children: "\u6B63\u5728\u641C\u7D22" })
      ] }) : currentValue && /* @__PURE__ */ jsx4(IconButton, { label: clearLabel, size: "sm", disabled, onClick: () => {
        update("");
        inputRef.current?.focus();
      }, children: /* @__PURE__ */ jsx4(Icon, { name: "x", size: 16 }) }) })
    ] }),
    message && /* @__PURE__ */ jsx4("p", { id: `${inputId}-message`, className: `mb-search__message ${error ? "mb-search__message--error" : ""}`, role: error ? "alert" : void 0, children: message })
  ] });
});

// src/components/Tabs.tsx
import React4 from "react";
import { jsx as jsx5 } from "react/jsx-runtime";
var TabsContext = React4.createContext(null);
function useTabs() {
  const context = React4.useContext(TabsContext);
  if (!context) throw new Error("Tabs \u5B50\u7EC4\u4EF6\u5FC5\u987B\u653E\u5728 <Tabs> \u5185\u3002");
  return context;
}
function tabId(baseId, value) {
  return `${baseId}-tab-${encodeURIComponent(value)}`;
}
function panelId(baseId, value) {
  return `${baseId}-panel-${encodeURIComponent(value)}`;
}
function Tabs({ value, defaultValue, onValueChange, activationMode = "automatic", children, className = "", ...props }) {
  const [internalValue, setInternalValue] = React4.useState(defaultValue);
  const baseId = React4.useId();
  const setValue = (nextValue) => {
    if (value === void 0) setInternalValue(nextValue);
    onValueChange?.(nextValue);
  };
  return /* @__PURE__ */ jsx5(TabsContext.Provider, { value: { value: value ?? internalValue, setValue, baseId, activationMode }, children: /* @__PURE__ */ jsx5("div", { ...props, className: `mb-tabs ${className}`, children }) });
}
function TabsList({ label, className = "", onKeyDown, ...props }) {
  const { activationMode } = useTabs();
  return /* @__PURE__ */ jsx5("div", { ...props, role: "tablist", "aria-label": label, "aria-orientation": "horizontal", className: `mb-tabs__list ${className}`, onKeyDown: (event) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    const items = Array.from(event.currentTarget.querySelectorAll('[role="tab"]:not(:disabled)'));
    const index = items.indexOf(event.target);
    if (index < 0 || !items.length) return;
    event.preventDefault();
    const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : (index + (event.key === "ArrowRight" ? 1 : -1) + items.length) % items.length;
    items.forEach((item, i) => {
      item.tabIndex = i === nextIndex ? 0 : -1;
    });
    items[nextIndex].focus();
    if (activationMode === "automatic") items[nextIndex].click();
  } });
}
var TabsTrigger = React4.forwardRef(function TabsTrigger2({ value, className = "", onClick, ...props }, ref) {
  const tabs = useTabs();
  const selected = tabs.value === value;
  return /* @__PURE__ */ jsx5("button", { ...props, ref, type: "button", role: "tab", id: tabId(tabs.baseId, value), "aria-controls": panelId(tabs.baseId, value), "aria-selected": selected, tabIndex: selected ? 0 : -1, className: `mb-tabs__trigger ${className}`, onClick: (event) => {
    onClick?.(event);
    if (!event.defaultPrevented) tabs.setValue(value);
  } });
});
function TabsPanel({ value, className = "", ...props }) {
  const tabs = useTabs();
  return /* @__PURE__ */ jsx5("div", { ...props, role: "tabpanel", tabIndex: 0, id: panelId(tabs.baseId, value), "aria-labelledby": tabId(tabs.baseId, value), hidden: tabs.value !== value, className: `mb-tabs__panel ${className}` });
}

// src/components/Badge.tsx
import { jsx as jsx6, jsxs as jsxs3 } from "react/jsx-runtime";
function Badge({ variant = "neutral", children, onDismiss, dismissLabel = "\u79FB\u9664\u6807\u7B7E", className = "", ...props }) {
  return /* @__PURE__ */ jsxs3("span", { ...props, className: `mb-badge mb-badge--${variant} ${className}`, children: [
    children,
    onDismiss && /* @__PURE__ */ jsx6("button", { type: "button", className: "mb-badge__dismiss", "aria-label": dismissLabel, onClick: onDismiss, children: /* @__PURE__ */ jsx6(Icon, { name: "x", size: 12 }) })
  ] });
}

// src/components/Header.tsx
import React5 from "react";
import { jsx as jsx7, jsxs as jsxs4 } from "react/jsx-runtime";
function Header({ brand, brandHref = "/", links = [], actions, navigationLabel = "\u4E3B\u5BFC\u822A", className = "", ...props }) {
  const [expanded, setExpanded] = React5.useState(false);
  const menuId = React5.useId();
  const triggerRef = React5.useRef(null);
  const navRef = React5.useRef(null);
  React5.useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const collapseOnDesktop = () => {
      if (media.matches) {
        if (document.activeElement === triggerRef.current) navRef.current?.querySelector("a")?.focus();
        setExpanded(false);
      } else if (navRef.current?.contains(document.activeElement)) {
        triggerRef.current?.focus();
      }
    };
    media.addEventListener("change", collapseOnDesktop);
    return () => media.removeEventListener("change", collapseOnDesktop);
  }, []);
  return /* @__PURE__ */ jsxs4("header", { ...props, className: `mb-header ${className}`, onKeyDown: (event) => {
    props.onKeyDown?.(event);
    if (!event.defaultPrevented && event.key === "Escape" && expanded) {
      setExpanded(false);
      triggerRef.current?.focus();
    }
  }, children: [
    /* @__PURE__ */ jsx7("a", { className: "mb-header__brand", href: brandHref, children: brand }),
    /* @__PURE__ */ jsx7(IconButton, { ref: triggerRef, className: "mb-header__toggle", label: expanded ? "\u5173\u95ED\u5BFC\u822A" : "\u6253\u5F00\u5BFC\u822A", "aria-expanded": expanded, "aria-controls": menuId, onClick: () => setExpanded(!expanded), children: /* @__PURE__ */ jsx7(Icon, { name: expanded ? "x" : "menu" }) }),
    /* @__PURE__ */ jsxs4("div", { id: menuId, className: "mb-header__menu", "data-expanded": expanded, children: [
      /* @__PURE__ */ jsx7("nav", { ref: navRef, "aria-label": navigationLabel, className: "mb-header__nav", children: links.map((link) => /* @__PURE__ */ jsx7("a", { href: link.href, "aria-current": link.current ? "page" : void 0, onClick: () => {
        setExpanded(false);
        if (!window.matchMedia("(min-width: 768px)").matches) triggerRef.current?.focus();
      }, children: link.label }, link.href)) }),
      actions && /* @__PURE__ */ jsx7("div", { className: "mb-header__actions", children: actions })
    ] })
  ] });
}

// src/components/Motion.tsx
import React6 from "react";

// src/motion/core.js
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

// src/components/Motion.tsx
import { jsx as jsx8, jsxs as jsxs5 } from "react/jsx-runtime";
var useClientLayoutEffect = typeof window === "undefined" ? React6.useEffect : React6.useLayoutEffect;
function HeroIntro({ children, className = "", replayKey = 0, ...props }) {
  const ref = React6.useRef(null);
  useClientLayoutEffect(() => {
    const controller = createHero(ref.current);
    return () => controller.destroy();
  }, [replayKey]);
  return /* @__PURE__ */ jsx8("section", { ...props, ref, "data-mb-hero": "", className: `mb-hero-intro ${className}`, children });
}
function HeroLine({ className = "", ...props }) {
  return /* @__PURE__ */ jsx8("span", { ...props, className: `mb-hero-line ${className}` });
}
function HeroSupport({ className = "", ...props }) {
  return /* @__PURE__ */ jsx8("div", { ...props, className: `mb-hero-support ${className}` });
}
function HeroIconSlot({ label, children }) {
  return /* @__PURE__ */ jsx8("span", { className: "mb-hero-slot", children: /* @__PURE__ */ jsx8("span", { className: "mb-hero-slot-inner", children: /* @__PURE__ */ jsx8("button", { className: "mb-icon-cycle", type: "button", "data-mb-cycle": "", "aria-label": label, children: React6.Children.map(children, (child, index) => /* @__PURE__ */ jsx8("span", { "data-mb-icon-layer": "", "aria-hidden": "true", children: child }, index)) }) }) });
}
function Reveal({ delay = 0, replayKey = 0, className = "", ...props }) {
  const ref = React6.useRef(null);
  useClientLayoutEffect(() => {
    const controller = createReveal(ref.current, { delay });
    return () => controller.destroy();
  }, [delay, replayKey]);
  return /* @__PURE__ */ jsx8("div", { ...props, ref, className });
}
function RevealGroup({ stagger = 100, replayKey = 0, children, className = "", ...props }) {
  return /* @__PURE__ */ jsx8("div", { ...props, className, children: React6.Children.map(children, (child, index) => /* @__PURE__ */ jsx8(Reveal, { delay: index * stagger, replayKey, children: child })) });
}
function MotionDeck({ value, preset = "page", instant = false, children, className = "", ...props }) {
  const ref = React6.useRef(null);
  const controller = React6.useRef(null);
  const keys = React6.Children.toArray(children).filter(React6.isValidElement).map((child) => child.props.value).join("|");
  useClientLayoutEffect(() => {
    controller.current = createSceneDeck(ref.current, { value, preset, controls: false });
    return () => {
      controller.current?.destroy();
      controller.current = null;
    };
  }, [keys, preset]);
  useClientLayoutEffect(() => {
    void controller.current?.go(value, { instant });
  }, [value, instant, keys, preset]);
  return /* @__PURE__ */ jsx8("div", { ...props, ref, "data-mb-deck": "", className: `mb-motion-deck ${className}`, children: /* @__PURE__ */ jsx8("div", { className: "mb-scene-stack", children }) });
}
function MotionScene({ value, className = "", ...props }) {
  return /* @__PURE__ */ jsx8("div", { ...props, "data-mb-scene": value, className: `mb-scene ${className}` });
}
function PageTransition({ pageKey, children, focusHeading = true, instant = false, className = "", ...props }) {
  const ref = React6.useRef(null);
  const last = React6.useRef({ key: pageKey, children });
  const [previous, setPrevious] = React6.useState(null);
  useClientLayoutEffect(() => {
    if (last.current.key !== pageKey) setPrevious(last.current);
    last.current = { key: pageKey, children };
  }, [pageKey, children]);
  useClientLayoutEffect(() => {
    const deck = createSceneDeck(ref.current, { value: previous?.key ?? pageKey, controls: false });
    let active = true;
    if (previous && previous.key !== pageKey) void deck.go(pageKey, { focus: focusHeading, instant }).then(() => {
      if (active) setPrevious(null);
    });
    return () => {
      active = false;
      deck.destroy();
    };
  }, [previous, pageKey, focusHeading, instant]);
  return /* @__PURE__ */ jsx8("div", { ...props, ref, "data-mb-deck": "", className: `mb-motion-deck ${className}`, children: /* @__PURE__ */ jsxs5("div", { className: "mb-scene-stack", children: [
    previous && previous.key !== pageKey && /* @__PURE__ */ jsx8(MotionScene, { value: previous.key, children: previous.children }, previous.key),
    /* @__PURE__ */ jsx8(MotionScene, { value: pageKey, children }, pageKey)
  ] }) });
}
function LoadGate({ loading, label = "\u6B63\u5728\u51C6\u5907\u5185\u5BB9", maxWait = 1e4, children, className = "", ...props }) {
  const ref = React6.useRef(null);
  const controller = React6.useRef(null);
  useClientLayoutEffect(() => {
    controller.current = createLoadGate(ref.current, { maxWait });
    return () => {
      controller.current?.destroy();
      controller.current = null;
    };
  }, [maxWait]);
  useClientLayoutEffect(() => {
    if (loading) controller.current?.start();
    else void controller.current?.ready();
  }, [loading, maxWait]);
  return /* @__PURE__ */ jsxs5("div", { ...props, ref, className: `mb-load-gate ${className}`, "data-mb-load-gate": "", children: [
    /* @__PURE__ */ jsxs5("div", { className: "mb-page-loader", "data-mb-loader": "", hidden: true, role: "status", tabIndex: -1, children: [
      /* @__PURE__ */ jsxs5("div", { className: "mb-loader-dots", "aria-hidden": "true", children: [
        /* @__PURE__ */ jsx8("span", {}),
        /* @__PURE__ */ jsx8("span", { style: { "--mb-dot": 1 } }),
        /* @__PURE__ */ jsx8("span", { style: { "--mb-dot": 2 } })
      ] }),
      /* @__PURE__ */ jsx8("span", { className: "mb-loader-label", children: label })
    ] }),
    /* @__PURE__ */ jsx8("div", { "data-mb-load-content": "", children })
  ] });
}

// src/components/Layouts.tsx
import { jsx as jsx9 } from "react/jsx-runtime";
function FeatureGrid({ className = "", ...props }) {
  return /* @__PURE__ */ jsx9("div", { ...props, className: `mb-feature-grid ${className}` });
}
function FeatureTile({ wide = false, className = "", ...props }) {
  return /* @__PURE__ */ jsx9("article", { ...props, "data-mb-span": wide ? "wide" : void 0, className: `mb-feature-tile ${className}` });
}
function FeatureSplit({ reverse = false, className = "", ...props }) {
  return /* @__PURE__ */ jsx9("section", { ...props, "data-mb-reverse": reverse, className: `mb-feature-split ${className}` });
}
function StoryRail({ className = "", ...props }) {
  return /* @__PURE__ */ jsx9("div", { ...props, className: `mb-story-rail ${className}` });
}
function StoryCard({ className = "", ...props }) {
  return /* @__PURE__ */ jsx9("article", { ...props, className: `mb-story-card ${className}` });
}
export {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  FeatureGrid,
  FeatureSplit,
  FeatureTile,
  Header,
  HeroIconSlot,
  HeroIntro,
  HeroLine,
  HeroSupport,
  Icon,
  IconButton,
  LoadGate,
  MotionDeck,
  MotionScene,
  PageTransition,
  Reveal,
  RevealGroup,
  SearchInput,
  Skeleton,
  StoryCard,
  StoryRail,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTrigger,
  iconNames
};
//# sourceMappingURL=index.js.map
