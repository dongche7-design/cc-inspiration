// inputs/kit/view.jsx
import React, { useState as state } from "react";

// inputs/kit/icons.json
var icons_default = {
  send: [
    [
      "path",
      {
        d: "M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"
      }
    ],
    [
      "path",
      {
        d: "M20.7 3.3 9.34 14.66"
      }
    ]
  ],
  x: [
    [
      "path",
      {
        d: "M18 6 6 18"
      }
    ],
    [
      "path",
      {
        d: "m6 6 12 12"
      }
    ]
  ],
  plus: [
    [
      "path",
      {
        d: "M5 12h14"
      }
    ],
    [
      "path",
      {
        d: "M12 5v14"
      }
    ]
  ],
  ellipsis: [
    [
      "circle",
      {
        cx: "12",
        cy: "12",
        r: "1"
      }
    ],
    [
      "circle",
      {
        cx: "19",
        cy: "12",
        r: "1"
      }
    ],
    [
      "circle",
      {
        cx: "5",
        cy: "12",
        r: "1"
      }
    ]
  ],
  heart: [
    [
      "path",
      {
        d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"
      }
    ]
  ],
  search: [
    [
      "path",
      {
        d: "m21 21-4.34-4.34"
      }
    ],
    [
      "circle",
      {
        cx: "11",
        cy: "11",
        r: "8"
      }
    ]
  ],
  "arrow-left": [
    [
      "path",
      {
        d: "m12 19-7-7 7-7"
      }
    ],
    [
      "path",
      {
        d: "M19 12H5"
      }
    ]
  ],
  clapperboard: [
    [
      "path",
      {
        d: "m12.296 3.464 3.02 3.956"
      }
    ],
    [
      "path",
      {
        d: "M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"
      }
    ],
    [
      "path",
      {
        d: "M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
      }
    ],
    [
      "path",
      {
        d: "m6.18 5.276 3.1 3.899"
      }
    ]
  ],
  "repeat-2": [
    [
      "path",
      {
        d: "m2 9 3-3 3 3"
      }
    ],
    [
      "path",
      {
        d: "M13 18H7a2 2 0 0 1-2-2V6"
      }
    ],
    [
      "path",
      {
        d: "m22 15-3 3-3-3"
      }
    ],
    [
      "path",
      {
        d: "M11 6h6a2 2 0 0 1 2 2v10"
      }
    ]
  ],
  house: [
    [
      "path",
      {
        d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"
      }
    ],
    [
      "path",
      {
        d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
      }
    ]
  ],
  "eye-off": [
    [
      "path",
      {
        d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49"
      }
    ],
    [
      "path",
      {
        d: "M14.084 14.158a3 3 0 0 1-4.242-4.242"
      }
    ],
    [
      "path",
      {
        d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"
      }
    ],
    [
      "path",
      {
        d: "m2 2 20 20"
      }
    ]
  ],
  "message-circle": [
    [
      "path",
      {
        d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"
      }
    ]
  ],
  bookmark: [
    [
      "path",
      {
        d: "M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"
      }
    ]
  ],
  "sliders-horizontal": [
    [
      "path",
      {
        d: "M10 5H3"
      }
    ],
    [
      "path",
      {
        d: "M12 19H3"
      }
    ],
    [
      "path",
      {
        d: "M14 3v4"
      }
    ],
    [
      "path",
      {
        d: "M16 17v4"
      }
    ],
    [
      "path",
      {
        d: "M21 12h-9"
      }
    ],
    [
      "path",
      {
        d: "M21 19h-5"
      }
    ],
    [
      "path",
      {
        d: "M21 5h-7"
      }
    ],
    [
      "path",
      {
        d: "M8 10v4"
      }
    ],
    [
      "path",
      {
        d: "M8 12H3"
      }
    ]
  ],
  "chevron-down": [
    [
      "path",
      {
        d: "m6 9 6 6 6-6"
      }
    ]
  ],
  "chevron-right": [
    [
      "path",
      {
        d: "m9 18 6-6-6-6"
      }
    ]
  ],
  check: [
    [
      "path",
      {
        d: "M20 6 9 17l-5-5"
      }
    ]
  ],
  "plus-circle": [
    [
      "circle",
      {
        cx: "12",
        cy: "12",
        r: "10"
      }
    ],
    [
      "path",
      {
        d: "M8 12h8"
      }
    ],
    [
      "path",
      {
        d: "M12 8v8"
      }
    ]
  ],
  "volume-x": [
    [
      "path",
      {
        d: "M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"
      }
    ],
    [
      "path",
      {
        d: "m16.5 14.5 5-5"
      }
    ],
    [
      "path",
      {
        d: "m16.5 9.5 5 5"
      }
    ]
  ],
  "circle-user-round": [
    [
      "path",
      {
        d: "M17.925 20.056a6 6 0 0 0-11.851.001"
      }
    ],
    [
      "circle",
      {
        cx: "12",
        cy: "11",
        r: "4"
      }
    ],
    [
      "circle",
      {
        cx: "12",
        cy: "12",
        r: "10"
      }
    ]
  ],
  "at-sign": [
    [
      "circle",
      {
        cx: "12",
        cy: "12",
        r: "4"
      }
    ],
    [
      "path",
      {
        d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"
      }
    ]
  ],
  music: [
    [
      "path",
      {
        d: "M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19"
      }
    ],
    [
      "circle",
      {
        cx: "18",
        cy: "16",
        r: "3"
      }
    ],
    [
      "circle",
      {
        cx: "6",
        cy: "19",
        r: "3"
      }
    ]
  ],
  type: [
    [
      "path",
      {
        d: "M12 4v16"
      }
    ],
    [
      "path",
      {
        d: "M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"
      }
    ],
    [
      "path",
      {
        d: "M9 20h6"
      }
    ]
  ],
  layers: [
    [
      "path",
      {
        d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"
      }
    ],
    [
      "path",
      {
        d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"
      }
    ],
    [
      "path",
      {
        d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"
      }
    ]
  ],
  "arrow-right": [
    [
      "path",
      {
        d: "M5 12h14"
      }
    ],
    [
      "path",
      {
        d: "m12 5 7 7-7 7"
      }
    ]
  ],
  mic: [
    [
      "path",
      {
        d: "M12 19v3"
      }
    ],
    [
      "path",
      {
        d: "M19 10v2a7 7 0 0 1-14 0v-2"
      }
    ],
    [
      "rect",
      {
        x: "9",
        y: "2",
        width: "6",
        height: "13",
        rx: "3"
      }
    ]
  ],
  video: [
    [
      "path",
      {
        d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"
      }
    ],
    [
      "rect",
      {
        x: "2",
        y: "6",
        width: "14",
        height: "12",
        rx: "2"
      }
    ]
  ],
  "refresh-cw": [
    [
      "path",
      {
        d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"
      }
    ],
    [
      "path",
      {
        d: "M21 3v5h-5"
      }
    ],
    [
      "path",
      {
        d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"
      }
    ],
    [
      "path",
      {
        d: "M8 16H3v5"
      }
    ]
  ],
  smile: [
    [
      "path",
      {
        d: "M15 10V9"
      }
    ],
    [
      "path",
      {
        d: "M16.472 15a6 6 0 0 1-8.943 0"
      }
    ],
    [
      "path",
      {
        d: "M9 10V9"
      }
    ],
    [
      "circle",
      {
        cx: "12",
        cy: "12",
        r: "10"
      }
    ]
  ],
  users: [
    [
      "path",
      {
        d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
      }
    ],
    [
      "path",
      {
        d: "M16 3.128a4 4 0 0 1 0 7.744"
      }
    ],
    [
      "path",
      {
        d: "M22 21v-2a4 4 0 0 0-3-3.87"
      }
    ],
    [
      "circle",
      {
        cx: "9",
        cy: "7",
        r: "4"
      }
    ]
  ],
  "arrow-up": [
    [
      "path",
      {
        d: "m5 12 7-7 7 7"
      }
    ],
    [
      "path",
      {
        d: "M12 19V5"
      }
    ]
  ],
  "square-pen": [
    [
      "path",
      {
        d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
      }
    ],
    [
      "path",
      {
        d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"
      }
    ]
  ],
  phone: [
    [
      "path",
      {
        d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"
      }
    ]
  ],
  "thumbs-up": [
    [
      "path",
      {
        d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88"
      }
    ],
    [
      "path",
      {
        d: "M7 10v12"
      }
    ]
  ],
  "thumbs-down": [
    [
      "path",
      {
        d: "M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88"
      }
    ],
    [
      "path",
      {
        d: "M17 14V2"
      }
    ]
  ],
  menu: [
    [
      "path",
      {
        d: "M4 5h16"
      }
    ],
    [
      "path",
      {
        d: "M4 12h16"
      }
    ],
    [
      "path",
      {
        d: "M4 19h16"
      }
    ]
  ],
  "grid-3x3": [
    [
      "rect",
      {
        width: "18",
        height: "18",
        x: "3",
        y: "3",
        rx: "2"
      }
    ],
    [
      "path",
      {
        d: "M3 9h18"
      }
    ],
    [
      "path",
      {
        d: "M3 15h18"
      }
    ],
    [
      "path",
      {
        d: "M9 3v18"
      }
    ],
    [
      "path",
      {
        d: "M15 3v18"
      }
    ]
  ],
  "user-round-plus": [
    [
      "path",
      {
        d: "M2 21a8 8 0 0 1 13.292-6"
      }
    ],
    [
      "circle",
      {
        cx: "10",
        cy: "8",
        r: "5"
      }
    ],
    [
      "path",
      {
        d: "M19 16v6"
      }
    ],
    [
      "path",
      {
        d: "M22 19h-6"
      }
    ]
  ],
  "trending-up": [
    [
      "path",
      {
        d: "M16 7h6v6"
      }
    ],
    [
      "path",
      {
        d: "m22 7-8.5 8.5-5-5L2 17"
      }
    ]
  ],
  info: [
    [
      "circle",
      {
        cx: "12",
        cy: "12",
        r: "10"
      }
    ],
    [
      "path",
      {
        d: "M12 16v-4"
      }
    ],
    [
      "path",
      {
        d: "M12 8h.01"
      }
    ]
  ],
  archive: [
    [
      "rect",
      {
        width: "20",
        height: "5",
        x: "2",
        y: "3",
        rx: "1"
      }
    ],
    [
      "path",
      {
        d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"
      }
    ],
    [
      "path",
      {
        d: "M10 12h4"
      }
    ]
  ],
  activity: [
    [
      "path",
      {
        d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"
      }
    ]
  ],
  bell: [
    [
      "path",
      {
        d: "M10.268 21a2 2 0 0 0 3.464 0"
      }
    ],
    [
      "path",
      {
        d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"
      }
    ]
  ],
  clock: [
    [
      "circle",
      {
        cx: "12",
        cy: "12",
        r: "10"
      }
    ],
    [
      "path",
      {
        d: "M12 6v6l4 2"
      }
    ]
  ],
  lock: [
    [
      "rect",
      {
        width: "18",
        height: "11",
        x: "3",
        y: "11",
        rx: "2",
        ry: "2"
      }
    ],
    [
      "path",
      {
        d: "M7 11V7a5 5 0 0 1 10 0v4"
      }
    ]
  ],
  "user-round-x": [
    [
      "path",
      {
        d: "m16.5 16.5 5 5"
      }
    ],
    [
      "path",
      {
        d: "M2 21a8 8 0 0 1 11.531-7.18"
      }
    ],
    [
      "path",
      {
        d: "m21.5 16.5-5 5"
      }
    ],
    [
      "circle",
      {
        cx: "10",
        cy: "8",
        r: "5"
      }
    ]
  ]
};

// inputs/kit/view.jsx
function Icon({ name = "heart", filled = false }) {
  return /* @__PURE__ */ React.createElement(
    "svg",
    {
      "data-icon": name,
      width: "24",
      height: "24",
      viewBox: "0 0 24 24",
      fill: filled ? "currentColor" : "none",
      stroke: "currentColor",
      strokeWidth: "1.9",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true"
    },
    icons_default[name]?.map(([k, p], i) => React.createElement(k, { ...p, key: i }))
  );
}
function IconButton({ name = "bell", label = "\u901A\u77E5", onClick, active, count, disabled = false }) {
  const counted = count != null;
  return /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      "data-action": name,
      className: counted ? "ib row react" + (active ? " on" : "") : "ib",
      "aria-label": counted ? label + " " + count.toLocaleString("en-US") : label,
      "aria-pressed": active,
      disabled,
      onClick
    },
    /* @__PURE__ */ React.createElement(Icon, { name, filled: active === true }),
    counted && /* @__PURE__ */ React.createElement("b", null, count.toLocaleString("en-US"))
  );
}
function Button({ variant = "primary", onClick, disabled, children = "\u7EE7\u7EED" }) {
  return /* @__PURE__ */ React.createElement("button", { className: "btn " + variant, disabled, onClick }, children);
}
function Photo({ index = 0, src, alt = "\u6D77\u5CB8\u65C5\u884C", ratio = "1" }) {
  return /* @__PURE__ */ React.createElement(
    "div",
    {
      className: "pic",
      "data-photo": src ? void 0 : index % 9,
      style: { aspectRatio: ratio },
      role: "img",
      "aria-label": alt
    },
    src ? /* @__PURE__ */ React.createElement("img", { src, alt: "" }) : /* @__PURE__ */ React.createElement(
      "div",
      {
        style: {
          backgroundPosition: index % 3 * 50 + "% " + Math.floor(index / 3) % 3 * 50 + "%"
        }
      }
    )
  );
}
function Avatar({ index = 1, src, size = 48, ring = false, alt = "\u5934\u50CF" }) {
  return /* @__PURE__ */ React.createElement("div", { className: "av " + (ring ? "ring" : ""), style: { width: size, height: size } }, /* @__PURE__ */ React.createElement(Photo, { ...{ index, src, alt } }));
}
function Badge({ children = "\u76F4\u64AD\u4E2D" }) {
  return /* @__PURE__ */ React.createElement("b", { className: "badge" }, children);
}
function Stat({ value = "126", label = "\u4F5C\u54C1" }) {
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("b", null, value), /* @__PURE__ */ React.createElement("div", { className: "caption" }, label));
}
function Chart({ label = "\u65B0\u8BBF\u5BA2", value = 63 }) {
  return /* @__PURE__ */ React.createElement("div", { className: "stack" }, /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement("b", null, label), /* @__PURE__ */ React.createElement("span", { className: "end" }, value, "%")), /* @__PURE__ */ React.createElement("div", { className: "track" }, /* @__PURE__ */ React.createElement("div", { style: { width: value + "%" } })));
}
function Reaction({ initial = 2748, onChange }) {
  const [yes, set] = state(false);
  return /* @__PURE__ */ React.createElement(
    IconButton,
    {
      name: "heart",
      label: "\u559C\u6B22",
      active: yes,
      count: initial + Number(yes),
      onClick: () => {
        set(!yes);
        onChange?.(!yes);
      }
    }
  );
}
function Bookmark({ onChange }) {
  const [yes, set] = state(false);
  return /* @__PURE__ */ React.createElement(
    IconButton,
    {
      name: "bookmark",
      label: "\u6536\u85CF",
      active: yes,
      onClick: () => {
        set(!yes);
        onChange?.(!yes);
      }
    }
  );
}
function Search({ placeholder = "\u641C\u7D22", onChange }) {
  const [v, set] = state("");
  function change(v2) {
    set(v2);
    onChange?.(v2);
  }
  return /* @__PURE__ */ React.createElement("label", { className: "row search" }, /* @__PURE__ */ React.createElement(Icon, { name: "search" }), /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "search",
      value: v,
      "aria-label": placeholder,
      placeholder,
      onChange: (e) => change(e.target.value)
    }
  ));
}
function Input({ label = "\u7535\u5B50\u90AE\u7BB1", type = "text", onChange }) {
  return /* @__PURE__ */ React.createElement("label", { className: "field" }, /* @__PURE__ */ React.createElement("small", null, label), /* @__PURE__ */ React.createElement("input", { type, onChange: (e) => onChange?.(e.target.value) }));
}
function Code({ length = 6, onChange }) {
  let [v, set] = state("");
  return /* @__PURE__ */ React.createElement("label", { className: "row code" }, Array.from({ length }, (_, i) => /* @__PURE__ */ React.createElement("b", { key: i }, v[i])), /* @__PURE__ */ React.createElement(
    "input",
    {
      value: v,
      "aria-label": "\u9A8C\u8BC1\u7801",
      inputMode: "numeric",
      onChange: (e) => {
        let s = e.target.value.replace(/\D/g, "").slice(0, length);
        set(s);
        onChange?.(s);
      }
    }
  ));
}
function Tabs({ items = ["\u4F5C\u54C1", "\u6536\u85CF", "\u63D0\u53CA"], onSelect, chips = false, active }) {
  let [v, set] = state(0);
  return /* @__PURE__ */ React.createElement("div", { className: chips ? "row chips" : "row tabs" }, items.map((t, i) => /* @__PURE__ */ React.createElement(
    "button",
    {
      key: i,
      "aria-pressed": i === (active ?? v),
      onClick: () => {
        set(i);
        onSelect?.(i);
      }
    },
    t
  )));
}
function Topics({ items = ["\u4E3A\u4F60\u63A8\u8350", "\u65C5\u884C", "\u7F8E\u98DF", "\u5EFA\u7B51", "\u81EA\u7136"], onSelect }) {
  return /* @__PURE__ */ React.createElement(Tabs, { ...{ items, onSelect }, chips: true });
}
function Dots({ active = 0, count = 3, onSelect }) {
  return /* @__PURE__ */ React.createElement("div", { className: "row dots" }, Array.from({ length: count }, (_, i) => /* @__PURE__ */ React.createElement(
    "button",
    {
      "aria-label": "\u7B2C " + (i + 1) + " \u5F20",
      key: i,
      "aria-pressed": active === i,
      onClick: () => onSelect?.(i)
    }
  )));
}
function Row({ name = "Mira Rossi", note = "\u4ECA\u5929 \xB7 10:42", index = 1, src, action, onClick }) {
  return /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement("button", { className: "row grow", onClick }, /* @__PURE__ */ React.createElement(Avatar, { ...{ index, src }, size: 38 }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("b", null, name), note && /* @__PURE__ */ React.createElement("div", { className: "caption muted" }, note))), action);
}
function Sheet({ title = "\u8BC4\u8BBA", onClose, children }) {
  return /* @__PURE__ */ React.createElement("section", { className: "sheet stack", role: "dialog", "aria-label": title }, /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement("b", { className: "grow" }, title), onClose && /* @__PURE__ */ React.createElement(IconButton, { name: "x", label: "\u5173\u95ED", onClick: onClose })), children);
}
function NavBar({
  active,
  onSelect,
  items = [
    ["house", "\u9996\u9875"],
    ["clapperboard", "\u77ED\u89C6\u9891"],
    ["send", "\u6D88\u606F"],
    ["search", "\u641C\u7D22"],
    ["circle-user-round", "\u4E2A\u4EBA\u8D44\u6599"]
  ]
}) {
  let [v, set] = state(0);
  return /* @__PURE__ */ React.createElement("nav", { className: "row" }, items.map(([name, label], i) => /* @__PURE__ */ React.createElement(
    IconButton,
    {
      key: name,
      ...{ name, label },
      active: i === (active ?? v),
      onClick: () => {
        set(i);
        onSelect?.(i);
      }
    }
  )));
}
function Toolbar({
  items = [
    ["music", "\u97F3\u9891"],
    ["type", "\u6587\u5B57"],
    ["layers", "\u53E0\u52A0"],
    ["sliders-horizontal", "\u6EE4\u955C"]
  ],
  onSelect
}) {
  let [v, set] = state(0);
  return /* @__PURE__ */ React.createElement("div", { className: "row bar" }, items.map(([name, label], i) => /* @__PURE__ */ React.createElement(
    "button",
    {
      key: i,
      "aria-pressed": i === v,
      onClick: () => {
        set(i);
        onSelect?.(i);
      }
    },
    /* @__PURE__ */ React.createElement(Icon, { name }),
    label
  )));
}
var people = ["Mira", "Leo", "Kiko", "Nina", "Emma", "Isla", "Dani", "Luna", "Yuki"];
function Stories({
  items = people.map((name, i) => ({ name, index: [1, 3, 4, 2, 6, 5, 8, 7, 0][i] })),
  onOpen
}) {
  return /* @__PURE__ */ React.createElement("div", { className: "row stories" }, items.map((x, i) => /* @__PURE__ */ React.createElement("button", { key: i, onClick: () => onOpen?.(x, i) }, /* @__PURE__ */ React.createElement(Avatar, { ...x, size: 74, ring: true }), /* @__PURE__ */ React.createElement("span", { className: "caption" }, x.name))));
}
function Carousel({ items = [0, 3, 5], ratio = "4/5" }) {
  let [v, set] = state(0);
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("button", { className: "frame", "aria-label": "\u4E0B\u4E00\u5F20", onClick: () => set((v + 1) % items.length) }, /* @__PURE__ */ React.createElement(Photo, { ratio, ...typeof items[v] === "number" ? { index: items[v] } : items[v] })), /* @__PURE__ */ React.createElement(Dots, { count: items.length, active: v, onSelect: set }));
}
function Actions({ onComment, onShare }) {
  const [shared, set] = state(false);
  return /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement(Reaction, null), /* @__PURE__ */ React.createElement(IconButton, { name: "message-circle", label: "\u8BC4\u8BBA", onClick: onComment }), /* @__PURE__ */ React.createElement(IconButton, { name: "send", label: "\u5206\u4EAB", onClick: onShare || (() => set(!shared)) }), shared && /* @__PURE__ */ React.createElement("small", null, "\u5DF2\u9009\u4E2D"), /* @__PURE__ */ React.createElement("span", { className: "end" }, /* @__PURE__ */ React.createElement(Bookmark, null)));
}
function Post({
  author = "mira.rossi",
  text = "A little summer in Positano \u2600",
  items,
  onComment,
  onOpen
}) {
  return /* @__PURE__ */ React.createElement("article", null, /* @__PURE__ */ React.createElement("div", { className: "pad" }, /* @__PURE__ */ React.createElement(Row, { name: author, note: "Positano, Italy", onClick: onOpen, action: /* @__PURE__ */ React.createElement(Icon, { name: "ellipsis" }) })), /* @__PURE__ */ React.createElement(Carousel, { items }), /* @__PURE__ */ React.createElement("div", { className: "inset" }, /* @__PURE__ */ React.createElement(Actions, { onComment }), /* @__PURE__ */ React.createElement("b", null, author), " ", text));
}
function Grid({ items = Array.from({ length: 18 }, (_, i) => ({ index: i % 9 })), onOpen }) {
  return /* @__PURE__ */ React.createElement("div", { className: "grid" }, items.map((x, i) => /* @__PURE__ */ React.createElement("button", { key: i, "aria-label": x.alt || "\u67E5\u770B\u4F5C\u54C1 " + (i + 1), onClick: () => onOpen?.(x, i) }, /* @__PURE__ */ React.createElement(Photo, { ratio: "3/4", ...x }))));
}
function ProfileHeader({
  name = "Mira Rossi",
  bio = "Visual diary \xB7 Italy",
  stats = [
    [126, "\u4F5C\u54C1"],
    ["18.4K", "\u7C89\u4E1D"],
    [312, "\u5173\u6CE8"]
  ],
  onMessage
}) {
  let [v, set] = state(false);
  return /* @__PURE__ */ React.createElement("div", { className: "pad stack" }, /* @__PURE__ */ React.createElement("div", { className: "row stats" }, /* @__PURE__ */ React.createElement(Avatar, { size: 84, ring: true }), stats.map(([value, label]) => /* @__PURE__ */ React.createElement(Stat, { key: label, ...{ value, label } }))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("b", null, name), /* @__PURE__ */ React.createElement("div", null, bio)), /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement(Button, { variant: v ? "secondary" : "accent", onClick: () => set(!v) }, v ? "\u5DF2\u5173\u6CE8" : "\u5173\u6CE8"), /* @__PURE__ */ React.createElement(Button, { variant: "secondary", onClick: onMessage }, "\u53D1\u6D88\u606F")));
}
function Composer({ placeholder = "\u6DFB\u52A0\u8BC4\u8BBA\u2026", onSend }) {
  const [v, set] = state("");
  return /* @__PURE__ */ React.createElement(
    "form",
    {
      className: "row",
      onSubmit: (e) => {
        e.preventDefault();
        if (v.trim()) {
          onSend?.(v);
          set("");
        }
      }
    },
    /* @__PURE__ */ React.createElement(Avatar, { size: 34 }),
    /* @__PURE__ */ React.createElement(
      "input",
      {
        "aria-label": placeholder,
        placeholder,
        value: v,
        onChange: (e) => set(e.target.value)
      }
    ),
    v.trim() && /* @__PURE__ */ React.createElement("button", { "aria-label": "\u53D1\u9001" }, /* @__PURE__ */ React.createElement(Icon, { name: "arrow-up" }))
  );
}
function Comments({ onClose, title = "\u8BC4\u8BBA", initial = ["See you in Italy!", "\u597D\u7F8E\u7684\u6D77\u5CB8\u7EBF"] }) {
  const [list, set] = state(initial);
  return /* @__PURE__ */ React.createElement(Sheet, { title, onClose }, list.map((note, i) => /* @__PURE__ */ React.createElement(
    Row,
    {
      key: i,
      name: people[i % 9],
      index: i % 9,
      note,
      action: /* @__PURE__ */ React.createElement(Reaction, { initial: i + 1 })
    }
  )), /* @__PURE__ */ React.createElement(Composer, { onSend: (v) => set([...list, v]) }));
}
function MessageList({
  items = people.map((name, index) => ({
    name,
    index,
    note: "\u53D1\u6765\u4E00\u6761\u6D88\u606F \xB7 " + (index + 1) + " \u5C0F\u65F6\u524D"
  })),
  onOpen
}) {
  return /* @__PURE__ */ React.createElement("div", { className: "stack" }, items.map((x, i) => /* @__PURE__ */ React.createElement(Row, { key: i, ...x, onClick: () => onOpen?.(x, i), action: /* @__PURE__ */ React.createElement(Icon, { name: "video" }) })));
}
function Rail({ onComment }) {
  return /* @__PURE__ */ React.createElement("div", { className: "stack rail" }, /* @__PURE__ */ React.createElement(Reaction, null), /* @__PURE__ */ React.createElement(IconButton, { name: "message-circle", label: "\u8BC4\u8BBA", onClick: onComment }), /* @__PURE__ */ React.createElement(Bookmark, null));
}
function Form({ title = "\u8F93\u5165\u7535\u5B50\u90AE\u7BB1", label = "\u7535\u5B50\u90AE\u7BB1", action = "\u4E0B\u4E00\u6B65", onSubmit }) {
  const [v, set] = state(""), [ok, done] = state(false);
  return /* @__PURE__ */ React.createElement("div", { className: "stack pad" }, /* @__PURE__ */ React.createElement("h1", null, title), /* @__PURE__ */ React.createElement(
    Input,
    {
      label,
      onChange: (s) => {
        set(s);
        done(false);
      }
    }
  ), /* @__PURE__ */ React.createElement(
    Button,
    {
      disabled: !v.trim(),
      onClick: () => {
        done(true);
        onSubmit?.(v);
      }
    },
    ok ? "\u5DF2\u63D0\u4EA4" : action
  ));
}
function Cover({ children, onClose }) {
  return /* @__PURE__ */ React.createElement("div", { className: "cover", onClick: onClose }, /* @__PURE__ */ React.createElement("div", { onClick: (e) => e.stopPropagation() }, children));
}
function Feed({ open, comment = false, title = "Instagram" }) {
  let [show, set] = state(comment), [story, view] = state(null);
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "pad row" }, /* @__PURE__ */ React.createElement(Icon, { name: "plus" }), /* @__PURE__ */ React.createElement("strong", { className: "word" }, title), /* @__PURE__ */ React.createElement(Icon, { name: "heart" })), /* @__PURE__ */ React.createElement(Stories, { onOpen: view }), /* @__PURE__ */ React.createElement(Post, { onOpen: () => open?.(4), onComment: () => set(true) }), /* @__PURE__ */ React.createElement(Post, { author: "leo.sun", items: [3, 6], text: "Sailing south", onComment: () => set(true) }), show && /* @__PURE__ */ React.createElement(Cover, { onClose: () => set(false) }, /* @__PURE__ */ React.createElement(Comments, { onClose: () => set(false) })), story && /* @__PURE__ */ React.createElement(Story, { index: story.index, name: story.name, onClose: () => view(null) }));
}
function Discussion(props) {
  return /* @__PURE__ */ React.createElement(Feed, { ...props, comment: true });
}
function Story({ index = 1, name = "Mira", onClose }) {
  let [i, set] = state(index);
  return /* @__PURE__ */ React.createElement("div", { className: "story" }, /* @__PURE__ */ React.createElement("button", { className: "frame", "aria-label": "\u4E0B\u4E00\u6761", onClick: () => set((i + 1) % 9) }, /* @__PURE__ */ React.createElement(Photo, { index: i, ratio: "9/19" })), /* @__PURE__ */ React.createElement("div", { className: "float row pad" }, /* @__PURE__ */ React.createElement("b", { className: "grow" }, name), onClose && /* @__PURE__ */ React.createElement(IconButton, { label: "\u5173\u95ED", name: "x", onClick: onClose })), /* @__PURE__ */ React.createElement("div", { className: "bottom pad" }, /* @__PURE__ */ React.createElement(Actions, null)));
}
function Reels() {
  const [show, set] = state(false), [i, next] = state(0);
  return /* @__PURE__ */ React.createElement("div", { className: "story" }, /* @__PURE__ */ React.createElement("button", { className: "frame", "aria-label": "\u4E0B\u4E00\u6761", onClick: () => next((i + 1) % 9) }, /* @__PURE__ */ React.createElement(Photo, { index: [3, 1, 6, 7, 5, 0, 2, 4, 8][i], ratio: "9/19" })), /* @__PURE__ */ React.createElement("div", { className: "float pad" }, /* @__PURE__ */ React.createElement(Tabs, { items: ["Reels", "\u597D\u53CB"], onSelect: (v) => next(v) })), /* @__PURE__ */ React.createElement("div", { className: "bottom pad" }, /* @__PURE__ */ React.createElement(Rail, { onComment: () => set(true) }), /* @__PURE__ */ React.createElement(Row, { name: "mira.rossi", note: "\u266B  Original audio" })), show && /* @__PURE__ */ React.createElement(Cover, { onClose: () => set(false) }, /* @__PURE__ */ React.createElement(Comments, { onClose: () => set(false) })));
}
function Gallery({ start = 0, items }) {
  const [v, set] = state(null);
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(
    Grid,
    {
      items: items || Array.from({ length: 18 }, (_, i) => ({ index: (i + start) % 9 })),
      onOpen: set
    }
  ), v && /* @__PURE__ */ React.createElement(Story, { index: v.index, onClose: () => set(null) }));
}
function Profile({ open, title = "mira.rossi" }) {
  const [v, set] = state(0);
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "row pad" }, /* @__PURE__ */ React.createElement("b", { className: "grow" }, title), /* @__PURE__ */ React.createElement(Icon, { name: "plus" }), /* @__PURE__ */ React.createElement(Icon, { name: "menu" })), /* @__PURE__ */ React.createElement(ProfileHeader, { onMessage: () => open?.(2) }), /* @__PURE__ */ React.createElement(Stories, null), /* @__PURE__ */ React.createElement(Tabs, { items: ["\u4F5C\u54C1", "\u77ED\u89C6\u9891", "\u63D0\u53CA"], onSelect: set }), /* @__PURE__ */ React.createElement(Gallery, { start: v * 3 }));
}
function Explore() {
  const [q, find] = state(""), [v, set] = state(0), names = [
    "\u6D77\u5CB8 \u65C5\u884C",
    "\u6444\u5F71 \u4EBA\u50CF",
    "\u7F8E\u98DF \u5496\u5561",
    "\u822A\u6D77 \u81EA\u7136",
    "\u5BA0\u7269",
    "\u5EFA\u7B51",
    "\u81EA\u7136 \u706F\u5854",
    "\u6C7D\u8F66",
    "\u7F8E\u98DF \u6C34\u679C"
  ];
  let items = names.map((alt, index) => ({ alt, index })).filter((x) => x.alt.includes(q.trim()));
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "pad stack" }, /* @__PURE__ */ React.createElement(Search, { placeholder: "\u641C\u7D22\u7F8E\u98DF\u3001\u65C5\u884C\u3001\u5EFA\u7B51", onChange: find }), /* @__PURE__ */ React.createElement(Topics, { onSelect: set })), q ? items.length ? /* @__PURE__ */ React.createElement(Gallery, { items }) : /* @__PURE__ */ React.createElement("div", { className: "pad" }, "\u6CA1\u6709\u5339\u914D\u7ED3\u679C") : /* @__PURE__ */ React.createElement(Gallery, { start: [0, 3, 2, 5, 6][v] }));
}
function Inbox({ title = "mira.rossi" }) {
  let [q, find] = state(""), [v, set] = state(null);
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "pad stack" }, /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement("h1", { className: "grow" }, title), /* @__PURE__ */ React.createElement(Icon, { name: "square-pen" })), /* @__PURE__ */ React.createElement(Search, { onChange: find })), /* @__PURE__ */ React.createElement(Stories, { onOpen: set }), /* @__PURE__ */ React.createElement("div", { className: "pad stack" }, /* @__PURE__ */ React.createElement("b", null, "\u6D88\u606F"), /* @__PURE__ */ React.createElement(
    MessageList,
    {
      items: people.map((name, index) => ({
        name,
        index,
        note: "\u5206\u4EAB\u4E86\u7167\u7247 \xB7 " + (index + 1) + " \u5C0F\u65F6\u524D"
      })).filter((x) => x.name.toLowerCase().includes(q.toLowerCase())),
      onOpen: set
    }
  )), v && /* @__PURE__ */ React.createElement(Cover, { onClose: () => set(null) }, /* @__PURE__ */ React.createElement(Comments, { title: v.name, initial: [], onClose: () => set(null) })));
}
function Editor() {
  let [v, set] = state(0);
  return /* @__PURE__ */ React.createElement("div", { className: "story" }, /* @__PURE__ */ React.createElement(Photo, { index: v, ratio: "9/19" }), /* @__PURE__ */ React.createElement("div", { className: "bottom pad" }, /* @__PURE__ */ React.createElement(Toolbar, { onSelect: set })));
}
function Signup() {
  const [v, set] = state(false), [s, code] = state(""), [done, finish] = state(false);
  return v ? /* @__PURE__ */ React.createElement("div", { className: "pad stack" }, /* @__PURE__ */ React.createElement("h1", null, "\u8F93\u5165\u9A8C\u8BC1\u7801"), /* @__PURE__ */ React.createElement(Code, { onChange: code }), /* @__PURE__ */ React.createElement(Button, { disabled: s.length !== 6, onClick: () => finish(true) }, done ? "\u5DF2\u5B8C\u6210" : "\u4E0B\u4E00\u6B65")) : /* @__PURE__ */ React.createElement(Form, { onSubmit: () => set(true) });
}
function Insights() {
  let [v, set] = state(0);
  return /* @__PURE__ */ React.createElement("div", { className: "stack pad" }, /* @__PURE__ */ React.createElement("h1", null, "\u5E16\u5B50\u6D1E\u5BDF"), /* @__PURE__ */ React.createElement("div", { className: "row stats" }, /* @__PURE__ */ React.createElement(Stat, { value: "3,465", label: "\u6D4F\u89C8" }), /* @__PURE__ */ React.createElement(Stat, { value: "451", label: "\u4E92\u52A8" }), /* @__PURE__ */ React.createElement(Stat, { value: "62", label: "\u5206\u4EAB" })), /* @__PURE__ */ React.createElement(Tabs, { items: ["\u6D4F\u89C8", "\u4E92\u52A8"], onSelect: set }), /* @__PURE__ */ React.createElement(Chart, { label: "\u5173\u6CE8\u8005", value: v ? 42 : 63 }), /* @__PURE__ */ React.createElement(Chart, { label: "\u975E\u5173\u6CE8\u8005", value: v ? 58 : 37 }));
}
function Shell({ initial = 0, title, onNavigate }) {
  const pages = [Feed, Reels, Inbox, Explore, Profile];
  let [v, set] = state(initial), Page = pages[v];
  const navigate = (i) => {
    set(i);
    onNavigate?.(["Feed", "Reels", "Inbox", "Explore", "Profile"][i]);
  };
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("section", { key: v }, /* @__PURE__ */ React.createElement(Page, { open: navigate, title: v === initial ? title : void 0 })), /* @__PURE__ */ React.createElement(NavBar, { active: v, onSelect: navigate }));
}
function StreamLayout({
  title = "\u65C5\u884C\u65E5\u8BB0",
  author = "Mira",
  caption = "\u6D77\u5CB8\u7EBF\u4E0A\u7684\u590F\u65E5",
  items = [0, 3, 6]
}) {
  const [show, set] = state(false), [story, open] = state(null);
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h1", { className: "pad" }, title), /* @__PURE__ */ React.createElement(Stories, { onOpen: open }), /* @__PURE__ */ React.createElement(Post, { author, text: caption, items, onComment: () => set(true) }), show && /* @__PURE__ */ React.createElement(Cover, { onClose: () => set(false) }, /* @__PURE__ */ React.createElement(Comments, { onClose: () => set(false) })), story && /* @__PURE__ */ React.createElement(Story, { index: story.index, name: story.name, onClose: () => open(null) }));
}
function GalleryLayout({
  title = "\u53D1\u73B0\u7075\u611F",
  placeholder = "\u641C\u7D22\u56FE\u7247",
  items = ["\u6D77\u5CB8", "\u4EBA\u50CF", "\u5496\u5561", "\u5E06\u8239", "\u5BA0\u7269", "\u5EFA\u7B51", "\u706F\u5854", "\u6C7D\u8F66", "\u6C34\u679C"].map((alt, index) => ({
    alt,
    index
  }))
}) {
  const [q, filter] = state(""), [v, set] = state(0), [selected, open] = state(null);
  const rows = items.filter((x, i) => (!v || i % 2 === v - 1) && x.alt.includes(q.trim()));
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "pad stack" }, /* @__PURE__ */ React.createElement("h1", null, title), /* @__PURE__ */ React.createElement(Search, { placeholder, onChange: filter }), /* @__PURE__ */ React.createElement(Topics, { items: ["\u5168\u90E8", "\u7CBE\u9009", "\u66F4\u591A"], onSelect: set })), rows.length ? /* @__PURE__ */ React.createElement(Grid, { items: rows, onOpen: open }) : /* @__PURE__ */ React.createElement("p", { className: "pad" }, "\u6CA1\u6709\u5339\u914D\u7684\u56FE\u7247"), selected && /* @__PURE__ */ React.createElement(Cover, { onClose: () => open(null) }, /* @__PURE__ */ React.createElement(Sheet, { title: selected.alt, onClose: () => open(null) }, /* @__PURE__ */ React.createElement(Photo, { ...selected }))));
}
function DirectoryLayout({
  title = "\u521B\u4F5C\u8005",
  placeholder = "\u641C\u7D22\u540D\u79F0",
  items = people.map((name, index) => ({ name, index, note: "\u521B\u4F5C\u8005" }))
}) {
  const [q, filter] = state(""), [picked, open] = state(null);
  return /* @__PURE__ */ React.createElement("div", { className: "stack pad" }, /* @__PURE__ */ React.createElement("h1", null, title), /* @__PURE__ */ React.createElement(Search, { placeholder, onChange: filter }), items.filter((x) => x.name.toLowerCase().includes(q.trim().toLowerCase())).map((x) => /* @__PURE__ */ React.createElement(Row, { key: x.name, ...x, action: /* @__PURE__ */ React.createElement(Bookmark, null), onClick: () => open(x) })), picked && /* @__PURE__ */ React.createElement(Sheet, { title: picked.name, onClose: () => open(null) }, /* @__PURE__ */ React.createElement(Photo, { index: picked.index, src: picked.src, alt: picked.name })));
}
function SummaryLayout({
  title = "\u5185\u5BB9\u8868\u73B0",
  label = "\u65B0\u8BBF\u5BA2",
  value = 68,
  metrics = [
    ["8,192", "\u6D4F\u89C8"],
    ["623", "\u559C\u6B22"],
    ["42", "\u6536\u85CF"]
  ]
}) {
  const [mode, select] = state(0);
  return /* @__PURE__ */ React.createElement("div", { className: "stack pad" }, /* @__PURE__ */ React.createElement("h1", null, title), /* @__PURE__ */ React.createElement("div", { className: "stats row" }, metrics.map(([value2, label2]) => /* @__PURE__ */ React.createElement(Stat, { key: label2, ...{ value: value2, label: label2 } }))), /* @__PURE__ */ React.createElement(Tabs, { items: ["\u5360\u6BD4", "\u660E\u7EC6"], onSelect: select }), mode ? /* @__PURE__ */ React.createElement(Stat, { label, value: value + "%" }) : /* @__PURE__ */ React.createElement(Chart, { label, value }));
}
function MusicCard({ audioSrc, cover, title = "\u6797\u95F4\u56DE\u58F0", subtitle = "\u5348\u540E\u7EC3\u4E60", onShare }) {
  const media = React.useRef(null);
  const [playing, set] = state(false), [status, notice] = state("");
  const sample = React.useMemo(() => {
    if (audioSrc) return audioSrc;
    const rate = 16e3, notes = [
      293.66,
      440,
      493.88,
      587.33,
      493.88,
      440,
      369.99,
      329.63,
      293.66,
      440,
      493.88,
      659.25,
      587.33,
      493.88,
      440,
      293.66
    ];
    const n = rate * notes.length / 2, bytes = new Uint8Array(44 + n * 2), v = new DataView(bytes.buffer);
    for (const [i, s] of [
      [0, "RIFF"],
      [8, "WAVEfmt "],
      [36, "data"]
    ])
      bytes.set(new TextEncoder().encode(s), i);
    for (const [i, x] of [
      [4, 36 + 2 * n],
      [16, 16],
      [24, rate],
      [28, rate * 2],
      [40, n * 2]
    ])
      v.setUint32(i, x, true);
    for (const [i, x] of [
      [20, 1],
      [22, 1],
      [32, 2],
      [34, 16]
    ])
      v.setUint16(i, x, true);
    for (let i = 0; i < n; i++) {
      const t = i / rate % 0.5, f = notes[Math.floor(i * 2 / rate)], a = 2 * Math.PI * f * t;
      v.setInt16(
        44 + i * 2,
        5200 * Math.sin(Math.PI * t * 2) * Math.exp(-4 * t) * (Math.sin(a) + 0.22 * Math.sin(2 * a)),
        true
      );
    }
    let raw = "";
    for (let i = 0; i < bytes.length; i += 8192)
      raw += String.fromCharCode(...bytes.subarray(i, i + 8192));
    return "data:audio/wav;base64," + btoa(raw);
  }, [audioSrc]);
  const image = /* @__PURE__ */ React.createElement(Photo, { src: cover, index: 0, alt: "" });
  return /* @__PURE__ */ React.createElement("div", { className: "music" }, /* @__PURE__ */ React.createElement(
    "audio",
    {
      ref: media,
      src: sample,
      onPlaying: () => set(true),
      onPause: () => set(false),
      onEnded: () => set(false)
    }
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      className: "album",
      "aria-label": (playing ? "\u6682\u505C" : "\u64AD\u653E") + " \xB7 " + title,
      "aria-pressed": playing,
      onClick: () => {
        notice("");
        const a = media.current;
        if (!a.paused) a.pause();
        else a.play().catch(() => notice("\u65E0\u6CD5\u64AD\u653E\uFF0C\u8BF7\u68C0\u67E5\u97F3\u9891"));
      }
    },
    /* @__PURE__ */ React.createElement("span", { className: "disc" }, image),
    /* @__PURE__ */ React.createElement("span", { className: "sleeve" }, image, /* @__PURE__ */ React.createElement("span", { className: "album-text" }, /* @__PURE__ */ React.createElement("strong", null, title), /* @__PURE__ */ React.createElement("span", null, subtitle)), /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("path", { d: playing ? "M5 4h5v16H5zm9 0h5v16h-5z" : "M6 3l15 9-15 9z" })))
  ), /* @__PURE__ */ React.createElement(
    IconButton,
    {
      name: "send",
      label: "\u8F6C\u53D1\u97F3\u9891",
      onClick: () => onShare ? onShare({ title, audioSrc }) : notice("\u8F6C\u53D1\u9884\u89C8 \xB7 " + title + "\uFF0C\u672A\u53D1\u9001")
    }
  ), status && /* @__PURE__ */ React.createElement("small", { role: "status" }, status));
}
function EmptyState({ variant = "insights", title, description }) {
  const history = variant === "comments", id = React.useId();
  return /* @__PURE__ */ React.createElement("section", { className: "emptyline", role: "status" }, /* @__PURE__ */ React.createElement(
    "svg",
    {
      viewBox: "0 0 96 96",
      fill: "none",
      stroke: history ? "url(#" + id + ")" : "currentColor",
      strokeWidth: "2",
      strokeLinejoin: "round",
      "aria-hidden": "true"
    },
    /* @__PURE__ */ React.createElement("defs", null, /* @__PURE__ */ React.createElement("linearGradient", { id, x2: "100%", y2: "70%" }, /* @__PURE__ */ React.createElement("stop", { stopColor: "#f5d557" }), /* @__PURE__ */ React.createElement("stop", { offset: ".55", stopColor: "#d94a65" }), /* @__PURE__ */ React.createElement("stop", { offset: "1", stopColor: "#8035d5" }))),
    /* @__PURE__ */ React.createElement("circle", { cx: "48", cy: "48", r: "46" }),
    history ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("path", { d: "M43.5 31a4.5 4.5 0 0 1 9 0L51 53q-3 3-6 0Z" }), /* @__PURE__ */ React.createElement("circle", { cx: "48", cy: "66", r: "4" })) : /* @__PURE__ */ React.createElement("path", { d: "M27 69V49h14V24h14v12h14v33H27m14 0V49m14-13v33" })
  ), /* @__PURE__ */ React.createElement("h2", null, title || (history ? "\u6682\u65E0\u8BC4\u8BBA" : "\u6570\u636E\u6D1E\u5BDF")), /* @__PURE__ */ React.createElement("p", null, description || (history ? "\u4F60\u5728\u5BF9\u65B9\u4F5C\u54C1\u4E0B\u53D1\u8868\u7684\u8BC4\u8BBA\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002" : "\u6709\u53EF\u7528\u7684\u6570\u636E\u540E\uFF0C\u7EDF\u8BA1\u7ED3\u679C\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002")));
}
function CommentHistory() {
  const [active, select] = state(0);
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h1", { className: "pad" }, "\u8BC4\u8BBA\u8BB0\u5F55"), /* @__PURE__ */ React.createElement(Tabs, { items: ["\u6211\u7684\u8BC4\u8BBA", "\u5BF9\u65B9\u7684\u8BC4\u8BBA"], active, onSelect: select }), /* @__PURE__ */ React.createElement(
    EmptyState,
    {
      variant: "comments",
      description: active ? "\u5BF9\u65B9\u5728\u4F60\u4F5C\u54C1\u4E0B\u7684\u8BC4\u8BBA\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002" : void 0
    }
  ));
}
function MusicMessage() {
  return /* @__PURE__ */ React.createElement("section", { className: "pad stack" }, /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement(Avatar, { size: 36 }), /* @__PURE__ */ React.createElement("b", null, "Mira")), /* @__PURE__ */ React.createElement("p", { className: "message-line" }, "\u60F3\u548C\u4F60\u5206\u4EAB\u4E00\u5C0F\u6BB5\u65CB\u5F8B\u3002"), /* @__PURE__ */ React.createElement(MusicCard, null), /* @__PURE__ */ React.createElement("p", { className: "message-line" }, "\u542C\u8D77\u6765\u50CF\u590F\u5929\u7684\u6D77\u8FB9\u3002"));
}
export {
  Actions,
  Avatar,
  Badge,
  Bookmark,
  Toolbar as BottomBar,
  Sheet as BottomSheet,
  NavBar as BottomTab,
  Button,
  Carousel,
  Chart,
  Code,
  Code as CodeInput,
  CommentHistory,
  Comments,
  Composer,
  DirectoryLayout,
  Discussion,
  Dots,
  Editor,
  EmptyState,
  Explore,
  Feed,
  Topics as Filter,
  Form,
  GalleryLayout,
  Grid,
  Icon,
  IconButton,
  Photo as Image,
  Inbox,
  Dots as Indicator,
  Input,
  Insights,
  Row as ListItem,
  MessageList,
  MusicCard,
  MusicMessage,
  NavBar,
  Photo,
  Post,
  Profile,
  ProfileHeader,
  Chart as ProportionBar,
  Rail,
  Reaction,
  Reels,
  Row,
  Search,
  Search as SearchBar,
  Sheet,
  Shell,
  Signup,
  Stat,
  Stat as Statistic,
  Stories,
  Story,
  StreamLayout,
  SummaryLayout,
  Tabs,
  Toolbar,
  Topics
};
