import { setStyleProperty as N } from "@fest-lib/style-lib";
import { getCorrectOrientation as Oa, makeRAFCycle as qa, orientationNumberMap as Da, whenAnyScreenChanges as Fa } from "@fest-lib/dom";
import { yieldToMain as Xa } from "@fest-lib/core";
var Co = "electronBridge", Io = { fast: {
  divisor: 4,
  filter: "blur(4px)",
  sampling: 128
} }, Or = (e, t) => {
  if (typeof e == "number") {
    if (t === 3) return {
      mode: "rgb",
      r: (e >> 8 & 15 | e >> 4 & 240) / 255,
      g: (e >> 4 & 15 | e & 240) / 255,
      b: (e & 15 | e << 4 & 240) / 255
    };
    if (t === 4) return {
      mode: "rgb",
      r: (e >> 12 & 15 | e >> 8 & 240) / 255,
      g: (e >> 8 & 15 | e >> 4 & 240) / 255,
      b: (e >> 4 & 15 | e & 240) / 255,
      alpha: (e & 15 | e << 4 & 240) / 255
    };
    if (t === 6) return {
      mode: "rgb",
      r: (e >> 16 & 255) / 255,
      g: (e >> 8 & 255) / 255,
      b: (e & 255) / 255
    };
    if (t === 8) return {
      mode: "rgb",
      r: (e >> 24 & 255) / 255,
      g: (e >> 16 & 255) / 255,
      b: (e >> 8 & 255) / 255,
      alpha: (e & 255) / 255
    };
  }
}, ja = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
}, Ba = (e) => Or(ja[e.toLowerCase()], 6), Ya = /^#?([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})$/i, Va = (e) => {
  let t;
  return (t = e.match(Ya)) ? Or(parseInt(t[1], 16), t[1].length) : void 0;
}, W = "([+-]?\\d*\\.?\\d+(?:[eE][+-]?\\d+)?)", he = `${W}%`, Ht = `(?:${W}%|${W})`, Ja = `(?:${W}%|${W}|none)`, Za = `(?:${W}(deg|grad|rad|turn)|${W})`, ee = "\\s*,\\s*", No = new RegExp("^" + Ja + "$"), Ka = new RegExp(`^rgba?\\(\\s*${W}${ee}${W}${ee}${W}\\s*(?:,\\s*${Ht}\\s*)?\\)$`), Ga = new RegExp(`^rgba?\\(\\s*${he}${ee}${he}${ee}${he}\\s*(?:,\\s*${Ht}\\s*)?\\)$`), Ua = (e) => {
  let t = { mode: "rgb" }, r;
  if (r = e.match(Ka))
    r[1] !== void 0 && (t.r = r[1] / 255), r[2] !== void 0 && (t.g = r[2] / 255), r[3] !== void 0 && (t.b = r[3] / 255);
  else if (r = e.match(Ga))
    r[1] !== void 0 && (t.r = r[1] / 100), r[2] !== void 0 && (t.g = r[2] / 100), r[3] !== void 0 && (t.b = r[3] / 100);
  else return;
  return r[4] !== void 0 ? t.alpha = Math.max(0, Math.min(1, r[4] / 100)) : r[5] !== void 0 && (t.alpha = Math.max(0, Math.min(1, +r[5]))), t;
}, Qa = (e, t) => e === void 0 ? void 0 : typeof e != "object" ? Xr(e) : e.mode !== void 0 ? e : t ? {
  ...e,
  mode: t
} : void 0, Ot = (e = "rgb") => (t) => (t = Qa(t, e)) !== void 0 ? t.mode === e ? t : L[t.mode][e] ? L[t.mode][e](t) : e === "rgb" ? L[t.mode].rgb(t) : L.rgb[e](L[t.mode].rgb(t)) : void 0, L = {}, qr = {}, ke = [], Dr = {}, ei = (e) => e, M = (e) => (L[e.mode] = {
  ...L[e.mode],
  ...e.toMode
}, Object.keys(e.fromMode || {}).forEach((t) => {
  L[t] || (L[t] = {}), L[t][e.mode] = e.fromMode[t];
}), e.ranges || (e.ranges = {}), e.difference || (e.difference = {}), e.channels.forEach((t) => {
  if (e.ranges[t] === void 0 && (e.ranges[t] = [0, 1]), !e.interpolate[t]) throw new Error(`Missing interpolator for: ${t}`);
  typeof e.interpolate[t] == "function" && (e.interpolate[t] = { use: e.interpolate[t] }), e.interpolate[t].fixup || (e.interpolate[t].fixup = ei);
}), qr[e.mode] = e, (e.parse || []).forEach((t) => {
  ri(t, e.mode);
}), Ot(e.mode)), ti = (e) => qr[e], ri = (e, t) => {
  if (typeof e == "string") {
    if (!t) throw new Error("'mode' required when 'parser' is a string");
    Dr[e] = t;
  } else typeof e == "function" && ke.indexOf(e) < 0 && ke.push(e);
}, xt = /[^\x00-\x7F]|[a-zA-Z_]/, ai = /[^\x00-\x7F]|[-\w]/, h = {
  Function: "function",
  Ident: "ident",
  Number: "number",
  Percentage: "percentage",
  ParenClose: ")",
  None: "none",
  Hue: "hue",
  Alpha: "alpha"
}, p = 0;
function Me(e) {
  let t = e[p], r = e[p + 1];
  return t === "-" || t === "+" ? /\d/.test(r) || r === "." && /\d/.test(e[p + 2]) : t === "." ? /\d/.test(r) : /\d/.test(t);
}
function kt(e) {
  if (p >= e.length) return !1;
  let t = e[p];
  if (xt.test(t)) return !0;
  if (t === "-") {
    if (e.length - p < 2) return !1;
    let r = e[p + 1];
    return !!(r === "-" || xt.test(r));
  }
  return !1;
}
var ii = {
  deg: 1,
  rad: 180 / Math.PI,
  grad: 0.9,
  turn: 360
};
function le(e) {
  let t = "";
  if ((e[p] === "-" || e[p] === "+") && (t += e[p++]), t += we(e), e[p] === "." && /\d/.test(e[p + 1]) && (t += e[p++] + we(e)), (e[p] === "e" || e[p] === "E") && ((e[p + 1] === "-" || e[p + 1] === "+") && /\d/.test(e[p + 2]) ? t += e[p++] + e[p++] + we(e) : /\d/.test(e[p + 1]) && (t += e[p++] + we(e))), kt(e)) {
    let r = _e(e);
    return r === "deg" || r === "rad" || r === "turn" || r === "grad" ? {
      type: h.Hue,
      value: t * ii[r]
    } : void 0;
  }
  return e[p] === "%" ? (p++, {
    type: h.Percentage,
    value: +t
  }) : {
    type: h.Number,
    value: +t
  };
}
function we(e) {
  let t = "";
  for (; /\d/.test(e[p]); ) t += e[p++];
  return t;
}
function _e(e) {
  let t = "";
  for (; p < e.length && ai.test(e[p]); ) t += e[p++];
  return t;
}
function ni(e) {
  let t = _e(e);
  return e[p] === "(" ? (p++, {
    type: h.Function,
    value: t
  }) : t === "none" ? {
    type: h.None,
    value: void 0
  } : {
    type: h.Ident,
    value: t
  };
}
function oi(e = "") {
  let t = e.trim(), r = [], i;
  for (p = 0; p < t.length; ) {
    if (i = t[p++], i === `
` || i === "	" || i === " ") {
      for (; p < t.length && (t[p] === `
` || t[p] === "	" || t[p] === " "); ) p++;
      continue;
    }
    if (i === ",") return;
    if (i === ")") {
      r.push({ type: h.ParenClose });
      continue;
    }
    if (i === "+") {
      if (p--, Me(t)) {
        r.push(le(t));
        continue;
      }
      return;
    }
    if (i === "-") {
      if (p--, Me(t)) {
        r.push(le(t));
        continue;
      }
      if (kt(t)) {
        r.push({
          type: h.Ident,
          value: _e(t)
        });
        continue;
      }
      return;
    }
    if (i === ".") {
      if (p--, Me(t)) {
        r.push(le(t));
        continue;
      }
      return;
    }
    if (i === "/") {
      for (; p < t.length && (t[p] === `
` || t[p] === "	" || t[p] === " "); ) p++;
      let a;
      if (Me(t) && (a = le(t), a.type !== h.Hue)) {
        r.push({
          type: h.Alpha,
          value: a
        });
        continue;
      }
      if (kt(t) && _e(t) === "none") {
        r.push({
          type: h.Alpha,
          value: {
            type: h.None,
            value: void 0
          }
        });
        continue;
      }
      return;
    }
    if (/\d/.test(i)) {
      p--, r.push(le(t));
      continue;
    }
    if (xt.test(i)) {
      p--, r.push(ni(t));
      continue;
    }
    return;
  }
  return r;
}
function li(e) {
  e._i = 0;
  let t = e[e._i++];
  if (!t || t.type !== h.Function || t.value !== "color" || (t = e[e._i++], t.type !== h.Ident)) return;
  const r = Dr[t.value];
  if (!r) return;
  const i = { mode: r }, a = Fr(e, !1);
  if (!a) return;
  const n = ti(r).channels;
  for (let o = 0, l, s; o < n.length; o++)
    l = a[o], s = n[o], l.type !== h.None && (i[s] = l.type === h.Number ? l.value : l.value / 100, s === "alpha" && (i[s] = Math.max(0, Math.min(1, i[s]))));
  return i;
}
function Fr(e, t) {
  const r = [];
  let i;
  for (; e._i < e.length; ) {
    if (i = e[e._i++], i.type === h.None || i.type === h.Number || i.type === h.Alpha || i.type === h.Percentage || t && i.type === h.Hue) {
      r.push(i);
      continue;
    }
    if (i.type === h.ParenClose) {
      if (e._i < e.length) return;
      continue;
    }
    return;
  }
  if (!(r.length < 3 || r.length > 4)) {
    if (r.length === 4) {
      if (r[3].type !== h.Alpha) return;
      r[3] = r[3].value;
    }
    return r.length === 3 && r.push({
      type: h.None,
      value: void 0
    }), r.every((a) => a.type !== h.Alpha) ? r : void 0;
  }
}
function si(e, t) {
  e._i = 0;
  let r = e[e._i++];
  if (!r || r.type !== h.Function) return;
  let i = Fr(e, t);
  if (i)
    return i.unshift(r.value), i;
}
var Xr = (e) => {
  if (typeof e != "string") return;
  const t = oi(e), r = t ? si(t, !0) : void 0;
  let i, a = 0, n = ke.length;
  for (; a < n; ) if ((i = ke[a++](e, r)) !== void 0) return i;
  return t ? li(t) : void 0;
};
function hi(e, t) {
  if (!t || t[0] !== "rgb" && t[0] !== "rgba") return;
  const r = { mode: "rgb" }, [, i, a, n, o] = t;
  if (!(i.type === h.Hue || a.type === h.Hue || n.type === h.Hue))
    return i.type !== h.None && (r.r = i.type === h.Number ? i.value / 255 : i.value / 100), a.type !== h.None && (r.g = a.type === h.Number ? a.value / 255 : a.value / 100), n.type !== h.None && (r.b = n.type === h.Number ? n.value / 255 : n.value / 100), o.type !== h.None && (r.alpha = Math.min(1, Math.max(0, o.type === h.Number ? o.value : o.value / 100))), r;
}
var di = (e) => e === "transparent" ? {
  mode: "rgb",
  r: 0,
  g: 0,
  b: 0,
  alpha: 0
} : void 0, ci = (e, t, r) => e + r * (t - e), fi = (e) => {
  let t = [];
  for (let r = 0; r < e.length - 1; r++) {
    let i = e[r], a = e[r + 1];
    i === void 0 && a === void 0 ? t.push(void 0) : i !== void 0 && a !== void 0 ? t.push([i, a]) : t.push(i !== void 0 ? [i, i] : [a, a]);
  }
  return t;
}, ui = (e) => (t) => {
  let r = fi(t);
  return (i) => {
    let a = i * r.length, n = i >= 1 ? r.length - 1 : Math.max(Math.floor(a), 0), o = r[n];
    return o === void 0 ? void 0 : e(o[0], o[1], a - n);
  };
}, f = ui(ci), P = (e) => {
  let t = !1, r = e.map((i) => i !== void 0 ? (t = !0, i) : 1);
  return t ? r : e;
}, re = {
  mode: "rgb",
  channels: [
    "r",
    "g",
    "b",
    "alpha"
  ],
  parse: [
    hi,
    Va,
    Ua,
    Ba,
    di,
    "srgb"
  ],
  serialize: "srgb",
  interpolate: {
    r: f,
    g: f,
    b: f,
    alpha: {
      use: f,
      fixup: P
    }
  },
  gamut: !0,
  white: {
    r: 1,
    g: 1,
    b: 1
  },
  black: {
    r: 0,
    g: 0,
    b: 0
  }
}, Ge = (e = 0) => Math.pow(Math.abs(e), 563 / 256) * Math.sign(e), hr = (e) => {
  let t = Ge(e.r), r = Ge(e.g), i = Ge(e.b), a = {
    mode: "xyz65",
    x: 0.5766690429101305 * t + 0.1855582379065463 * r + 0.1882286462349947 * i,
    y: 0.297344975250536 * t + 0.6273635662554661 * r + 0.0752914584939979 * i,
    z: 0.0270313613864123 * t + 0.0706888525358272 * r + 0.9913375368376386 * i
  };
  return e.alpha !== void 0 && (a.alpha = e.alpha), a;
}, Ue = (e) => Math.pow(Math.abs(e), 256 / 563) * Math.sign(e), dr = ({ x: e, y: t, z: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = {
    mode: "a98",
    r: Ue(e * 2.0415879038107465 - t * 0.5650069742788597 - 0.3447313507783297 * r),
    g: Ue(e * -0.9692436362808798 + t * 1.8759675015077206 + 0.0415550574071756 * r),
    b: Ue(e * 0.0134442806320312 - t * 0.1183623922310184 + 1.0151749943912058 * r)
  };
  return i !== void 0 && (a.alpha = i), a;
}, Qe = (e = 0) => {
  const t = Math.abs(e);
  return t <= 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * Math.pow((t + 0.055) / 1.055, 2.4);
}, ae = ({ r: e, g: t, b: r, alpha: i }) => {
  let a = {
    mode: "lrgb",
    r: Qe(e),
    g: Qe(t),
    b: Qe(r)
  };
  return i !== void 0 && (a.alpha = i), a;
}, Z = (e) => {
  let { r: t, g: r, b: i, alpha: a } = ae(e), n = {
    mode: "xyz65",
    x: 0.4123907992659593 * t + 0.357584339383878 * r + 0.1804807884018343 * i,
    y: 0.2126390058715102 * t + 0.715168678767756 * r + 0.0721923153607337 * i,
    z: 0.0193308187155918 * t + 0.119194779794626 * r + 0.9505321522496607 * i
  };
  return a !== void 0 && (n.alpha = a), n;
}, et = (e = 0) => {
  const t = Math.abs(e);
  return t > 31308e-7 ? (Math.sign(e) || 1) * (1.055 * Math.pow(t, 1 / 2.4) - 0.055) : e * 12.92;
}, ie = ({ r: e, g: t, b: r, alpha: i }, a = "rgb") => {
  let n = {
    mode: a,
    r: et(e),
    g: et(t),
    b: et(r)
  };
  return i !== void 0 && (n.alpha = i), n;
}, K = ({ x: e, y: t, z: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = ie({
    r: e * 3.2409699419045226 - t * 1.537383177570094 - 0.4986107602930034 * r,
    g: e * -0.9692436362808796 + t * 1.8759675015077204 + 0.0415550574071756 * r,
    b: e * 0.0556300796969936 - t * 0.2039769588889765 + 1.0569715142428784 * r
  });
  return i !== void 0 && (a.alpha = i), a;
}, pi = {
  ...re,
  mode: "a98",
  parse: ["a98-rgb"],
  serialize: "a98-rgb",
  fromMode: {
    rgb: (e) => dr(Z(e)),
    xyz65: dr
  },
  toMode: {
    rgb: (e) => K(hr(e)),
    xyz65: hr
  }
}, T = (e) => (e = e % 360) < 0 ? e + 360 : e, vi = (e, t) => e.map((r, i, a) => {
  if (r === void 0) return r;
  let n = T(r);
  return i === 0 || e[i - 1] === void 0 ? n : t(n - T(a[i - 1]));
}).reduce((r, i) => !r.length || i === void 0 || r[r.length - 1] === void 0 ? (r.push(i), r) : (r.push(i + r[r.length - 1]), r), []), q = (e) => vi(e, (t) => Math.abs(t) <= 180 ? t : t - 360 * Math.sign(t)), $ = [
  -0.14861,
  1.78277,
  -0.29227,
  -0.90649,
  1.97294,
  0
], mi = Math.PI / 180, bi = 180 / Math.PI, cr = $[3] * $[4], fr = $[1] * $[4], ur = $[1] * $[2] - $[0] * $[3], gi = ({ r: e, g: t, b: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = (ur * r + e * cr - t * fr) / (ur + cr - fr), n = r - a, o = ($[4] * (t - a) - $[2] * n) / $[3], l = {
    mode: "cubehelix",
    l: a,
    s: a === 0 || a === 1 ? void 0 : Math.sqrt(n * n + o * o) / ($[4] * a * (1 - a))
  };
  return l.s && (l.h = Math.atan2(o, n) * bi - 120), i !== void 0 && (l.alpha = i), l;
}, yi = ({ h: e, s: t, l: r, alpha: i }) => {
  let a = { mode: "rgb" };
  e = (e === void 0 ? 0 : e + 120) * mi, r === void 0 && (r = 0);
  let n = t === void 0 ? 0 : t * r * (1 - r), o = Math.cos(e), l = Math.sin(e);
  return a.r = r + n * ($[0] * o + $[1] * l), a.g = r + n * ($[2] * o + $[3] * l), a.b = r + n * ($[4] * o + $[5] * l), i !== void 0 && (a.alpha = i), a;
}, Ie = (e, t) => {
  if (e.h === void 0 || t.h === void 0 || !e.s || !t.s) return 0;
  let r = T(e.h), i = T(t.h), a = Math.sin((i - r + 360) / 2 * Math.PI / 180);
  return 2 * Math.sqrt(e.s * t.s) * a;
}, Mi = (e, t) => {
  if (e.h === void 0 || t.h === void 0) return 0;
  let r = T(e.h), i = T(t.h);
  return Math.abs(i - r) > 180 ? r - (i - 360 * Math.sign(i - r)) : i - r;
}, Ne = (e, t) => {
  if (e.h === void 0 || t.h === void 0 || !e.c || !t.c) return 0;
  let r = T(e.h), i = T(t.h), a = Math.sin((i - r + 360) / 2 * Math.PI / 180);
  return 2 * Math.sqrt(e.c * t.c) * a;
}, D = (e) => {
  let t = e.reduce((i, a) => {
    if (a !== void 0) {
      let n = a * Math.PI / 180;
      i.sin += Math.sin(n), i.cos += Math.cos(n);
    }
    return i;
  }, {
    sin: 0,
    cos: 0
  }), r = Math.atan2(t.sin, t.cos) * 180 / Math.PI;
  return r < 0 ? 360 + r : r;
}, wi = {
  mode: "cubehelix",
  channels: [
    "h",
    "s",
    "l",
    "alpha"
  ],
  parse: ["--cubehelix"],
  serialize: "--cubehelix",
  ranges: {
    h: [0, 360],
    s: [0, 4.614],
    l: [0, 1]
  },
  fromMode: { rgb: gi },
  toMode: { rgb: yi },
  interpolate: {
    h: {
      use: f,
      fixup: q
    },
    s: f,
    l: f,
    alpha: {
      use: f,
      fixup: P
    }
  },
  difference: { h: Ie },
  average: { h: D }
}, j = ({ l: e, a: t, b: r, alpha: i }, a = "lch") => {
  t === void 0 && (t = 0), r === void 0 && (r = 0);
  let n = Math.sqrt(t * t + r * r), o = {
    mode: a,
    l: e,
    c: n
  };
  return n && (o.h = T(Math.atan2(r, t) * 180 / Math.PI)), i !== void 0 && (o.alpha = i), o;
}, B = ({ l: e, c: t, h: r, alpha: i }, a = "lab") => {
  r === void 0 && (r = 0);
  let n = {
    mode: a,
    l: e,
    a: t ? t * Math.cos(r / 180 * Math.PI) : 0,
    b: t ? t * Math.sin(r / 180 * Math.PI) : 0
  };
  return i !== void 0 && (n.alpha = i), n;
}, jr = Math.pow(29, 3) / Math.pow(3, 3), Br = Math.pow(6, 3) / Math.pow(29, 3), _ = {
  X: 0.3457 / 0.3585,
  Y: 1,
  Z: 0.2958 / 0.3585
}, U = {
  X: 0.3127 / 0.329,
  Y: 1,
  Z: 0.3583 / 0.329
}, Lo = Math.pow(29, 3) / Math.pow(3, 3), Ro = Math.pow(6, 3) / Math.pow(29, 3), tt = (e) => Math.pow(e, 3) > Br ? Math.pow(e, 3) : (116 * e - 16) / jr, Yr = ({ l: e, a: t, b: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = (e + 16) / 116, n = t / 500 + a, o = a - r / 200, l = {
    mode: "xyz65",
    x: tt(n) * U.X,
    y: tt(a) * U.Y,
    z: tt(o) * U.Z
  };
  return i !== void 0 && (l.alpha = i), l;
}, Le = (e) => K(Yr(e)), rt = (e) => e > Br ? Math.cbrt(e) : (jr * e + 16) / 116, Vr = ({ x: e, y: t, z: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = rt(e / U.X), n = rt(t / U.Y), o = rt(r / U.Z), l = {
    mode: "lab65",
    l: 116 * n - 16,
    a: 500 * (a - n),
    b: 200 * (n - o)
  };
  return i !== void 0 && (l.alpha = i), l;
}, Re = (e) => {
  let t = Vr(Z(e));
  return e.r === e.b && e.b === e.g && (t.a = t.b = 0), t;
}, ce = 26 / 180 * Math.PI, Pe = Math.cos(ce), ze = Math.sin(ce), Jr = 100 / Math.log(1.39), _t = ({ l: e, c: t, h: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = {
    mode: "lab65",
    l: (Math.exp(e * 1 / Jr) - 1) / 39e-4
  }, n = (Math.exp(0.0435 * t * 1 * 1) - 1) / 0.075, o = n * Math.cos(r / 180 * Math.PI - ce), l = n * Math.sin(r / 180 * Math.PI - ce);
  return a.a = o * Pe - l / 0.83 * ze, a.b = o * ze + l / 0.83 * Pe, i !== void 0 && (a.alpha = i), a;
}, Pt = ({ l: e, a: t, b: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = t * Pe + r * ze, n = 0.83 * (r * Pe - t * ze), o = Math.sqrt(a * a + n * n), l = {
    mode: "dlch",
    l: Jr / 1 * Math.log(1 + 39e-4 * e),
    c: Math.log(1 + 0.075 * o) / (0.0435 * 1 * 1)
  };
  return l.c && (l.h = T((Math.atan2(n, a) + ce) / Math.PI * 180)), i !== void 0 && (l.alpha = i), l;
}, pr = (e) => _t(j(e, "dlch")), vr = (e) => B(Pt(e), "dlab"), xi = {
  mode: "dlab",
  parse: ["--din99o-lab"],
  serialize: "--din99o-lab",
  toMode: {
    lab65: pr,
    rgb: (e) => Le(pr(e))
  },
  fromMode: {
    lab65: vr,
    rgb: (e) => vr(Re(e))
  },
  channels: [
    "l",
    "a",
    "b",
    "alpha"
  ],
  ranges: {
    l: [0, 100],
    a: [-40.09, 45.501],
    b: [-40.469, 44.344]
  },
  interpolate: {
    l: f,
    a: f,
    b: f,
    alpha: {
      use: f,
      fixup: P
    }
  }
}, ki = {
  mode: "dlch",
  parse: ["--din99o-lch"],
  serialize: "--din99o-lch",
  toMode: {
    lab65: _t,
    dlab: (e) => B(e, "dlab"),
    rgb: (e) => Le(_t(e))
  },
  fromMode: {
    lab65: Pt,
    dlab: (e) => j(e, "dlch"),
    rgb: (e) => Pt(Re(e))
  },
  channels: [
    "l",
    "c",
    "h",
    "alpha"
  ],
  ranges: {
    l: [0, 100],
    c: [0, 51.484],
    h: [0, 360]
  },
  interpolate: {
    l: f,
    c: f,
    h: {
      use: f,
      fixup: q
    },
    alpha: {
      use: f,
      fixup: P
    }
  },
  difference: { h: Ne },
  average: { h: D }
};
function _i({ h: e, s: t, i: r, alpha: i }) {
  e = T(e !== void 0 ? e : 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = Math.abs(e / 60 % 2 - 1), n;
  switch (Math.floor(e / 60)) {
    case 0:
      n = {
        r: r * (1 + t * (3 / (2 - a) - 1)),
        g: r * (1 + t * (3 * (1 - a) / (2 - a) - 1)),
        b: r * (1 - t)
      };
      break;
    case 1:
      n = {
        r: r * (1 + t * (3 * (1 - a) / (2 - a) - 1)),
        g: r * (1 + t * (3 / (2 - a) - 1)),
        b: r * (1 - t)
      };
      break;
    case 2:
      n = {
        r: r * (1 - t),
        g: r * (1 + t * (3 / (2 - a) - 1)),
        b: r * (1 + t * (3 * (1 - a) / (2 - a) - 1))
      };
      break;
    case 3:
      n = {
        r: r * (1 - t),
        g: r * (1 + t * (3 * (1 - a) / (2 - a) - 1)),
        b: r * (1 + t * (3 / (2 - a) - 1))
      };
      break;
    case 4:
      n = {
        r: r * (1 + t * (3 * (1 - a) / (2 - a) - 1)),
        g: r * (1 - t),
        b: r * (1 + t * (3 / (2 - a) - 1))
      };
      break;
    case 5:
      n = {
        r: r * (1 + t * (3 / (2 - a) - 1)),
        g: r * (1 - t),
        b: r * (1 + t * (3 * (1 - a) / (2 - a) - 1))
      };
      break;
    default:
      n = {
        r: r * (1 - t),
        g: r * (1 - t),
        b: r * (1 - t)
      };
  }
  return n.mode = "rgb", i !== void 0 && (n.alpha = i), n;
}
function Pi({ r: e, g: t, b: r, alpha: i }) {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = Math.max(e, t, r), n = Math.min(e, t, r), o = {
    mode: "hsi",
    s: e + t + r === 0 ? 0 : 1 - 3 * n / (e + t + r),
    i: (e + t + r) / 3
  };
  return a - n !== 0 && (o.h = (a === e ? (t - r) / (a - n) + (t < r) * 6 : a === t ? (r - e) / (a - n) + 2 : (e - t) / (a - n) + 4) * 60), i !== void 0 && (o.alpha = i), o;
}
var zi = {
  mode: "hsi",
  toMode: { rgb: _i },
  parse: ["--hsi"],
  serialize: "--hsi",
  fromMode: { rgb: Pi },
  channels: [
    "h",
    "s",
    "i",
    "alpha"
  ],
  ranges: { h: [0, 360] },
  gamut: "rgb",
  interpolate: {
    h: {
      use: f,
      fixup: q
    },
    s: f,
    i: f,
    alpha: {
      use: f,
      fixup: P
    }
  },
  difference: { h: Ie },
  average: { h: D }
};
function $i({ h: e, s: t, l: r, alpha: i }) {
  e = T(e !== void 0 ? e : 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = r + t * (r < 0.5 ? r : 1 - r), n = a - (a - r) * 2 * Math.abs(e / 60 % 2 - 1), o;
  switch (Math.floor(e / 60)) {
    case 0:
      o = {
        r: a,
        g: n,
        b: 2 * r - a
      };
      break;
    case 1:
      o = {
        r: n,
        g: a,
        b: 2 * r - a
      };
      break;
    case 2:
      o = {
        r: 2 * r - a,
        g: a,
        b: n
      };
      break;
    case 3:
      o = {
        r: 2 * r - a,
        g: n,
        b: a
      };
      break;
    case 4:
      o = {
        r: n,
        g: 2 * r - a,
        b: a
      };
      break;
    case 5:
      o = {
        r: a,
        g: 2 * r - a,
        b: n
      };
      break;
    default:
      o = {
        r: 2 * r - a,
        g: 2 * r - a,
        b: 2 * r - a
      };
  }
  return o.mode = "rgb", i !== void 0 && (o.alpha = i), o;
}
function Si({ r: e, g: t, b: r, alpha: i }) {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = Math.max(e, t, r), n = Math.min(e, t, r), o = {
    mode: "hsl",
    s: a === n ? 0 : (a - n) / (1 - Math.abs(a + n - 1)),
    l: 0.5 * (a + n)
  };
  return a - n !== 0 && (o.h = (a === e ? (t - r) / (a - n) + (t < r) * 6 : a === t ? (r - e) / (a - n) + 2 : (e - t) / (a - n) + 4) * 60), i !== void 0 && (o.alpha = i), o;
}
var Ti = (e, t) => {
  switch (t) {
    case "deg":
      return +e;
    case "rad":
      return e / Math.PI * 180;
    case "grad":
      return e / 10 * 9;
    case "turn":
      return e * 360;
  }
}, Ai = new RegExp(`^hsla?\\(\\s*${Za}${ee}${he}${ee}${he}\\s*(?:,\\s*${Ht}\\s*)?\\)$`), Ei = (e) => {
  let t = e.match(Ai);
  if (!t) return;
  let r = { mode: "hsl" };
  return t[3] !== void 0 ? r.h = +t[3] : t[1] !== void 0 && t[2] !== void 0 && (r.h = Ti(t[1], t[2])), t[4] !== void 0 && (r.s = Math.min(Math.max(0, t[4] / 100), 1)), t[5] !== void 0 && (r.l = Math.min(Math.max(0, t[5] / 100), 1)), t[6] !== void 0 ? r.alpha = Math.max(0, Math.min(1, t[6] / 100)) : t[7] !== void 0 && (r.alpha = Math.max(0, Math.min(1, +t[7]))), r;
};
function Ci(e, t) {
  if (!t || t[0] !== "hsl" && t[0] !== "hsla") return;
  const r = { mode: "hsl" }, [, i, a, n, o] = t;
  if (i.type !== h.None) {
    if (i.type === h.Percentage) return;
    r.h = i.value;
  }
  if (a.type !== h.None) {
    if (a.type === h.Hue) return;
    r.s = a.value / 100;
  }
  if (n.type !== h.None) {
    if (n.type === h.Hue) return;
    r.l = n.value / 100;
  }
  return o.type !== h.None && (r.alpha = Math.min(1, Math.max(0, o.type === h.Number ? o.value : o.value / 100))), r;
}
var Zr = {
  mode: "hsl",
  toMode: { rgb: $i },
  fromMode: { rgb: Si },
  channels: [
    "h",
    "s",
    "l",
    "alpha"
  ],
  ranges: { h: [0, 360] },
  gamut: "rgb",
  parse: [Ci, Ei],
  serialize: (e) => `hsl(${e.h !== void 0 ? e.h : "none"} ${e.s !== void 0 ? e.s * 100 + "%" : "none"} ${e.l !== void 0 ? e.l * 100 + "%" : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  interpolate: {
    h: {
      use: f,
      fixup: q
    },
    s: f,
    l: f,
    alpha: {
      use: f,
      fixup: P
    }
  },
  difference: { h: Ie },
  average: { h: D }
};
function Kr({ h: e, s: t, v: r, alpha: i }) {
  e = T(e !== void 0 ? e : 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = Math.abs(e / 60 % 2 - 1), n;
  switch (Math.floor(e / 60)) {
    case 0:
      n = {
        r,
        g: r * (1 - t * a),
        b: r * (1 - t)
      };
      break;
    case 1:
      n = {
        r: r * (1 - t * a),
        g: r,
        b: r * (1 - t)
      };
      break;
    case 2:
      n = {
        r: r * (1 - t),
        g: r,
        b: r * (1 - t * a)
      };
      break;
    case 3:
      n = {
        r: r * (1 - t),
        g: r * (1 - t * a),
        b: r
      };
      break;
    case 4:
      n = {
        r: r * (1 - t * a),
        g: r * (1 - t),
        b: r
      };
      break;
    case 5:
      n = {
        r,
        g: r * (1 - t),
        b: r * (1 - t * a)
      };
      break;
    default:
      n = {
        r: r * (1 - t),
        g: r * (1 - t),
        b: r * (1 - t)
      };
  }
  return n.mode = "rgb", i !== void 0 && (n.alpha = i), n;
}
function Gr({ r: e, g: t, b: r, alpha: i }) {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = Math.max(e, t, r), n = Math.min(e, t, r), o = {
    mode: "hsv",
    s: a === 0 ? 0 : 1 - n / a,
    v: a
  };
  return a - n !== 0 && (o.h = (a === e ? (t - r) / (a - n) + (t < r) * 6 : a === t ? (r - e) / (a - n) + 2 : (e - t) / (a - n) + 4) * 60), i !== void 0 && (o.alpha = i), o;
}
var Ur = {
  mode: "hsv",
  toMode: { rgb: Kr },
  parse: ["--hsv"],
  serialize: "--hsv",
  fromMode: { rgb: Gr },
  channels: [
    "h",
    "s",
    "v",
    "alpha"
  ],
  ranges: { h: [0, 360] },
  gamut: "rgb",
  interpolate: {
    h: {
      use: f,
      fixup: q
    },
    s: f,
    v: f,
    alpha: {
      use: f,
      fixup: P
    }
  },
  difference: { h: Ie },
  average: { h: D }
};
function Ii({ h: e, w: t, b: r, alpha: i }) {
  if (t === void 0 && (t = 0), r === void 0 && (r = 0), t + r > 1) {
    let a = t + r;
    t /= a, r /= a;
  }
  return Kr({
    h: e,
    s: r === 1 ? 1 : 1 - t / (1 - r),
    v: 1 - r,
    alpha: i
  });
}
function Ni(e) {
  let t = Gr(e);
  if (t === void 0) return;
  let r = t.s !== void 0 ? t.s : 0, i = t.v !== void 0 ? t.v : 0, a = {
    mode: "hwb",
    w: (1 - r) * i,
    b: 1 - i
  };
  return t.h !== void 0 && (a.h = t.h), t.alpha !== void 0 && (a.alpha = t.alpha), a;
}
function Li(e, t) {
  if (!t || t[0] !== "hwb") return;
  const r = { mode: "hwb" }, [, i, a, n, o] = t;
  if (i.type !== h.None) {
    if (i.type === h.Percentage) return;
    r.h = i.value;
  }
  if (a.type !== h.None) {
    if (a.type === h.Hue) return;
    r.w = a.value / 100;
  }
  if (n.type !== h.None) {
    if (n.type === h.Hue) return;
    r.b = n.value / 100;
  }
  return o.type !== h.None && (r.alpha = Math.min(1, Math.max(0, o.type === h.Number ? o.value : o.value / 100))), r;
}
var Ri = {
  mode: "hwb",
  toMode: { rgb: Ii },
  fromMode: { rgb: Ni },
  channels: [
    "h",
    "w",
    "b",
    "alpha"
  ],
  ranges: { h: [0, 360] },
  gamut: "rgb",
  parse: [Li],
  serialize: (e) => `hwb(${e.h !== void 0 ? e.h : "none"} ${e.w !== void 0 ? e.w * 100 + "%" : "none"} ${e.b !== void 0 ? e.b * 100 + "%" : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  interpolate: {
    h: {
      use: f,
      fixup: q
    },
    w: f,
    b: f,
    alpha: {
      use: f,
      fixup: P
    }
  },
  difference: { h: Mi },
  average: { h: D }
}, We = 0.1593017578125, Qr = 78.84375, He = 0.8359375, Oe = 18.8515625, qe = 18.6875;
function at(e) {
  if (e < 0) return 0;
  const t = Math.pow(e, 1 / Qr);
  return 1e4 * Math.pow(Math.max(0, t - He) / (Oe - qe * t), 1 / We);
}
function it(e) {
  if (e < 0) return 0;
  const t = Math.pow(e / 1e4, We);
  return Math.pow((He + Oe * t) / (1 + qe * t), Qr);
}
var nt = (e) => Math.max(e / 203, 0), mr = ({ i: e, t, p: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  const a = at(e + 0.008609037037932761 * t + 0.11102962500302593 * r), n = at(e - 0.00860903703793275 * t - 0.11102962500302599 * r), o = at(e + 0.5600313357106791 * t - 0.32062717498731885 * r), l = {
    mode: "xyz65",
    x: nt(2.070152218389422 * a - 1.3263473389671556 * n + 0.2066510476294051 * o),
    y: nt(0.3647385209748074 * a + 0.680566024947227 * n - 0.0453045459220346 * o),
    z: nt(-0.049747207535812 * a - 0.0492609666966138 * n + 1.1880659249923042 * o)
  };
  return i !== void 0 && (l.alpha = i), l;
}, ot = (e = 0) => Math.max(e * 203, 0), br = ({ x: e, y: t, z: r, alpha: i }) => {
  const a = ot(e), n = ot(t), o = ot(r), l = it(0.3592832590121217 * a + 0.6976051147779502 * n - 0.0358915932320289 * o), s = it(-0.1920808463704995 * a + 1.1004767970374323 * n + 0.0753748658519118 * o), u = it(0.0070797844607477 * a + 0.0748396662186366 * n + 0.8433265453898765 * o), c = {
    mode: "itp",
    i: 0.5 * l + 0.5 * s,
    t: 1.61376953125 * l - 3.323486328125 * s + 1.709716796875 * u,
    p: 4.378173828125 * l - 4.24560546875 * s - 0.132568359375 * u
  };
  return i !== void 0 && (c.alpha = i), c;
}, Wi = {
  mode: "itp",
  channels: [
    "i",
    "t",
    "p",
    "alpha"
  ],
  parse: ["--ictcp"],
  serialize: "--ictcp",
  toMode: {
    xyz65: mr,
    rgb: (e) => K(mr(e))
  },
  fromMode: {
    xyz65: br,
    rgb: (e) => br(Z(e))
  },
  ranges: {
    i: [0, 0.581],
    t: [-0.369, 0.272],
    p: [-0.164, 0.331]
  },
  interpolate: {
    i: f,
    t: f,
    p: f,
    alpha: {
      use: f,
      fixup: P
    }
  }
}, Hi = 134.03437499999998, Oi = 16295499532821565e-27, lt = (e) => {
  if (e < 0) return 0;
  let t = Math.pow(e / 1e4, We);
  return Math.pow((He + Oe * t) / (1 + qe * t), Hi);
}, st = (e = 0) => Math.max(e * 203, 0), ea = ({ x: e, y: t, z: r, alpha: i }) => {
  e = st(e), t = st(t), r = st(r);
  let a = 1.15 * e - 0.15 * r, n = 0.66 * t + 0.34 * e, o = lt(0.41478972 * a + 0.579999 * n + 0.014648 * r), l = lt(-0.20151 * a + 1.120649 * n + 0.0531008 * r), s = lt(-0.0166008 * a + 0.2648 * n + 0.6684799 * r), u = (o + l) / 2, c = {
    mode: "jab",
    j: 0.44 * u / (1 - 0.56 * u) - Oi,
    a: 3.524 * o - 4.066708 * l + 0.542708 * s,
    b: 0.199076 * o + 1.096799 * l - 1.295875 * s
  };
  return i !== void 0 && (c.alpha = i), c;
}, qi = 134.03437499999998, gr = 16295499532821565e-27, ht = (e) => {
  if (e < 0) return 0;
  let t = Math.pow(e, 1 / qi);
  return 1e4 * Math.pow((He - t) / (qe * t - Oe), 1 / We);
}, dt = (e) => e / 203, ta = ({ j: e, a: t, b: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = (e + gr) / (0.44 + 0.56 * (e + gr)), n = ht(a + 0.13860504 * t + 0.058047316 * r), o = ht(a - 0.13860504 * t - 0.058047316 * r), l = ht(a - 0.096019242 * t - 0.8118919 * r), s = {
    mode: "xyz65",
    x: dt(1.661373024652174 * n - 0.914523081304348 * o + 0.23136208173913045 * l),
    y: dt(-0.3250758611844533 * n + 1.571847026732543 * o - 0.21825383453227928 * l),
    z: dt(-0.090982811 * n - 0.31272829 * o + 1.5227666 * l)
  };
  return i !== void 0 && (s.alpha = i), s;
}, ra = (e) => {
  let t = ea(Z(e));
  return e.r === e.b && e.b === e.g && (t.a = t.b = 0), t;
}, aa = (e) => K(ta(e)), Di = {
  mode: "jab",
  channels: [
    "j",
    "a",
    "b",
    "alpha"
  ],
  parse: ["--jzazbz"],
  serialize: "--jzazbz",
  fromMode: {
    rgb: ra,
    xyz65: ea
  },
  toMode: {
    rgb: aa,
    xyz65: ta
  },
  ranges: {
    j: [0, 0.222],
    a: [-0.109, 0.129],
    b: [-0.185, 0.134]
  },
  interpolate: {
    j: f,
    a: f,
    b: f,
    alpha: {
      use: f,
      fixup: P
    }
  }
}, yr = ({ j: e, a: t, b: r, alpha: i }) => {
  t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = Math.sqrt(t * t + r * r), n = {
    mode: "jch",
    j: e,
    c: a
  };
  return a && (n.h = T(Math.atan2(r, t) * 180 / Math.PI)), i !== void 0 && (n.alpha = i), n;
}, Mr = ({ j: e, c: t, h: r, alpha: i }) => {
  r === void 0 && (r = 0);
  let a = {
    mode: "jab",
    j: e,
    a: t ? t * Math.cos(r / 180 * Math.PI) : 0,
    b: t ? t * Math.sin(r / 180 * Math.PI) : 0
  };
  return i !== void 0 && (a.alpha = i), a;
}, Fi = {
  mode: "jch",
  parse: ["--jzczhz"],
  serialize: "--jzczhz",
  toMode: {
    jab: Mr,
    rgb: (e) => aa(Mr(e))
  },
  fromMode: {
    rgb: (e) => yr(ra(e)),
    jab: yr
  },
  channels: [
    "j",
    "c",
    "h",
    "alpha"
  ],
  ranges: {
    j: [0, 0.221],
    c: [0, 0.19],
    h: [0, 360]
  },
  interpolate: {
    h: {
      use: f,
      fixup: q
    },
    c: f,
    j: f,
    alpha: {
      use: f,
      fixup: P
    }
  },
  difference: { h: Ne },
  average: { h: D }
}, De = Math.pow(29, 3) / Math.pow(3, 3), qt = Math.pow(6, 3) / Math.pow(29, 3), ct = (e) => Math.pow(e, 3) > qt ? Math.pow(e, 3) : (116 * e - 16) / De, Dt = ({ l: e, a: t, b: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = (e + 16) / 116, n = t / 500 + a, o = a - r / 200, l = {
    mode: "xyz50",
    x: ct(n) * _.X,
    y: ct(a) * _.Y,
    z: ct(o) * _.Z
  };
  return i !== void 0 && (l.alpha = i), l;
}, ve = ({ x: e, y: t, z: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = ie({
    r: e * 3.1341359569958707 - t * 1.6173863321612538 - 0.4906619460083532 * r,
    g: e * -0.978795502912089 + t * 1.916254567259524 + 0.03344273116131949 * r,
    b: e * 0.07195537988411677 - t * 0.2289768264158322 + 1.405386058324125 * r
  });
  return i !== void 0 && (a.alpha = i), a;
}, ia = (e) => ve(Dt(e)), me = (e) => {
  let { r: t, g: r, b: i, alpha: a } = ae(e), n = {
    mode: "xyz50",
    x: 0.436065742824811 * t + 0.3851514688337912 * r + 0.14307845442264197 * i,
    y: 0.22249319175623702 * t + 0.7168870538238823 * r + 0.06061979053616537 * i,
    z: 0.013923904500943465 * t + 0.09708128566574634 * r + 0.7140993584005155 * i
  };
  return a !== void 0 && (n.alpha = a), n;
}, ft = (e) => e > qt ? Math.cbrt(e) : (De * e + 16) / 116, Ft = ({ x: e, y: t, z: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = ft(e / _.X), n = ft(t / _.Y), o = ft(r / _.Z), l = {
    mode: "lab",
    l: 116 * n - 16,
    a: 500 * (a - n),
    b: 200 * (n - o)
  };
  return i !== void 0 && (l.alpha = i), l;
}, na = (e) => {
  let t = Ft(me(e));
  return e.r === e.b && e.b === e.g && (t.a = t.b = 0), t;
};
function Xi(e, t) {
  if (!t || t[0] !== "lab") return;
  const r = { mode: "lab" }, [, i, a, n, o] = t;
  if (!(i.type === h.Hue || a.type === h.Hue || n.type === h.Hue))
    return i.type !== h.None && (r.l = Math.min(Math.max(0, i.value), 100)), a.type !== h.None && (r.a = a.type === h.Number ? a.value : a.value * 125 / 100), n.type !== h.None && (r.b = n.type === h.Number ? n.value : n.value * 125 / 100), o.type !== h.None && (r.alpha = Math.min(1, Math.max(0, o.type === h.Number ? o.value : o.value / 100))), r;
}
var Xt = {
  mode: "lab",
  toMode: {
    xyz50: Dt,
    rgb: ia
  },
  fromMode: {
    xyz50: Ft,
    rgb: na
  },
  channels: [
    "l",
    "a",
    "b",
    "alpha"
  ],
  ranges: {
    l: [0, 100],
    a: [-125, 125],
    b: [-125, 125]
  },
  parse: [Xi],
  serialize: (e) => `lab(${e.l !== void 0 ? e.l : "none"} ${e.a !== void 0 ? e.a : "none"} ${e.b !== void 0 ? e.b : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  interpolate: {
    l: f,
    a: f,
    b: f,
    alpha: {
      use: f,
      fixup: P
    }
  }
}, ji = {
  ...Xt,
  mode: "lab65",
  parse: ["--lab-d65"],
  serialize: "--lab-d65",
  toMode: {
    xyz65: Yr,
    rgb: Le
  },
  fromMode: {
    xyz65: Vr,
    rgb: Re
  },
  ranges: {
    l: [0, 100],
    a: [-125, 125],
    b: [-125, 125]
  }
};
function Bi(e, t) {
  if (!t || t[0] !== "lch") return;
  const r = { mode: "lch" }, [, i, a, n, o] = t;
  if (i.type !== h.None) {
    if (i.type === h.Hue) return;
    r.l = Math.min(Math.max(0, i.value), 100);
  }
  if (a.type !== h.None && (r.c = Math.max(0, a.type === h.Number ? a.value : a.value * 150 / 100)), n.type !== h.None) {
    if (n.type === h.Percentage) return;
    r.h = n.value;
  }
  return o.type !== h.None && (r.alpha = Math.min(1, Math.max(0, o.type === h.Number ? o.value : o.value / 100))), r;
}
var jt = {
  mode: "lch",
  toMode: {
    lab: B,
    rgb: (e) => ia(B(e))
  },
  fromMode: {
    rgb: (e) => j(na(e)),
    lab: j
  },
  channels: [
    "l",
    "c",
    "h",
    "alpha"
  ],
  ranges: {
    l: [0, 100],
    c: [0, 150],
    h: [0, 360]
  },
  parse: [Bi],
  serialize: (e) => `lch(${e.l !== void 0 ? e.l : "none"} ${e.c !== void 0 ? e.c : "none"} ${e.h !== void 0 ? e.h : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  interpolate: {
    h: {
      use: f,
      fixup: q
    },
    c: f,
    l: f,
    alpha: {
      use: f,
      fixup: P
    }
  },
  difference: { h: Ne },
  average: { h: D }
}, Yi = {
  ...jt,
  mode: "lch65",
  parse: ["--lch-d65"],
  serialize: "--lch-d65",
  toMode: {
    lab65: (e) => B(e, "lab65"),
    rgb: (e) => Le(B(e, "lab65"))
  },
  fromMode: {
    rgb: (e) => j(Re(e), "lch65"),
    lab65: (e) => j(e, "lch65")
  },
  ranges: {
    l: [0, 100],
    c: [0, 150],
    h: [0, 360]
  }
}, oa = ({ l: e, u: t, v: r, alpha: i }) => {
  t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = Math.sqrt(t * t + r * r), n = {
    mode: "lchuv",
    l: e,
    c: a
  };
  return a && (n.h = T(Math.atan2(r, t) * 180 / Math.PI)), i !== void 0 && (n.alpha = i), n;
}, la = ({ l: e, c: t, h: r, alpha: i }) => {
  r === void 0 && (r = 0);
  let a = {
    mode: "luv",
    l: e,
    u: t ? t * Math.cos(r / 180 * Math.PI) : 0,
    v: t ? t * Math.sin(r / 180 * Math.PI) : 0
  };
  return i !== void 0 && (a.alpha = i), a;
}, sa = (e, t, r) => 4 * e / (e + 15 * t + 3 * r), ha = (e, t, r) => 9 * t / (e + 15 * t + 3 * r), Vi = sa(_.X, _.Y, _.Z), Ji = ha(_.X, _.Y, _.Z), Zi = (e) => e <= qt ? De * e : 116 * Math.cbrt(e) - 16, zt = ({ x: e, y: t, z: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = Zi(t / _.Y), n = sa(e, t, r), o = ha(e, t, r);
  !isFinite(n) || !isFinite(o) ? a = n = o = 0 : (n = 13 * a * (n - Vi), o = 13 * a * (o - Ji));
  let l = {
    mode: "luv",
    l: a,
    u: n,
    v: o
  };
  return i !== void 0 && (l.alpha = i), l;
}, Ki = (e, t, r) => 4 * e / (e + 15 * t + 3 * r), Gi = (e, t, r) => 9 * t / (e + 15 * t + 3 * r), Ui = Ki(_.X, _.Y, _.Z), Qi = Gi(_.X, _.Y, _.Z), $t = ({ l: e, u: t, v: r, alpha: i }) => {
  if (e === void 0 && (e = 0), e === 0) return {
    mode: "xyz50",
    x: 0,
    y: 0,
    z: 0
  };
  t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = t / (13 * e) + Ui, n = r / (13 * e) + Qi, o = _.Y * (e <= 8 ? e / De : Math.pow((e + 16) / 116, 3)), l = {
    mode: "xyz50",
    x: o * (9 * a) / (4 * n),
    y: o,
    z: o * (12 - 3 * a - 20 * n) / (4 * n)
  };
  return i !== void 0 && (l.alpha = i), l;
}, en = (e) => oa(zt(me(e))), tn = (e) => ve($t(la(e))), rn = {
  mode: "lchuv",
  toMode: {
    luv: la,
    rgb: tn
  },
  fromMode: {
    rgb: en,
    luv: oa
  },
  channels: [
    "l",
    "c",
    "h",
    "alpha"
  ],
  parse: ["--lchuv"],
  serialize: "--lchuv",
  ranges: {
    l: [0, 100],
    c: [0, 176.956],
    h: [0, 360]
  },
  interpolate: {
    h: {
      use: f,
      fixup: q
    },
    c: f,
    l: f,
    alpha: {
      use: f,
      fixup: P
    }
  },
  difference: { h: Ne },
  average: { h: D }
}, an = {
  ...re,
  mode: "lrgb",
  toMode: { rgb: ie },
  fromMode: { rgb: ae },
  parse: ["srgb-linear"],
  serialize: "srgb-linear"
}, nn = {
  mode: "luv",
  toMode: {
    xyz50: $t,
    rgb: (e) => ve($t(e))
  },
  fromMode: {
    xyz50: zt,
    rgb: (e) => zt(me(e))
  },
  channels: [
    "l",
    "u",
    "v",
    "alpha"
  ],
  parse: ["--luv"],
  serialize: "--luv",
  ranges: {
    l: [0, 100],
    u: [-84.936, 175.042],
    v: [-125.882, 87.243]
  },
  interpolate: {
    l: f,
    u: f,
    v: f,
    alpha: {
      use: f,
      fixup: P
    }
  }
}, da = ({ r: e, g: t, b: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = Math.cbrt(0.412221469470763 * e + 0.5363325372617348 * t + 0.0514459932675022 * r), n = Math.cbrt(0.2119034958178252 * e + 0.6806995506452344 * t + 0.1073969535369406 * r), o = Math.cbrt(0.0883024591900564 * e + 0.2817188391361215 * t + 0.6299787016738222 * r), l = {
    mode: "oklab",
    l: 0.210454268309314 * a + 0.7936177747023054 * n - 0.0040720430116193 * o,
    a: 1.9779985324311684 * a - 2.42859224204858 * n + 0.450593709617411 * o,
    b: 0.0259040424655478 * a + 0.7827717124575296 * n - 0.8086757549230774 * o
  };
  return i !== void 0 && (l.alpha = i), l;
}, Fe = (e) => {
  let t = da(ae(e));
  return e.r === e.b && e.b === e.g && (t.a = t.b = 0), t;
}, be = ({ l: e, a: t, b: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = Math.pow(e + 0.3963377773761749 * t + 0.2158037573099136 * r, 3), n = Math.pow(e - 0.1055613458156586 * t - 0.0638541728258133 * r, 3), o = Math.pow(e - 0.0894841775298119 * t - 1.2914855480194092 * r, 3), l = {
    mode: "lrgb",
    r: 4.076741636075957 * a - 3.3077115392580616 * n + 0.2309699031821044 * o,
    g: -1.2684379732850317 * a + 2.6097573492876887 * n - 0.3413193760026573 * o,
    b: -0.0041960761386756 * a - 0.7034186179359362 * n + 1.7076146940746117 * o
  };
  return i !== void 0 && (l.alpha = i), l;
}, Xe = (e) => ie(be(e));
function St(e) {
  const i = 1.170873786407767;
  return 0.5 * (i * e - 0.206 + Math.sqrt((i * e - 0.206) * (i * e - 0.206) + 4 * 0.03 * i * e));
}
function $e(e) {
  return (e * e + 0.206 * e) / (1.206 / 1.03 * (e + 0.03));
}
function on(e, t) {
  let r, i, a, n, o, l, s, u;
  -1.88170328 * e - 0.80936493 * t > 1 ? (r = 1.19086277, i = 1.76576728, a = 0.59662641, n = 0.75515197, o = 0.56771245, l = 4.0767416621, s = -3.3077115913, u = 0.2309699292) : 1.81444104 * e - 1.19445276 * t > 1 ? (r = 0.73956515, i = -0.45954404, a = 0.08285427, n = 0.1254107, o = 0.14503204, l = -1.2684380046, s = 2.6097574011, u = -0.3413193965) : (r = 1.35733652, i = -915799e-8, a = -1.1513021, n = -0.50559606, o = 692167e-8, l = -0.0041960863, s = -0.7034186147, u = 1.707614701);
  let c = r + i * e + a * t + n * e * e + o * e * t, d = 0.3963377774 * e + 0.2158037573 * t, v = -0.1055613458 * e - 0.0638541728 * t, m = -0.0894841775 * e - 1.291485548 * t;
  {
    let b = 1 + c * d, g = 1 + c * v, y = 1 + c * m, x = b * b * b, k = g * g * g, w = y * y * y, C = 3 * d * b * b, I = 3 * v * g * g, z = 3 * m * y * y, A = 6 * d * d * b, F = 6 * v * v * g, ne = 6 * m * m * y, G = l * x + s * k + u * w, Y = l * C + s * I + u * z, oe = l * A + s * F + u * ne;
    c = c - G * Y / (Y * Y - 0.5 * G * oe);
  }
  return c;
}
function Bt(e, t) {
  let r = on(e, t), i = be({
    l: 1,
    a: r * e,
    b: r * t
  }), a = Math.cbrt(1 / Math.max(i.r, i.g, i.b));
  return [a, a * r];
}
function ln(e, t, r, i, a, n = null) {
  n || (n = Bt(e, t));
  let o;
  if ((r - a) * n[1] - (n[0] - a) * i <= 0) o = n[1] * a / (i * n[0] + n[1] * (a - r));
  else {
    o = n[1] * (a - 1) / (i * (n[0] - 1) + n[1] * (a - r));
    {
      let l = r - a, s = i, u = 0.3963377774 * e + 0.2158037573 * t, c = -0.1055613458 * e - 0.0638541728 * t, d = -0.0894841775 * e - 1.291485548 * t, v = l + s * u, m = l + s * c, b = l + s * d;
      {
        let g = a * (1 - o) + o * r, y = o * i, x = g + y * u, k = g + y * c, w = g + y * d, C = x * x * x, I = k * k * k, z = w * w * w, A = 3 * v * x * x, F = 3 * m * k * k, ne = 3 * b * w * w, G = 6 * v * v * x, Y = 6 * m * m * k, oe = 6 * b * b * w, ar = 4.0767416621 * C - 3.3077115913 * I + 0.2309699292 * z - 1, Be = 4.0767416621 * A - 3.3077115913 * F + 0.2309699292 * ne, Ra = 4.0767416621 * G - 3.3077115913 * Y + 0.2309699292 * oe, ir = Be / (Be * Be - 0.5 * ar * Ra), Ye = -ar * ir, nr = -1.2684380046 * C + 2.6097574011 * I - 0.3413193965 * z - 1, Ve = -1.2684380046 * A + 2.6097574011 * F - 0.3413193965 * ne, Wa = -1.2684380046 * G + 2.6097574011 * Y - 0.3413193965 * oe, or = Ve / (Ve * Ve - 0.5 * nr * Wa), Je = -nr * or, lr = -0.0041960863 * C - 0.7034186147 * I + 1.707614701 * z - 1, Ze = -0.0041960863 * A - 0.7034186147 * F + 1.707614701 * ne, Ha = -0.0041960863 * G - 0.7034186147 * Y + 1.707614701 * oe, sr = Ze / (Ze * Ze - 0.5 * lr * Ha), Ke = -lr * sr;
        Ye = ir >= 0 ? Ye : 1e6, Je = or >= 0 ? Je : 1e6, Ke = sr >= 0 ? Ke : 1e6, o += Math.min(Ye, Math.min(Je, Ke));
      }
    }
  }
  return o;
}
function Yt(e, t, r = null) {
  r || (r = Bt(e, t));
  let i = r[0], a = r[1];
  return [a / i, a / (1 - i)];
}
function ca(e, t, r) {
  let i = Bt(t, r), a = ln(t, r, e, 1, e, i), n = Yt(t, r, i), o = 0.11516993 + 1 / (7.4477897 + 4.1590124 * r + t * (-2.19557347 + 1.75198401 * r + t * (-2.13704948 - 10.02301043 * r + t * (-4.24894561 + 5.38770819 * r + 4.69891013 * t)))), l = 0.11239642 + 1 / (1.6132032 - 0.68124379 * r + t * (0.40370612 + 0.90148123 * r + t * (-0.27087943 + 0.6122399 * r + t * (299215e-8 - 0.45399568 * r - 0.14661872 * t)))), s = a / Math.min(e * n[0], (1 - e) * n[1]), u = e * o, c = (1 - e) * l, d = 0.9 * s * Math.sqrt(Math.sqrt(1 / (1 / (u * u * u * u) + 1 / (c * c * c * c))));
  return u = e * 0.4, c = (1 - e) * 0.8, [
    Math.sqrt(1 / (1 / (u * u) + 1 / (c * c))),
    d,
    a
  ];
}
function wr(e) {
  const t = e.l !== void 0 ? e.l : 0, r = e.a !== void 0 ? e.a : 0, i = e.b !== void 0 ? e.b : 0, a = {
    mode: "okhsl",
    l: St(t)
  };
  e.alpha !== void 0 && (a.alpha = e.alpha);
  let n = Math.sqrt(r * r + i * i);
  if (!n)
    return a.s = 0, a;
  let [o, l, s] = ca(t, r / n, i / n), u;
  if (n < l) {
    let c = 0, d = 0.8 * o, v = 1 - d / l;
    u = (n - c) / (d + v * (n - c)) * 0.8;
  } else {
    let c = l, d = 0.2 * l * l * 1.25 * 1.25 / o, v = 1 - d / (s - l);
    u = 0.8 + 0.2 * ((n - c) / (d + v * (n - c)));
  }
  return u && (a.s = u, a.h = T(Math.atan2(i, r) * 180 / Math.PI)), a;
}
function xr(e) {
  let t = e.h !== void 0 ? e.h : 0, r = e.s !== void 0 ? e.s : 0, i = e.l !== void 0 ? e.l : 0;
  const a = {
    mode: "oklab",
    l: $e(i)
  };
  if (e.alpha !== void 0 && (a.alpha = e.alpha), !r || i === 1)
    return a.a = a.b = 0, a;
  let n = Math.cos(t / 180 * Math.PI), o = Math.sin(t / 180 * Math.PI), [l, s, u] = ca(a.l, n, o), c, d, v, m;
  r < 0.8 ? (c = 1.25 * r, d = 0, v = 0.8 * l, m = 1 - v / s) : (c = 5 * (r - 0.8), d = s, v = 0.2 * s * s * 1.25 * 1.25 / l, m = 1 - v / (u - s));
  let b = d + c * v / (1 - m * c);
  return a.a = b * n, a.b = b * o, a;
}
var sn = {
  ...Zr,
  mode: "okhsl",
  channels: [
    "h",
    "s",
    "l",
    "alpha"
  ],
  parse: ["--okhsl"],
  serialize: "--okhsl",
  fromMode: {
    oklab: wr,
    rgb: (e) => wr(Fe(e))
  },
  toMode: {
    oklab: xr,
    rgb: (e) => Xe(xr(e))
  }
};
function kr(e) {
  let t = e.l !== void 0 ? e.l : 0, r = e.a !== void 0 ? e.a : 0, i = e.b !== void 0 ? e.b : 0, a = Math.sqrt(r * r + i * i), n = a ? r / a : 1, o = a ? i / a : 1, [l, s] = Yt(n, o), u = 0.5, c = 1 - u / l, d = s / (a + t * s), v = d * t, m = d * a, b = $e(v), g = m * b / v, y = be({
    l: b,
    a: n * g,
    b: o * g
  }), x = Math.cbrt(1 / Math.max(y.r, y.g, y.b, 0));
  t = t / x, a = a / x * St(t) / t, t = St(t);
  const k = {
    mode: "okhsv",
    s: a ? (u + s) * m / (s * u + s * c * m) : 0,
    v: t ? t / v : 0
  };
  return k.s && (k.h = T(Math.atan2(i, r) * 180 / Math.PI)), e.alpha !== void 0 && (k.alpha = e.alpha), k;
}
function _r(e) {
  const t = { mode: "oklab" };
  e.alpha !== void 0 && (t.alpha = e.alpha);
  const r = e.h !== void 0 ? e.h : 0, i = e.s !== void 0 ? e.s : 0, a = e.v !== void 0 ? e.v : 0, n = Math.cos(r / 180 * Math.PI), o = Math.sin(r / 180 * Math.PI), [l, s] = Yt(n, o), u = 0.5, c = 1 - u / l, d = 1 - i * u / (u + s - s * c * i), v = i * s * u / (u + s - s * c * i), m = $e(d), b = v * m / d, g = be({
    l: m,
    a: n * b,
    b: o * b
  }), y = Math.cbrt(1 / Math.max(g.r, g.g, g.b, 0)), x = $e(a * d), k = v * x / d;
  return t.l = x * y, t.a = k * n * y, t.b = k * o * y, t;
}
var hn = {
  ...Ur,
  mode: "okhsv",
  channels: [
    "h",
    "s",
    "v",
    "alpha"
  ],
  parse: ["--okhsv"],
  serialize: "--okhsv",
  fromMode: {
    oklab: kr,
    rgb: (e) => kr(Fe(e))
  },
  toMode: {
    oklab: _r,
    rgb: (e) => Xe(_r(e))
  }
};
function dn(e, t) {
  if (!t || t[0] !== "oklab") return;
  const r = { mode: "oklab" }, [, i, a, n, o] = t;
  if (!(i.type === h.Hue || a.type === h.Hue || n.type === h.Hue))
    return i.type !== h.None && (r.l = Math.min(Math.max(0, i.type === h.Number ? i.value : i.value / 100), 1)), a.type !== h.None && (r.a = a.type === h.Number ? a.value : a.value * 0.4 / 100), n.type !== h.None && (r.b = n.type === h.Number ? n.value : n.value * 0.4 / 100), o.type !== h.None && (r.alpha = Math.min(1, Math.max(0, o.type === h.Number ? o.value : o.value / 100))), r;
}
var cn = {
  ...Xt,
  mode: "oklab",
  toMode: {
    lrgb: be,
    rgb: Xe
  },
  fromMode: {
    lrgb: da,
    rgb: Fe
  },
  ranges: {
    l: [0, 1],
    a: [-0.4, 0.4],
    b: [-0.4, 0.4]
  },
  parse: [dn],
  serialize: (e) => `oklab(${e.l !== void 0 ? e.l : "none"} ${e.a !== void 0 ? e.a : "none"} ${e.b !== void 0 ? e.b : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`
};
function fn(e, t) {
  if (!t || t[0] !== "oklch") return;
  const r = { mode: "oklch" }, [, i, a, n, o] = t;
  if (i.type !== h.None) {
    if (i.type === h.Hue) return;
    r.l = Math.min(Math.max(0, i.type === h.Number ? i.value : i.value / 100), 1);
  }
  if (a.type !== h.None && (r.c = Math.max(0, a.type === h.Number ? a.value : a.value * 0.4 / 100)), n.type !== h.None) {
    if (n.type === h.Percentage) return;
    r.h = n.value;
  }
  return o.type !== h.None && (r.alpha = Math.min(1, Math.max(0, o.type === h.Number ? o.value : o.value / 100))), r;
}
var un = {
  ...jt,
  mode: "oklch",
  toMode: {
    oklab: (e) => B(e, "oklab"),
    rgb: (e) => Xe(B(e, "oklab"))
  },
  fromMode: {
    rgb: (e) => j(Fe(e), "oklch"),
    oklab: (e) => j(e, "oklch")
  },
  parse: [fn],
  serialize: (e) => `oklch(${e.l !== void 0 ? e.l : "none"} ${e.c !== void 0 ? e.c : "none"} ${e.h !== void 0 ? e.h : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  ranges: {
    l: [0, 1],
    c: [0, 0.4],
    h: [0, 360]
  }
}, Pr = (e) => {
  let { r: t, g: r, b: i, alpha: a } = ae(e), n = {
    mode: "xyz65",
    x: 0.486570948648216 * t + 0.265667693169093 * r + 0.1982172852343625 * i,
    y: 0.2289745640697487 * t + 0.6917385218365062 * r + 0.079286914093745 * i,
    z: 0 * t + 0.0451133818589026 * r + 1.043944368900976 * i
  };
  return a !== void 0 && (n.alpha = a), n;
}, zr = ({ x: e, y: t, z: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = ie({
    r: e * 2.4934969119414263 - t * 0.9313836179191242 - 0.402710784450717 * r,
    g: e * -0.8294889695615749 + t * 1.7626640603183465 + 0.0236246858419436 * r,
    b: e * 0.0358458302437845 - t * 0.0761723892680418 + 0.9568845240076871 * r
  }, "p3");
  return i !== void 0 && (a.alpha = i), a;
}, pn = {
  ...re,
  mode: "p3",
  parse: ["display-p3"],
  serialize: "display-p3",
  fromMode: {
    rgb: (e) => zr(Z(e)),
    xyz65: zr
  },
  toMode: {
    rgb: (e) => K(Pr(e)),
    xyz65: Pr
  }
}, ut = (e) => {
  let t = Math.abs(e);
  return t >= 1 / 512 ? Math.sign(e) * Math.pow(t, 1 / 1.8) : 16 * e;
}, $r = ({ x: e, y: t, z: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = {
    mode: "prophoto",
    r: ut(e * 1.3457868816471585 - t * 0.2555720873797946 - 0.0511018649755453 * r),
    g: ut(e * -0.5446307051249019 + t * 1.5082477428451466 + 0.0205274474364214 * r),
    b: ut(e * 0 + t * 0 + 1.2119675456389452 * r)
  };
  return i !== void 0 && (a.alpha = i), a;
}, pt = (e = 0) => {
  let t = Math.abs(e);
  return t >= 0.03125 ? Math.sign(e) * Math.pow(t, 1.8) : e / 16;
}, Sr = (e) => {
  let t = pt(e.r), r = pt(e.g), i = pt(e.b), a = {
    mode: "xyz50",
    x: 0.7977666449006423 * t + 0.1351812974005331 * r + 0.0313477341283922 * i,
    y: 0.2880748288194013 * t + 0.7118352342418731 * r + 899369387256e-16 * i,
    z: 0 * t + 0 * r + 0.8251046025104602 * i
  };
  return e.alpha !== void 0 && (a.alpha = e.alpha), a;
}, vn = {
  ...re,
  mode: "prophoto",
  parse: ["prophoto-rgb"],
  serialize: "prophoto-rgb",
  fromMode: {
    xyz50: $r,
    rgb: (e) => $r(me(e))
  },
  toMode: {
    xyz50: Sr,
    rgb: (e) => ve(Sr(e))
  }
}, mn = 1.09929682680944, bn = 0.018053968510807, vt = (e) => {
  const t = Math.abs(e);
  return t > bn ? (Math.sign(e) || 1) * (mn * Math.pow(t, 0.45) - 0.09929682680944008) : 4.5 * e;
}, Tr = ({ x: e, y: t, z: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = {
    mode: "rec2020",
    r: vt(e * 1.7166511879712683 - t * 0.3556707837763925 - 0.2533662813736599 * r),
    g: vt(e * -0.6666843518324893 + t * 1.6164812366349395 + 0.0157685458139111 * r),
    b: vt(e * 0.0176398574453108 - t * 0.0427706132578085 + 0.9421031212354739 * r)
  };
  return i !== void 0 && (a.alpha = i), a;
}, Ar = 1.09929682680944, gn = 0.018053968510807, mt = (e = 0) => {
  let t = Math.abs(e);
  return t < gn * 4.5 ? e / 4.5 : (Math.sign(e) || 1) * Math.pow((t + Ar - 1) / Ar, 1 / 0.45);
}, Er = (e) => {
  let t = mt(e.r), r = mt(e.g), i = mt(e.b), a = {
    mode: "xyz65",
    x: 0.6369580483012911 * t + 0.1446169035862083 * r + 0.1688809751641721 * i,
    y: 0.262700212011267 * t + 0.6779980715188708 * r + 0.059301716469862 * i,
    z: 0 * t + 0.0280726930490874 * r + 1.0609850577107909 * i
  };
  return e.alpha !== void 0 && (a.alpha = e.alpha), a;
}, yn = {
  ...re,
  mode: "rec2020",
  fromMode: {
    xyz65: Tr,
    rgb: (e) => Tr(Z(e))
  },
  toMode: {
    xyz65: Er,
    rgb: (e) => K(Er(e))
  },
  parse: ["rec2020"],
  serialize: "rec2020"
}, J = 0.0037930732552754493, fa = Math.cbrt(J), bt = (e) => Math.cbrt(e) - fa, Mn = (e) => {
  const { r: t, g: r, b: i, alpha: a } = ae(e), n = bt(0.3 * t + 0.622 * r + 0.078 * i + J), o = bt(0.23 * t + 0.692 * r + 0.078 * i + J), l = bt(0.2434226892454782 * t + 0.2047674442449682 * r + 0.5518098665095535 * i + J), s = {
    mode: "xyb",
    x: (n - o) / 2,
    y: (n + o) / 2,
    b: l - (n + o) / 2
  };
  return a !== void 0 && (s.alpha = a), s;
}, gt = (e) => Math.pow(e + fa, 3), wn = ({ x: e, y: t, b: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  const a = gt(e + t) - J, n = gt(t - e) - J, o = gt(r + t) - J, l = ie({
    r: 11.031566904639861 * a - 9.866943908131562 * n - 0.16462299650829934 * o,
    g: -3.2541473810744237 * a + 4.418770377582723 * n - 0.16462299650829934 * o,
    b: -3.6588512867136815 * a + 2.7129230459360922 * n + 1.9459282407775895 * o
  });
  return i !== void 0 && (l.alpha = i), l;
}, xn = {
  mode: "xyb",
  channels: [
    "x",
    "y",
    "b",
    "alpha"
  ],
  parse: ["--xyb"],
  serialize: "--xyb",
  toMode: { rgb: wn },
  fromMode: { rgb: Mn },
  ranges: {
    x: [-0.0154, 0.0281],
    y: [0, 0.8453],
    b: [-0.2778, 0.388]
  },
  interpolate: {
    x: f,
    y: f,
    b: f,
    alpha: {
      use: f,
      fixup: P
    }
  }
}, kn = {
  mode: "xyz50",
  parse: ["xyz-d50"],
  serialize: "xyz-d50",
  toMode: {
    rgb: ve,
    lab: Ft
  },
  fromMode: {
    rgb: me,
    lab: Dt
  },
  channels: [
    "x",
    "y",
    "z",
    "alpha"
  ],
  ranges: {
    x: [0, 0.964],
    y: [0, 0.999],
    z: [0, 0.825]
  },
  interpolate: {
    x: f,
    y: f,
    z: f,
    alpha: {
      use: f,
      fixup: P
    }
  }
}, _n = (e) => {
  let { x: t, y: r, z: i, alpha: a } = e;
  t === void 0 && (t = 0), r === void 0 && (r = 0), i === void 0 && (i = 0);
  let n = {
    mode: "xyz50",
    x: 1.0479298208405488 * t + 0.0229467933410191 * r - 0.0501922295431356 * i,
    y: 0.0296278156881593 * t + 0.990434484573249 * r - 0.0170738250293851 * i,
    z: -0.0092430581525912 * t + 0.0150551448965779 * r + 0.7518742899580008 * i
  };
  return a !== void 0 && (n.alpha = a), n;
}, Pn = (e) => {
  let { x: t, y: r, z: i, alpha: a } = e;
  t === void 0 && (t = 0), r === void 0 && (r = 0), i === void 0 && (i = 0);
  let n = {
    mode: "xyz65",
    x: 0.9554734527042182 * t - 0.0230985368742614 * r + 0.0632593086610217 * i,
    y: -0.0283697069632081 * t + 1.0099954580058226 * r + 0.021041398966943 * i,
    z: 0.0123140016883199 * t - 0.0205076964334779 * r + 1.3303659366080753 * i
  };
  return a !== void 0 && (n.alpha = a), n;
}, zn = {
  mode: "xyz65",
  toMode: {
    rgb: K,
    xyz50: _n
  },
  fromMode: {
    rgb: Z,
    xyz50: Pn
  },
  ranges: {
    x: [0, 0.95],
    y: [0, 1],
    z: [0, 1.088]
  },
  channels: [
    "x",
    "y",
    "z",
    "alpha"
  ],
  parse: ["xyz", "xyz-d65"],
  serialize: "xyz-d65",
  interpolate: {
    x: f,
    y: f,
    z: f,
    alpha: {
      use: f,
      fixup: P
    }
  }
}, $n = ({ r: e, g: t, b: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  const a = {
    mode: "yiq",
    y: 0.29889531 * e + 0.58662247 * t + 0.11448223 * r,
    i: 0.59597799 * e - 0.2741761 * t - 0.32180189 * r,
    q: 0.21147017 * e - 0.52261711 * t + 0.31114694 * r
  };
  return i !== void 0 && (a.alpha = i), a;
}, Sn = ({ y: e, i: t, q: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  const a = {
    mode: "rgb",
    r: e + 0.95608445 * t + 0.6208885 * r,
    g: e - 0.27137664 * t - 0.6486059 * r,
    b: e - 1.10561724 * t + 1.70250126 * r
  };
  return i !== void 0 && (a.alpha = i), a;
}, Tn = {
  mode: "yiq",
  toMode: { rgb: Sn },
  fromMode: { rgb: $n },
  channels: [
    "y",
    "i",
    "q",
    "alpha"
  ],
  parse: ["--yiq"],
  serialize: "--yiq",
  ranges: {
    i: [-0.595, 0.595],
    q: [-0.522, 0.522]
  },
  interpolate: {
    y: f,
    i: f,
    q: f,
    alpha: {
      use: f,
      fixup: P
    }
  }
}, An = (e, t) => Math.round(e * (t = Math.pow(10, t))) / t, En = (e = 4) => (t) => typeof t == "number" ? An(t, e) : t, Wo = En(2), Cn = (e) => Math.max(0, Math.min(1, e || 0)), yt = (e) => Math.round(Cn(e) * 255), In = Ot("rgb"), Ho = Ot("hsl"), Nn = (e) => {
  if (e === void 0) return;
  let t = yt(e.r), r = yt(e.g), i = yt(e.b);
  return "#" + (1 << 24 | t << 16 | r << 8 | i).toString(16).slice(1);
}, Vt = (e) => Nn(In(e)), Oo = M(pi), qo = M(wi), Do = M(xi), Fo = M(ki), Xo = M(zi), jo = M(Zr), Bo = M(Ur), Yo = M(Ri), Vo = M(Wi), Jo = M(Di), Zo = M(Fi), Ko = M(Xt), Go = M(ji), Uo = M(jt), Qo = M(Yi), el = M(rn), tl = M(an), rl = M(nn), al = M(sn), il = M(hn), nl = M(cn), Se = M(un), ol = M(pn), ll = M(vn), sl = M(yn), hl = M(re), dl = M(xn), cl = M(kn), fl = M(zn), ul = M(Tn), ua = (e, t = "l") => e.sort((r, i) => Math.sign(Se({
  mode: "rgb",
  r: r[0],
  g: r[1],
  b: r[2]
})?.[t] - Se({
  mode: "rgb",
  r: i[0],
  g: i[1],
  b: i[2]
})?.[t]) || 0), Jt = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1], e[2] - t[2]), Ln = (e, t) => {
  let r = Array.from({ length: t.length }, () => ({
    points: [],
    mean: null
  }));
  return e.forEach((i) => {
    let a = 1e4, n = 0;
    t.forEach((o, l) => {
      const s = Jt(i, o);
      (typeof a > "u" || a > s) && (a = s, n = l);
    }), r[n].points.push(i);
  }), r;
}, Rn = (e) => e?.length > 0 ? e.reduce((t, r) => [
  r[0] + t[0],
  r[1] + t[1],
  r[2] + t[2]
], [
  0,
  0,
  0
]).map((t) => t / e.length) : [
  0,
  0,
  0
], Wn = (e, t) => {
  let r = ua(Hn(e, t));
  const i = 10;
  for (let a = 0; a < i; a++) {
    const n = Ln(e, r).map((o) => o.points.length > 0 ? Rn(o.points) : null);
    if (n.every((o, l) => o && Jt(o, r[l]) < 1e-3)) break;
    r = n;
  }
  return r;
}, Hn = (e, t) => {
  const r = [e[Math.floor(Math.random() * e.length)]];
  for (; r.length < t; ) {
    const i = e.map((s) => Math.min(...r.map((u) => Jt(s, u)))), a = i.reduce((s, u) => s + u, 0), n = i.map((s) => s / a);
    let o = 0;
    const l = Math.random();
    for (let s = 0; s < n.length; s++)
      if (o += n[s], l < o) {
        r.push(e[s]);
        break;
      }
  }
  return r;
}, On = 16, Mt = 0.125, qn = async (e) => {
  const t = e instanceof Blob || e instanceof File ? e : await fetch(e)?.then?.((i) => i?.blob?.()), r = await createImageBitmap(t);
  try {
    const i = Math.max(1, Math.round(r.width * Mt)), a = Math.max(1, Math.round(r.height * Mt)), n = (typeof OffscreenCanvas == "function" ? new OffscreenCanvas(i, a) : Object.assign(document.createElement("canvas"), {
      width: i,
      height: a
    })).getContext("2d");
    n && (n.filter = `blur(${Math.max(1, Math.round(On * Mt))}px)`, n.drawImage(r, 0, 0, i, a));
    const o = n?.getImageData?.(0, 0, i, a, {
      storageFormat: "float32",
      pixelFormat: "rgba-float32",
      colorSpace: "srgb"
    })?.data;
    if (!o) return [];
    const l = i * a || 0, s = 1 / 255, u = [];
    for (let c = 0; c < l; c++) {
      const d = c * 4;
      u.push(o instanceof Float32Array || o instanceof Float16Array ? [
        o?.[d + 0] || 0,
        o?.[d + 1] || 0,
        o?.[d + 2] || 0
      ] : [
        (o?.[d + 0] || 0) * s,
        (o?.[d + 1] || 0) * s,
        (o?.[d + 2] || 0) * s
      ]);
    }
    return u;
  } finally {
    r.close?.();
  }
}, Dn = async (e) => {
  const t = await qn(e);
  return ua(Wn(t, 4), "h");
}, Fn = "rs-wallpaper-theme", Xn = "rs-wallpaper-primary", jn = "rs-wallpaper-theme-src", Zt = Fn, Bn = Xn, Cr = jn, Kt = 0.52, Yn = 0.025, de = {
  underlying: "#16161a",
  contrast: "#f7f7f8"
}, R = null, Vn = 0.03, Jn = [
  ["--color-primary", "primary"],
  ["--color-secondary", "secondary"],
  ["--color-tertiary", "tertiary"],
  ["--base-color", "primary"],
  ["--wf-md-primary", "primary"],
  ["--wf-md-seed", "primary"],
  ["--primary", "primary"],
  ["--secondary", "secondary"],
  ["--tertiary", "tertiary"]
], Zn = "body, html, .wf-demo-root, ui-window, .view-explorer, [data-view='explorer'], .view-viewer, [data-view='viewer'], .view-settings, [data-view='settings'], .cw-network-view, .cw-network-view-host", pa = () => {
  if (typeof document > "u") return [];
  const e = /* @__PURE__ */ new Set();
  return document.querySelectorAll(Zn).forEach((t) => e.add(t)), [...e];
}, Kn = (e, t, r) => Math.min(r, Math.max(t, e)), Ir = (e, t, r, i) => Vt({
  mode: "oklch",
  l: e,
  c: t,
  h: r
}) || i, Gn = (e) => {
  const [t, r, i] = e;
  if (![
    t,
    r,
    i
  ].every((o) => Number.isFinite(o))) return null;
  const a = Vt({
    mode: "rgb",
    r: t,
    g: r,
    b: i
  });
  if (!a) return null;
  const n = Se({
    mode: "rgb",
    r: t,
    g: r,
    b: i
  });
  return {
    rgb: e,
    hex: a,
    l: n?.l ?? 0.5,
    c: n?.c ?? 0,
    h: n?.h ?? 0
  };
}, Un = (e) => Se(e)?.l ?? 0.4, Qn = (e) => e ? {
  shadow: "rgb(0 0 0 / 0.88)",
  glow: "rgb(0 0 0 / 0.45)"
} : {
  shadow: "rgb(255 255 255 / 0.72)",
  glow: "rgb(255 255 255 / 0.35)"
}, Gt = (e) => Number.isFinite(e) && e >= Vn && e <= 1, eo = (e, t) => {
  if (!e.length && t == null) return { ...de };
  const r = e.map((c) => c.l).sort((c, d) => c - d), i = e.length ? e.reduce((c, d) => c + d.l, 0) / e.length : t, a = r.length ? r[Math.floor(r.length / 2)] : i, n = Kn(t != null && Gt(t) ? t : Math.max(i, a), 0.08, 0.94), o = e.length ? [...e].sort((c, d) => c.c - d.c || Math.abs(c.l - n) - Math.abs(d.l - n))[0] : null, l = o ? Math.min(Yn, Math.max(0, o.c * 0.2)) : 0, s = o?.h || 0, u = n < Kt;
  return {
    underlying: Ir(n, l, s, u ? de.underlying : "#e8e6e2"),
    contrast: Ir(u ? 0.93 : 0.16, 8e-3, s, u ? de.contrast : "#141416")
  };
}, to = async (e) => {
  try {
    const t = e instanceof Blob ? e : await (await fetch(e)).blob();
    if (!t || t.size <= 0) return null;
    const r = await createImageBitmap(t), i = 48, a = Math.max(1, Math.round(r.height / Math.max(1, r.width) * i)), n = typeof OffscreenCanvas < "u" ? new OffscreenCanvas(i, a) : Object.assign(document.createElement("canvas"), {
      width: i,
      height: a
    });
    n instanceof OffscreenCanvas || (n.width = i, n.height = a);
    const o = n.getContext("2d");
    if (!o)
      return r.close?.(), null;
    o.drawImage(r, 0, 0, i, a), r.close?.();
    const l = o.getImageData(0, 0, i, a).data;
    let s = 0, u = 0;
    for (let d = 0; d < l.length; d += 16) {
      if ((l[d + 3] ?? 255) < 16) continue;
      const v = l[d] / 255, m = l[d + 1] / 255, b = l[d + 2] / 255;
      s += 0.2126 * v + 0.7152 * m + 0.0722 * b, u++;
    }
    if (u < 8) return null;
    const c = s / u;
    return Gt(c) ? c : null;
  } catch {
    return null;
  }
}, ro = (e) => e <= Kt ? { ...de } : {
  underlying: "#e8e6e2",
  contrast: "#141416"
}, ao = (e) => !!(e.underlying && e.contrast), io = (e, t) => {
  const r = e.map(Gn).filter(Boolean);
  if (!r.length) return null;
  const i = r.filter((d) => d.l >= 0.18 && d.l <= 0.88 && d.c >= 0.02).sort((d, v) => v.c - d.c || Math.abs(v.l - 0.55) - Math.abs(d.l - 0.55)), a = i.length ? i : [...r].sort((d, v) => v.c - d.c), n = a[0];
  if (!n) return null;
  const o = (d, v) => {
    const m = Math.abs(d - v) % 360;
    return m > 180 ? 360 - m : m;
  }, l = (d) => {
    const v = a.filter((m) => !d.includes(m));
    if (!v.length) {
      const m = d[d.length - 1] ?? n, b = Vt({
        mode: "oklch",
        l: Math.min(0.85, Math.max(0.2, m.l + (d.length === 1 ? -0.12 : 0.1))),
        c: Math.max(0.04, m.c * 0.85),
        h: m.h
      });
      return {
        ...m,
        hex: b || m.hex,
        l: m.l
      };
    }
    return [...v].sort((m, b) => Math.min(...d.map((g) => o(b.h, g.h))) - Math.min(...d.map((g) => o(m.h, g.h))) || b.c - m.c)[0] ?? v[0];
  }, s = l([n]), u = l([n, s]), c = eo(r, t);
  return {
    primary: n.hex,
    secondary: s.hex,
    tertiary: u.hex,
    ...c
  };
}, va = () => {
  const e = /* @__PURE__ */ new Set();
  return e.add(document.documentElement), document.querySelectorAll(".env-shell-root, .wf-demo-root, ui-window").forEach((t) => e.add(t)), [...e];
}, no = () => {
  if (typeof document > "u") return !0;
  const e = String(document.documentElement.dataset.colorSource || "");
  return e ? e === "wallpaper" || e === "speed-dial" || e === "system-wallpaper" : !0;
}, V = (e) => !!Xr(e), Tt = (e, t = []) => {
  if (typeof document > "u") return;
  const r = Un(e.underlying) < Kt, { shadow: i, glow: a } = Qn(r), n = new Set(va());
  for (const o of t) n.add(o);
  if (V(e.underlying) && V(e.contrast) && V(i) && V(a)) {
    se("--wallpaper-underlying-color", e.underlying), se("--wallpaper-contrast-color", e.contrast), se("--env-launcher-fg", e.contrast), se("--env-launcher-fg-shadow", i), se("--env-launcher-fg-glow", a);
    for (const o of n)
      N(o, "--wallpaper-underlying-color", e.underlying), N(o, "--wallpaper-contrast-color", e.contrast), N(o, "--env-launcher-fg", e.contrast), N(o, "--env-launcher-fg-shadow", i), N(o, "--env-launcher-fg-glow", a);
    for (const o of pa())
      o.style.setProperty("--wallpaper-underlying-color", e.underlying), o.style.setProperty("--wallpaper-contrast-color", e.contrast), o.style.setProperty("--env-launcher-fg", e.contrast), o.style.setProperty("--env-launcher-fg-shadow", i), o.style.setProperty("--env-launcher-fg-glow", a);
  }
}, se = (e, t = "#5a9ec8") => {
  try {
    const r = globalThis.CSS;
    if (typeof r?.registerProperty != "function") return;
    r.registerProperty({
      name: e,
      syntax: "<color>",
      inherits: !0,
      initialValue: t
    });
  } catch {
  }
}, oo = (e) => {
  try {
    const t = Te();
    if (!t) return;
    localStorage.setItem(Zt, JSON.stringify({
      ...t,
      underlying: e.underlying,
      contrast: e.contrast
    }));
  } catch {
  }
}, lo = (e, t = []) => {
  if (!Gt(e))
    return R ? (Tt(R, t), R) : { ...de };
  const r = ro(e);
  return R = r, Tt(r, t), oo(r), r;
}, xe = (e) => {
  const t = R ? {
    ...e,
    ...R
  } : e;
  try {
    localStorage.setItem(Zt, JSON.stringify(t)), localStorage.setItem(Bn, t.primary);
  } catch {
  }
  if (ao(t) && Tt(t), !!no()) {
    for (const r of va()) for (const [i, a] of Jn) N(r, i, t[a]);
    if (V(t.primary) && V(t.secondary) && V(t.tertiary)) {
      for (const r of pa())
        N(r, "--color-primary", t.primary), N(r, "--base-color", t.primary), N(r, "--color-secondary", t.secondary), N(r, "--color-tertiary", t.tertiary);
      document.dispatchEvent(new CustomEvent("u2-theme-change", { detail: {
        source: "wallpaper",
        seeds: t
      } }));
    }
  }
}, Te = () => {
  try {
    const e = localStorage.getItem(Zt);
    if (!e) return null;
    const t = JSON.parse(e);
    return !t?.primary || !t?.secondary || !t?.tertiary ? null : t;
  } catch {
    return null;
  }
}, ma = async (e, t) => {
  const r = typeof e == "string" ? e.slice(0, 2048) : `blob:${e.name || "wallpaper"}:${e.size}`;
  if (typeof e == "string") {
    if (!e || globalThis[/* @__PURE__ */ Symbol.for("image.canvas.failedWallpaperSrc")]?.has(e) || e.startsWith("data:") && !/^data:image\//i.test(e) || /video\/mp2t/i.test(e)) return null;
    if (/\/assets\/wallpaper\.jpg(?:$|[?#])/i.test(e)) try {
      const a = String(document.documentElement?.dataset?.cwspSku || "").toLowerCase(), n = String(globalThis.location?.hostname || "").toLowerCase();
      if (a === "process" || n === "process.u2re.space" || n === "workcenter.u2re.space" || n === "ai.u2re.space") return null;
    } catch {
      return null;
    }
  } else if (e instanceof Blob && e.type && !e.type.startsWith("image/") && e.type !== "application/octet-stream") return null;
  const i = await to(e);
  if (i != null && lo(i), !t?.force) try {
    if (localStorage.getItem(Cr) === r) {
      const a = Te();
      if (a)
        return xe(a), R ? {
          ...a,
          ...R
        } : a;
    }
  } catch {
  }
  try {
    const a = await Dn(e), n = io(a, i ?? void 0);
    if (!n) return null;
    xe(n);
    try {
      localStorage.setItem(Cr, r);
    } catch {
    }
    return R ? {
      ...n,
      ...R
    } : n;
  } catch (a) {
    console.warn("[fest/image] applyThemeFromWallpaper failed", a);
    const n = Te();
    return n ? (xe(n), n) : null;
  }
}, so = () => {
  const e = Te();
  return e && xe(e), e;
}, ba = "rs-wallpaper-image", ga = "rs-wallpaper-layout", E = "/assets/wallpaper.jpg", Ut = "/assets/user-wallpaper", ya = "cwsp-user-wallpaper", Ma = "idb:rs-wallpaper", ho = "cwsp-wallpaper-v1", te = "blobs", At = "current", wa = 512e3, Qt = '[data-app-layer="canvas"] canvas[is="ui-canvas"], [data-app-layer="canvas"] canvas.ui-canvas', Et = 4096, xa = 8388608, Nr = 32, ka = Math.PI / 2, H = null, S = 0, X = null, Ct, co = /* @__PURE__ */ Symbol.for("image.canvas.blob"), fo = /* @__PURE__ */ Symbol.for("image.canvas.delayed"), uo = /* @__PURE__ */ Symbol.for("image.canvas.scheduler"), po = /* @__PURE__ */ Symbol.for("image.canvas.failedWallpaperSrc"), vo = /* @__PURE__ */ Symbol.for("image.canvas.bindCache"), ge = globalThis, wt = ge[co] ??= /* @__PURE__ */ new WeakMap(), mo = ge[fo] ??= /* @__PURE__ */ new Map(), pl = ge[uo] ??= qa(), O = ge[po] ??= /* @__PURE__ */ new Set(), Lr = ge[vo] ??= /* @__PURE__ */ new WeakMap(), Q = () => Da?.[Oa()] ?? 0, _a = (e) => e.naturalWidth || e.width || 1, Pa = (e) => e.naturalHeight || e.height || 1, Ae = (e) => e.startsWith("idb:"), za = (e) => /^(data|blob):/i.test(e), er = (e) => /^blob:/i.test(e) || /^data:/i.test(e) && (!/^data:image\//i.test(e) || e.length > wa), fe = () => {
  try {
    const e = String(document.documentElement?.dataset?.cwspSku || "").toLowerCase(), t = String(globalThis.location?.hostname || "").toLowerCase();
    return e === "process" || [
      "process.u2re.space",
      "workcenter.u2re.space",
      "ai.u2re.space"
    ].includes(t);
  } catch {
    return !1;
  }
}, ye = () => {
  try {
    return localStorage.getItem(ba)?.trim() || E;
  } catch {
    return E;
  }
}, Ee = (e) => {
  if (/^blob:/i.test(e)) return !1;
  try {
    return localStorage.setItem(ba, e), !0;
  } catch {
    return !1;
  }
}, $a = () => {
  if (S += 1, H) try {
    URL.revokeObjectURL(H);
  } catch {
  }
  H = null, X = null;
}, Sa = (e, t) => t !== S ? null : (H || (H = URL.createObjectURL(e)), H), Ta = () => new Promise((e, t) => {
  if (typeof indexedDB > "u") {
    t(/* @__PURE__ */ new Error("IndexedDB unavailable"));
    return;
  }
  const r = indexedDB.open(ho, 1);
  r.onupgradeneeded = () => {
    const i = r.result;
    i.objectStoreNames.contains(te) || i.createObjectStore(te);
  }, r.onsuccess = () => e(r.result), r.onerror = () => t(r.error || /* @__PURE__ */ new Error("IndexedDB open failed"));
}), Aa = async (e) => {
  const t = await Ta();
  try {
    await new Promise((r, i) => {
      const a = t.transaction(te, "readwrite"), n = a.objectStore(te);
      a.oncomplete = () => r(), a.onerror = a.onabort = () => {
        i(a.error || /* @__PURE__ */ new Error("IndexedDB write failed"));
      }, e ? n.put(e, At) : n.delete(At);
    });
  } finally {
    t.close();
  }
}, tr = async () => {
  const e = await Ta();
  try {
    return await new Promise((t, r) => {
      const i = e.transaction(te, "readonly"), a = i.objectStore(te).get(At);
      a.onsuccess = () => {
        t(a.result instanceof Blob ? a.result : null);
      }, a.onerror = i.onabort = () => {
        r(a.error || i.error || /* @__PURE__ */ new Error("IndexedDB read failed"));
      };
    });
  } finally {
    e.close();
  }
}, Ea = async (e) => {
  if (typeof caches > "u" || e.size <= 0) return;
  const t = await caches.open(ya), r = e.type.startsWith("image/") ? e.type : "image/jpeg";
  await t.put(new Request(Ut), new Response(e, { headers: { "Content-Type": r } }));
}, bo = async () => {
  typeof caches > "u" || await (await caches.open(ya)).delete(new Request(Ut));
}, ue = async () => {
  if (H) return H;
  const e = ye();
  if (Ae(e) || er(e)) {
    const t = S;
    try {
      const r = await tr();
      if (t !== S) return ue();
      const i = r ? Sa(r, t) : null;
      if (i)
        return Ae(e) || Ee(Ma), i;
    } catch (r) {
      if (t !== S) return ue();
      console.warn("[fest/image] wallpaper IndexedDB restore failed", r);
    }
    return fe() ? "" : E;
  }
  return e === E && fe() ? "" : e;
}, vl = () => ye(), go = () => {
  if (X) return X;
  const e = S;
  return X = (async () => {
    const t = ye();
    if (Ae(t) || er(t)) {
      const a = await tr();
      if (!a || e !== S) return null;
      Ea(a).catch(() => {
      });
      const n = Sa(a, e);
      return n ? {
        url: n,
        blob: a
      } : null;
    }
    if (t === E && fe()) return null;
    const r = await fetch(t, {
      cache: "force-cache",
      priority: "high"
    });
    if (!r.ok) return null;
    const i = await r.blob();
    return e !== S || !i.size || i.type && !i.type.startsWith("image/") ? null : {
      url: t,
      blob: i
    };
  })().catch((t) => (console.warn("[fest/image] wallpaper warm-up failed", t), null)), X;
}, yo = async (e) => {
  if (!X || !e) return null;
  const t = await X;
  return t && (t.url === e || t.url === e.split("#")[0]) ? t.blob : null;
}, pe = (e, t) => {
  const r = String(t);
  e.getAttribute("data-orient") !== r && e.setAttribute("data-orient", r), e.getAttribute("orient") !== r && e.setAttribute("orient", r), e.style.setProperty("--orient", r);
}, Mo = (e) => {
  const t = () => {
    const r = Q();
    pe(e, r), e.orient = r;
  };
  return t(), Fa(t);
}, ml = () => {
  if (typeof document > "u") return;
  const e = Q();
  document.querySelectorAll(Qt).forEach((t) => {
    pe(t, e);
  });
}, Ce = (e) => {
  if (typeof document > "u") return;
  const t = Q();
  document.querySelectorAll(Qt).forEach((r) => {
    pe(r, t), r.getAttribute("data-src") !== e && r.setAttribute("data-src", e);
  });
}, bl = () => {
  const e = S;
  ue().then((t) => {
    e === S && Ce(t);
  });
}, It = (e) => {
  e.style.background = "none", e.style.backgroundColor = "transparent";
}, Nt = (e) => {
  ma(e, { force: !0 }).then(() => {
    document.querySelectorAll(".app-canvas__glow").forEach(It);
  }).catch((t) => {
    console.warn("[fest/image] wallpaper theme failed", t);
  });
}, Ca = (e, t) => {
  try {
    globalThis.dispatchEvent?.(new CustomEvent("cwsp-wallpaper-change", { detail: {
      pointer: e,
      url: t
    } }));
  } catch {
  }
}, wo = async (e) => {
  if (!(e instanceof Blob) || e.size <= 0)
    return xo(E), E;
  $a();
  const t = S, r = URL.createObjectURL(e);
  H = r, X = Promise.resolve({
    url: r,
    blob: e
  }), O.delete(r), Ce(r), Nt(e);
  let i = ye();
  try {
    await Aa(e), t === S && (Ee("idb:rs-wallpaper") && (i = Ma), Ea(e).catch(() => {
    }));
  } catch (a) {
    console.warn("[fest/image] wallpaper IndexedDB persist failed", a);
    try {
      const n = await new Promise((o, l) => {
        const s = new FileReader();
        s.onload = () => {
          o(String(s.result || ""));
        }, s.onerror = () => {
          l(s.error || /* @__PURE__ */ new Error("FileReader failed"));
        }, s.readAsDataURL(e);
      });
      t === S && n && !er(n) && Ee(n) && (i = n);
    } catch {
    }
  }
  return t === S && Ca(i, r), H ?? ue();
}, xo = (e) => {
  const t = String(e || "").trim() || E;
  if (za(t) || t.length > wa) {
    (async () => {
      try {
        const i = await fetch(t);
        if (!i.ok) throw new Error(`Wallpaper HTTP ${i.status}`);
        await wo(await i.blob());
      } catch (i) {
        console.warn("[fest/image] inline wallpaper persist failed", i);
        const a = /^blob:/i.test(t) ? E : t;
        O.delete(a), Ce(a), Nt(a);
      }
    })();
    return;
  }
  $a(), Aa().catch(() => {
  }), bo().catch(() => {
  }), Ee(t) || console.warn("[fest/image] wallpaper pointer persist failed");
  const r = t === E && fe() ? "" : t;
  r && O.delete(r), Ce(r), r && Nt(r), Ca(t, r);
}, Ia = (e) => {
  const t = typeof e == "number" ? e : typeof e == "string" ? Number(e.trim().toLowerCase().replace(/x$/, "")) : NaN;
  return Number.isFinite(t) && t > 0 ? t : 1;
}, Lt = (e) => {
  const t = typeof e == "string" ? e.trim().toLowerCase() : "";
  if (t === "start" || t === "center" || t === "end") return t;
  if (/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)%$/.test(t)) {
    const r = Number(t.slice(0, -1));
    if (Number.isFinite(r)) return `${Math.max(0, Math.min(100, r))}%`;
  }
  return "center";
}, Rr = (e) => {
  const t = Lt(e);
  return t === "start" ? 0 : t === "center" ? 0.5 : t === "end" ? 1 : Number(t.slice(0, -1)) / 100;
}, Rt = (e) => ({
  scale: Ia(e?.scale),
  positionX: Lt(e?.positionX),
  positionY: Lt(e?.positionY)
}), je = () => {
  if (Ct) return { ...Ct };
  try {
    return Rt(JSON.parse(localStorage.getItem(ga) ?? "null"));
  } catch {
    return Rt();
  }
}, rr = (e) => ({
  scale: String(e.scale),
  "position-x": e.positionX,
  "position-y": e.positionY
}), Na = rr(je()), La = (e, t) => {
  for (const [r, i] of Object.entries(rr(t))) e.getAttribute(r) !== i && e.setAttribute(r, i);
}, ko = () => {
  const e = je();
  Na = rr(e), !(typeof document > "u") && document.querySelectorAll(Qt).forEach((t) => {
    La(t, e);
  });
}, gl = (e) => {
  const t = Rt({
    ...je(),
    ...e
  });
  Ct = t;
  try {
    localStorage.setItem(ga, JSON.stringify(t));
  } catch {
  }
  ko();
}, yl = (e, t) => {
  mo.set(e, t);
}, Ml = (e, t, r = 1, i, a = 0) => {
  const { width: n, height: o } = e.canvas;
  e.translate(Math.round(n / 2), Math.round(o / 2)), e.rotate(Math.round((-a || 0) + (1 - i)) * ka), e.translate(Math.round(-(_a(t) / 2) * r), Math.round(-(Pa(t) / 2) * r));
}, _o = (e) => {
  const t = wt.get(e);
  if (t) return t;
  const r = createImageBitmap(e).catch((i) => {
    throw wt.delete(e), i;
  });
  return wt.set(e, r), r;
}, Po = (e, t) => {
  const r = Lr.get(t);
  if (typeof r == "function") return r;
  const i = e.bind(t);
  return Lr.set(t, i), i;
}, zo = (e) => Promise.race([Xa(), new Promise((t) => {
  e.requestAnimationFrame(t);
})]), $o = (e) => {
  try {
    return e.getContext("2d", { alpha: !0 });
  } catch (t) {
    return console.warn("[ui-canvas] 2D context creation failed", t), null;
  }
}, Wr = (e) => Math.max(1, Math.ceil(e / Nr) * Nr), Hr = (e, t, r, i) => {
  const a = Wr(e * r * i), n = Wr(t * r * i), o = Math.min(1, Et / a, Et / n, Math.sqrt(xa / (a * n)));
  return {
    width: Math.max(1, Math.floor(a * o)),
    height: Math.max(1, Math.floor(n * o)),
    limited: o < 1
  };
}, Wt = null;
typeof HTMLCanvasElement < "u" ? Wt = class extends HTMLCanvasElement {
  static observedAttributes = [
    "data-src",
    "data-orient",
    "orient",
    "scale",
    "position-x",
    "position-y",
    "data-visual-viewport"
  ];
  ctx = null;
  image = null;
  #s = [1, 1];
  #t = "";
  #i = "";
  #e = 0;
  #a = null;
  #n = !1;
  #h = !1;
  #d = null;
  #o;
  #l;
  #c = !1;
  get #m() {
    const t = this.getAttribute("data-orient") ?? this.getAttribute("orient"), r = t == null ? NaN : Number.parseInt(t, 10);
    return Number.isFinite(r) ? r : Q();
  }
  #b() {
    return this.hasAttribute("data-visual-viewport");
  }
  #f() {
    this.#o?.(), this.#l?.();
  }
  #g(t) {
    if (this.#o) return;
    const r = t.visualViewport, i = this.style, a = [
      "position",
      "top",
      "right",
      "bottom",
      "left",
      "inset-inline-start",
      "inset-inline-end",
      "inset-block-start",
      "inset-block-end",
      "width",
      "height",
      "inline-size",
      "block-size",
      "min-width",
      "min-height",
      "max-width",
      "max-height",
      "min-inline-size",
      "min-block-size",
      "max-inline-size",
      "max-block-size",
      "margin-top",
      "margin-right",
      "margin-bottom",
      "margin-left",
      "padding-top",
      "padding-right",
      "padding-bottom",
      "padding-left",
      "border-top-width",
      "border-right-width",
      "border-bottom-width",
      "border-left-width",
      "box-sizing",
      "writing-mode",
      "direction",
      "aspect-ratio",
      "object-fit",
      "object-position",
      "transform",
      "transform-origin"
    ], n = a.map((c) => ({
      name: c,
      value: i.getPropertyValue(c),
      priority: i.getPropertyPriority(c)
    }));
    for (const c of a) i.removeProperty(c);
    const o = (c, d) => {
      i.setProperty(c, d, "important");
    };
    o("writing-mode", "horizontal-tb"), o("direction", "ltr"), o("position", "fixed"), o("top", "0px"), o("left", "0px"), o("right", "auto"), o("bottom", "auto"), o("inset-inline-start", "0px"), o("inset-inline-end", "auto"), o("inset-block-start", "0px"), o("inset-block-end", "auto"), o("margin-top", "0px"), o("margin-right", "0px"), o("margin-bottom", "0px"), o("margin-left", "0px"), o("padding-top", "0px"), o("padding-right", "0px"), o("padding-bottom", "0px"), o("padding-left", "0px"), o("border-top-width", "0px"), o("border-right-width", "0px"), o("border-bottom-width", "0px"), o("border-left-width", "0px"), o("box-sizing", "border-box"), o("min-width", "0px"), o("min-height", "0px"), o("max-width", "none"), o("max-height", "none"), o("min-inline-size", "0px"), o("min-block-size", "0px"), o("max-inline-size", "none"), o("max-block-size", "none"), o("aspect-ratio", "auto"), o("object-fit", "fill"), o("object-position", "center"), o("transform-origin", "0 0");
    let l = null;
    const s = () => {
      if (l = null, !this.isConnected) return;
      const c = r?.width ?? t.innerWidth, d = r?.height ?? t.innerHeight, v = r?.offsetLeft ?? 0, m = r?.offsetTop ?? 0, b = r?.scale ?? 1, g = this.ownerDocument.documentElement, y = g.clientWidth || t.innerWidth, x = g.clientHeight || t.innerHeight, k = t.devicePixelRatio || 1;
      if (![
        c,
        d,
        b,
        k,
        y,
        x
      ].every((F) => Number.isFinite(F) && F > 0) || !Number.isFinite(v) || !Number.isFinite(m)) return;
      const w = Hr(c, d, b, k);
      w.limited && !this.#c && console.warn("[ui-canvas] Canvas resolution limited to", `${w.width}×${w.height}`, {
        visualViewport: {
          width: c,
          height: d,
          scale: b
        },
        dpr: k,
        maxDimension: Et,
        maxPixels: xa
      }), this.#c = w.limited, this.width !== w.width && (this.width = w.width), this.height !== w.height && (this.height = w.height), this.#d = {
        left: v,
        top: m,
        width: c,
        height: d,
        layoutWidth: y,
        layoutHeight: x,
        pixelsWide: w.width,
        pixelsHigh: w.height
      };
      const C = `${w.width}px`, I = `${w.height}px`;
      o("width", C), o("height", I), o("inline-size", C), o("block-size", I);
      const z = c / w.width, A = d / w.height;
      o("transform", `translate(${v}px, ${m}px) scale(${z}, ${A})`), this.$renderPass();
    }, u = () => {
      l === null && (l = t.requestAnimationFrame(s));
    };
    r?.addEventListener("resize", u), r?.addEventListener("scroll", u), t.addEventListener("resize", u), t.addEventListener("scroll", u, { passive: !0 }), this.#o = () => {
      r?.removeEventListener("resize", u), r?.removeEventListener("scroll", u), t.removeEventListener("resize", u), t.removeEventListener("scroll", u), l !== null && (t.cancelAnimationFrame(l), l = null);
      for (const c of a) i.removeProperty(c);
      for (const c of n) c.value && i.setProperty(c.name, c.value, c.priority);
      this.#d = null, this.#o = void 0, this.#c = !1;
    }, s();
  }
  #y(t) {
    if (this.#l) return;
    const r = () => {
      if (!this.isConnected) return;
      const n = this.getBoundingClientRect(), o = t.devicePixelRatio || 1;
      if (!Number.isFinite(n.width) || !Number.isFinite(n.height) || n.width <= 0 || n.height <= 0) return;
      const l = Hr(n.width, n.height, 1, o);
      this.#s = [l.width, l.height], pe(this, Q()), this.#r();
    };
    let i;
    try {
      i = new ResizeObserver(() => {
        r();
      }), i.observe(this);
    } catch (n) {
      console.warn("[ui-canvas] ResizeObserver unavailable", n);
    }
    t.addEventListener("resize", r);
    const a = t.requestAnimationFrame(r);
    this.#l = () => {
      i?.disconnect(), t.removeEventListener("resize", r), t.cancelAnimationFrame(a), this.#l = void 0;
    }, r();
  }
  #u() {
    const t = this.ownerDocument.defaultView;
    !t || !this.isConnected || (this.#f(), this.#b() ? this.#g(t) : this.#y(t));
  }
  attributeChangedCallback(t, r, i) {
    if (r !== i) {
      if (t === "data-src") {
        this.isConnected && this.#n && this.#v(i);
        return;
      }
      if (t === "data-visual-viewport") {
        this.isConnected && this.#n && (this.#u(), this.#r());
        return;
      }
      this.#r();
    }
  }
  #p() {
    !this.ownerDocument.defaultView || !this.isConnected || (this.#n || (this.inert = !0, this.classList.add("u-canvas", "u2-canvas", "ui-canvas"), Object.assign(this.style, {
      filter: "none",
      backdropFilter: "none",
      mixBlendMode: "normal",
      backgroundBlendMode: "normal",
      isolation: "isolate"
    }), this.style.setProperty("background-color", "transparent", "important"), this.style.setProperty("opacity", "1", "important"), this.style.setProperty("image-rendering", "auto", "important"), this.ctx = $o(this), this.addEventListener("contextlost", () => {
      console.warn("[ui-canvas] 2D context lost");
    }), this.addEventListener("contextrestored", () => {
      console.warn("[ui-canvas] 2D context restored"), this.#r();
    }), this.#n = !0), pe(this, Q()), this.#u(), this.hasAttribute("data-src") && this.#v(this.getAttribute("data-src")), this.#r());
  }
  connectedCallback() {
    this.#p();
  }
  adoptedCallback() {
    this.#f(), this.#p();
  }
  disconnectedCallback() {
    this.#f();
  }
  async $useImageAsSource(t, r = null) {
    const i = r || this.#t;
    if (i !== this.#t) return t;
    const a = this.#e;
    try {
      const n = typeof ImageBitmap == "function" && t instanceof ImageBitmap ? t : await _o(t);
      a === this.#e && i === this.#t && (this.image = n, this.#i = i, this.#r());
    } catch (n) {
      console.warn("[ui-canvas] wallpaper decode failed", n);
    }
    return t;
  }
  $renderPass(t) {
    const r = this.ctx, i = this.image;
    if (!r || !i || t != null && t !== this.#i && t !== this.#t) return;
    const a = this.#d;
    if (!a) {
      const z = Math.max(1, Math.floor(this.#s[0])), A = Math.max(1, Math.floor(this.#s[1]));
      this.width !== z && (this.width = z), this.height !== A && (this.height = A), this.style.aspectRatio = `${this.width} / ${this.height}`;
    }
    const n = a?.layoutWidth ?? this.width, o = a?.layoutHeight ?? this.height, l = _a(i), s = Pa(i), u = Math.round(1 - (l <= s ? 1 : 0) - this.#m), c = Math.abs(u % 2) === 1, d = c ? s : l, v = c ? l : s, m = Math.max(n / Math.max(d, 1), o / Math.max(v, 1)), b = (z) => this.getAttribute(z) ?? Na[z], g = m * Ia(b("scale")), y = l * g, x = s * g;
    if (!Number.isFinite(y) || !Number.isFinite(x) || y <= 0 || x <= 0) return;
    const k = c ? x : y, w = c ? y : x, C = (n - k) * Rr(b("position-x")), I = (o - w) * Rr(b("position-y"));
    r.save();
    try {
      if (r.setTransform(1, 0, 0, 1, 0, 0), r.clearRect(0, 0, this.width, this.height), a) {
        const z = this.width / a.width, A = this.height / a.height;
        r.setTransform(z, 0, 0, A, -a.left * z, -a.top * A);
      }
      r.translate(C + k / 2, I + w / 2), r.rotate(u * ka), r.imageSmoothingEnabled = !0, r.imageSmoothingQuality = "high", r.drawImage(i, -y / 2, -x / 2, y, x);
    } catch (z) {
      console.warn("[ui-canvas] wallpaper render failed", z);
    } finally {
      r.restore();
    }
  }
  async #v(t) {
    const r = t || "";
    if (!r) {
      if (this.#e += 1, this.#t = "", this.#i = "", this.#a = null, this.image = null, this.ctx) {
        this.ctx.save();
        try {
          this.ctx.setTransform(1, 0, 0, 1, 0, 0), this.ctx.clearRect(0, 0, this.width, this.height);
        } finally {
          this.ctx.restore();
        }
      }
      return;
    }
    if (r === this.#t && (r === this.#a || r === this.#i && this.image)) return;
    const i = ++this.#e;
    if (this.#t = r, this.#a = null, O.has(r)) {
      console.warn("[ui-canvas] wallpaper source previously failed", r);
      return;
    }
    if (/^data:/i.test(r) && !/^data:image\//i.test(r)) {
      O.add(r), console.warn("[ui-canvas] invalid wallpaper data URL");
      return;
    }
    this.#a = r;
    try {
      let a = await yo(r);
      if (i !== this.#e) return;
      if (!a) {
        const n = await fetch(r, {
          cache: "force-cache",
          priority: "high"
        });
        if (i !== this.#e) return;
        if (!n.ok) throw new Error(`Wallpaper HTTP ${n.status}`);
        a = await n.blob();
      }
      if (i !== this.#e) return;
      if (!a.size || a.type && !a.type.startsWith("image/")) throw new Error("Invalid wallpaper image");
      await this.$useImageAsSource(a, r);
    } catch (a) {
      i === this.#e && (O.add(r), console.warn("[ui-canvas] wallpaper load failed", r, a));
    } finally {
      i === this.#e && (this.#a = null);
    }
  }
  #r() {
    const t = this.ownerDocument.defaultView;
    if (!t || !this.ctx || !this.image || this.#h || !this.isConnected) return;
    this.#h = !0;
    const r = () => {
      this.#h = !1, this.isConnected && Po(this.$renderPass, this)();
    };
    zo(t).then(r, r);
  }
} : Wt = class {
  ctx = null;
  image = null;
  $renderPass(t) {
  }
  $useImageAsSource(t, r) {
    return t;
  }
};
var kl = (e, { visualViewport: t = !0 } = {}) => {
  const r = e, i = r.ownerDocument;
  r.replaceChildren(), r.dataset.appLayer = "canvas", Object.assign(r.style, {
    position: "fixed",
    inset: "0px",
    overflow: "visible",
    pointerEvents: "none",
    background: "none",
    backgroundColor: "transparent"
  }), r.style.removeProperty("inset-inline"), r.style.removeProperty("inset-block"), r.style.removeProperty("inset-inline-start"), r.style.removeProperty("inset-inline-end"), r.style.removeProperty("inset-block-start"), r.style.removeProperty("inset-block-end"), r.style.top = "0px", r.style.right = "0px", r.style.bottom = "0px", r.style.left = "0px";
  const a = i.createElement("div");
  a.className = "app-canvas__glow", Object.assign(a.style, {
    position: "fixed",
    inset: "0px",
    pointerEvents: "none",
    opacity: "0"
  }), It(a);
  const n = i.createElement("canvas", { is: "ui-canvas" });
  n.className = "app-canvas__image ui-canvas", n.setAttribute("is", "ui-canvas"), t && n.setAttribute("data-visual-viewport", ""), Object.assign(n.style, {
    position: "fixed",
    inset: "0px",
    pointerEvents: "none",
    inlineSize: "min(100cqi, 100dvi)",
    blockSize: "min(100cqb, 100dvb)",
    maxInlineSize: "min(100cqi, 100dvi)",
    maxBlockSize: "min(100cqb, 100dvb)",
    opacity: "1",
    mixBlendMode: "normal",
    filter: "none",
    backdropFilter: "none"
  }), n.style.setProperty("background-color", "transparent", "important"), n.style.setProperty("opacity", "1", "important"), fe() && O.add(E);
  const o = ye(), l = Ae(o) ? Ut : za(o) ? "" : o, s = S, u = go();
  La(n, je());
  const c = Mo(n);
  return l && !O.has(l) && n.setAttribute("data-src", l), r.append(n), so(), (async () => {
    const d = await ue();
    if (s !== S || !r.contains(n) || !d || O.has(d)) return;
    n.getAttribute("data-src") !== d && n.setAttribute("data-src", d);
    const v = d.startsWith("blob:") ? await u : null, m = d.startsWith("blob:") && (v?.url === d ? v.blob : await tr().catch(() => null)) || d, b = () => {
      s !== S || !n.isConnected || ma(m).then(() => {
        It(a);
      }).catch((y) => {
        console.warn("[fest/image] wallpaper theme restore failed", y);
      });
    }, g = i.defaultView;
    typeof g?.requestIdleCallback == "function" ? g.requestIdleCallback(b, { timeout: 1200 }) : globalThis.setTimeout(b, 320);
  })(), {
    root: r,
    canvas: n,
    glow: a,
    disposeOrient: c
  };
}, So = () => {
  const e = globalThis.customElements;
  if (!(!e || typeof e.define != "function"))
    try {
      if (e.get("ui-canvas")) return;
      e.define("ui-canvas", Wt, { extends: "canvas" });
    } catch (t) {
      console.warn("[ui-canvas] customized built-in registration failed", t);
    }
};
So();
export {
  Wt as UICanvas,
  ya as USER_WALLPAPER_CACHE,
  Ut as USER_WALLPAPER_PATH,
  Ma as WALLPAPER_IDB_MARKER,
  Xn as WALLPAPER_PRIMARY_STORAGE_KEY,
  jn as WALLPAPER_THEME_SRC_STORAGE_KEY,
  Fn as WALLPAPER_THEME_STORAGE_KEY,
  ma as applyThemeFromWallpaper,
  lo as applyWallpaperPaperFromLuma,
  Tt as applyWallpaperPaperTokens,
  xe as applyWallpaperThemeSeeds,
  Lr as bindCache,
  wt as blobImageMap,
  yl as callByFrame,
  Ml as cover,
  _o as createImageBitmapCache,
  mo as delayed,
  ro as deriveWallpaperPaperTokensFromLuma,
  Co as electronAPI,
  O as failedWallpaperSrc,
  je as getAppWallpaperLayout,
  Dn as getDominantColors,
  vl as getWallpaperStoragePointer,
  kl as initializeAppCanvasLayer,
  Te as loadCachedWallpaperTheme,
  Io as qualityMode,
  io as rankWallpaperSeeds,
  bl as refreshAppWallpaperPaint,
  se as registerColorProperty,
  ue as resolveAppWallpaperUrl,
  so as restoreWallpaperThemeCache,
  pl as schedulerRf,
  xo as setAppWallpaper,
  wo as setAppWallpaperFromBlob,
  gl as setAppWallpaperLayout,
  ml as syncAppWallpaperOrient,
  Mo as syncCanvasOrient,
  ko as syncWallpaperLayoutAttrs,
  va as themeHosts,
  go as warmAppWallpaper
};

//# sourceMappingURL=image.js.map