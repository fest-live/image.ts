import { setStyleProperty as C } from "@fest-lib/style-lib";
import { getCorrectOrientation as Wa, makeRAFCycle as Ra, orientationNumberMap as Ha, whenAnyScreenChanges as Oa } from "@fest-lib/dom";
import { yieldToMain as qa } from "@fest-lib/core";
var Ao = "electronBridge", Co = { fast: {
  divisor: 4,
  filter: "blur(4px)",
  sampling: 128
} }, Rr = (e, t) => {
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
}, Ba = {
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
}, Da = (e) => Rr(Ba[e.toLowerCase()], 6), Fa = /^#?([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})$/i, ja = (e) => {
  let t;
  return (t = e.match(Fa)) ? Rr(parseInt(t[1], 16), t[1].length) : void 0;
}, L = "([+-]?\\d*\\.?\\d+(?:[eE][+-]?\\d+)?)", he = `${L}%`, Ht = `(?:${L}%|${L})`, Xa = `(?:${L}%|${L}|none)`, Ya = `(?:${L}(deg|grad|rad|turn)|${L})`, re = "\\s*,\\s*", Eo = new RegExp("^" + Xa + "$"), Va = new RegExp(`^rgba?\\(\\s*${L}${re}${L}${re}${L}\\s*(?:,\\s*${Ht}\\s*)?\\)$`), Za = new RegExp(`^rgba?\\(\\s*${he}${re}${he}${re}${he}\\s*(?:,\\s*${Ht}\\s*)?\\)$`), Ja = (e) => {
  let t = { mode: "rgb" }, r;
  if (r = e.match(Va))
    r[1] !== void 0 && (t.r = r[1] / 255), r[2] !== void 0 && (t.g = r[2] / 255), r[3] !== void 0 && (t.b = r[3] / 255);
  else if (r = e.match(Za))
    r[1] !== void 0 && (t.r = r[1] / 100), r[2] !== void 0 && (t.g = r[2] / 100), r[3] !== void 0 && (t.b = r[3] / 100);
  else return;
  return r[4] !== void 0 ? t.alpha = Math.max(0, Math.min(1, r[4] / 100)) : r[5] !== void 0 && (t.alpha = Math.max(0, Math.min(1, +r[5]))), t;
}, Ka = (e, t) => e === void 0 ? void 0 : typeof e != "object" ? Br(e) : e.mode !== void 0 ? e : t ? {
  ...e,
  mode: t
} : void 0, Ot = (e = "rgb") => (t) => (t = Ka(t, e)) !== void 0 ? t.mode === e ? t : E[t.mode][e] ? E[t.mode][e](t) : e === "rgb" ? E[t.mode].rgb(t) : E.rgb[e](E[t.mode].rgb(t)) : void 0, E = {}, Hr = {}, ke = [], Or = {}, Ga = (e) => e, g = (e) => (E[e.mode] = {
  ...E[e.mode],
  ...e.toMode
}, Object.keys(e.fromMode || {}).forEach((t) => {
  E[t] || (E[t] = {}), E[t][e.mode] = e.fromMode[t];
}), e.ranges || (e.ranges = {}), e.difference || (e.difference = {}), e.channels.forEach((t) => {
  if (e.ranges[t] === void 0 && (e.ranges[t] = [0, 1]), !e.interpolate[t]) throw new Error(`Missing interpolator for: ${t}`);
  typeof e.interpolate[t] == "function" && (e.interpolate[t] = { use: e.interpolate[t] }), e.interpolate[t].fixup || (e.interpolate[t].fixup = Ga);
}), Hr[e.mode] = e, (e.parse || []).forEach((t) => {
  Qa(t, e.mode);
}), Ot(e.mode)), Ua = (e) => Hr[e], Qa = (e, t) => {
  if (typeof e == "string") {
    if (!t) throw new Error("'mode' required when 'parser' is a string");
    Or[e] = t;
  } else typeof e == "function" && ke.indexOf(e) < 0 && ke.push(e);
}, kt = /[^\x00-\x7F]|[a-zA-Z_]/, ei = /[^\x00-\x7F]|[-\w]/, c = {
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
function Pt(e) {
  if (p >= e.length) return !1;
  let t = e[p];
  if (kt.test(t)) return !0;
  if (t === "-") {
    if (e.length - p < 2) return !1;
    let r = e[p + 1];
    return !!(r === "-" || kt.test(r));
  }
  return !1;
}
var ti = {
  deg: 1,
  rad: 180 / Math.PI,
  grad: 0.9,
  turn: 360
};
function se(e) {
  let t = "";
  if ((e[p] === "-" || e[p] === "+") && (t += e[p++]), t += xe(e), e[p] === "." && /\d/.test(e[p + 1]) && (t += e[p++] + xe(e)), (e[p] === "e" || e[p] === "E") && ((e[p + 1] === "-" || e[p + 1] === "+") && /\d/.test(e[p + 2]) ? t += e[p++] + e[p++] + xe(e) : /\d/.test(e[p + 1]) && (t += e[p++] + xe(e))), Pt(e)) {
    let r = Pe(e);
    return r === "deg" || r === "rad" || r === "turn" || r === "grad" ? {
      type: c.Hue,
      value: t * ti[r]
    } : void 0;
  }
  return e[p] === "%" ? (p++, {
    type: c.Percentage,
    value: +t
  }) : {
    type: c.Number,
    value: +t
  };
}
function xe(e) {
  let t = "";
  for (; /\d/.test(e[p]); ) t += e[p++];
  return t;
}
function Pe(e) {
  let t = "";
  for (; p < e.length && ei.test(e[p]); ) t += e[p++];
  return t;
}
function ri(e) {
  let t = Pe(e);
  return e[p] === "(" ? (p++, {
    type: c.Function,
    value: t
  }) : t === "none" ? {
    type: c.None,
    value: void 0
  } : {
    type: c.Ident,
    value: t
  };
}
function ai(e = "") {
  let t = e.trim(), r = [], a;
  for (p = 0; p < t.length; ) {
    if (a = t[p++], a === `
` || a === "	" || a === " ") {
      for (; p < t.length && (t[p] === `
` || t[p] === "	" || t[p] === " "); ) p++;
      continue;
    }
    if (a === ",") return;
    if (a === ")") {
      r.push({ type: c.ParenClose });
      continue;
    }
    if (a === "+") {
      if (p--, Me(t)) {
        r.push(se(t));
        continue;
      }
      return;
    }
    if (a === "-") {
      if (p--, Me(t)) {
        r.push(se(t));
        continue;
      }
      if (Pt(t)) {
        r.push({
          type: c.Ident,
          value: Pe(t)
        });
        continue;
      }
      return;
    }
    if (a === ".") {
      if (p--, Me(t)) {
        r.push(se(t));
        continue;
      }
      return;
    }
    if (a === "/") {
      for (; p < t.length && (t[p] === `
` || t[p] === "	" || t[p] === " "); ) p++;
      let i;
      if (Me(t) && (i = se(t), i.type !== c.Hue)) {
        r.push({
          type: c.Alpha,
          value: i
        });
        continue;
      }
      if (Pt(t) && Pe(t) === "none") {
        r.push({
          type: c.Alpha,
          value: {
            type: c.None,
            value: void 0
          }
        });
        continue;
      }
      return;
    }
    if (/\d/.test(a)) {
      p--, r.push(se(t));
      continue;
    }
    if (kt.test(a)) {
      p--, r.push(ri(t));
      continue;
    }
    return;
  }
  return r;
}
function ii(e) {
  e._i = 0;
  let t = e[e._i++];
  if (!t || t.type !== c.Function || t.value !== "color" || (t = e[e._i++], t.type !== c.Ident)) return;
  const r = Or[t.value];
  if (!r) return;
  const a = { mode: r }, i = qr(e, !1);
  if (!i) return;
  const n = Ua(r).channels;
  for (let o = 0, l, s; o < n.length; o++)
    l = i[o], s = n[o], l.type !== c.None && (a[s] = l.type === c.Number ? l.value : l.value / 100, s === "alpha" && (a[s] = Math.max(0, Math.min(1, a[s]))));
  return a;
}
function qr(e, t) {
  const r = [];
  let a;
  for (; e._i < e.length; ) {
    if (a = e[e._i++], a.type === c.None || a.type === c.Number || a.type === c.Alpha || a.type === c.Percentage || t && a.type === c.Hue) {
      r.push(a);
      continue;
    }
    if (a.type === c.ParenClose) {
      if (e._i < e.length) return;
      continue;
    }
    return;
  }
  if (!(r.length < 3 || r.length > 4)) {
    if (r.length === 4) {
      if (r[3].type !== c.Alpha) return;
      r[3] = r[3].value;
    }
    return r.length === 3 && r.push({
      type: c.None,
      value: void 0
    }), r.every((i) => i.type !== c.Alpha) ? r : void 0;
  }
}
function ni(e, t) {
  e._i = 0;
  let r = e[e._i++];
  if (!r || r.type !== c.Function) return;
  let a = qr(e, t);
  if (a)
    return a.unshift(r.value), a;
}
var Br = (e) => {
  if (typeof e != "string") return;
  const t = ai(e), r = t ? ni(t, !0) : void 0;
  let a, i = 0, n = ke.length;
  for (; i < n; ) if ((a = ke[i++](e, r)) !== void 0) return a;
  return t ? ii(t) : void 0;
};
function oi(e, t) {
  if (!t || t[0] !== "rgb" && t[0] !== "rgba") return;
  const r = { mode: "rgb" }, [, a, i, n, o] = t;
  if (!(a.type === c.Hue || i.type === c.Hue || n.type === c.Hue))
    return a.type !== c.None && (r.r = a.type === c.Number ? a.value / 255 : a.value / 100), i.type !== c.None && (r.g = i.type === c.Number ? i.value / 255 : i.value / 100), n.type !== c.None && (r.b = n.type === c.Number ? n.value / 255 : n.value / 100), o.type !== c.None && (r.alpha = Math.min(1, Math.max(0, o.type === c.Number ? o.value : o.value / 100))), r;
}
var li = (e) => e === "transparent" ? {
  mode: "rgb",
  r: 0,
  g: 0,
  b: 0,
  alpha: 0
} : void 0, si = (e, t, r) => e + r * (t - e), ci = (e) => {
  let t = [];
  for (let r = 0; r < e.length - 1; r++) {
    let a = e[r], i = e[r + 1];
    a === void 0 && i === void 0 ? t.push(void 0) : a !== void 0 && i !== void 0 ? t.push([a, i]) : t.push(a !== void 0 ? [a, a] : [i, i]);
  }
  return t;
}, hi = (e) => (t) => {
  let r = ci(t);
  return (a) => {
    let i = a * r.length, n = a >= 1 ? r.length - 1 : Math.max(Math.floor(i), 0), o = r[n];
    return o === void 0 ? void 0 : e(o[0], o[1], i - n);
  };
}, f = hi(si), P = (e) => {
  let t = !1, r = e.map((a) => a !== void 0 ? (t = !0, a) : 1);
  return t ? r : e;
}, ie = {
  mode: "rgb",
  channels: [
    "r",
    "g",
    "b",
    "alpha"
  ],
  parse: [
    oi,
    ja,
    Ja,
    Da,
    li,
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
  let t = Ge(e.r), r = Ge(e.g), a = Ge(e.b), i = {
    mode: "xyz65",
    x: 0.5766690429101305 * t + 0.1855582379065463 * r + 0.1882286462349947 * a,
    y: 0.297344975250536 * t + 0.6273635662554661 * r + 0.0752914584939979 * a,
    z: 0.0270313613864123 * t + 0.0706888525358272 * r + 0.9913375368376386 * a
  };
  return e.alpha !== void 0 && (i.alpha = e.alpha), i;
}, Ue = (e) => Math.pow(Math.abs(e), 256 / 563) * Math.sign(e), dr = ({ x: e, y: t, z: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = {
    mode: "a98",
    r: Ue(e * 2.0415879038107465 - t * 0.5650069742788597 - 0.3447313507783297 * r),
    g: Ue(e * -0.9692436362808798 + t * 1.8759675015077206 + 0.0415550574071756 * r),
    b: Ue(e * 0.0134442806320312 - t * 0.1183623922310184 + 1.0151749943912058 * r)
  };
  return a !== void 0 && (i.alpha = a), i;
}, Qe = (e = 0) => {
  const t = Math.abs(e);
  return t <= 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * Math.pow((t + 0.055) / 1.055, 2.4);
}, ne = ({ r: e, g: t, b: r, alpha: a }) => {
  let i = {
    mode: "lrgb",
    r: Qe(e),
    g: Qe(t),
    b: Qe(r)
  };
  return a !== void 0 && (i.alpha = a), i;
}, K = (e) => {
  let { r: t, g: r, b: a, alpha: i } = ne(e), n = {
    mode: "xyz65",
    x: 0.4123907992659593 * t + 0.357584339383878 * r + 0.1804807884018343 * a,
    y: 0.2126390058715102 * t + 0.715168678767756 * r + 0.0721923153607337 * a,
    z: 0.0193308187155918 * t + 0.119194779794626 * r + 0.9505321522496607 * a
  };
  return i !== void 0 && (n.alpha = i), n;
}, et = (e = 0) => {
  const t = Math.abs(e);
  return t > 31308e-7 ? (Math.sign(e) || 1) * (1.055 * Math.pow(t, 1 / 2.4) - 0.055) : e * 12.92;
}, oe = ({ r: e, g: t, b: r, alpha: a }, i = "rgb") => {
  let n = {
    mode: i,
    r: et(e),
    g: et(t),
    b: et(r)
  };
  return a !== void 0 && (n.alpha = a), n;
}, G = ({ x: e, y: t, z: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = oe({
    r: e * 3.2409699419045226 - t * 1.537383177570094 - 0.4986107602930034 * r,
    g: e * -0.9692436362808796 + t * 1.8759675015077204 + 0.0415550574071756 * r,
    b: e * 0.0556300796969936 - t * 0.2039769588889765 + 1.0569715142428784 * r
  });
  return a !== void 0 && (i.alpha = a), i;
}, di = {
  ...ie,
  mode: "a98",
  parse: ["a98-rgb"],
  serialize: "a98-rgb",
  fromMode: {
    rgb: (e) => dr(K(e)),
    xyz65: dr
  },
  toMode: {
    rgb: (e) => G(hr(e)),
    xyz65: hr
  }
}, S = (e) => (e = e % 360) < 0 ? e + 360 : e, fi = (e, t) => e.map((r, a, i) => {
  if (r === void 0) return r;
  let n = S(r);
  return a === 0 || e[a - 1] === void 0 ? n : t(n - S(i[a - 1]));
}).reduce((r, a) => !r.length || a === void 0 || r[r.length - 1] === void 0 ? (r.push(a), r) : (r.push(a + r[r.length - 1]), r), []), N = (e) => fi(e, (t) => Math.abs(t) <= 180 ? t : t - 360 * Math.sign(t)), _ = [
  -0.14861,
  1.78277,
  -0.29227,
  -0.90649,
  1.97294,
  0
], ui = Math.PI / 180, vi = 180 / Math.PI, fr = _[3] * _[4], ur = _[1] * _[4], vr = _[1] * _[2] - _[0] * _[3], pi = ({ r: e, g: t, b: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = (vr * r + e * fr - t * ur) / (vr + fr - ur), n = r - i, o = (_[4] * (t - i) - _[2] * n) / _[3], l = {
    mode: "cubehelix",
    l: i,
    s: i === 0 || i === 1 ? void 0 : Math.sqrt(n * n + o * o) / (_[4] * i * (1 - i))
  };
  return l.s && (l.h = Math.atan2(o, n) * vi - 120), a !== void 0 && (l.alpha = a), l;
}, mi = ({ h: e, s: t, l: r, alpha: a }) => {
  let i = { mode: "rgb" };
  e = (e === void 0 ? 0 : e + 120) * ui, r === void 0 && (r = 0);
  let n = t === void 0 ? 0 : t * r * (1 - r), o = Math.cos(e), l = Math.sin(e);
  return i.r = r + n * (_[0] * o + _[1] * l), i.g = r + n * (_[2] * o + _[3] * l), i.b = r + n * (_[4] * o + _[5] * l), a !== void 0 && (i.alpha = a), i;
}, Ie = (e, t) => {
  if (e.h === void 0 || t.h === void 0 || !e.s || !t.s) return 0;
  let r = S(e.h), a = S(t.h), i = Math.sin((a - r + 360) / 2 * Math.PI / 180);
  return 2 * Math.sqrt(e.s * t.s) * i;
}, bi = (e, t) => {
  if (e.h === void 0 || t.h === void 0) return 0;
  let r = S(e.h), a = S(t.h);
  return Math.abs(a - r) > 180 ? r - (a - 360 * Math.sign(a - r)) : a - r;
}, Le = (e, t) => {
  if (e.h === void 0 || t.h === void 0 || !e.c || !t.c) return 0;
  let r = S(e.h), a = S(t.h), i = Math.sin((a - r + 360) / 2 * Math.PI / 180);
  return 2 * Math.sqrt(e.c * t.c) * i;
}, W = (e) => {
  let t = e.reduce((a, i) => {
    if (i !== void 0) {
      let n = i * Math.PI / 180;
      a.sin += Math.sin(n), a.cos += Math.cos(n);
    }
    return a;
  }, {
    sin: 0,
    cos: 0
  }), r = Math.atan2(t.sin, t.cos) * 180 / Math.PI;
  return r < 0 ? 360 + r : r;
}, gi = {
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
  fromMode: { rgb: pi },
  toMode: { rgb: mi },
  interpolate: {
    h: {
      use: f,
      fixup: N
    },
    s: f,
    l: f,
    alpha: {
      use: f,
      fixup: P
    }
  },
  difference: { h: Ie },
  average: { h: W }
}, D = ({ l: e, a: t, b: r, alpha: a }, i = "lch") => {
  t === void 0 && (t = 0), r === void 0 && (r = 0);
  let n = Math.sqrt(t * t + r * r), o = {
    mode: i,
    l: e,
    c: n
  };
  return n && (o.h = S(Math.atan2(r, t) * 180 / Math.PI)), a !== void 0 && (o.alpha = a), o;
}, F = ({ l: e, c: t, h: r, alpha: a }, i = "lab") => {
  r === void 0 && (r = 0);
  let n = {
    mode: i,
    l: e,
    a: t ? t * Math.cos(r / 180 * Math.PI) : 0,
    b: t ? t * Math.sin(r / 180 * Math.PI) : 0
  };
  return a !== void 0 && (n.alpha = a), n;
}, Dr = Math.pow(29, 3) / Math.pow(3, 3), Fr = Math.pow(6, 3) / Math.pow(29, 3), k = {
  X: 0.3457 / 0.3585,
  Y: 1,
  Z: 0.2958 / 0.3585
}, Q = {
  X: 0.3127 / 0.329,
  Y: 1,
  Z: 0.3583 / 0.329
}, Io = Math.pow(29, 3) / Math.pow(3, 3), Lo = Math.pow(6, 3) / Math.pow(29, 3), tt = (e) => Math.pow(e, 3) > Fr ? Math.pow(e, 3) : (116 * e - 16) / Dr, jr = ({ l: e, a: t, b: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = (e + 16) / 116, n = t / 500 + i, o = i - r / 200, l = {
    mode: "xyz65",
    x: tt(n) * Q.X,
    y: tt(i) * Q.Y,
    z: tt(o) * Q.Z
  };
  return a !== void 0 && (l.alpha = a), l;
}, Ne = (e) => G(jr(e)), rt = (e) => e > Fr ? Math.cbrt(e) : (Dr * e + 16) / 116, Xr = ({ x: e, y: t, z: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = rt(e / Q.X), n = rt(t / Q.Y), o = rt(r / Q.Z), l = {
    mode: "lab65",
    l: 116 * n - 16,
    a: 500 * (i - n),
    b: 200 * (n - o)
  };
  return a !== void 0 && (l.alpha = a), l;
}, We = (e) => {
  let t = Xr(K(e));
  return e.r === e.b && e.b === e.g && (t.a = t.b = 0), t;
}, fe = 26 / 180 * Math.PI, _e = Math.cos(fe), ze = Math.sin(fe), Yr = 100 / Math.log(1.39), _t = ({ l: e, c: t, h: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = {
    mode: "lab65",
    l: (Math.exp(e * 1 / Yr) - 1) / 39e-4
  }, n = (Math.exp(0.0435 * t * 1 * 1) - 1) / 0.075, o = n * Math.cos(r / 180 * Math.PI - fe), l = n * Math.sin(r / 180 * Math.PI - fe);
  return i.a = o * _e - l / 0.83 * ze, i.b = o * ze + l / 0.83 * _e, a !== void 0 && (i.alpha = a), i;
}, zt = ({ l: e, a: t, b: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = t * _e + r * ze, n = 0.83 * (r * _e - t * ze), o = Math.sqrt(i * i + n * n), l = {
    mode: "dlch",
    l: Yr / 1 * Math.log(1 + 39e-4 * e),
    c: Math.log(1 + 0.075 * o) / (0.0435 * 1 * 1)
  };
  return l.c && (l.h = S((Math.atan2(n, i) + fe) / Math.PI * 180)), a !== void 0 && (l.alpha = a), l;
}, pr = (e) => _t(D(e, "dlch")), mr = (e) => F(zt(e), "dlab"), yi = {
  mode: "dlab",
  parse: ["--din99o-lab"],
  serialize: "--din99o-lab",
  toMode: {
    lab65: pr,
    rgb: (e) => Ne(pr(e))
  },
  fromMode: {
    lab65: mr,
    rgb: (e) => mr(We(e))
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
}, Mi = {
  mode: "dlch",
  parse: ["--din99o-lch"],
  serialize: "--din99o-lch",
  toMode: {
    lab65: _t,
    dlab: (e) => F(e, "dlab"),
    rgb: (e) => Ne(_t(e))
  },
  fromMode: {
    lab65: zt,
    dlab: (e) => D(e, "dlch"),
    rgb: (e) => zt(We(e))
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
      fixup: N
    },
    alpha: {
      use: f,
      fixup: P
    }
  },
  difference: { h: Le },
  average: { h: W }
};
function xi({ h: e, s: t, i: r, alpha: a }) {
  e = S(e !== void 0 ? e : 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Math.abs(e / 60 % 2 - 1), n;
  switch (Math.floor(e / 60)) {
    case 0:
      n = {
        r: r * (1 + t * (3 / (2 - i) - 1)),
        g: r * (1 + t * (3 * (1 - i) / (2 - i) - 1)),
        b: r * (1 - t)
      };
      break;
    case 1:
      n = {
        r: r * (1 + t * (3 * (1 - i) / (2 - i) - 1)),
        g: r * (1 + t * (3 / (2 - i) - 1)),
        b: r * (1 - t)
      };
      break;
    case 2:
      n = {
        r: r * (1 - t),
        g: r * (1 + t * (3 / (2 - i) - 1)),
        b: r * (1 + t * (3 * (1 - i) / (2 - i) - 1))
      };
      break;
    case 3:
      n = {
        r: r * (1 - t),
        g: r * (1 + t * (3 * (1 - i) / (2 - i) - 1)),
        b: r * (1 + t * (3 / (2 - i) - 1))
      };
      break;
    case 4:
      n = {
        r: r * (1 + t * (3 * (1 - i) / (2 - i) - 1)),
        g: r * (1 - t),
        b: r * (1 + t * (3 / (2 - i) - 1))
      };
      break;
    case 5:
      n = {
        r: r * (1 + t * (3 / (2 - i) - 1)),
        g: r * (1 - t),
        b: r * (1 + t * (3 * (1 - i) / (2 - i) - 1))
      };
      break;
    default:
      n = {
        r: r * (1 - t),
        g: r * (1 - t),
        b: r * (1 - t)
      };
  }
  return n.mode = "rgb", a !== void 0 && (n.alpha = a), n;
}
function wi({ r: e, g: t, b: r, alpha: a }) {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Math.max(e, t, r), n = Math.min(e, t, r), o = {
    mode: "hsi",
    s: e + t + r === 0 ? 0 : 1 - 3 * n / (e + t + r),
    i: (e + t + r) / 3
  };
  return i - n !== 0 && (o.h = (i === e ? (t - r) / (i - n) + (t < r) * 6 : i === t ? (r - e) / (i - n) + 2 : (e - t) / (i - n) + 4) * 60), a !== void 0 && (o.alpha = a), o;
}
var ki = {
  mode: "hsi",
  toMode: { rgb: xi },
  parse: ["--hsi"],
  serialize: "--hsi",
  fromMode: { rgb: wi },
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
      fixup: N
    },
    s: f,
    i: f,
    alpha: {
      use: f,
      fixup: P
    }
  },
  difference: { h: Ie },
  average: { h: W }
};
function Pi({ h: e, s: t, l: r, alpha: a }) {
  e = S(e !== void 0 ? e : 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = r + t * (r < 0.5 ? r : 1 - r), n = i - (i - r) * 2 * Math.abs(e / 60 % 2 - 1), o;
  switch (Math.floor(e / 60)) {
    case 0:
      o = {
        r: i,
        g: n,
        b: 2 * r - i
      };
      break;
    case 1:
      o = {
        r: n,
        g: i,
        b: 2 * r - i
      };
      break;
    case 2:
      o = {
        r: 2 * r - i,
        g: i,
        b: n
      };
      break;
    case 3:
      o = {
        r: 2 * r - i,
        g: n,
        b: i
      };
      break;
    case 4:
      o = {
        r: n,
        g: 2 * r - i,
        b: i
      };
      break;
    case 5:
      o = {
        r: i,
        g: 2 * r - i,
        b: n
      };
      break;
    default:
      o = {
        r: 2 * r - i,
        g: 2 * r - i,
        b: 2 * r - i
      };
  }
  return o.mode = "rgb", a !== void 0 && (o.alpha = a), o;
}
function _i({ r: e, g: t, b: r, alpha: a }) {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Math.max(e, t, r), n = Math.min(e, t, r), o = {
    mode: "hsl",
    s: i === n ? 0 : (i - n) / (1 - Math.abs(i + n - 1)),
    l: 0.5 * (i + n)
  };
  return i - n !== 0 && (o.h = (i === e ? (t - r) / (i - n) + (t < r) * 6 : i === t ? (r - e) / (i - n) + 2 : (e - t) / (i - n) + 4) * 60), a !== void 0 && (o.alpha = a), o;
}
var zi = (e, t) => {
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
}, Si = new RegExp(`^hsla?\\(\\s*${Ya}${re}${he}${re}${he}\\s*(?:,\\s*${Ht}\\s*)?\\)$`), $i = (e) => {
  let t = e.match(Si);
  if (!t) return;
  let r = { mode: "hsl" };
  return t[3] !== void 0 ? r.h = +t[3] : t[1] !== void 0 && t[2] !== void 0 && (r.h = zi(t[1], t[2])), t[4] !== void 0 && (r.s = Math.min(Math.max(0, t[4] / 100), 1)), t[5] !== void 0 && (r.l = Math.min(Math.max(0, t[5] / 100), 1)), t[6] !== void 0 ? r.alpha = Math.max(0, Math.min(1, t[6] / 100)) : t[7] !== void 0 && (r.alpha = Math.max(0, Math.min(1, +t[7]))), r;
};
function Ti(e, t) {
  if (!t || t[0] !== "hsl" && t[0] !== "hsla") return;
  const r = { mode: "hsl" }, [, a, i, n, o] = t;
  if (a.type !== c.None) {
    if (a.type === c.Percentage) return;
    r.h = a.value;
  }
  if (i.type !== c.None) {
    if (i.type === c.Hue) return;
    r.s = i.value / 100;
  }
  if (n.type !== c.None) {
    if (n.type === c.Hue) return;
    r.l = n.value / 100;
  }
  return o.type !== c.None && (r.alpha = Math.min(1, Math.max(0, o.type === c.Number ? o.value : o.value / 100))), r;
}
var Vr = {
  mode: "hsl",
  toMode: { rgb: Pi },
  fromMode: { rgb: _i },
  channels: [
    "h",
    "s",
    "l",
    "alpha"
  ],
  ranges: { h: [0, 360] },
  gamut: "rgb",
  parse: [Ti, $i],
  serialize: (e) => `hsl(${e.h !== void 0 ? e.h : "none"} ${e.s !== void 0 ? e.s * 100 + "%" : "none"} ${e.l !== void 0 ? e.l * 100 + "%" : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  interpolate: {
    h: {
      use: f,
      fixup: N
    },
    s: f,
    l: f,
    alpha: {
      use: f,
      fixup: P
    }
  },
  difference: { h: Ie },
  average: { h: W }
};
function Zr({ h: e, s: t, v: r, alpha: a }) {
  e = S(e !== void 0 ? e : 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Math.abs(e / 60 % 2 - 1), n;
  switch (Math.floor(e / 60)) {
    case 0:
      n = {
        r,
        g: r * (1 - t * i),
        b: r * (1 - t)
      };
      break;
    case 1:
      n = {
        r: r * (1 - t * i),
        g: r,
        b: r * (1 - t)
      };
      break;
    case 2:
      n = {
        r: r * (1 - t),
        g: r,
        b: r * (1 - t * i)
      };
      break;
    case 3:
      n = {
        r: r * (1 - t),
        g: r * (1 - t * i),
        b: r
      };
      break;
    case 4:
      n = {
        r: r * (1 - t * i),
        g: r * (1 - t),
        b: r
      };
      break;
    case 5:
      n = {
        r,
        g: r * (1 - t),
        b: r * (1 - t * i)
      };
      break;
    default:
      n = {
        r: r * (1 - t),
        g: r * (1 - t),
        b: r * (1 - t)
      };
  }
  return n.mode = "rgb", a !== void 0 && (n.alpha = a), n;
}
function Jr({ r: e, g: t, b: r, alpha: a }) {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Math.max(e, t, r), n = Math.min(e, t, r), o = {
    mode: "hsv",
    s: i === 0 ? 0 : 1 - n / i,
    v: i
  };
  return i - n !== 0 && (o.h = (i === e ? (t - r) / (i - n) + (t < r) * 6 : i === t ? (r - e) / (i - n) + 2 : (e - t) / (i - n) + 4) * 60), a !== void 0 && (o.alpha = a), o;
}
var Kr = {
  mode: "hsv",
  toMode: { rgb: Zr },
  parse: ["--hsv"],
  serialize: "--hsv",
  fromMode: { rgb: Jr },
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
      fixup: N
    },
    s: f,
    v: f,
    alpha: {
      use: f,
      fixup: P
    }
  },
  difference: { h: Ie },
  average: { h: W }
};
function Ai({ h: e, w: t, b: r, alpha: a }) {
  if (t === void 0 && (t = 0), r === void 0 && (r = 0), t + r > 1) {
    let i = t + r;
    t /= i, r /= i;
  }
  return Zr({
    h: e,
    s: r === 1 ? 1 : 1 - t / (1 - r),
    v: 1 - r,
    alpha: a
  });
}
function Ci(e) {
  let t = Jr(e);
  if (t === void 0) return;
  let r = t.s !== void 0 ? t.s : 0, a = t.v !== void 0 ? t.v : 0, i = {
    mode: "hwb",
    w: (1 - r) * a,
    b: 1 - a
  };
  return t.h !== void 0 && (i.h = t.h), t.alpha !== void 0 && (i.alpha = t.alpha), i;
}
function Ei(e, t) {
  if (!t || t[0] !== "hwb") return;
  const r = { mode: "hwb" }, [, a, i, n, o] = t;
  if (a.type !== c.None) {
    if (a.type === c.Percentage) return;
    r.h = a.value;
  }
  if (i.type !== c.None) {
    if (i.type === c.Hue) return;
    r.w = i.value / 100;
  }
  if (n.type !== c.None) {
    if (n.type === c.Hue) return;
    r.b = n.value / 100;
  }
  return o.type !== c.None && (r.alpha = Math.min(1, Math.max(0, o.type === c.Number ? o.value : o.value / 100))), r;
}
var Ii = {
  mode: "hwb",
  toMode: { rgb: Ai },
  fromMode: { rgb: Ci },
  channels: [
    "h",
    "w",
    "b",
    "alpha"
  ],
  ranges: { h: [0, 360] },
  gamut: "rgb",
  parse: [Ei],
  serialize: (e) => `hwb(${e.h !== void 0 ? e.h : "none"} ${e.w !== void 0 ? e.w * 100 + "%" : "none"} ${e.b !== void 0 ? e.b * 100 + "%" : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  interpolate: {
    h: {
      use: f,
      fixup: N
    },
    w: f,
    b: f,
    alpha: {
      use: f,
      fixup: P
    }
  },
  difference: { h: bi },
  average: { h: W }
}, Re = 0.1593017578125, Gr = 78.84375, He = 0.8359375, Oe = 18.8515625, qe = 18.6875;
function at(e) {
  if (e < 0) return 0;
  const t = Math.pow(e, 1 / Gr);
  return 1e4 * Math.pow(Math.max(0, t - He) / (Oe - qe * t), 1 / Re);
}
function it(e) {
  if (e < 0) return 0;
  const t = Math.pow(e / 1e4, Re);
  return Math.pow((He + Oe * t) / (1 + qe * t), Gr);
}
var nt = (e) => Math.max(e / 203, 0), br = ({ i: e, t, p: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  const i = at(e + 0.008609037037932761 * t + 0.11102962500302593 * r), n = at(e - 0.00860903703793275 * t - 0.11102962500302599 * r), o = at(e + 0.5600313357106791 * t - 0.32062717498731885 * r), l = {
    mode: "xyz65",
    x: nt(2.070152218389422 * i - 1.3263473389671556 * n + 0.2066510476294051 * o),
    y: nt(0.3647385209748074 * i + 0.680566024947227 * n - 0.0453045459220346 * o),
    z: nt(-0.049747207535812 * i - 0.0492609666966138 * n + 1.1880659249923042 * o)
  };
  return a !== void 0 && (l.alpha = a), l;
}, ot = (e = 0) => Math.max(e * 203, 0), gr = ({ x: e, y: t, z: r, alpha: a }) => {
  const i = ot(e), n = ot(t), o = ot(r), l = it(0.3592832590121217 * i + 0.6976051147779502 * n - 0.0358915932320289 * o), s = it(-0.1920808463704995 * i + 1.1004767970374323 * n + 0.0753748658519118 * o), h = it(0.0070797844607477 * i + 0.0748396662186366 * n + 0.8433265453898765 * o), u = {
    mode: "itp",
    i: 0.5 * l + 0.5 * s,
    t: 1.61376953125 * l - 3.323486328125 * s + 1.709716796875 * h,
    p: 4.378173828125 * l - 4.24560546875 * s - 0.132568359375 * h
  };
  return a !== void 0 && (u.alpha = a), u;
}, Li = {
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
    xyz65: br,
    rgb: (e) => G(br(e))
  },
  fromMode: {
    xyz65: gr,
    rgb: (e) => gr(K(e))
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
}, Ni = 134.03437499999998, Wi = 16295499532821565e-27, lt = (e) => {
  if (e < 0) return 0;
  let t = Math.pow(e / 1e4, Re);
  return Math.pow((He + Oe * t) / (1 + qe * t), Ni);
}, st = (e = 0) => Math.max(e * 203, 0), Ur = ({ x: e, y: t, z: r, alpha: a }) => {
  e = st(e), t = st(t), r = st(r);
  let i = 1.15 * e - 0.15 * r, n = 0.66 * t + 0.34 * e, o = lt(0.41478972 * i + 0.579999 * n + 0.014648 * r), l = lt(-0.20151 * i + 1.120649 * n + 0.0531008 * r), s = lt(-0.0166008 * i + 0.2648 * n + 0.6684799 * r), h = (o + l) / 2, u = {
    mode: "jab",
    j: 0.44 * h / (1 - 0.56 * h) - Wi,
    a: 3.524 * o - 4.066708 * l + 0.542708 * s,
    b: 0.199076 * o + 1.096799 * l - 1.295875 * s
  };
  return a !== void 0 && (u.alpha = a), u;
}, Ri = 134.03437499999998, yr = 16295499532821565e-27, ct = (e) => {
  if (e < 0) return 0;
  let t = Math.pow(e, 1 / Ri);
  return 1e4 * Math.pow((He - t) / (qe * t - Oe), 1 / Re);
}, ht = (e) => e / 203, Qr = ({ j: e, a: t, b: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = (e + yr) / (0.44 + 0.56 * (e + yr)), n = ct(i + 0.13860504 * t + 0.058047316 * r), o = ct(i - 0.13860504 * t - 0.058047316 * r), l = ct(i - 0.096019242 * t - 0.8118919 * r), s = {
    mode: "xyz65",
    x: ht(1.661373024652174 * n - 0.914523081304348 * o + 0.23136208173913045 * l),
    y: ht(-0.3250758611844533 * n + 1.571847026732543 * o - 0.21825383453227928 * l),
    z: ht(-0.090982811 * n - 0.31272829 * o + 1.5227666 * l)
  };
  return a !== void 0 && (s.alpha = a), s;
}, ea = (e) => {
  let t = Ur(K(e));
  return e.r === e.b && e.b === e.g && (t.a = t.b = 0), t;
}, ta = (e) => G(Qr(e)), Hi = {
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
    rgb: ea,
    xyz65: Ur
  },
  toMode: {
    rgb: ta,
    xyz65: Qr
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
}, Mr = ({ j: e, a: t, b: r, alpha: a }) => {
  t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Math.sqrt(t * t + r * r), n = {
    mode: "jch",
    j: e,
    c: i
  };
  return i && (n.h = S(Math.atan2(r, t) * 180 / Math.PI)), a !== void 0 && (n.alpha = a), n;
}, xr = ({ j: e, c: t, h: r, alpha: a }) => {
  r === void 0 && (r = 0);
  let i = {
    mode: "jab",
    j: e,
    a: t ? t * Math.cos(r / 180 * Math.PI) : 0,
    b: t ? t * Math.sin(r / 180 * Math.PI) : 0
  };
  return a !== void 0 && (i.alpha = a), i;
}, Oi = {
  mode: "jch",
  parse: ["--jzczhz"],
  serialize: "--jzczhz",
  toMode: {
    jab: xr,
    rgb: (e) => ta(xr(e))
  },
  fromMode: {
    rgb: (e) => Mr(ea(e)),
    jab: Mr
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
      fixup: N
    },
    c: f,
    j: f,
    alpha: {
      use: f,
      fixup: P
    }
  },
  difference: { h: Le },
  average: { h: W }
}, Be = Math.pow(29, 3) / Math.pow(3, 3), qt = Math.pow(6, 3) / Math.pow(29, 3), dt = (e) => Math.pow(e, 3) > qt ? Math.pow(e, 3) : (116 * e - 16) / Be, Bt = ({ l: e, a: t, b: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = (e + 16) / 116, n = t / 500 + i, o = i - r / 200, l = {
    mode: "xyz50",
    x: dt(n) * k.X,
    y: dt(i) * k.Y,
    z: dt(o) * k.Z
  };
  return a !== void 0 && (l.alpha = a), l;
}, pe = ({ x: e, y: t, z: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = oe({
    r: e * 3.1341359569958707 - t * 1.6173863321612538 - 0.4906619460083532 * r,
    g: e * -0.978795502912089 + t * 1.916254567259524 + 0.03344273116131949 * r,
    b: e * 0.07195537988411677 - t * 0.2289768264158322 + 1.405386058324125 * r
  });
  return a !== void 0 && (i.alpha = a), i;
}, ra = (e) => pe(Bt(e)), me = (e) => {
  let { r: t, g: r, b: a, alpha: i } = ne(e), n = {
    mode: "xyz50",
    x: 0.436065742824811 * t + 0.3851514688337912 * r + 0.14307845442264197 * a,
    y: 0.22249319175623702 * t + 0.7168870538238823 * r + 0.06061979053616537 * a,
    z: 0.013923904500943465 * t + 0.09708128566574634 * r + 0.7140993584005155 * a
  };
  return i !== void 0 && (n.alpha = i), n;
}, ft = (e) => e > qt ? Math.cbrt(e) : (Be * e + 16) / 116, Dt = ({ x: e, y: t, z: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = ft(e / k.X), n = ft(t / k.Y), o = ft(r / k.Z), l = {
    mode: "lab",
    l: 116 * n - 16,
    a: 500 * (i - n),
    b: 200 * (n - o)
  };
  return a !== void 0 && (l.alpha = a), l;
}, aa = (e) => {
  let t = Dt(me(e));
  return e.r === e.b && e.b === e.g && (t.a = t.b = 0), t;
};
function qi(e, t) {
  if (!t || t[0] !== "lab") return;
  const r = { mode: "lab" }, [, a, i, n, o] = t;
  if (!(a.type === c.Hue || i.type === c.Hue || n.type === c.Hue))
    return a.type !== c.None && (r.l = Math.min(Math.max(0, a.value), 100)), i.type !== c.None && (r.a = i.type === c.Number ? i.value : i.value * 125 / 100), n.type !== c.None && (r.b = n.type === c.Number ? n.value : n.value * 125 / 100), o.type !== c.None && (r.alpha = Math.min(1, Math.max(0, o.type === c.Number ? o.value : o.value / 100))), r;
}
var Ft = {
  mode: "lab",
  toMode: {
    xyz50: Bt,
    rgb: ra
  },
  fromMode: {
    xyz50: Dt,
    rgb: aa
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
  parse: [qi],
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
}, Bi = {
  ...Ft,
  mode: "lab65",
  parse: ["--lab-d65"],
  serialize: "--lab-d65",
  toMode: {
    xyz65: jr,
    rgb: Ne
  },
  fromMode: {
    xyz65: Xr,
    rgb: We
  },
  ranges: {
    l: [0, 100],
    a: [-125, 125],
    b: [-125, 125]
  }
};
function Di(e, t) {
  if (!t || t[0] !== "lch") return;
  const r = { mode: "lch" }, [, a, i, n, o] = t;
  if (a.type !== c.None) {
    if (a.type === c.Hue) return;
    r.l = Math.min(Math.max(0, a.value), 100);
  }
  if (i.type !== c.None && (r.c = Math.max(0, i.type === c.Number ? i.value : i.value * 150 / 100)), n.type !== c.None) {
    if (n.type === c.Percentage) return;
    r.h = n.value;
  }
  return o.type !== c.None && (r.alpha = Math.min(1, Math.max(0, o.type === c.Number ? o.value : o.value / 100))), r;
}
var jt = {
  mode: "lch",
  toMode: {
    lab: F,
    rgb: (e) => ra(F(e))
  },
  fromMode: {
    rgb: (e) => D(aa(e)),
    lab: D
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
  parse: [Di],
  serialize: (e) => `lch(${e.l !== void 0 ? e.l : "none"} ${e.c !== void 0 ? e.c : "none"} ${e.h !== void 0 ? e.h : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  interpolate: {
    h: {
      use: f,
      fixup: N
    },
    c: f,
    l: f,
    alpha: {
      use: f,
      fixup: P
    }
  },
  difference: { h: Le },
  average: { h: W }
}, Fi = {
  ...jt,
  mode: "lch65",
  parse: ["--lch-d65"],
  serialize: "--lch-d65",
  toMode: {
    lab65: (e) => F(e, "lab65"),
    rgb: (e) => Ne(F(e, "lab65"))
  },
  fromMode: {
    rgb: (e) => D(We(e), "lch65"),
    lab65: (e) => D(e, "lch65")
  },
  ranges: {
    l: [0, 100],
    c: [0, 150],
    h: [0, 360]
  }
}, ia = ({ l: e, u: t, v: r, alpha: a }) => {
  t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Math.sqrt(t * t + r * r), n = {
    mode: "lchuv",
    l: e,
    c: i
  };
  return i && (n.h = S(Math.atan2(r, t) * 180 / Math.PI)), a !== void 0 && (n.alpha = a), n;
}, na = ({ l: e, c: t, h: r, alpha: a }) => {
  r === void 0 && (r = 0);
  let i = {
    mode: "luv",
    l: e,
    u: t ? t * Math.cos(r / 180 * Math.PI) : 0,
    v: t ? t * Math.sin(r / 180 * Math.PI) : 0
  };
  return a !== void 0 && (i.alpha = a), i;
}, oa = (e, t, r) => 4 * e / (e + 15 * t + 3 * r), la = (e, t, r) => 9 * t / (e + 15 * t + 3 * r), ji = oa(k.X, k.Y, k.Z), Xi = la(k.X, k.Y, k.Z), Yi = (e) => e <= qt ? Be * e : 116 * Math.cbrt(e) - 16, St = ({ x: e, y: t, z: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Yi(t / k.Y), n = oa(e, t, r), o = la(e, t, r);
  !isFinite(n) || !isFinite(o) ? i = n = o = 0 : (n = 13 * i * (n - ji), o = 13 * i * (o - Xi));
  let l = {
    mode: "luv",
    l: i,
    u: n,
    v: o
  };
  return a !== void 0 && (l.alpha = a), l;
}, Vi = (e, t, r) => 4 * e / (e + 15 * t + 3 * r), Zi = (e, t, r) => 9 * t / (e + 15 * t + 3 * r), Ji = Vi(k.X, k.Y, k.Z), Ki = Zi(k.X, k.Y, k.Z), $t = ({ l: e, u: t, v: r, alpha: a }) => {
  if (e === void 0 && (e = 0), e === 0) return {
    mode: "xyz50",
    x: 0,
    y: 0,
    z: 0
  };
  t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = t / (13 * e) + Ji, n = r / (13 * e) + Ki, o = k.Y * (e <= 8 ? e / Be : Math.pow((e + 16) / 116, 3)), l = {
    mode: "xyz50",
    x: o * (9 * i) / (4 * n),
    y: o,
    z: o * (12 - 3 * i - 20 * n) / (4 * n)
  };
  return a !== void 0 && (l.alpha = a), l;
}, Gi = (e) => ia(St(me(e))), Ui = (e) => pe($t(na(e))), Qi = {
  mode: "lchuv",
  toMode: {
    luv: na,
    rgb: Ui
  },
  fromMode: {
    rgb: Gi,
    luv: ia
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
      fixup: N
    },
    c: f,
    l: f,
    alpha: {
      use: f,
      fixup: P
    }
  },
  difference: { h: Le },
  average: { h: W }
}, en = {
  ...ie,
  mode: "lrgb",
  toMode: { rgb: oe },
  fromMode: { rgb: ne },
  parse: ["srgb-linear"],
  serialize: "srgb-linear"
}, tn = {
  mode: "luv",
  toMode: {
    xyz50: $t,
    rgb: (e) => pe($t(e))
  },
  fromMode: {
    xyz50: St,
    rgb: (e) => St(me(e))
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
}, sa = ({ r: e, g: t, b: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Math.cbrt(0.412221469470763 * e + 0.5363325372617348 * t + 0.0514459932675022 * r), n = Math.cbrt(0.2119034958178252 * e + 0.6806995506452344 * t + 0.1073969535369406 * r), o = Math.cbrt(0.0883024591900564 * e + 0.2817188391361215 * t + 0.6299787016738222 * r), l = {
    mode: "oklab",
    l: 0.210454268309314 * i + 0.7936177747023054 * n - 0.0040720430116193 * o,
    a: 1.9779985324311684 * i - 2.42859224204858 * n + 0.450593709617411 * o,
    b: 0.0259040424655478 * i + 0.7827717124575296 * n - 0.8086757549230774 * o
  };
  return a !== void 0 && (l.alpha = a), l;
}, De = (e) => {
  let t = sa(ne(e));
  return e.r === e.b && e.b === e.g && (t.a = t.b = 0), t;
}, be = ({ l: e, a: t, b: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Math.pow(e + 0.3963377773761749 * t + 0.2158037573099136 * r, 3), n = Math.pow(e - 0.1055613458156586 * t - 0.0638541728258133 * r, 3), o = Math.pow(e - 0.0894841775298119 * t - 1.2914855480194092 * r, 3), l = {
    mode: "lrgb",
    r: 4.076741636075957 * i - 3.3077115392580616 * n + 0.2309699031821044 * o,
    g: -1.2684379732850317 * i + 2.6097573492876887 * n - 0.3413193760026573 * o,
    b: -0.0041960761386756 * i - 0.7034186179359362 * n + 1.7076146940746117 * o
  };
  return a !== void 0 && (l.alpha = a), l;
}, Fe = (e) => oe(be(e));
function Tt(e) {
  const a = 1.170873786407767;
  return 0.5 * (a * e - 0.206 + Math.sqrt((a * e - 0.206) * (a * e - 0.206) + 4 * 0.03 * a * e));
}
function Se(e) {
  return (e * e + 0.206 * e) / (1.206 / 1.03 * (e + 0.03));
}
function rn(e, t) {
  let r, a, i, n, o, l, s, h;
  -1.88170328 * e - 0.80936493 * t > 1 ? (r = 1.19086277, a = 1.76576728, i = 0.59662641, n = 0.75515197, o = 0.56771245, l = 4.0767416621, s = -3.3077115913, h = 0.2309699292) : 1.81444104 * e - 1.19445276 * t > 1 ? (r = 0.73956515, a = -0.45954404, i = 0.08285427, n = 0.1254107, o = 0.14503204, l = -1.2684380046, s = 2.6097574011, h = -0.3413193965) : (r = 1.35733652, a = -915799e-8, i = -1.1513021, n = -0.50559606, o = 692167e-8, l = -0.0041960863, s = -0.7034186147, h = 1.707614701);
  let u = r + a * e + i * t + n * e * e + o * e * t, d = 0.3963377774 * e + 0.2158037573 * t, v = -0.1055613458 * e - 0.0638541728 * t, m = -0.0894841775 * e - 1.291485548 * t;
  {
    let b = 1 + u * d, y = 1 + u * v, M = 1 + u * m, w = b * b * b, x = y * y * y, $ = M * M * M, R = 3 * d * b * b, H = 3 * v * y * y, j = 3 * m * M * M, X = 6 * d * d * b, T = 6 * v * v * y, O = 6 * m * m * M, U = l * w + s * x + h * $, Y = l * R + s * H + h * j, le = l * X + s * T + h * O;
    u = u - U * Y / (Y * Y - 0.5 * U * le);
  }
  return u;
}
function Xt(e, t) {
  let r = rn(e, t), a = be({
    l: 1,
    a: r * e,
    b: r * t
  }), i = Math.cbrt(1 / Math.max(a.r, a.g, a.b));
  return [i, i * r];
}
function an(e, t, r, a, i, n = null) {
  n || (n = Xt(e, t));
  let o;
  if ((r - i) * n[1] - (n[0] - i) * a <= 0) o = n[1] * i / (a * n[0] + n[1] * (i - r));
  else {
    o = n[1] * (i - 1) / (a * (n[0] - 1) + n[1] * (i - r));
    {
      let l = r - i, s = a, h = 0.3963377774 * e + 0.2158037573 * t, u = -0.1055613458 * e - 0.0638541728 * t, d = -0.0894841775 * e - 1.291485548 * t, v = l + s * h, m = l + s * u, b = l + s * d;
      {
        let y = i * (1 - o) + o * r, M = o * a, w = y + M * h, x = y + M * u, $ = y + M * d, R = w * w * w, H = x * x * x, j = $ * $ * $, X = 3 * v * w * w, T = 3 * m * x * x, O = 3 * b * $ * $, U = 6 * v * v * w, Y = 6 * m * m * x, le = 6 * b * b * $, ir = 4.0767416621 * R - 3.3077115913 * H + 0.2309699292 * j - 1, Xe = 4.0767416621 * X - 3.3077115913 * T + 0.2309699292 * O, Ia = 4.0767416621 * U - 3.3077115913 * Y + 0.2309699292 * le, nr = Xe / (Xe * Xe - 0.5 * ir * Ia), Ye = -ir * nr, or = -1.2684380046 * R + 2.6097574011 * H - 0.3413193965 * j - 1, Ve = -1.2684380046 * X + 2.6097574011 * T - 0.3413193965 * O, La = -1.2684380046 * U + 2.6097574011 * Y - 0.3413193965 * le, lr = Ve / (Ve * Ve - 0.5 * or * La), Ze = -or * lr, sr = -0.0041960863 * R - 0.7034186147 * H + 1.707614701 * j - 1, Je = -0.0041960863 * X - 0.7034186147 * T + 1.707614701 * O, Na = -0.0041960863 * U - 0.7034186147 * Y + 1.707614701 * le, cr = Je / (Je * Je - 0.5 * sr * Na), Ke = -sr * cr;
        Ye = nr >= 0 ? Ye : 1e6, Ze = lr >= 0 ? Ze : 1e6, Ke = cr >= 0 ? Ke : 1e6, o += Math.min(Ye, Math.min(Ze, Ke));
      }
    }
  }
  return o;
}
function Yt(e, t, r = null) {
  r || (r = Xt(e, t));
  let a = r[0], i = r[1];
  return [i / a, i / (1 - a)];
}
function ca(e, t, r) {
  let a = Xt(t, r), i = an(t, r, e, 1, e, a), n = Yt(t, r, a), o = 0.11516993 + 1 / (7.4477897 + 4.1590124 * r + t * (-2.19557347 + 1.75198401 * r + t * (-2.13704948 - 10.02301043 * r + t * (-4.24894561 + 5.38770819 * r + 4.69891013 * t)))), l = 0.11239642 + 1 / (1.6132032 - 0.68124379 * r + t * (0.40370612 + 0.90148123 * r + t * (-0.27087943 + 0.6122399 * r + t * (299215e-8 - 0.45399568 * r - 0.14661872 * t)))), s = i / Math.min(e * n[0], (1 - e) * n[1]), h = e * o, u = (1 - e) * l, d = 0.9 * s * Math.sqrt(Math.sqrt(1 / (1 / (h * h * h * h) + 1 / (u * u * u * u))));
  return h = e * 0.4, u = (1 - e) * 0.8, [
    Math.sqrt(1 / (1 / (h * h) + 1 / (u * u))),
    d,
    i
  ];
}
function wr(e) {
  const t = e.l !== void 0 ? e.l : 0, r = e.a !== void 0 ? e.a : 0, a = e.b !== void 0 ? e.b : 0, i = {
    mode: "okhsl",
    l: Tt(t)
  };
  e.alpha !== void 0 && (i.alpha = e.alpha);
  let n = Math.sqrt(r * r + a * a);
  if (!n)
    return i.s = 0, i;
  let [o, l, s] = ca(t, r / n, a / n), h;
  if (n < l) {
    let u = 0, d = 0.8 * o, v = 1 - d / l;
    h = (n - u) / (d + v * (n - u)) * 0.8;
  } else {
    let u = l, d = 0.2 * l * l * 1.25 * 1.25 / o, v = 1 - d / (s - l);
    h = 0.8 + 0.2 * ((n - u) / (d + v * (n - u)));
  }
  return h && (i.s = h, i.h = S(Math.atan2(a, r) * 180 / Math.PI)), i;
}
function kr(e) {
  let t = e.h !== void 0 ? e.h : 0, r = e.s !== void 0 ? e.s : 0, a = e.l !== void 0 ? e.l : 0;
  const i = {
    mode: "oklab",
    l: Se(a)
  };
  if (e.alpha !== void 0 && (i.alpha = e.alpha), !r || a === 1)
    return i.a = i.b = 0, i;
  let n = Math.cos(t / 180 * Math.PI), o = Math.sin(t / 180 * Math.PI), [l, s, h] = ca(i.l, n, o), u, d, v, m;
  r < 0.8 ? (u = 1.25 * r, d = 0, v = 0.8 * l, m = 1 - v / s) : (u = 5 * (r - 0.8), d = s, v = 0.2 * s * s * 1.25 * 1.25 / l, m = 1 - v / (h - s));
  let b = d + u * v / (1 - m * u);
  return i.a = b * n, i.b = b * o, i;
}
var nn = {
  ...Vr,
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
    rgb: (e) => wr(De(e))
  },
  toMode: {
    oklab: kr,
    rgb: (e) => Fe(kr(e))
  }
};
function Pr(e) {
  let t = e.l !== void 0 ? e.l : 0, r = e.a !== void 0 ? e.a : 0, a = e.b !== void 0 ? e.b : 0, i = Math.sqrt(r * r + a * a), n = i ? r / i : 1, o = i ? a / i : 1, [l, s] = Yt(n, o), h = 0.5, u = 1 - h / l, d = s / (i + t * s), v = d * t, m = d * i, b = Se(v), y = m * b / v, M = be({
    l: b,
    a: n * y,
    b: o * y
  }), w = Math.cbrt(1 / Math.max(M.r, M.g, M.b, 0));
  t = t / w, i = i / w * Tt(t) / t, t = Tt(t);
  const x = {
    mode: "okhsv",
    s: i ? (h + s) * m / (s * h + s * u * m) : 0,
    v: t ? t / v : 0
  };
  return x.s && (x.h = S(Math.atan2(a, r) * 180 / Math.PI)), e.alpha !== void 0 && (x.alpha = e.alpha), x;
}
function _r(e) {
  const t = { mode: "oklab" };
  e.alpha !== void 0 && (t.alpha = e.alpha);
  const r = e.h !== void 0 ? e.h : 0, a = e.s !== void 0 ? e.s : 0, i = e.v !== void 0 ? e.v : 0, n = Math.cos(r / 180 * Math.PI), o = Math.sin(r / 180 * Math.PI), [l, s] = Yt(n, o), h = 0.5, u = 1 - h / l, d = 1 - a * h / (h + s - s * u * a), v = a * s * h / (h + s - s * u * a), m = Se(d), b = v * m / d, y = be({
    l: m,
    a: n * b,
    b: o * b
  }), M = Math.cbrt(1 / Math.max(y.r, y.g, y.b, 0)), w = Se(i * d), x = v * w / d;
  return t.l = w * M, t.a = x * n * M, t.b = x * o * M, t;
}
var on = {
  ...Kr,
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
    oklab: Pr,
    rgb: (e) => Pr(De(e))
  },
  toMode: {
    oklab: _r,
    rgb: (e) => Fe(_r(e))
  }
};
function ln(e, t) {
  if (!t || t[0] !== "oklab") return;
  const r = { mode: "oklab" }, [, a, i, n, o] = t;
  if (!(a.type === c.Hue || i.type === c.Hue || n.type === c.Hue))
    return a.type !== c.None && (r.l = Math.min(Math.max(0, a.type === c.Number ? a.value : a.value / 100), 1)), i.type !== c.None && (r.a = i.type === c.Number ? i.value : i.value * 0.4 / 100), n.type !== c.None && (r.b = n.type === c.Number ? n.value : n.value * 0.4 / 100), o.type !== c.None && (r.alpha = Math.min(1, Math.max(0, o.type === c.Number ? o.value : o.value / 100))), r;
}
var sn = {
  ...Ft,
  mode: "oklab",
  toMode: {
    lrgb: be,
    rgb: Fe
  },
  fromMode: {
    lrgb: sa,
    rgb: De
  },
  ranges: {
    l: [0, 1],
    a: [-0.4, 0.4],
    b: [-0.4, 0.4]
  },
  parse: [ln],
  serialize: (e) => `oklab(${e.l !== void 0 ? e.l : "none"} ${e.a !== void 0 ? e.a : "none"} ${e.b !== void 0 ? e.b : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`
};
function cn(e, t) {
  if (!t || t[0] !== "oklch") return;
  const r = { mode: "oklch" }, [, a, i, n, o] = t;
  if (a.type !== c.None) {
    if (a.type === c.Hue) return;
    r.l = Math.min(Math.max(0, a.type === c.Number ? a.value : a.value / 100), 1);
  }
  if (i.type !== c.None && (r.c = Math.max(0, i.type === c.Number ? i.value : i.value * 0.4 / 100)), n.type !== c.None) {
    if (n.type === c.Percentage) return;
    r.h = n.value;
  }
  return o.type !== c.None && (r.alpha = Math.min(1, Math.max(0, o.type === c.Number ? o.value : o.value / 100))), r;
}
var hn = {
  ...jt,
  mode: "oklch",
  toMode: {
    oklab: (e) => F(e, "oklab"),
    rgb: (e) => Fe(F(e, "oklab"))
  },
  fromMode: {
    rgb: (e) => D(De(e), "oklch"),
    oklab: (e) => D(e, "oklch")
  },
  parse: [cn],
  serialize: (e) => `oklch(${e.l !== void 0 ? e.l : "none"} ${e.c !== void 0 ? e.c : "none"} ${e.h !== void 0 ? e.h : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  ranges: {
    l: [0, 1],
    c: [0, 0.4],
    h: [0, 360]
  }
}, zr = (e) => {
  let { r: t, g: r, b: a, alpha: i } = ne(e), n = {
    mode: "xyz65",
    x: 0.486570948648216 * t + 0.265667693169093 * r + 0.1982172852343625 * a,
    y: 0.2289745640697487 * t + 0.6917385218365062 * r + 0.079286914093745 * a,
    z: 0 * t + 0.0451133818589026 * r + 1.043944368900976 * a
  };
  return i !== void 0 && (n.alpha = i), n;
}, Sr = ({ x: e, y: t, z: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = oe({
    r: e * 2.4934969119414263 - t * 0.9313836179191242 - 0.402710784450717 * r,
    g: e * -0.8294889695615749 + t * 1.7626640603183465 + 0.0236246858419436 * r,
    b: e * 0.0358458302437845 - t * 0.0761723892680418 + 0.9568845240076871 * r
  }, "p3");
  return a !== void 0 && (i.alpha = a), i;
}, dn = {
  ...ie,
  mode: "p3",
  parse: ["display-p3"],
  serialize: "display-p3",
  fromMode: {
    rgb: (e) => Sr(K(e)),
    xyz65: Sr
  },
  toMode: {
    rgb: (e) => G(zr(e)),
    xyz65: zr
  }
}, ut = (e) => {
  let t = Math.abs(e);
  return t >= 1 / 512 ? Math.sign(e) * Math.pow(t, 1 / 1.8) : 16 * e;
}, $r = ({ x: e, y: t, z: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = {
    mode: "prophoto",
    r: ut(e * 1.3457868816471585 - t * 0.2555720873797946 - 0.0511018649755453 * r),
    g: ut(e * -0.5446307051249019 + t * 1.5082477428451466 + 0.0205274474364214 * r),
    b: ut(e * 0 + t * 0 + 1.2119675456389452 * r)
  };
  return a !== void 0 && (i.alpha = a), i;
}, vt = (e = 0) => {
  let t = Math.abs(e);
  return t >= 0.03125 ? Math.sign(e) * Math.pow(t, 1.8) : e / 16;
}, Tr = (e) => {
  let t = vt(e.r), r = vt(e.g), a = vt(e.b), i = {
    mode: "xyz50",
    x: 0.7977666449006423 * t + 0.1351812974005331 * r + 0.0313477341283922 * a,
    y: 0.2880748288194013 * t + 0.7118352342418731 * r + 899369387256e-16 * a,
    z: 0 * t + 0 * r + 0.8251046025104602 * a
  };
  return e.alpha !== void 0 && (i.alpha = e.alpha), i;
}, fn = {
  ...ie,
  mode: "prophoto",
  parse: ["prophoto-rgb"],
  serialize: "prophoto-rgb",
  fromMode: {
    xyz50: $r,
    rgb: (e) => $r(me(e))
  },
  toMode: {
    xyz50: Tr,
    rgb: (e) => pe(Tr(e))
  }
}, un = 1.09929682680944, vn = 0.018053968510807, pt = (e) => {
  const t = Math.abs(e);
  return t > vn ? (Math.sign(e) || 1) * (un * Math.pow(t, 0.45) - 0.09929682680944008) : 4.5 * e;
}, Ar = ({ x: e, y: t, z: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = {
    mode: "rec2020",
    r: pt(e * 1.7166511879712683 - t * 0.3556707837763925 - 0.2533662813736599 * r),
    g: pt(e * -0.6666843518324893 + t * 1.6164812366349395 + 0.0157685458139111 * r),
    b: pt(e * 0.0176398574453108 - t * 0.0427706132578085 + 0.9421031212354739 * r)
  };
  return a !== void 0 && (i.alpha = a), i;
}, Cr = 1.09929682680944, pn = 0.018053968510807, mt = (e = 0) => {
  let t = Math.abs(e);
  return t < pn * 4.5 ? e / 4.5 : (Math.sign(e) || 1) * Math.pow((t + Cr - 1) / Cr, 1 / 0.45);
}, Er = (e) => {
  let t = mt(e.r), r = mt(e.g), a = mt(e.b), i = {
    mode: "xyz65",
    x: 0.6369580483012911 * t + 0.1446169035862083 * r + 0.1688809751641721 * a,
    y: 0.262700212011267 * t + 0.6779980715188708 * r + 0.059301716469862 * a,
    z: 0 * t + 0.0280726930490874 * r + 1.0609850577107909 * a
  };
  return e.alpha !== void 0 && (i.alpha = e.alpha), i;
}, mn = {
  ...ie,
  mode: "rec2020",
  fromMode: {
    xyz65: Ar,
    rgb: (e) => Ar(K(e))
  },
  toMode: {
    xyz65: Er,
    rgb: (e) => G(Er(e))
  },
  parse: ["rec2020"],
  serialize: "rec2020"
}, J = 0.0037930732552754493, ha = Math.cbrt(J), bt = (e) => Math.cbrt(e) - ha, bn = (e) => {
  const { r: t, g: r, b: a, alpha: i } = ne(e), n = bt(0.3 * t + 0.622 * r + 0.078 * a + J), o = bt(0.23 * t + 0.692 * r + 0.078 * a + J), l = bt(0.2434226892454782 * t + 0.2047674442449682 * r + 0.5518098665095535 * a + J), s = {
    mode: "xyb",
    x: (n - o) / 2,
    y: (n + o) / 2,
    b: l - (n + o) / 2
  };
  return i !== void 0 && (s.alpha = i), s;
}, gt = (e) => Math.pow(e + ha, 3), gn = ({ x: e, y: t, b: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  const i = gt(e + t) - J, n = gt(t - e) - J, o = gt(r + t) - J, l = oe({
    r: 11.031566904639861 * i - 9.866943908131562 * n - 0.16462299650829934 * o,
    g: -3.2541473810744237 * i + 4.418770377582723 * n - 0.16462299650829934 * o,
    b: -3.6588512867136815 * i + 2.7129230459360922 * n + 1.9459282407775895 * o
  });
  return a !== void 0 && (l.alpha = a), l;
}, yn = {
  mode: "xyb",
  channels: [
    "x",
    "y",
    "b",
    "alpha"
  ],
  parse: ["--xyb"],
  serialize: "--xyb",
  toMode: { rgb: gn },
  fromMode: { rgb: bn },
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
}, Mn = {
  mode: "xyz50",
  parse: ["xyz-d50"],
  serialize: "xyz-d50",
  toMode: {
    rgb: pe,
    lab: Dt
  },
  fromMode: {
    rgb: me,
    lab: Bt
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
}, xn = (e) => {
  let { x: t, y: r, z: a, alpha: i } = e;
  t === void 0 && (t = 0), r === void 0 && (r = 0), a === void 0 && (a = 0);
  let n = {
    mode: "xyz50",
    x: 1.0479298208405488 * t + 0.0229467933410191 * r - 0.0501922295431356 * a,
    y: 0.0296278156881593 * t + 0.990434484573249 * r - 0.0170738250293851 * a,
    z: -0.0092430581525912 * t + 0.0150551448965779 * r + 0.7518742899580008 * a
  };
  return i !== void 0 && (n.alpha = i), n;
}, wn = (e) => {
  let { x: t, y: r, z: a, alpha: i } = e;
  t === void 0 && (t = 0), r === void 0 && (r = 0), a === void 0 && (a = 0);
  let n = {
    mode: "xyz65",
    x: 0.9554734527042182 * t - 0.0230985368742614 * r + 0.0632593086610217 * a,
    y: -0.0283697069632081 * t + 1.0099954580058226 * r + 0.021041398966943 * a,
    z: 0.0123140016883199 * t - 0.0205076964334779 * r + 1.3303659366080753 * a
  };
  return i !== void 0 && (n.alpha = i), n;
}, kn = {
  mode: "xyz65",
  toMode: {
    rgb: G,
    xyz50: xn
  },
  fromMode: {
    rgb: K,
    xyz50: wn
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
}, Pn = ({ r: e, g: t, b: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  const i = {
    mode: "yiq",
    y: 0.29889531 * e + 0.58662247 * t + 0.11448223 * r,
    i: 0.59597799 * e - 0.2741761 * t - 0.32180189 * r,
    q: 0.21147017 * e - 0.52261711 * t + 0.31114694 * r
  };
  return a !== void 0 && (i.alpha = a), i;
}, _n = ({ y: e, i: t, q: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  const i = {
    mode: "rgb",
    r: e + 0.95608445 * t + 0.6208885 * r,
    g: e - 0.27137664 * t - 0.6486059 * r,
    b: e - 1.10561724 * t + 1.70250126 * r
  };
  return a !== void 0 && (i.alpha = a), i;
}, zn = {
  mode: "yiq",
  toMode: { rgb: _n },
  fromMode: { rgb: Pn },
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
}, Sn = (e, t) => Math.round(e * (t = Math.pow(10, t))) / t, $n = (e = 4) => (t) => typeof t == "number" ? Sn(t, e) : t, No = $n(2), Tn = (e) => Math.max(0, Math.min(1, e || 0)), yt = (e) => Math.round(Tn(e) * 255), An = Ot("rgb"), Wo = Ot("hsl"), Cn = (e) => {
  if (e === void 0) return;
  let t = yt(e.r), r = yt(e.g), a = yt(e.b);
  return "#" + (1 << 24 | t << 16 | r << 8 | a).toString(16).slice(1);
}, Vt = (e) => Cn(An(e)), Ro = g(di), Ho = g(gi), Oo = g(yi), qo = g(Mi), Bo = g(ki), Do = g(Vr), Fo = g(Kr), jo = g(Ii), Xo = g(Li), Yo = g(Hi), Vo = g(Oi), Zo = g(Ft), Jo = g(Bi), Ko = g(jt), Go = g(Fi), Uo = g(Qi), Qo = g(en), el = g(tn), tl = g(nn), rl = g(on), al = g(sn), $e = g(hn), il = g(dn), nl = g(fn), ol = g(mn), ll = g(ie), sl = g(yn), cl = g(Mn), hl = g(kn), dl = g(zn), da = (e, t = "l") => e.sort((r, a) => Math.sign($e({
  mode: "rgb",
  r: r[0],
  g: r[1],
  b: r[2]
})?.[t] - $e({
  mode: "rgb",
  r: a[0],
  g: a[1],
  b: a[2]
})?.[t]) || 0), Zt = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1], e[2] - t[2]), En = (e, t) => {
  let r = Array.from({ length: t.length }, () => ({
    points: [],
    mean: null
  }));
  return e.forEach((a) => {
    let i = 1e4, n = 0;
    t.forEach((o, l) => {
      const s = Zt(a, o);
      (typeof i > "u" || i > s) && (i = s, n = l);
    }), r[n].points.push(a);
  }), r;
}, In = (e) => e?.length > 0 ? e.reduce((t, r) => [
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
], Ln = (e, t) => {
  let r = da(Nn(e, t));
  const a = 10;
  for (let i = 0; i < a; i++) {
    const n = En(e, r).map((o) => o.points.length > 0 ? In(o.points) : null);
    if (n.every((o, l) => o && Zt(o, r[l]) < 1e-3)) break;
    r = n;
  }
  return r;
}, Nn = (e, t) => {
  const r = [e[Math.floor(Math.random() * e.length)]];
  for (; r.length < t; ) {
    const a = e.map((s) => Math.min(...r.map((h) => Zt(s, h)))), i = a.reduce((s, h) => s + h, 0), n = a.map((s) => s / i);
    let o = 0;
    const l = Math.random();
    for (let s = 0; s < n.length; s++)
      if (o += n[s], l < o) {
        r.push(e[s]);
        break;
      }
  }
  return r;
}, Wn = 16, Mt = 0.125, Rn = async (e) => {
  const t = e instanceof Blob || e instanceof File ? e : await fetch(e)?.then?.((a) => a?.blob?.()), r = await createImageBitmap(t);
  try {
    const a = Math.max(1, Math.round(r.width * Mt)), i = Math.max(1, Math.round(r.height * Mt)), n = (typeof OffscreenCanvas == "function" ? new OffscreenCanvas(a, i) : Object.assign(document.createElement("canvas"), {
      width: a,
      height: i
    })).getContext("2d");
    n && (n.filter = `blur(${Math.max(1, Math.round(Wn * Mt))}px)`, n.drawImage(r, 0, 0, a, i));
    const o = n?.getImageData?.(0, 0, a, i, {
      storageFormat: "float32",
      pixelFormat: "rgba-float32",
      colorSpace: "srgb"
    })?.data;
    if (!o) return [];
    const l = a * i || 0, s = 1 / 255, h = [];
    for (let u = 0; u < l; u++) {
      const d = u * 4;
      h.push(o instanceof Float32Array || o instanceof Float16Array ? [
        o?.[d + 0] || 0,
        o?.[d + 1] || 0,
        o?.[d + 2] || 0
      ] : [
        (o?.[d + 0] || 0) * s,
        (o?.[d + 1] || 0) * s,
        (o?.[d + 2] || 0) * s
      ]);
    }
    return h;
  } finally {
    r.close?.();
  }
}, Hn = async (e) => {
  const t = await Rn(e);
  return da(Ln(t, 4), "h");
}, On = "rs-wallpaper-theme", qn = "rs-wallpaper-primary", Bn = "rs-wallpaper-theme-src", Jt = On, Dn = qn, Ir = Bn, Kt = 0.52, Fn = 0.025, de = {
  underlying: "#16161a",
  contrast: "#f7f7f8"
}, I = null, jn = 0.03, Xn = [
  ["--color-primary", "primary"],
  ["--color-secondary", "secondary"],
  ["--color-tertiary", "tertiary"],
  ["--base-color", "primary"],
  ["--wf-md-primary", "primary"],
  ["--wf-md-seed", "primary"],
  ["--primary", "primary"],
  ["--secondary", "secondary"],
  ["--tertiary", "tertiary"]
], Yn = "body, html, .wf-demo-root, ui-window, .view-explorer, [data-view='explorer'], .view-viewer, [data-view='viewer'], .view-settings, [data-view='settings'], .cw-network-view, .cw-network-view-host", fa = () => {
  if (typeof document > "u") return [];
  const e = /* @__PURE__ */ new Set();
  return document.querySelectorAll(Yn).forEach((t) => e.add(t)), [...e];
}, Vn = (e, t, r) => Math.min(r, Math.max(t, e)), Lr = (e, t, r, a) => Vt({
  mode: "oklch",
  l: e,
  c: t,
  h: r
}) || a, Zn = (e) => {
  const [t, r, a] = e;
  if (![
    t,
    r,
    a
  ].every((o) => Number.isFinite(o))) return null;
  const i = Vt({
    mode: "rgb",
    r: t,
    g: r,
    b: a
  });
  if (!i) return null;
  const n = $e({
    mode: "rgb",
    r: t,
    g: r,
    b: a
  });
  return {
    rgb: e,
    hex: i,
    l: n?.l ?? 0.5,
    c: n?.c ?? 0,
    h: n?.h ?? 0
  };
}, Jn = (e) => $e(e)?.l ?? 0.4, Kn = (e) => e ? {
  shadow: "rgb(0 0 0 / 0.88)",
  glow: "rgb(0 0 0 / 0.45)"
} : {
  shadow: "rgb(255 255 255 / 0.72)",
  glow: "rgb(255 255 255 / 0.35)"
}, Gt = (e) => Number.isFinite(e) && e >= jn && e <= 1, Gn = (e, t) => {
  if (!e.length && t == null) return { ...de };
  const r = e.map((u) => u.l).sort((u, d) => u - d), a = e.length ? e.reduce((u, d) => u + d.l, 0) / e.length : t, i = r.length ? r[Math.floor(r.length / 2)] : a, n = Vn(t != null && Gt(t) ? t : Math.max(a, i), 0.08, 0.94), o = e.length ? [...e].sort((u, d) => u.c - d.c || Math.abs(u.l - n) - Math.abs(d.l - n))[0] : null, l = o ? Math.min(Fn, Math.max(0, o.c * 0.2)) : 0, s = o?.h || 0, h = n < Kt;
  return {
    underlying: Lr(n, l, s, h ? de.underlying : "#e8e6e2"),
    contrast: Lr(h ? 0.93 : 0.16, 8e-3, s, h ? de.contrast : "#141416")
  };
}, Un = async (e) => {
  try {
    const t = e instanceof Blob ? e : await (await fetch(e)).blob();
    if (!t || t.size <= 0) return null;
    const r = await createImageBitmap(t), a = 48, i = Math.max(1, Math.round(r.height / Math.max(1, r.width) * a)), n = typeof OffscreenCanvas < "u" ? new OffscreenCanvas(a, i) : Object.assign(document.createElement("canvas"), {
      width: a,
      height: i
    });
    n instanceof OffscreenCanvas || (n.width = a, n.height = i);
    const o = n.getContext("2d");
    if (!o)
      return r.close?.(), null;
    o.drawImage(r, 0, 0, a, i), r.close?.();
    const l = o.getImageData(0, 0, a, i).data;
    let s = 0, h = 0;
    for (let d = 0; d < l.length; d += 16) {
      if ((l[d + 3] ?? 255) < 16) continue;
      const v = l[d] / 255, m = l[d + 1] / 255, b = l[d + 2] / 255;
      s += 0.2126 * v + 0.7152 * m + 0.0722 * b, h++;
    }
    if (h < 8) return null;
    const u = s / h;
    return Gt(u) ? u : null;
  } catch {
    return null;
  }
}, Qn = (e) => e <= Kt ? { ...de } : {
  underlying: "#e8e6e2",
  contrast: "#141416"
}, eo = (e) => !!(e.underlying && e.contrast), to = (e, t) => {
  const r = e.map(Zn).filter(Boolean);
  if (!r.length) return null;
  const a = r.filter((d) => d.l >= 0.18 && d.l <= 0.88 && d.c >= 0.02).sort((d, v) => v.c - d.c || Math.abs(v.l - 0.55) - Math.abs(d.l - 0.55)), i = a.length ? a : [...r].sort((d, v) => v.c - d.c), n = i[0];
  if (!n) return null;
  const o = (d, v) => {
    const m = Math.abs(d - v) % 360;
    return m > 180 ? 360 - m : m;
  }, l = (d) => {
    const v = i.filter((m) => !d.includes(m));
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
    return [...v].sort((m, b) => Math.min(...d.map((y) => o(b.h, y.h))) - Math.min(...d.map((y) => o(m.h, y.h))) || b.c - m.c)[0] ?? v[0];
  }, s = l([n]), h = l([n, s]), u = Gn(r, t);
  return {
    primary: n.hex,
    secondary: s.hex,
    tertiary: h.hex,
    ...u
  };
}, ua = () => {
  const e = /* @__PURE__ */ new Set();
  return e.add(document.documentElement), document.querySelectorAll(".env-shell-root, .wf-demo-root, ui-window").forEach((t) => e.add(t)), [...e];
}, ro = () => {
  if (typeof document > "u") return !0;
  const e = String(document.documentElement.dataset.colorSource || "");
  return e ? e === "wallpaper" || e === "speed-dial" || e === "system-wallpaper" : !0;
}, V = (e) => !!Br(e), At = (e, t = []) => {
  if (typeof document > "u") return;
  const r = Jn(e.underlying) < Kt, { shadow: a, glow: i } = Kn(r), n = new Set(ua());
  for (const o of t) n.add(o);
  if (V(e.underlying) && V(e.contrast) && V(a) && V(i)) {
    ce("--wallpaper-underlying-color", e.underlying), ce("--wallpaper-contrast-color", e.contrast), ce("--env-launcher-fg", e.contrast), ce("--env-launcher-fg-shadow", a), ce("--env-launcher-fg-glow", i);
    for (const o of n)
      C(o, "--wallpaper-underlying-color", e.underlying), C(o, "--wallpaper-contrast-color", e.contrast), C(o, "--env-launcher-fg", e.contrast), C(o, "--env-launcher-fg-shadow", a), C(o, "--env-launcher-fg-glow", i);
    for (const o of fa())
      o.style.setProperty("--wallpaper-underlying-color", e.underlying), o.style.setProperty("--wallpaper-contrast-color", e.contrast), o.style.setProperty("--env-launcher-fg", e.contrast), o.style.setProperty("--env-launcher-fg-shadow", a), o.style.setProperty("--env-launcher-fg-glow", i);
  }
}, ce = (e, t = "#5a9ec8") => {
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
}, ao = (e) => {
  try {
    const t = Te();
    if (!t) return;
    localStorage.setItem(Jt, JSON.stringify({
      ...t,
      underlying: e.underlying,
      contrast: e.contrast
    }));
  } catch {
  }
}, io = (e, t = []) => {
  if (!Gt(e))
    return I ? (At(I, t), I) : { ...de };
  const r = Qn(e);
  return I = r, At(r, t), ao(r), r;
}, we = (e) => {
  const t = I ? {
    ...e,
    ...I
  } : e;
  try {
    localStorage.setItem(Jt, JSON.stringify(t)), localStorage.setItem(Dn, t.primary);
  } catch {
  }
  if (eo(t) && At(t), !!ro()) {
    for (const r of ua()) for (const [a, i] of Xn) C(r, a, t[i]);
    if (V(t.primary) && V(t.secondary) && V(t.tertiary)) {
      for (const r of fa())
        C(r, "--color-primary", t.primary), C(r, "--base-color", t.primary), C(r, "--color-secondary", t.secondary), C(r, "--color-tertiary", t.tertiary);
      document.dispatchEvent(new CustomEvent("u2-theme-change", { detail: {
        source: "wallpaper",
        seeds: t
      } }));
    }
  }
}, Te = () => {
  try {
    const e = localStorage.getItem(Jt);
    if (!e) return null;
    const t = JSON.parse(e);
    return !t?.primary || !t?.secondary || !t?.tertiary ? null : t;
  } catch {
    return null;
  }
}, va = async (e, t) => {
  const r = typeof e == "string" ? e.slice(0, 2048) : `blob:${e.name || "wallpaper"}:${e.size}`;
  if (typeof e == "string") {
    if (!e || globalThis[/* @__PURE__ */ Symbol.for("image.canvas.failedWallpaperSrc")]?.has(e) || e.startsWith("data:") && !/^data:image\//i.test(e) || /video\/mp2t/i.test(e)) return null;
    if (/\/assets\/wallpaper\.jpg(?:$|[?#])/i.test(e)) try {
      const i = String(document.documentElement?.dataset?.cwspSku || "").toLowerCase(), n = String(globalThis.location?.hostname || "").toLowerCase();
      if (i === "process" || n === "process.u2re.space" || n === "workcenter.u2re.space" || n === "ai.u2re.space") return null;
    } catch {
      return null;
    }
  } else if (e instanceof Blob && e.type && !e.type.startsWith("image/") && e.type !== "application/octet-stream") return null;
  const a = await Un(e);
  if (a != null && io(a), !t?.force) try {
    if (localStorage.getItem(Ir) === r) {
      const i = Te();
      if (i)
        return we(i), I ? {
          ...i,
          ...I
        } : i;
    }
  } catch {
  }
  try {
    const i = await Hn(e), n = to(i, a ?? void 0);
    if (!n) return null;
    we(n);
    try {
      localStorage.setItem(Ir, r);
    } catch {
    }
    return I ? {
      ...n,
      ...I
    } : n;
  } catch (i) {
    console.warn("[fest/image] applyThemeFromWallpaper failed", i);
    const n = Te();
    return n ? (we(n), n) : null;
  }
}, no = () => {
  const e = Te();
  return e && we(e), e;
}, pa = "rs-wallpaper-image", A = "/assets/wallpaper.jpg", Ut = "/assets/user-wallpaper", ma = "cwsp-user-wallpaper", ba = "idb:rs-wallpaper", oo = "cwsp-wallpaper-v1", ae = "blobs", Ct = "current", ga = 512e3, Qt = '[data-app-layer="canvas"] canvas[is="ui-canvas"], [data-app-layer="canvas"] canvas.ui-canvas', B = null, z = 0, Z = () => Ha?.[Wa()] ?? 0, Ae = (e) => e.startsWith("idb:"), er = (e) => /^blob:/i.test(e) || /^data:/i.test(e) && (!/^data:image\//i.test(e) || e.length > ga), ya = (e) => /^(data|blob):/i.test(e), Ma = () => {
  if (z += 1, B) try {
    URL.revokeObjectURL(B);
  } catch {
  }
  B = null, q = null;
}, xa = (e, t) => t !== z ? null : B ??= URL.createObjectURL(e), wa = () => new Promise((e, t) => {
  if (typeof indexedDB > "u") {
    t(/* @__PURE__ */ new Error("indexedDB unavailable"));
    return;
  }
  const r = indexedDB.open(oo, 1);
  r.onupgradeneeded = () => {
    const a = r.result;
    a.objectStoreNames.contains(ae) || a.createObjectStore(ae);
  }, r.onsuccess = () => e(r.result), r.onerror = () => t(r.error || /* @__PURE__ */ new Error("IDB open failed"));
}), ka = async (e) => {
  const t = await wa();
  try {
    await new Promise((r, a) => {
      const i = t.transaction(ae, "readwrite"), n = i.objectStore(ae);
      i.oncomplete = () => r(), i.onerror = i.onabort = () => a(i.error || /* @__PURE__ */ new Error("IDB write failed")), e ? n.put(e, Ct) : n.delete(Ct);
    });
  } finally {
    t.close();
  }
}, tr = async () => {
  const e = await wa();
  try {
    return await new Promise((t, r) => {
      const a = e.transaction(ae, "readonly"), i = a.objectStore(ae).get(Ct);
      i.onsuccess = () => t(i.result instanceof Blob ? i.result : null), i.onerror = a.onabort = () => r(i.error || a.error || /* @__PURE__ */ new Error("IDB get failed"));
    });
  } finally {
    e.close();
  }
}, Pa = async (e) => {
  if (typeof caches > "u" || e.size <= 0) return;
  const t = await caches.open(ma), r = e.type.startsWith("image/") ? e.type : "image/jpeg";
  await t.put(new Request(Ut), new Response(e, { headers: { "Content-Type": r } }));
}, lo = async () => {
  typeof caches > "u" || await (await caches.open(ma)).delete(new Request(Ut));
}, ge = () => {
  try {
    return localStorage.getItem(pa)?.trim() || A;
  } catch {
    return A;
  }
}, Ce = (e) => {
  if (/^blob:/i.test(e)) return !1;
  try {
    return localStorage.setItem(pa, e), !0;
  } catch {
    return !1;
  }
}, ue = () => {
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
}, ve = async () => {
  if (B) return B;
  const e = ge();
  if (Ae(e) || er(e)) {
    const t = z;
    try {
      const r = await tr();
      if (t !== z) return ve();
      const a = r ? xa(r, t) : null;
      if (a)
        return Ae(e) || Ce(ba), a;
    } catch (r) {
      if (t !== z) return ve();
      console.warn("[fest/image] wallpaper IDB restore failed", r);
    }
    return ue() ? "" : A;
  }
  return e === A && ue() ? "" : e;
}, fl = () => ge(), q = null, so = () => {
  if (q) return q;
  const e = z;
  return q = (async () => {
    const t = ge();
    if (Ae(t) || er(t)) {
      const i = await tr();
      if (!i || e !== z) return null;
      Pa(i).catch(() => {
      });
      const n = xa(i, e);
      return n ? {
        url: n,
        blob: i
      } : null;
    }
    if (t === A && ue()) return null;
    const r = await fetch(t, {
      cache: "force-cache",
      priority: "high"
    });
    if (!r.ok) return null;
    const a = await r.blob();
    return e !== z || !a.size || a.type && !a.type.startsWith("image/") ? null : {
      url: t,
      blob: a
    };
  })().catch(() => null), q;
}, co = async (e) => {
  if (!q || !e) return null;
  const t = await q;
  return t && (t.url === e || t.url === e.split("#")[0]) ? t.blob : null;
}, ee = (e, t) => {
  const r = String(t);
  e.getAttribute("data-orient") !== r && e.setAttribute("data-orient", r), e.getAttribute("orient") !== r && e.setAttribute("orient", r), e.style.setProperty("--orient", r);
}, ho = (e) => {
  const t = () => {
    const r = Z();
    ee(e, r), e.orient = r;
  };
  return t(), Oa(t);
}, ul = () => {
  const e = Z();
  document.querySelectorAll(Qt).forEach((t) => ee(t, e));
}, Ee = (e) => {
  const t = Z();
  document.querySelectorAll(Qt).forEach((r) => {
    ee(r, t), r.setAttribute("data-src", e);
  });
}, vl = () => {
  const e = z;
  ve().then((t) => {
    e === z && Ee(t);
  });
}, Et = (e) => {
  e.style.background = "none", e.style.backgroundColor = "transparent";
}, It = (e) => {
  va(e, { force: !0 }).then(() => {
    document.querySelectorAll(".app-canvas__glow").forEach(Et);
  }).catch((t) => console.warn("[fest/image] wallpaper theme failed", t));
}, _a = (e, t) => {
  try {
    globalThis.dispatchEvent?.(new CustomEvent("cwsp-wallpaper-change", { detail: {
      pointer: e,
      url: t
    } }));
  } catch {
  }
}, fo = async (e) => {
  if (!(e instanceof Blob) || e.size <= 0)
    return uo(A), A;
  Ma();
  const t = z, r = B = URL.createObjectURL(e);
  q = Promise.resolve({
    url: r,
    blob: e
  }), Ee(r), It(e);
  let a = ge();
  try {
    await ka(e), t === z && (Ce("idb:rs-wallpaper") && (a = ba), Pa(e).catch(() => {
    }));
  } catch (i) {
    console.warn("[fest/image] wallpaper IDB persist failed", i);
    try {
      const n = new FileReader(), o = await new Promise((l, s) => {
        n.onload = () => l(String(n.result || "")), n.onerror = () => s(n.error || /* @__PURE__ */ new Error("read failed")), n.readAsDataURL(e);
      });
      t === z && o && !er(o) && (Ce(o) ? a = o : console.warn("[fest/image] wallpaper localStorage persist failed"));
    } catch {
    }
  }
  return t === z && _a(a, r), B ?? ve();
}, uo = (e) => {
  const t = String(e || "").trim() || A;
  if (ya(t) || t.length > ga) {
    (async () => {
      try {
        const a = await fetch(t);
        if (!a.ok) throw new Error(`Wallpaper HTTP ${a.status}`);
        await fo(await a.blob());
      } catch (a) {
        console.warn("[fest/image] setAppWallpaper inline persist failed", a);
        const i = /^blob:/i.test(t) ? A : t;
        Ee(i), It(i);
      }
    })();
    return;
  }
  Ma(), ka().catch(() => {
  }), lo().catch(() => {
  }), Ce(t) || console.warn("[fest/image] wallpaper pointer write failed");
  const r = t === A && ue() ? "" : t;
  Ee(r), r && It(r), _a(t, r);
}, za = "rs-wallpaper-layout", Sa = (e) => {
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
}, Nr = (e) => {
  const t = Lt(e);
  return t === "start" ? 0 : t === "center" ? 0.5 : t === "end" ? 1 : Number(t.slice(0, -1)) / 100;
}, Nt = (e) => ({
  scale: Sa(e?.scale),
  positionX: Lt(e?.positionX),
  positionY: Lt(e?.positionY)
}), Wt, je = () => {
  if (Wt) return { ...Wt };
  try {
    return Nt(JSON.parse(localStorage.getItem(za) ?? "null"));
  } catch {
    return Nt();
  }
}, rr = (e) => ({
  scale: String(e.scale),
  "position-x": e.positionX,
  "position-y": e.positionY
}), $a = rr(je()), Ta = (e, t) => {
  for (const [r, a] of Object.entries(rr(t))) e.getAttribute(r) !== a && e.setAttribute(r, a);
}, vo = () => {
  const e = je();
  $a = rr(e), !(typeof document > "u") && document.querySelectorAll(Qt).forEach((t) => Ta(t, e));
}, pl = (e) => {
  const t = Nt({
    ...je(),
    ...e
  });
  Wt = t;
  try {
    localStorage.setItem(za, JSON.stringify(t));
  } catch {
  }
  vo();
}, po = /* @__PURE__ */ Symbol.for("image.canvas.blob"), mo = /* @__PURE__ */ Symbol.for("image.canvas.delayed"), bo = /* @__PURE__ */ Symbol.for("image.canvas.scheduler"), go = /* @__PURE__ */ Symbol.for("image.canvas.failedWallpaperSrc"), yo = /* @__PURE__ */ Symbol.for("image.canvas.bindCache"), ye = globalThis, xt = ye[po] ??= /* @__PURE__ */ new WeakMap(), Mo = ye[mo] ??= /* @__PURE__ */ new Map(), ml = ye[bo] ??= Ra(), te = ye[go] ??= /* @__PURE__ */ new Set(), Wr = ye[yo] ??= /* @__PURE__ */ new WeakMap(), bl = (e, { visualViewport: t = !0 } = {}) => {
  const r = e, a = r.ownerDocument;
  r.replaceChildren(), r.dataset.appLayer = "canvas", Object.assign(r.style, {
    position: "absolute",
    inset: "0",
    overflow: "hidden",
    background: "none",
    backgroundColor: "transparent"
  });
  const i = a.createElement("div");
  i.className = "app-canvas__glow", Object.assign(i.style, {
    position: "absolute",
    inset: "0",
    pointerEvents: "none",
    opacity: "0"
  }), Et(i);
  const n = a.createElement("canvas", { is: "ui-canvas" });
  n.className = "app-canvas__image ui-canvas", t && n.setAttribute("data-visual-viewport", ""), Object.assign(n.style, {
    position: "absolute",
    inset: "0",
    pointerEvents: "none",
    inlineSize: "min(100cqi, 100dvi)",
    blockSize: "min(100cqb, 100dvb)",
    maxInlineSize: "min(100cqi, 100dvi)",
    maxBlockSize: "min(100cqb, 100dvb)",
    opacity: "1",
    mixBlendMode: "normal",
    filter: "none",
    backdropFilter: "none"
  }), n.style.setProperty("dynamic-range-limit", "no-limit"), n.style.setProperty("color-space", ar(a.defaultView)), n.style.setProperty("background-color", "transparent", "important"), n.style.setProperty("opacity", "1", "important"), n.setAttribute("is", "ui-canvas"), ue() && te.add(A);
  const o = ge(), l = Ae(o) ? Ut : ya(o) ? "" : o, s = z, h = so();
  Ta(n, je());
  const u = ho(n);
  return l && !te.has(l) && n.setAttribute("data-src", l), r.append(n), no(), (async () => {
    const d = await ve();
    if (s !== z || !r.contains(n) || !d || te.has(d)) return;
    n.getAttribute("data-src") !== d && n.setAttribute("data-src", d);
    const v = d.startsWith("blob:") ? await h : null, m = d.startsWith("blob:") && (v?.url === d ? v.blob : await tr().catch(() => null)) || d, b = () => {
      s !== z || !n.isConnected || va(m).then(() => Et(i)).catch((M) => console.warn("[fest/image] wallpaper theme restore failed", M));
    }, y = a.defaultView;
    typeof y?.requestIdleCallback == "function" ? y.requestIdleCallback(b, { timeout: 1200 }) : globalThis.setTimeout(b, 320);
  })(), {
    root: r,
    canvas: n,
    glow: i,
    disposeOrient: u
  };
}, Aa = (e) => e.naturalWidth || e.width || 1, Ca = (e) => e.naturalHeight || e.height || 1, Ea = Math.PI / 2, gl = (e, t) => {
  Mo.set(e, t);
}, yl = (e, t, r = 1, a, i = 0) => {
  const { width: n, height: o } = e.canvas;
  e.translate(Math.round(n / 2), Math.round(o / 2)), e.rotate(Math.round((-i || 0) + (1 - a)) * Ea), e.translate(Math.round(-(Aa(t) / 2) * r), Math.round(-(Ca(t) / 2) * r));
};
function ar(e) {
  return e?.matchMedia("(color-gamut: rec2020)").matches ? "rec2020" : e?.matchMedia("(color-gamut: p3)").matches ? "display-p3" : "srgb";
}
var xo = (e) => {
  const t = {
    alpha: !0,
    desynchronized: !0,
    powerPreference: "high-performance",
    preserveDrawingBuffer: !0,
    colorSpace: ar(e.ownerDocument.defaultView),
    colorType: "float16",
    pixelFormat: "rgba-float16"
  };
  try {
    return e.getContext("2d", t) ?? e.getContext("2d");
  } catch {
    return e.getContext("2d");
  }
}, wo = (e) => {
  const t = xt.get(e);
  if (t) return t;
  const r = (async () => {
    if (typeof Blob == "function" && e instanceof Blob && e.size > 18e4) {
      const a = Math.min(globalThis.devicePixelRatio || 1, 2), i = Math.max(globalThis.screen?.width || 0, globalThis.screen?.height || 0, 800);
      try {
        return await createImageBitmap(e, {
          resizeWidth: Math.round(i * a),
          resizeQuality: "high"
        });
      } catch {
      }
    }
    return createImageBitmap(e);
  })().catch((a) => {
    throw xt.delete(e), a;
  });
  return xt.set(e, r), r;
}, wt = /* @__PURE__ */ new WeakMap(), ko = (e) => {
  const t = wt.get(e);
  if (t) return t;
  const r = createImageBitmap(e).catch((a) => {
    throw wt.delete(e), a;
  });
  return wt.set(e, r), r;
}, Po = (e, t) => {
  const r = Wr.get(t);
  if (typeof r == "function") return r;
  const a = e.bind(t);
  return Wr.set(t, a), a;
}, _o = (e) => Promise.race([qa(), new Promise((t) => e.requestAnimationFrame(t))]), Rt = null;
typeof HTMLCanvasElement < "u" ? Rt = class extends HTMLCanvasElement {
  static observedAttributes = [
    "data-src",
    "data-orient",
    "orient",
    "scale",
    "position-x",
    "position-y"
  ];
  ctx = null;
  image = null;
  #o = [1, 1];
  #t = "";
  #l = "";
  #e = 0;
  #r = null;
  #h = !1;
  #s = !1;
  #c = null;
  #a;
  #i;
  #d(t = this.ownerDocument.defaultView) {
    return this.hasAttribute("data-visual-viewport") ? t?.visualViewport ?? null : null;
  }
  get #v() {
    const t = this.getAttribute("data-orient") ?? this.getAttribute("orient"), r = t == null ? NaN : Number.parseInt(t, 10);
    return Number.isFinite(r) ? r : Z();
  }
  #p(t, r) {
    if (this.#a) return;
    const a = this.style, i = [
      "position",
      "inset",
      "left",
      "top",
      "right",
      "bottom",
      "width",
      "height",
      "max-width",
      "max-height",
      "inline-size",
      "block-size",
      "max-inline-size",
      "max-block-size",
      "object-fit"
    ], n = i.map((h) => [
      h,
      a.getPropertyValue(h),
      a.getPropertyPriority(h)
    ]);
    for (const h of i) a.removeProperty(h);
    a.position = "fixed", a.right = a.bottom = "auto", a.maxWidth = a.maxHeight = "none", a.objectFit = "fill";
    let o = null;
    const l = () => {
      if (o = null, !this.isConnected) return;
      const { width: h, height: u, offsetLeft: d, offsetTop: v, scale: m } = r, b = this.ownerDocument.documentElement, y = b.clientWidth || t.innerWidth, M = b.clientHeight || t.innerHeight;
      if (![
        h,
        u,
        y,
        M,
        m
      ].every((x) => Number.isFinite(x) && x > 0) || !Number.isFinite(d) || !Number.isFinite(v)) return;
      const w = Math.min((t.devicePixelRatio || 1) * m, 4096 / (Math.max(h, u, 1) || 1), Math.sqrt(4194304 / Math.max(h * u, 1)));
      this.#c = {
        left: d,
        top: v,
        width: h,
        height: u,
        layoutWidth: y,
        layoutHeight: M,
        pixelsWide: Math.max(1, Math.floor(h * w)),
        pixelsHigh: Math.max(1, Math.floor(u * w))
      }, a.left = `${d}px`, a.top = `${v}px`, a.width = `${h}px`, a.height = `${u}px`, this.$renderPass();
    }, s = () => {
      o === null && (o = t.requestAnimationFrame(l));
    };
    r.addEventListener("resize", s), r.addEventListener("scroll", s), t.addEventListener("resize", s), t.addEventListener("scroll", s, { passive: !0 }), this.#a = () => {
      r.removeEventListener("resize", s), r.removeEventListener("scroll", s), t.removeEventListener("resize", s), t.removeEventListener("scroll", s), o !== null && t.cancelAnimationFrame(o);
      for (const h of i) a.removeProperty(h);
      for (const [h, u, d] of n) u && a.setProperty(h, u, d);
      this.#c = null, this.#a = void 0;
    }, l();
  }
  #m(t) {
    if (this.#i) return;
    const r = () => {
      if (!this.isConnected) return;
      const n = this.parentElement, o = this.currentCSSZoom || 1, l = t.devicePixelRatio || 1, s = Math.min(t.screen.width, t.screen.availWidth || t.screen.width) || 1, h = Math.min(t.screen.height, t.screen.availHeight || t.screen.height) || 1;
      this.#o = [Math.min(Math.min(this.clientWidth || n?.clientWidth || 1, n?.clientWidth || 1) * o, s) * l, Math.min(Math.min(this.clientHeight || n?.clientHeight || 1, n?.clientHeight || 1) * o, h) * l], ee(this, Z()), this.#n();
    };
    let a;
    try {
      a = new ResizeObserver((n) => {
        if (!this.isConnected) return;
        const o = n[n.length - 1];
        if (!o) return;
        const l = o.devicePixelContentBoxSize?.[0], s = l ?? o.contentBoxSize?.[0], h = l ? 1 : t.devicePixelRatio || 1;
        this.#o = [Math.max(1, (s?.inlineSize ?? o.contentRect.width) * h), Math.max(1, (s?.blockSize ?? o.contentRect.height) * h)], ee(this, Z()), this.#n();
      });
      try {
        a.observe(this, { box: "device-pixel-content-box" });
      } catch {
        a.observe(this);
      }
    } catch (n) {
      console.warn("[ui-canvas] ResizeObserver unavailable:", n);
    }
    t.addEventListener("resize", r);
    const i = t.requestAnimationFrame(r);
    this.#i = () => {
      a?.disconnect(), t.removeEventListener("resize", r), t.cancelAnimationFrame(i), this.#i = void 0;
    }, r();
  }
  attributeChangedCallback(t, r, a) {
    if (r !== a) {
      if (t === "data-src") {
        this.isConnected && this.#u(a);
        return;
      }
      this.#n();
    }
  }
  #f() {
    const t = this.ownerDocument.defaultView;
    if (!t || !this.isConnected) return;
    if (!this.#h) {
      this.inert = !0, this.classList.add("u-canvas", "u2-canvas", "ui-canvas"), Object.assign(this.style, {
        objectFit: "cover",
        objectPosition: "center",
        inlineSize: "min(100cqi, 100dvi)",
        blockSize: "min(100cqb, 100dvb)",
        maxInlineSize: "min(100cqi, 100dvi)",
        maxBlockSize: "min(100cqb, 100dvb)",
        filter: "none",
        backdropFilter: "none",
        mixBlendMode: "normal",
        backgroundBlendMode: "normal",
        isolation: "isolate"
      }), this.style.setProperty("dynamic-range-limit", "no-limit"), this.style.setProperty("color-space", ar(t)), this.style.setProperty("background-color", "transparent", "important"), this.style.setProperty("opacity", "1", "important"), this.style.setProperty("image-rendering", "auto", "important"), this.ctx = xo(this);
      try {
        this.ctx?.configureHighDynamicRange?.({ mode: "extended" }), this.configureHighDynamicRange?.({ mode: "extended" });
      } catch {
      }
      this.#h = !0;
    }
    ee(this, Z());
    const r = this.#d(t);
    r ? this.#p(t, r) : this.#m(t), this.hasAttribute("data-src") && this.#u(this.getAttribute("data-src")), this.#n();
  }
  connectedCallback() {
    this.#f();
  }
  adoptedCallback() {
    this.#a?.(), this.#i?.(), this.#f();
  }
  disconnectedCallback() {
    this.#a?.(), this.#i?.();
  }
  async $useImageAsSource(t, r = null) {
    const a = r || this.#t;
    if (a !== this.#t) return t;
    const i = this.#e;
    try {
      const n = typeof ImageBitmap == "function" && t instanceof ImageBitmap ? t : await (this.#d() && typeof Blob == "function" && t instanceof Blob ? ko(t) : wo(t));
      i === this.#e && a === this.#t && (this.image = n, this.#l = a, this.#n());
    } catch (n) {
      console.warn("[ui-canvas] wallpaper decode failed", n);
    }
    return t;
  }
  $renderPass(t) {
    const { ctx: r, image: a } = this;
    if (!r || !a || t != null && t !== this.#l && t !== this.#t) return;
    const i = this.#c, n = i?.pixelsWide ?? Math.max(1, Math.floor(this.#o[0])), o = i?.pixelsHigh ?? Math.max(1, Math.floor(this.#o[1]));
    this.width !== n && (this.width = n), this.height !== o && (this.height = o), i || (this.style.aspectRatio = `${this.width || 1} / ${this.height || 1}`);
    const l = i?.layoutWidth ?? this.width, s = i?.layoutHeight ?? this.height, h = Aa(a), u = Ca(a), d = Math.round(1 - (h <= u ? 1 : 0) - this.#v), v = Math.abs(d % 2) === 1, m = v ? u : h, b = v ? h : u, y = Math.max(l / Math.max(m, 1), s / Math.max(b, 1)), M = (T) => this.getAttribute(T) ?? $a[T], w = y * Sa(M("scale")), x = h * w, $ = u * w;
    if (!Number.isFinite(x) || !Number.isFinite($)) return;
    const R = v ? $ : x, H = v ? x : $, j = (l - R) * Nr(M("position-x")), X = (s - H) * Nr(M("position-y"));
    r.save();
    try {
      if (r.setTransform(1, 0, 0, 1, 0, 0), r.clearRect(0, 0, this.width, this.height), i) {
        const T = this.width / Math.max(i.width, 1), O = this.height / Math.max(i.height, 1);
        r.setTransform(T, 0, 0, O, -i.left * T, -i.top * O);
      }
      r.translate(j + R / 2, X + H / 2), r.rotate(d * Ea), r.imageSmoothingEnabled = !0, r.imageSmoothingQuality = "high", r.drawImage(a, -x / 2, -$ / 2, x, $);
    } finally {
      r.restore();
    }
  }
  async #u(t) {
    const r = t || "";
    if (!r) {
      if (this.#e++, this.#t = this.#l = "", this.#r = null, this.image = null, this.ctx) {
        this.ctx.save();
        try {
          this.ctx.setTransform(1, 0, 0, 1, 0, 0), this.ctx.clearRect(0, 0, this.width, this.height);
        } finally {
          this.ctx.restore();
        }
      }
      return;
    }
    if (r === this.#t && (r === this.#r || r === this.#l && this.image)) return;
    const a = ++this.#e;
    if (this.#t = r, this.#r = null, !te.has(r)) {
      if (/^data:/i.test(r) && !/^data:image\//i.test(r)) {
        te.add(r);
        return;
      }
      this.#r = r;
      try {
        let i = await co(r);
        if (a !== this.#e) return;
        if (!i) {
          const n = await fetch(r, {
            cache: "force-cache",
            mode: "same-origin",
            priority: "high"
          });
          if (a !== this.#e) return;
          if (!n.ok) throw new Error(`Wallpaper HTTP ${n.status}`);
          i = await n.blob();
        }
        if (a !== this.#e) return;
        if (!i.size || i.type && !i.type.startsWith("image/")) throw new Error("Invalid wallpaper image");
        await this.$useImageAsSource(i, r);
      } catch {
        a === this.#e && te.add(r);
      } finally {
        a === this.#e && (this.#r = null);
      }
    }
  }
  #n() {
    const t = this.ownerDocument.defaultView;
    if (!t || !this.ctx || !this.image || this.#s || !this.isConnected) return;
    this.#s = !0;
    const r = () => {
      this.#s = !1, this.isConnected && Po(this.$renderPass, this)();
    };
    _o(t).then(r, r);
  }
} : Rt = class {
  ctx = null;
  image = null;
  $renderPass(t) {
  }
  $useImageAsSource(t, r) {
    return t;
  }
};
var zo = () => {
  const e = globalThis.customElements;
  if (!(!e || typeof e.define != "function"))
    try {
      if (e.get?.("ui-canvas")) return;
      e.define("ui-canvas", Rt, { extends: "canvas" });
    } catch {
    }
};
zo();
export {
  Rt as UICanvas,
  ma as USER_WALLPAPER_CACHE,
  Ut as USER_WALLPAPER_PATH,
  ba as WALLPAPER_IDB_MARKER,
  qn as WALLPAPER_PRIMARY_STORAGE_KEY,
  Bn as WALLPAPER_THEME_SRC_STORAGE_KEY,
  On as WALLPAPER_THEME_STORAGE_KEY,
  va as applyThemeFromWallpaper,
  io as applyWallpaperPaperFromLuma,
  At as applyWallpaperPaperTokens,
  we as applyWallpaperThemeSeeds,
  Wr as bindCache,
  xt as blobImageMap,
  gl as callByFrame,
  yl as cover,
  wo as createImageBitmapCache,
  Mo as delayed,
  Qn as deriveWallpaperPaperTokensFromLuma,
  Ao as electronAPI,
  te as failedWallpaperSrc,
  je as getAppWallpaperLayout,
  Hn as getDominantColors,
  fl as getWallpaperStoragePointer,
  bl as initializeAppCanvasLayer,
  Te as loadCachedWallpaperTheme,
  Co as qualityMode,
  to as rankWallpaperSeeds,
  vl as refreshAppWallpaperPaint,
  ce as registerColorProperty,
  ve as resolveAppWallpaperUrl,
  no as restoreWallpaperThemeCache,
  ml as schedulerRf,
  uo as setAppWallpaper,
  fo as setAppWallpaperFromBlob,
  pl as setAppWallpaperLayout,
  ul as syncAppWallpaperOrient,
  ho as syncCanvasOrient,
  vo as syncWallpaperLayoutAttrs,
  ua as themeHosts,
  so as warmAppWallpaper
};

//# sourceMappingURL=image.js.map