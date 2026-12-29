import { setStyleProperty as H } from "@fest-lib/style-lib";
import { getCorrectOrientation as Xa, makeRAFCycle as ja, orientationNumberMap as Ya, whenAnyScreenChanges as Va } from "@fest-lib/dom";
import { yieldToMain as Ja } from "@fest-lib/core";
var Ho = "electronBridge", Oo = { fast: {
  divisor: 4,
  filter: "blur(4px)",
  sampling: 128
} }, Fr = (e, t) => {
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
}, Ua = {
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
}, Za = (e) => Fr(Ua[e.toLowerCase()], 6), Ka = /^#?([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})$/i, Ga = (e) => {
  let t;
  return (t = e.match(Ka)) ? Fr(parseInt(t[1], 16), t[1].length) : void 0;
}, W = "([+-]?\\d*\\.?\\d+(?:[eE][+-]?\\d+)?)", de = `${W}%`, Dt = `(?:${W}%|${W})`, Qa = `(?:${W}%|${W}|none)`, ei = `(?:${W}(deg|grad|rad|turn)|${W})`, ee = "\\s*,\\s*", qo = new RegExp("^" + Qa + "$"), ti = new RegExp(`^rgba?\\(\\s*${W}${ee}${W}${ee}${W}\\s*(?:,\\s*${Dt}\\s*)?\\)$`), ri = new RegExp(`^rgba?\\(\\s*${de}${ee}${de}${ee}${de}\\s*(?:,\\s*${Dt}\\s*)?\\)$`), ai = (e) => {
  let t = { mode: "rgb" }, r;
  if (r = e.match(ti))
    r[1] !== void 0 && (t.r = r[1] / 255), r[2] !== void 0 && (t.g = r[2] / 255), r[3] !== void 0 && (t.b = r[3] / 255);
  else if (r = e.match(ri))
    r[1] !== void 0 && (t.r = r[1] / 100), r[2] !== void 0 && (t.g = r[2] / 100), r[3] !== void 0 && (t.b = r[3] / 100);
  else return;
  return r[4] !== void 0 ? t.alpha = Math.max(0, Math.min(1, r[4] / 100)) : r[5] !== void 0 && (t.alpha = Math.max(0, Math.min(1, +r[5]))), t;
}, ii = (e, t) => e === void 0 ? void 0 : typeof e != "object" ? Bt(e) : e.mode !== void 0 ? e : t ? {
  ...e,
  mode: t
} : void 0, Ft = (e = "rgb") => (t) => (t = ii(t, e)) !== void 0 ? t.mode === e ? t : N[t.mode][e] ? N[t.mode][e](t) : e === "rgb" ? N[t.mode].rgb(t) : N.rgb[e](N[t.mode].rgb(t)) : void 0, N = {}, Br = {}, _e = [], Xr = {}, ni = (e) => e, M = (e) => (N[e.mode] = {
  ...N[e.mode],
  ...e.toMode
}, Object.keys(e.fromMode || {}).forEach((t) => {
  N[t] || (N[t] = {}), N[t][e.mode] = e.fromMode[t];
}), e.ranges || (e.ranges = {}), e.difference || (e.difference = {}), e.channels.forEach((t) => {
  if (e.ranges[t] === void 0 && (e.ranges[t] = [0, 1]), !e.interpolate[t]) throw new Error(`Missing interpolator for: ${t}`);
  typeof e.interpolate[t] == "function" && (e.interpolate[t] = { use: e.interpolate[t] }), e.interpolate[t].fixup || (e.interpolate[t].fixup = ni);
}), Br[e.mode] = e, (e.parse || []).forEach((t) => {
  li(t, e.mode);
}), Ft(e.mode)), oi = (e) => Br[e], li = (e, t) => {
  if (typeof e == "string") {
    if (!t) throw new Error("'mode' required when 'parser' is a string");
    Xr[e] = t;
  } else typeof e == "function" && _e.indexOf(e) < 0 && _e.push(e);
}, _t = /[^\x00-\x7F]|[a-zA-Z_]/, si = /[^\x00-\x7F]|[-\w]/, d = {
  Function: "function",
  Ident: "ident",
  Number: "number",
  Percentage: "percentage",
  ParenClose: ")",
  None: "none",
  Hue: "hue",
  Alpha: "alpha"
}, p = 0;
function we(e) {
  let t = e[p], r = e[p + 1];
  return t === "-" || t === "+" ? /\d/.test(r) || r === "." && /\d/.test(e[p + 2]) : t === "." ? /\d/.test(r) : /\d/.test(t);
}
function Pt(e) {
  if (p >= e.length) return !1;
  let t = e[p];
  if (_t.test(t)) return !0;
  if (t === "-") {
    if (e.length - p < 2) return !1;
    let r = e[p + 1];
    return !!(r === "-" || _t.test(r));
  }
  return !1;
}
var di = {
  deg: 1,
  rad: 180 / Math.PI,
  grad: 0.9,
  turn: 360
};
function le(e) {
  let t = "";
  if ((e[p] === "-" || e[p] === "+") && (t += e[p++]), t += xe(e), e[p] === "." && /\d/.test(e[p + 1]) && (t += e[p++] + xe(e)), (e[p] === "e" || e[p] === "E") && ((e[p + 1] === "-" || e[p + 1] === "+") && /\d/.test(e[p + 2]) ? t += e[p++] + e[p++] + xe(e) : /\d/.test(e[p + 1]) && (t += e[p++] + xe(e))), Pt(e)) {
    let r = Pe(e);
    return r === "deg" || r === "rad" || r === "turn" || r === "grad" ? {
      type: d.Hue,
      value: t * di[r]
    } : void 0;
  }
  return e[p] === "%" ? (p++, {
    type: d.Percentage,
    value: +t
  }) : {
    type: d.Number,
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
  for (; p < e.length && si.test(e[p]); ) t += e[p++];
  return t;
}
function hi(e) {
  let t = Pe(e);
  return e[p] === "(" ? (p++, {
    type: d.Function,
    value: t
  }) : t === "none" ? {
    type: d.None,
    value: void 0
  } : {
    type: d.Ident,
    value: t
  };
}
function ci(e = "") {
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
      r.push({ type: d.ParenClose });
      continue;
    }
    if (i === "+") {
      if (p--, we(t)) {
        r.push(le(t));
        continue;
      }
      return;
    }
    if (i === "-") {
      if (p--, we(t)) {
        r.push(le(t));
        continue;
      }
      if (Pt(t)) {
        r.push({
          type: d.Ident,
          value: Pe(t)
        });
        continue;
      }
      return;
    }
    if (i === ".") {
      if (p--, we(t)) {
        r.push(le(t));
        continue;
      }
      return;
    }
    if (i === "/") {
      for (; p < t.length && (t[p] === `
` || t[p] === "	" || t[p] === " "); ) p++;
      let a;
      if (we(t) && (a = le(t), a.type !== d.Hue)) {
        r.push({
          type: d.Alpha,
          value: a
        });
        continue;
      }
      if (Pt(t) && Pe(t) === "none") {
        r.push({
          type: d.Alpha,
          value: {
            type: d.None,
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
    if (_t.test(i)) {
      p--, r.push(hi(t));
      continue;
    }
    return;
  }
  return r;
}
function ui(e) {
  e._i = 0;
  let t = e[e._i++];
  if (!t || t.type !== d.Function || t.value !== "color" || (t = e[e._i++], t.type !== d.Ident)) return;
  const r = Xr[t.value];
  if (!r) return;
  const i = { mode: r }, a = jr(e, !1);
  if (!a) return;
  const n = oi(r).channels;
  for (let o = 0, l, s; o < n.length; o++)
    l = a[o], s = n[o], l.type !== d.None && (i[s] = l.type === d.Number ? l.value : l.value / 100, s === "alpha" && (i[s] = Math.max(0, Math.min(1, i[s]))));
  return i;
}
function jr(e, t) {
  const r = [];
  let i;
  for (; e._i < e.length; ) {
    if (i = e[e._i++], i.type === d.None || i.type === d.Number || i.type === d.Alpha || i.type === d.Percentage || t && i.type === d.Hue) {
      r.push(i);
      continue;
    }
    if (i.type === d.ParenClose) {
      if (e._i < e.length) return;
      continue;
    }
    return;
  }
  if (!(r.length < 3 || r.length > 4)) {
    if (r.length === 4) {
      if (r[3].type !== d.Alpha) return;
      r[3] = r[3].value;
    }
    return r.length === 3 && r.push({
      type: d.None,
      value: void 0
    }), r.every((a) => a.type !== d.Alpha) ? r : void 0;
  }
}
function fi(e, t) {
  e._i = 0;
  let r = e[e._i++];
  if (!r || r.type !== d.Function) return;
  let i = jr(e, t);
  if (i)
    return i.unshift(r.value), i;
}
var Bt = (e) => {
  if (typeof e != "string") return;
  const t = ci(e), r = t ? fi(t, !0) : void 0;
  let i, a = 0, n = _e.length;
  for (; a < n; ) if ((i = _e[a++](e, r)) !== void 0) return i;
  return t ? ui(t) : void 0;
};
function pi(e, t) {
  if (!t || t[0] !== "rgb" && t[0] !== "rgba") return;
  const r = { mode: "rgb" }, [, i, a, n, o] = t;
  if (!(i.type === d.Hue || a.type === d.Hue || n.type === d.Hue))
    return i.type !== d.None && (r.r = i.type === d.Number ? i.value / 255 : i.value / 100), a.type !== d.None && (r.g = a.type === d.Number ? a.value / 255 : a.value / 100), n.type !== d.None && (r.b = n.type === d.Number ? n.value / 255 : n.value / 100), o.type !== d.None && (r.alpha = Math.min(1, Math.max(0, o.type === d.Number ? o.value : o.value / 100))), r;
}
var vi = (e) => e === "transparent" ? {
  mode: "rgb",
  r: 0,
  g: 0,
  b: 0,
  alpha: 0
} : void 0, mi = (e, t, r) => e + r * (t - e), bi = (e) => {
  let t = [];
  for (let r = 0; r < e.length - 1; r++) {
    let i = e[r], a = e[r + 1];
    i === void 0 && a === void 0 ? t.push(void 0) : i !== void 0 && a !== void 0 ? t.push([i, a]) : t.push(i !== void 0 ? [i, i] : [a, a]);
  }
  return t;
}, gi = (e) => (t) => {
  let r = bi(t);
  return (i) => {
    let a = i * r.length, n = i >= 1 ? r.length - 1 : Math.max(Math.floor(a), 0), o = r[n];
    return o === void 0 ? void 0 : e(o[0], o[1], a - n);
  };
}, u = gi(mi), P = (e) => {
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
    pi,
    Ga,
    ai,
    Za,
    vi,
    "srgb"
  ],
  serialize: "srgb",
  interpolate: {
    r: u,
    g: u,
    b: u,
    alpha: {
      use: u,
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
}, Ge = (e = 0) => Math.pow(Math.abs(e), 563 / 256) * Math.sign(e), ur = (e) => {
  let t = Ge(e.r), r = Ge(e.g), i = Ge(e.b), a = {
    mode: "xyz65",
    x: 0.5766690429101305 * t + 0.1855582379065463 * r + 0.1882286462349947 * i,
    y: 0.297344975250536 * t + 0.6273635662554661 * r + 0.0752914584939979 * i,
    z: 0.0270313613864123 * t + 0.0706888525358272 * r + 0.9913375368376386 * i
  };
  return e.alpha !== void 0 && (a.alpha = e.alpha), a;
}, Qe = (e) => Math.pow(Math.abs(e), 256 / 563) * Math.sign(e), fr = ({ x: e, y: t, z: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = {
    mode: "a98",
    r: Qe(e * 2.0415879038107465 - t * 0.5650069742788597 - 0.3447313507783297 * r),
    g: Qe(e * -0.9692436362808798 + t * 1.8759675015077206 + 0.0415550574071756 * r),
    b: Qe(e * 0.0134442806320312 - t * 0.1183623922310184 + 1.0151749943912058 * r)
  };
  return i !== void 0 && (a.alpha = i), a;
}, et = (e = 0) => {
  const t = Math.abs(e);
  return t <= 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * Math.pow((t + 0.055) / 1.055, 2.4);
}, ae = ({ r: e, g: t, b: r, alpha: i }) => {
  let a = {
    mode: "lrgb",
    r: et(e),
    g: et(t),
    b: et(r)
  };
  return i !== void 0 && (a.alpha = i), a;
}, U = (e) => {
  let { r: t, g: r, b: i, alpha: a } = ae(e), n = {
    mode: "xyz65",
    x: 0.4123907992659593 * t + 0.357584339383878 * r + 0.1804807884018343 * i,
    y: 0.2126390058715102 * t + 0.715168678767756 * r + 0.0721923153607337 * i,
    z: 0.0193308187155918 * t + 0.119194779794626 * r + 0.9505321522496607 * i
  };
  return a !== void 0 && (n.alpha = a), n;
}, tt = (e = 0) => {
  const t = Math.abs(e);
  return t > 31308e-7 ? (Math.sign(e) || 1) * (1.055 * Math.pow(t, 1 / 2.4) - 0.055) : e * 12.92;
}, ie = ({ r: e, g: t, b: r, alpha: i }, a = "rgb") => {
  let n = {
    mode: a,
    r: tt(e),
    g: tt(t),
    b: tt(r)
  };
  return i !== void 0 && (n.alpha = i), n;
}, Z = ({ x: e, y: t, z: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = ie({
    r: e * 3.2409699419045226 - t * 1.537383177570094 - 0.4986107602930034 * r,
    g: e * -0.9692436362808796 + t * 1.8759675015077204 + 0.0415550574071756 * r,
    b: e * 0.0556300796969936 - t * 0.2039769588889765 + 1.0569715142428784 * r
  });
  return i !== void 0 && (a.alpha = i), a;
}, yi = {
  ...re,
  mode: "a98",
  parse: ["a98-rgb"],
  serialize: "a98-rgb",
  fromMode: {
    rgb: (e) => fr(U(e)),
    xyz65: fr
  },
  toMode: {
    rgb: (e) => Z(ur(e)),
    xyz65: ur
  }
}, $ = (e) => (e = e % 360) < 0 ? e + 360 : e, Mi = (e, t) => e.map((r, i, a) => {
  if (r === void 0) return r;
  let n = $(r);
  return i === 0 || e[i - 1] === void 0 ? n : t(n - $(a[i - 1]));
}).reduce((r, i) => !r.length || i === void 0 || r[r.length - 1] === void 0 ? (r.push(i), r) : (r.push(i + r[r.length - 1]), r), []), q = (e) => Mi(e, (t) => Math.abs(t) <= 180 ? t : t - 360 * Math.sign(t)), z = [
  -0.14861,
  1.78277,
  -0.29227,
  -0.90649,
  1.97294,
  0
], wi = Math.PI / 180, xi = 180 / Math.PI, pr = z[3] * z[4], vr = z[1] * z[4], mr = z[1] * z[2] - z[0] * z[3], ki = ({ r: e, g: t, b: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = (mr * r + e * pr - t * vr) / (mr + pr - vr), n = r - a, o = (z[4] * (t - a) - z[2] * n) / z[3], l = {
    mode: "cubehelix",
    l: a,
    s: a === 0 || a === 1 ? void 0 : Math.sqrt(n * n + o * o) / (z[4] * a * (1 - a))
  };
  return l.s && (l.h = Math.atan2(o, n) * xi - 120), i !== void 0 && (l.alpha = i), l;
}, _i = ({ h: e, s: t, l: r, alpha: i }) => {
  let a = { mode: "rgb" };
  e = (e === void 0 ? 0 : e + 120) * wi, r === void 0 && (r = 0);
  let n = t === void 0 ? 0 : t * r * (1 - r), o = Math.cos(e), l = Math.sin(e);
  return a.r = r + n * (z[0] * o + z[1] * l), a.g = r + n * (z[2] * o + z[3] * l), a.b = r + n * (z[4] * o + z[5] * l), i !== void 0 && (a.alpha = i), a;
}, Le = (e, t) => {
  if (e.h === void 0 || t.h === void 0 || !e.s || !t.s) return 0;
  let r = $(e.h), i = $(t.h), a = Math.sin((i - r + 360) / 2 * Math.PI / 180);
  return 2 * Math.sqrt(e.s * t.s) * a;
}, Pi = (e, t) => {
  if (e.h === void 0 || t.h === void 0) return 0;
  let r = $(e.h), i = $(t.h);
  return Math.abs(i - r) > 180 ? r - (i - 360 * Math.sign(i - r)) : i - r;
}, Ne = (e, t) => {
  if (e.h === void 0 || t.h === void 0 || !e.c || !t.c) return 0;
  let r = $(e.h), i = $(t.h), a = Math.sin((i - r + 360) / 2 * Math.PI / 180);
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
}, Si = {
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
  fromMode: { rgb: ki },
  toMode: { rgb: _i },
  interpolate: {
    h: {
      use: u,
      fixup: q
    },
    s: u,
    l: u,
    alpha: {
      use: u,
      fixup: P
    }
  },
  difference: { h: Le },
  average: { h: D }
}, X = ({ l: e, a: t, b: r, alpha: i }, a = "lch") => {
  t === void 0 && (t = 0), r === void 0 && (r = 0);
  let n = Math.sqrt(t * t + r * r), o = {
    mode: a,
    l: e,
    c: n
  };
  return n && (o.h = $(Math.atan2(r, t) * 180 / Math.PI)), i !== void 0 && (o.alpha = i), o;
}, j = ({ l: e, c: t, h: r, alpha: i }, a = "lab") => {
  r === void 0 && (r = 0);
  let n = {
    mode: a,
    l: e,
    a: t ? t * Math.cos(r / 180 * Math.PI) : 0,
    b: t ? t * Math.sin(r / 180 * Math.PI) : 0
  };
  return i !== void 0 && (n.alpha = i), n;
}, Yr = Math.pow(29, 3) / Math.pow(3, 3), Vr = Math.pow(6, 3) / Math.pow(29, 3), _ = {
  X: 0.3457 / 0.3585,
  Y: 1,
  Z: 0.2958 / 0.3585
}, G = {
  X: 0.3127 / 0.329,
  Y: 1,
  Z: 0.3583 / 0.329
}, Do = Math.pow(29, 3) / Math.pow(3, 3), Fo = Math.pow(6, 3) / Math.pow(29, 3), rt = (e) => Math.pow(e, 3) > Vr ? Math.pow(e, 3) : (116 * e - 16) / Yr, Jr = ({ l: e, a: t, b: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = (e + 16) / 116, n = t / 500 + a, o = a - r / 200, l = {
    mode: "xyz65",
    x: rt(n) * G.X,
    y: rt(a) * G.Y,
    z: rt(o) * G.Z
  };
  return i !== void 0 && (l.alpha = i), l;
}, Ie = (e) => Z(Jr(e)), at = (e) => e > Vr ? Math.cbrt(e) : (Yr * e + 16) / 116, Ur = ({ x: e, y: t, z: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = at(e / G.X), n = at(t / G.Y), o = at(r / G.Z), l = {
    mode: "lab65",
    l: 116 * n - 16,
    a: 500 * (a - n),
    b: 200 * (n - o)
  };
  return i !== void 0 && (l.alpha = i), l;
}, We = (e) => {
  let t = Ur(U(e));
  return e.r === e.b && e.b === e.g && (t.a = t.b = 0), t;
}, ce = 26 / 180 * Math.PI, Se = Math.cos(ce), ze = Math.sin(ce), Zr = 100 / Math.log(1.39), St = ({ l: e, c: t, h: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = {
    mode: "lab65",
    l: (Math.exp(e * 1 / Zr) - 1) / 39e-4
  }, n = (Math.exp(0.0435 * t * 1 * 1) - 1) / 0.075, o = n * Math.cos(r / 180 * Math.PI - ce), l = n * Math.sin(r / 180 * Math.PI - ce);
  return a.a = o * Se - l / 0.83 * ze, a.b = o * ze + l / 0.83 * Se, i !== void 0 && (a.alpha = i), a;
}, zt = ({ l: e, a: t, b: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = t * Se + r * ze, n = 0.83 * (r * Se - t * ze), o = Math.sqrt(a * a + n * n), l = {
    mode: "dlch",
    l: Zr / 1 * Math.log(1 + 39e-4 * e),
    c: Math.log(1 + 0.075 * o) / (0.0435 * 1 * 1)
  };
  return l.c && (l.h = $((Math.atan2(n, a) + ce) / Math.PI * 180)), i !== void 0 && (l.alpha = i), l;
}, br = (e) => St(X(e, "dlch")), gr = (e) => j(zt(e), "dlab"), zi = {
  mode: "dlab",
  parse: ["--din99o-lab"],
  serialize: "--din99o-lab",
  toMode: {
    lab65: br,
    rgb: (e) => Ie(br(e))
  },
  fromMode: {
    lab65: gr,
    rgb: (e) => gr(We(e))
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
    l: u,
    a: u,
    b: u,
    alpha: {
      use: u,
      fixup: P
    }
  }
}, Ai = {
  mode: "dlch",
  parse: ["--din99o-lch"],
  serialize: "--din99o-lch",
  toMode: {
    lab65: St,
    dlab: (e) => j(e, "dlab"),
    rgb: (e) => Ie(St(e))
  },
  fromMode: {
    lab65: zt,
    dlab: (e) => X(e, "dlch"),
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
    l: u,
    c: u,
    h: {
      use: u,
      fixup: q
    },
    alpha: {
      use: u,
      fixup: P
    }
  },
  difference: { h: Ne },
  average: { h: D }
};
function $i({ h: e, s: t, i: r, alpha: i }) {
  e = $(e !== void 0 ? e : 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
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
function Ti({ r: e, g: t, b: r, alpha: i }) {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = Math.max(e, t, r), n = Math.min(e, t, r), o = {
    mode: "hsi",
    s: e + t + r === 0 ? 0 : 1 - 3 * n / (e + t + r),
    i: (e + t + r) / 3
  };
  return a - n !== 0 && (o.h = (a === e ? (t - r) / (a - n) + (t < r) * 6 : a === t ? (r - e) / (a - n) + 2 : (e - t) / (a - n) + 4) * 60), i !== void 0 && (o.alpha = i), o;
}
var Ei = {
  mode: "hsi",
  toMode: { rgb: $i },
  parse: ["--hsi"],
  serialize: "--hsi",
  fromMode: { rgb: Ti },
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
      use: u,
      fixup: q
    },
    s: u,
    i: u,
    alpha: {
      use: u,
      fixup: P
    }
  },
  difference: { h: Le },
  average: { h: D }
};
function Ci({ h: e, s: t, l: r, alpha: i }) {
  e = $(e !== void 0 ? e : 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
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
function Li({ r: e, g: t, b: r, alpha: i }) {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = Math.max(e, t, r), n = Math.min(e, t, r), o = {
    mode: "hsl",
    s: a === n ? 0 : (a - n) / (1 - Math.abs(a + n - 1)),
    l: 0.5 * (a + n)
  };
  return a - n !== 0 && (o.h = (a === e ? (t - r) / (a - n) + (t < r) * 6 : a === t ? (r - e) / (a - n) + 2 : (e - t) / (a - n) + 4) * 60), i !== void 0 && (o.alpha = i), o;
}
var Ni = (e, t) => {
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
}, Ii = new RegExp(`^hsla?\\(\\s*${ei}${ee}${de}${ee}${de}\\s*(?:,\\s*${Dt}\\s*)?\\)$`), Wi = (e) => {
  let t = e.match(Ii);
  if (!t) return;
  let r = { mode: "hsl" };
  return t[3] !== void 0 ? r.h = +t[3] : t[1] !== void 0 && t[2] !== void 0 && (r.h = Ni(t[1], t[2])), t[4] !== void 0 && (r.s = Math.min(Math.max(0, t[4] / 100), 1)), t[5] !== void 0 && (r.l = Math.min(Math.max(0, t[5] / 100), 1)), t[6] !== void 0 ? r.alpha = Math.max(0, Math.min(1, t[6] / 100)) : t[7] !== void 0 && (r.alpha = Math.max(0, Math.min(1, +t[7]))), r;
};
function Ri(e, t) {
  if (!t || t[0] !== "hsl" && t[0] !== "hsla") return;
  const r = { mode: "hsl" }, [, i, a, n, o] = t;
  if (i.type !== d.None) {
    if (i.type === d.Percentage) return;
    r.h = i.value;
  }
  if (a.type !== d.None) {
    if (a.type === d.Hue) return;
    r.s = a.value / 100;
  }
  if (n.type !== d.None) {
    if (n.type === d.Hue) return;
    r.l = n.value / 100;
  }
  return o.type !== d.None && (r.alpha = Math.min(1, Math.max(0, o.type === d.Number ? o.value : o.value / 100))), r;
}
var Kr = {
  mode: "hsl",
  toMode: { rgb: Ci },
  fromMode: { rgb: Li },
  channels: [
    "h",
    "s",
    "l",
    "alpha"
  ],
  ranges: { h: [0, 360] },
  gamut: "rgb",
  parse: [Ri, Wi],
  serialize: (e) => `hsl(${e.h !== void 0 ? e.h : "none"} ${e.s !== void 0 ? e.s * 100 + "%" : "none"} ${e.l !== void 0 ? e.l * 100 + "%" : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  interpolate: {
    h: {
      use: u,
      fixup: q
    },
    s: u,
    l: u,
    alpha: {
      use: u,
      fixup: P
    }
  },
  difference: { h: Le },
  average: { h: D }
};
function Gr({ h: e, s: t, v: r, alpha: i }) {
  e = $(e !== void 0 ? e : 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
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
function Qr({ r: e, g: t, b: r, alpha: i }) {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = Math.max(e, t, r), n = Math.min(e, t, r), o = {
    mode: "hsv",
    s: a === 0 ? 0 : 1 - n / a,
    v: a
  };
  return a - n !== 0 && (o.h = (a === e ? (t - r) / (a - n) + (t < r) * 6 : a === t ? (r - e) / (a - n) + 2 : (e - t) / (a - n) + 4) * 60), i !== void 0 && (o.alpha = i), o;
}
var ea = {
  mode: "hsv",
  toMode: { rgb: Gr },
  parse: ["--hsv"],
  serialize: "--hsv",
  fromMode: { rgb: Qr },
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
      use: u,
      fixup: q
    },
    s: u,
    v: u,
    alpha: {
      use: u,
      fixup: P
    }
  },
  difference: { h: Le },
  average: { h: D }
};
function Hi({ h: e, w: t, b: r, alpha: i }) {
  if (t === void 0 && (t = 0), r === void 0 && (r = 0), t + r > 1) {
    let a = t + r;
    t /= a, r /= a;
  }
  return Gr({
    h: e,
    s: r === 1 ? 1 : 1 - t / (1 - r),
    v: 1 - r,
    alpha: i
  });
}
function Oi(e) {
  let t = Qr(e);
  if (t === void 0) return;
  let r = t.s !== void 0 ? t.s : 0, i = t.v !== void 0 ? t.v : 0, a = {
    mode: "hwb",
    w: (1 - r) * i,
    b: 1 - i
  };
  return t.h !== void 0 && (a.h = t.h), t.alpha !== void 0 && (a.alpha = t.alpha), a;
}
function qi(e, t) {
  if (!t || t[0] !== "hwb") return;
  const r = { mode: "hwb" }, [, i, a, n, o] = t;
  if (i.type !== d.None) {
    if (i.type === d.Percentage) return;
    r.h = i.value;
  }
  if (a.type !== d.None) {
    if (a.type === d.Hue) return;
    r.w = a.value / 100;
  }
  if (n.type !== d.None) {
    if (n.type === d.Hue) return;
    r.b = n.value / 100;
  }
  return o.type !== d.None && (r.alpha = Math.min(1, Math.max(0, o.type === d.Number ? o.value : o.value / 100))), r;
}
var Di = {
  mode: "hwb",
  toMode: { rgb: Hi },
  fromMode: { rgb: Oi },
  channels: [
    "h",
    "w",
    "b",
    "alpha"
  ],
  ranges: { h: [0, 360] },
  gamut: "rgb",
  parse: [qi],
  serialize: (e) => `hwb(${e.h !== void 0 ? e.h : "none"} ${e.w !== void 0 ? e.w * 100 + "%" : "none"} ${e.b !== void 0 ? e.b * 100 + "%" : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  interpolate: {
    h: {
      use: u,
      fixup: q
    },
    w: u,
    b: u,
    alpha: {
      use: u,
      fixup: P
    }
  },
  difference: { h: Pi },
  average: { h: D }
}, Re = 0.1593017578125, ta = 78.84375, He = 0.8359375, Oe = 18.8515625, qe = 18.6875;
function it(e) {
  if (e < 0) return 0;
  const t = Math.pow(e, 1 / ta);
  return 1e4 * Math.pow(Math.max(0, t - He) / (Oe - qe * t), 1 / Re);
}
function nt(e) {
  if (e < 0) return 0;
  const t = Math.pow(e / 1e4, Re);
  return Math.pow((He + Oe * t) / (1 + qe * t), ta);
}
var ot = (e) => Math.max(e / 203, 0), yr = ({ i: e, t, p: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  const a = it(e + 0.008609037037932761 * t + 0.11102962500302593 * r), n = it(e - 0.00860903703793275 * t - 0.11102962500302599 * r), o = it(e + 0.5600313357106791 * t - 0.32062717498731885 * r), l = {
    mode: "xyz65",
    x: ot(2.070152218389422 * a - 1.3263473389671556 * n + 0.2066510476294051 * o),
    y: ot(0.3647385209748074 * a + 0.680566024947227 * n - 0.0453045459220346 * o),
    z: ot(-0.049747207535812 * a - 0.0492609666966138 * n + 1.1880659249923042 * o)
  };
  return i !== void 0 && (l.alpha = i), l;
}, lt = (e = 0) => Math.max(e * 203, 0), Mr = ({ x: e, y: t, z: r, alpha: i }) => {
  const a = lt(e), n = lt(t), o = lt(r), l = nt(0.3592832590121217 * a + 0.6976051147779502 * n - 0.0358915932320289 * o), s = nt(-0.1920808463704995 * a + 1.1004767970374323 * n + 0.0753748658519118 * o), f = nt(0.0070797844607477 * a + 0.0748396662186366 * n + 0.8433265453898765 * o), c = {
    mode: "itp",
    i: 0.5 * l + 0.5 * s,
    t: 1.61376953125 * l - 3.323486328125 * s + 1.709716796875 * f,
    p: 4.378173828125 * l - 4.24560546875 * s - 0.132568359375 * f
  };
  return i !== void 0 && (c.alpha = i), c;
}, Fi = {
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
    xyz65: yr,
    rgb: (e) => Z(yr(e))
  },
  fromMode: {
    xyz65: Mr,
    rgb: (e) => Mr(U(e))
  },
  ranges: {
    i: [0, 0.581],
    t: [-0.369, 0.272],
    p: [-0.164, 0.331]
  },
  interpolate: {
    i: u,
    t: u,
    p: u,
    alpha: {
      use: u,
      fixup: P
    }
  }
}, Bi = 134.03437499999998, Xi = 16295499532821565e-27, st = (e) => {
  if (e < 0) return 0;
  let t = Math.pow(e / 1e4, Re);
  return Math.pow((He + Oe * t) / (1 + qe * t), Bi);
}, dt = (e = 0) => Math.max(e * 203, 0), ra = ({ x: e, y: t, z: r, alpha: i }) => {
  e = dt(e), t = dt(t), r = dt(r);
  let a = 1.15 * e - 0.15 * r, n = 0.66 * t + 0.34 * e, o = st(0.41478972 * a + 0.579999 * n + 0.014648 * r), l = st(-0.20151 * a + 1.120649 * n + 0.0531008 * r), s = st(-0.0166008 * a + 0.2648 * n + 0.6684799 * r), f = (o + l) / 2, c = {
    mode: "jab",
    j: 0.44 * f / (1 - 0.56 * f) - Xi,
    a: 3.524 * o - 4.066708 * l + 0.542708 * s,
    b: 0.199076 * o + 1.096799 * l - 1.295875 * s
  };
  return i !== void 0 && (c.alpha = i), c;
}, ji = 134.03437499999998, wr = 16295499532821565e-27, ht = (e) => {
  if (e < 0) return 0;
  let t = Math.pow(e, 1 / ji);
  return 1e4 * Math.pow((He - t) / (qe * t - Oe), 1 / Re);
}, ct = (e) => e / 203, aa = ({ j: e, a: t, b: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = (e + wr) / (0.44 + 0.56 * (e + wr)), n = ht(a + 0.13860504 * t + 0.058047316 * r), o = ht(a - 0.13860504 * t - 0.058047316 * r), l = ht(a - 0.096019242 * t - 0.8118919 * r), s = {
    mode: "xyz65",
    x: ct(1.661373024652174 * n - 0.914523081304348 * o + 0.23136208173913045 * l),
    y: ct(-0.3250758611844533 * n + 1.571847026732543 * o - 0.21825383453227928 * l),
    z: ct(-0.090982811 * n - 0.31272829 * o + 1.5227666 * l)
  };
  return i !== void 0 && (s.alpha = i), s;
}, ia = (e) => {
  let t = ra(U(e));
  return e.r === e.b && e.b === e.g && (t.a = t.b = 0), t;
}, na = (e) => Z(aa(e)), Yi = {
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
    rgb: ia,
    xyz65: ra
  },
  toMode: {
    rgb: na,
    xyz65: aa
  },
  ranges: {
    j: [0, 0.222],
    a: [-0.109, 0.129],
    b: [-0.185, 0.134]
  },
  interpolate: {
    j: u,
    a: u,
    b: u,
    alpha: {
      use: u,
      fixup: P
    }
  }
}, xr = ({ j: e, a: t, b: r, alpha: i }) => {
  t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = Math.sqrt(t * t + r * r), n = {
    mode: "jch",
    j: e,
    c: a
  };
  return a && (n.h = $(Math.atan2(r, t) * 180 / Math.PI)), i !== void 0 && (n.alpha = i), n;
}, kr = ({ j: e, c: t, h: r, alpha: i }) => {
  r === void 0 && (r = 0);
  let a = {
    mode: "jab",
    j: e,
    a: t ? t * Math.cos(r / 180 * Math.PI) : 0,
    b: t ? t * Math.sin(r / 180 * Math.PI) : 0
  };
  return i !== void 0 && (a.alpha = i), a;
}, Vi = {
  mode: "jch",
  parse: ["--jzczhz"],
  serialize: "--jzczhz",
  toMode: {
    jab: kr,
    rgb: (e) => na(kr(e))
  },
  fromMode: {
    rgb: (e) => xr(ia(e)),
    jab: xr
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
      use: u,
      fixup: q
    },
    c: u,
    j: u,
    alpha: {
      use: u,
      fixup: P
    }
  },
  difference: { h: Ne },
  average: { h: D }
}, De = Math.pow(29, 3) / Math.pow(3, 3), Xt = Math.pow(6, 3) / Math.pow(29, 3), ut = (e) => Math.pow(e, 3) > Xt ? Math.pow(e, 3) : (116 * e - 16) / De, jt = ({ l: e, a: t, b: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = (e + 16) / 116, n = t / 500 + a, o = a - r / 200, l = {
    mode: "xyz50",
    x: ut(n) * _.X,
    y: ut(a) * _.Y,
    z: ut(o) * _.Z
  };
  return i !== void 0 && (l.alpha = i), l;
}, me = ({ x: e, y: t, z: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = ie({
    r: e * 3.1341359569958707 - t * 1.6173863321612538 - 0.4906619460083532 * r,
    g: e * -0.978795502912089 + t * 1.916254567259524 + 0.03344273116131949 * r,
    b: e * 0.07195537988411677 - t * 0.2289768264158322 + 1.405386058324125 * r
  });
  return i !== void 0 && (a.alpha = i), a;
}, oa = (e) => me(jt(e)), be = (e) => {
  let { r: t, g: r, b: i, alpha: a } = ae(e), n = {
    mode: "xyz50",
    x: 0.436065742824811 * t + 0.3851514688337912 * r + 0.14307845442264197 * i,
    y: 0.22249319175623702 * t + 0.7168870538238823 * r + 0.06061979053616537 * i,
    z: 0.013923904500943465 * t + 0.09708128566574634 * r + 0.7140993584005155 * i
  };
  return a !== void 0 && (n.alpha = a), n;
}, ft = (e) => e > Xt ? Math.cbrt(e) : (De * e + 16) / 116, Yt = ({ x: e, y: t, z: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = ft(e / _.X), n = ft(t / _.Y), o = ft(r / _.Z), l = {
    mode: "lab",
    l: 116 * n - 16,
    a: 500 * (a - n),
    b: 200 * (n - o)
  };
  return i !== void 0 && (l.alpha = i), l;
}, la = (e) => {
  let t = Yt(be(e));
  return e.r === e.b && e.b === e.g && (t.a = t.b = 0), t;
};
function Ji(e, t) {
  if (!t || t[0] !== "lab") return;
  const r = { mode: "lab" }, [, i, a, n, o] = t;
  if (!(i.type === d.Hue || a.type === d.Hue || n.type === d.Hue))
    return i.type !== d.None && (r.l = Math.min(Math.max(0, i.value), 100)), a.type !== d.None && (r.a = a.type === d.Number ? a.value : a.value * 125 / 100), n.type !== d.None && (r.b = n.type === d.Number ? n.value : n.value * 125 / 100), o.type !== d.None && (r.alpha = Math.min(1, Math.max(0, o.type === d.Number ? o.value : o.value / 100))), r;
}
var Vt = {
  mode: "lab",
  toMode: {
    xyz50: jt,
    rgb: oa
  },
  fromMode: {
    xyz50: Yt,
    rgb: la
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
  parse: [Ji],
  serialize: (e) => `lab(${e.l !== void 0 ? e.l : "none"} ${e.a !== void 0 ? e.a : "none"} ${e.b !== void 0 ? e.b : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  interpolate: {
    l: u,
    a: u,
    b: u,
    alpha: {
      use: u,
      fixup: P
    }
  }
}, Ui = {
  ...Vt,
  mode: "lab65",
  parse: ["--lab-d65"],
  serialize: "--lab-d65",
  toMode: {
    xyz65: Jr,
    rgb: Ie
  },
  fromMode: {
    xyz65: Ur,
    rgb: We
  },
  ranges: {
    l: [0, 100],
    a: [-125, 125],
    b: [-125, 125]
  }
};
function Zi(e, t) {
  if (!t || t[0] !== "lch") return;
  const r = { mode: "lch" }, [, i, a, n, o] = t;
  if (i.type !== d.None) {
    if (i.type === d.Hue) return;
    r.l = Math.min(Math.max(0, i.value), 100);
  }
  if (a.type !== d.None && (r.c = Math.max(0, a.type === d.Number ? a.value : a.value * 150 / 100)), n.type !== d.None) {
    if (n.type === d.Percentage) return;
    r.h = n.value;
  }
  return o.type !== d.None && (r.alpha = Math.min(1, Math.max(0, o.type === d.Number ? o.value : o.value / 100))), r;
}
var Jt = {
  mode: "lch",
  toMode: {
    lab: j,
    rgb: (e) => oa(j(e))
  },
  fromMode: {
    rgb: (e) => X(la(e)),
    lab: X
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
  parse: [Zi],
  serialize: (e) => `lch(${e.l !== void 0 ? e.l : "none"} ${e.c !== void 0 ? e.c : "none"} ${e.h !== void 0 ? e.h : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  interpolate: {
    h: {
      use: u,
      fixup: q
    },
    c: u,
    l: u,
    alpha: {
      use: u,
      fixup: P
    }
  },
  difference: { h: Ne },
  average: { h: D }
}, Ki = {
  ...Jt,
  mode: "lch65",
  parse: ["--lch-d65"],
  serialize: "--lch-d65",
  toMode: {
    lab65: (e) => j(e, "lab65"),
    rgb: (e) => Ie(j(e, "lab65"))
  },
  fromMode: {
    rgb: (e) => X(We(e), "lch65"),
    lab65: (e) => X(e, "lch65")
  },
  ranges: {
    l: [0, 100],
    c: [0, 150],
    h: [0, 360]
  }
}, sa = ({ l: e, u: t, v: r, alpha: i }) => {
  t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = Math.sqrt(t * t + r * r), n = {
    mode: "lchuv",
    l: e,
    c: a
  };
  return a && (n.h = $(Math.atan2(r, t) * 180 / Math.PI)), i !== void 0 && (n.alpha = i), n;
}, da = ({ l: e, c: t, h: r, alpha: i }) => {
  r === void 0 && (r = 0);
  let a = {
    mode: "luv",
    l: e,
    u: t ? t * Math.cos(r / 180 * Math.PI) : 0,
    v: t ? t * Math.sin(r / 180 * Math.PI) : 0
  };
  return i !== void 0 && (a.alpha = i), a;
}, ha = (e, t, r) => 4 * e / (e + 15 * t + 3 * r), ca = (e, t, r) => 9 * t / (e + 15 * t + 3 * r), Gi = ha(_.X, _.Y, _.Z), Qi = ca(_.X, _.Y, _.Z), en = (e) => e <= Xt ? De * e : 116 * Math.cbrt(e) - 16, At = ({ x: e, y: t, z: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = en(t / _.Y), n = ha(e, t, r), o = ca(e, t, r);
  !isFinite(n) || !isFinite(o) ? a = n = o = 0 : (n = 13 * a * (n - Gi), o = 13 * a * (o - Qi));
  let l = {
    mode: "luv",
    l: a,
    u: n,
    v: o
  };
  return i !== void 0 && (l.alpha = i), l;
}, tn = (e, t, r) => 4 * e / (e + 15 * t + 3 * r), rn = (e, t, r) => 9 * t / (e + 15 * t + 3 * r), an = tn(_.X, _.Y, _.Z), nn = rn(_.X, _.Y, _.Z), $t = ({ l: e, u: t, v: r, alpha: i }) => {
  if (e === void 0 && (e = 0), e === 0) return {
    mode: "xyz50",
    x: 0,
    y: 0,
    z: 0
  };
  t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = t / (13 * e) + an, n = r / (13 * e) + nn, o = _.Y * (e <= 8 ? e / De : Math.pow((e + 16) / 116, 3)), l = {
    mode: "xyz50",
    x: o * (9 * a) / (4 * n),
    y: o,
    z: o * (12 - 3 * a - 20 * n) / (4 * n)
  };
  return i !== void 0 && (l.alpha = i), l;
}, on = (e) => sa(At(be(e))), ln = (e) => me($t(da(e))), sn = {
  mode: "lchuv",
  toMode: {
    luv: da,
    rgb: ln
  },
  fromMode: {
    rgb: on,
    luv: sa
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
      use: u,
      fixup: q
    },
    c: u,
    l: u,
    alpha: {
      use: u,
      fixup: P
    }
  },
  difference: { h: Ne },
  average: { h: D }
}, dn = {
  ...re,
  mode: "lrgb",
  toMode: { rgb: ie },
  fromMode: { rgb: ae },
  parse: ["srgb-linear"],
  serialize: "srgb-linear"
}, hn = {
  mode: "luv",
  toMode: {
    xyz50: $t,
    rgb: (e) => me($t(e))
  },
  fromMode: {
    xyz50: At,
    rgb: (e) => At(be(e))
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
    l: u,
    u,
    v: u,
    alpha: {
      use: u,
      fixup: P
    }
  }
}, ua = ({ r: e, g: t, b: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = Math.cbrt(0.412221469470763 * e + 0.5363325372617348 * t + 0.0514459932675022 * r), n = Math.cbrt(0.2119034958178252 * e + 0.6806995506452344 * t + 0.1073969535369406 * r), o = Math.cbrt(0.0883024591900564 * e + 0.2817188391361215 * t + 0.6299787016738222 * r), l = {
    mode: "oklab",
    l: 0.210454268309314 * a + 0.7936177747023054 * n - 0.0040720430116193 * o,
    a: 1.9779985324311684 * a - 2.42859224204858 * n + 0.450593709617411 * o,
    b: 0.0259040424655478 * a + 0.7827717124575296 * n - 0.8086757549230774 * o
  };
  return i !== void 0 && (l.alpha = i), l;
}, Fe = (e) => {
  let t = ua(ae(e));
  return e.r === e.b && e.b === e.g && (t.a = t.b = 0), t;
}, ge = ({ l: e, a: t, b: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = Math.pow(e + 0.3963377773761749 * t + 0.2158037573099136 * r, 3), n = Math.pow(e - 0.1055613458156586 * t - 0.0638541728258133 * r, 3), o = Math.pow(e - 0.0894841775298119 * t - 1.2914855480194092 * r, 3), l = {
    mode: "lrgb",
    r: 4.076741636075957 * a - 3.3077115392580616 * n + 0.2309699031821044 * o,
    g: -1.2684379732850317 * a + 2.6097573492876887 * n - 0.3413193760026573 * o,
    b: -0.0041960761386756 * a - 0.7034186179359362 * n + 1.7076146940746117 * o
  };
  return i !== void 0 && (l.alpha = i), l;
}, Be = (e) => ie(ge(e));
function Tt(e) {
  const i = 1.170873786407767;
  return 0.5 * (i * e - 0.206 + Math.sqrt((i * e - 0.206) * (i * e - 0.206) + 4 * 0.03 * i * e));
}
function Ae(e) {
  return (e * e + 0.206 * e) / (1.206 / 1.03 * (e + 0.03));
}
function cn(e, t) {
  let r, i, a, n, o, l, s, f;
  -1.88170328 * e - 0.80936493 * t > 1 ? (r = 1.19086277, i = 1.76576728, a = 0.59662641, n = 0.75515197, o = 0.56771245, l = 4.0767416621, s = -3.3077115913, f = 0.2309699292) : 1.81444104 * e - 1.19445276 * t > 1 ? (r = 0.73956515, i = -0.45954404, a = 0.08285427, n = 0.1254107, o = 0.14503204, l = -1.2684380046, s = 2.6097574011, f = -0.3413193965) : (r = 1.35733652, i = -915799e-8, a = -1.1513021, n = -0.50559606, o = 692167e-8, l = -0.0041960863, s = -0.7034186147, f = 1.707614701);
  let c = r + i * e + a * t + n * e * e + o * e * t, h = 0.3963377774 * e + 0.2158037573 * t, v = -0.1055613458 * e - 0.0638541728 * t, m = -0.0894841775 * e - 1.291485548 * t;
  {
    let b = 1 + c * h, g = 1 + c * v, y = 1 + c * m, x = b * b * b, k = g * g * g, w = y * y * y, C = 3 * h * b * b, L = 3 * v * g * g, S = 3 * m * y * y, T = 6 * h * h * b, F = 6 * v * v * g, ne = 6 * m * m * y, K = l * x + s * k + f * w, Y = l * C + s * L + f * S, oe = l * T + s * F + f * ne;
    c = c - K * Y / (Y * Y - 0.5 * K * oe);
  }
  return c;
}
function Ut(e, t) {
  let r = cn(e, t), i = ge({
    l: 1,
    a: r * e,
    b: r * t
  }), a = Math.cbrt(1 / Math.max(i.r, i.g, i.b));
  return [a, a * r];
}
function un(e, t, r, i, a, n = null) {
  n || (n = Ut(e, t));
  let o;
  if ((r - a) * n[1] - (n[0] - a) * i <= 0) o = n[1] * a / (i * n[0] + n[1] * (a - r));
  else {
    o = n[1] * (a - 1) / (i * (n[0] - 1) + n[1] * (a - r));
    {
      let l = r - a, s = i, f = 0.3963377774 * e + 0.2158037573 * t, c = -0.1055613458 * e - 0.0638541728 * t, h = -0.0894841775 * e - 1.291485548 * t, v = l + s * f, m = l + s * c, b = l + s * h;
      {
        let g = a * (1 - o) + o * r, y = o * i, x = g + y * f, k = g + y * c, w = g + y * h, C = x * x * x, L = k * k * k, S = w * w * w, T = 3 * v * x * x, F = 3 * m * k * k, ne = 3 * b * w * w, K = 6 * v * v * x, Y = 6 * m * m * k, oe = 6 * b * b * w, or = 4.0767416621 * C - 3.3077115913 * L + 0.2309699292 * S - 1, Ye = 4.0767416621 * T - 3.3077115913 * F + 0.2309699292 * ne, Da = 4.0767416621 * K - 3.3077115913 * Y + 0.2309699292 * oe, lr = Ye / (Ye * Ye - 0.5 * or * Da), Ve = -or * lr, sr = -1.2684380046 * C + 2.6097574011 * L - 0.3413193965 * S - 1, Je = -1.2684380046 * T + 2.6097574011 * F - 0.3413193965 * ne, Fa = -1.2684380046 * K + 2.6097574011 * Y - 0.3413193965 * oe, dr = Je / (Je * Je - 0.5 * sr * Fa), Ue = -sr * dr, hr = -0.0041960863 * C - 0.7034186147 * L + 1.707614701 * S - 1, Ze = -0.0041960863 * T - 0.7034186147 * F + 1.707614701 * ne, Ba = -0.0041960863 * K - 0.7034186147 * Y + 1.707614701 * oe, cr = Ze / (Ze * Ze - 0.5 * hr * Ba), Ke = -hr * cr;
        Ve = lr >= 0 ? Ve : 1e6, Ue = dr >= 0 ? Ue : 1e6, Ke = cr >= 0 ? Ke : 1e6, o += Math.min(Ve, Math.min(Ue, Ke));
      }
    }
  }
  return o;
}
function Zt(e, t, r = null) {
  r || (r = Ut(e, t));
  let i = r[0], a = r[1];
  return [a / i, a / (1 - i)];
}
function fa(e, t, r) {
  let i = Ut(t, r), a = un(t, r, e, 1, e, i), n = Zt(t, r, i), o = 0.11516993 + 1 / (7.4477897 + 4.1590124 * r + t * (-2.19557347 + 1.75198401 * r + t * (-2.13704948 - 10.02301043 * r + t * (-4.24894561 + 5.38770819 * r + 4.69891013 * t)))), l = 0.11239642 + 1 / (1.6132032 - 0.68124379 * r + t * (0.40370612 + 0.90148123 * r + t * (-0.27087943 + 0.6122399 * r + t * (299215e-8 - 0.45399568 * r - 0.14661872 * t)))), s = a / Math.min(e * n[0], (1 - e) * n[1]), f = e * o, c = (1 - e) * l, h = 0.9 * s * Math.sqrt(Math.sqrt(1 / (1 / (f * f * f * f) + 1 / (c * c * c * c))));
  return f = e * 0.4, c = (1 - e) * 0.8, [
    Math.sqrt(1 / (1 / (f * f) + 1 / (c * c))),
    h,
    a
  ];
}
function _r(e) {
  const t = e.l !== void 0 ? e.l : 0, r = e.a !== void 0 ? e.a : 0, i = e.b !== void 0 ? e.b : 0, a = {
    mode: "okhsl",
    l: Tt(t)
  };
  e.alpha !== void 0 && (a.alpha = e.alpha);
  let n = Math.sqrt(r * r + i * i);
  if (!n)
    return a.s = 0, a;
  let [o, l, s] = fa(t, r / n, i / n), f;
  if (n < l) {
    let c = 0, h = 0.8 * o, v = 1 - h / l;
    f = (n - c) / (h + v * (n - c)) * 0.8;
  } else {
    let c = l, h = 0.2 * l * l * 1.25 * 1.25 / o, v = 1 - h / (s - l);
    f = 0.8 + 0.2 * ((n - c) / (h + v * (n - c)));
  }
  return f && (a.s = f, a.h = $(Math.atan2(i, r) * 180 / Math.PI)), a;
}
function Pr(e) {
  let t = e.h !== void 0 ? e.h : 0, r = e.s !== void 0 ? e.s : 0, i = e.l !== void 0 ? e.l : 0;
  const a = {
    mode: "oklab",
    l: Ae(i)
  };
  if (e.alpha !== void 0 && (a.alpha = e.alpha), !r || i === 1)
    return a.a = a.b = 0, a;
  let n = Math.cos(t / 180 * Math.PI), o = Math.sin(t / 180 * Math.PI), [l, s, f] = fa(a.l, n, o), c, h, v, m;
  r < 0.8 ? (c = 1.25 * r, h = 0, v = 0.8 * l, m = 1 - v / s) : (c = 5 * (r - 0.8), h = s, v = 0.2 * s * s * 1.25 * 1.25 / l, m = 1 - v / (f - s));
  let b = h + c * v / (1 - m * c);
  return a.a = b * n, a.b = b * o, a;
}
var fn = {
  ...Kr,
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
    oklab: _r,
    rgb: (e) => _r(Fe(e))
  },
  toMode: {
    oklab: Pr,
    rgb: (e) => Be(Pr(e))
  }
};
function Sr(e) {
  let t = e.l !== void 0 ? e.l : 0, r = e.a !== void 0 ? e.a : 0, i = e.b !== void 0 ? e.b : 0, a = Math.sqrt(r * r + i * i), n = a ? r / a : 1, o = a ? i / a : 1, [l, s] = Zt(n, o), f = 0.5, c = 1 - f / l, h = s / (a + t * s), v = h * t, m = h * a, b = Ae(v), g = m * b / v, y = ge({
    l: b,
    a: n * g,
    b: o * g
  }), x = Math.cbrt(1 / Math.max(y.r, y.g, y.b, 0));
  t = t / x, a = a / x * Tt(t) / t, t = Tt(t);
  const k = {
    mode: "okhsv",
    s: a ? (f + s) * m / (s * f + s * c * m) : 0,
    v: t ? t / v : 0
  };
  return k.s && (k.h = $(Math.atan2(i, r) * 180 / Math.PI)), e.alpha !== void 0 && (k.alpha = e.alpha), k;
}
function zr(e) {
  const t = { mode: "oklab" };
  e.alpha !== void 0 && (t.alpha = e.alpha);
  const r = e.h !== void 0 ? e.h : 0, i = e.s !== void 0 ? e.s : 0, a = e.v !== void 0 ? e.v : 0, n = Math.cos(r / 180 * Math.PI), o = Math.sin(r / 180 * Math.PI), [l, s] = Zt(n, o), f = 0.5, c = 1 - f / l, h = 1 - i * f / (f + s - s * c * i), v = i * s * f / (f + s - s * c * i), m = Ae(h), b = v * m / h, g = ge({
    l: m,
    a: n * b,
    b: o * b
  }), y = Math.cbrt(1 / Math.max(g.r, g.g, g.b, 0)), x = Ae(a * h), k = v * x / h;
  return t.l = x * y, t.a = k * n * y, t.b = k * o * y, t;
}
var pn = {
  ...ea,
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
    oklab: Sr,
    rgb: (e) => Sr(Fe(e))
  },
  toMode: {
    oklab: zr,
    rgb: (e) => Be(zr(e))
  }
};
function vn(e, t) {
  if (!t || t[0] !== "oklab") return;
  const r = { mode: "oklab" }, [, i, a, n, o] = t;
  if (!(i.type === d.Hue || a.type === d.Hue || n.type === d.Hue))
    return i.type !== d.None && (r.l = Math.min(Math.max(0, i.type === d.Number ? i.value : i.value / 100), 1)), a.type !== d.None && (r.a = a.type === d.Number ? a.value : a.value * 0.4 / 100), n.type !== d.None && (r.b = n.type === d.Number ? n.value : n.value * 0.4 / 100), o.type !== d.None && (r.alpha = Math.min(1, Math.max(0, o.type === d.Number ? o.value : o.value / 100))), r;
}
var mn = {
  ...Vt,
  mode: "oklab",
  toMode: {
    lrgb: ge,
    rgb: Be
  },
  fromMode: {
    lrgb: ua,
    rgb: Fe
  },
  ranges: {
    l: [0, 1],
    a: [-0.4, 0.4],
    b: [-0.4, 0.4]
  },
  parse: [vn],
  serialize: (e) => `oklab(${e.l !== void 0 ? e.l : "none"} ${e.a !== void 0 ? e.a : "none"} ${e.b !== void 0 ? e.b : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`
};
function bn(e, t) {
  if (!t || t[0] !== "oklch") return;
  const r = { mode: "oklch" }, [, i, a, n, o] = t;
  if (i.type !== d.None) {
    if (i.type === d.Hue) return;
    r.l = Math.min(Math.max(0, i.type === d.Number ? i.value : i.value / 100), 1);
  }
  if (a.type !== d.None && (r.c = Math.max(0, a.type === d.Number ? a.value : a.value * 0.4 / 100)), n.type !== d.None) {
    if (n.type === d.Percentage) return;
    r.h = n.value;
  }
  return o.type !== d.None && (r.alpha = Math.min(1, Math.max(0, o.type === d.Number ? o.value : o.value / 100))), r;
}
var gn = {
  ...Jt,
  mode: "oklch",
  toMode: {
    oklab: (e) => j(e, "oklab"),
    rgb: (e) => Be(j(e, "oklab"))
  },
  fromMode: {
    rgb: (e) => X(Fe(e), "oklch"),
    oklab: (e) => X(e, "oklch")
  },
  parse: [bn],
  serialize: (e) => `oklch(${e.l !== void 0 ? e.l : "none"} ${e.c !== void 0 ? e.c : "none"} ${e.h !== void 0 ? e.h : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  ranges: {
    l: [0, 1],
    c: [0, 0.4],
    h: [0, 360]
  }
}, Ar = (e) => {
  let { r: t, g: r, b: i, alpha: a } = ae(e), n = {
    mode: "xyz65",
    x: 0.486570948648216 * t + 0.265667693169093 * r + 0.1982172852343625 * i,
    y: 0.2289745640697487 * t + 0.6917385218365062 * r + 0.079286914093745 * i,
    z: 0 * t + 0.0451133818589026 * r + 1.043944368900976 * i
  };
  return a !== void 0 && (n.alpha = a), n;
}, $r = ({ x: e, y: t, z: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = ie({
    r: e * 2.4934969119414263 - t * 0.9313836179191242 - 0.402710784450717 * r,
    g: e * -0.8294889695615749 + t * 1.7626640603183465 + 0.0236246858419436 * r,
    b: e * 0.0358458302437845 - t * 0.0761723892680418 + 0.9568845240076871 * r
  }, "p3");
  return i !== void 0 && (a.alpha = i), a;
}, yn = {
  ...re,
  mode: "p3",
  parse: ["display-p3"],
  serialize: "display-p3",
  fromMode: {
    rgb: (e) => $r(U(e)),
    xyz65: $r
  },
  toMode: {
    rgb: (e) => Z(Ar(e)),
    xyz65: Ar
  }
}, pt = (e) => {
  let t = Math.abs(e);
  return t >= 1 / 512 ? Math.sign(e) * Math.pow(t, 1 / 1.8) : 16 * e;
}, Tr = ({ x: e, y: t, z: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = {
    mode: "prophoto",
    r: pt(e * 1.3457868816471585 - t * 0.2555720873797946 - 0.0511018649755453 * r),
    g: pt(e * -0.5446307051249019 + t * 1.5082477428451466 + 0.0205274474364214 * r),
    b: pt(e * 0 + t * 0 + 1.2119675456389452 * r)
  };
  return i !== void 0 && (a.alpha = i), a;
}, vt = (e = 0) => {
  let t = Math.abs(e);
  return t >= 0.03125 ? Math.sign(e) * Math.pow(t, 1.8) : e / 16;
}, Er = (e) => {
  let t = vt(e.r), r = vt(e.g), i = vt(e.b), a = {
    mode: "xyz50",
    x: 0.7977666449006423 * t + 0.1351812974005331 * r + 0.0313477341283922 * i,
    y: 0.2880748288194013 * t + 0.7118352342418731 * r + 899369387256e-16 * i,
    z: 0 * t + 0 * r + 0.8251046025104602 * i
  };
  return e.alpha !== void 0 && (a.alpha = e.alpha), a;
}, Mn = {
  ...re,
  mode: "prophoto",
  parse: ["prophoto-rgb"],
  serialize: "prophoto-rgb",
  fromMode: {
    xyz50: Tr,
    rgb: (e) => Tr(be(e))
  },
  toMode: {
    xyz50: Er,
    rgb: (e) => me(Er(e))
  }
}, wn = 1.09929682680944, xn = 0.018053968510807, mt = (e) => {
  const t = Math.abs(e);
  return t > xn ? (Math.sign(e) || 1) * (wn * Math.pow(t, 0.45) - 0.09929682680944008) : 4.5 * e;
}, Cr = ({ x: e, y: t, z: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let a = {
    mode: "rec2020",
    r: mt(e * 1.7166511879712683 - t * 0.3556707837763925 - 0.2533662813736599 * r),
    g: mt(e * -0.6666843518324893 + t * 1.6164812366349395 + 0.0157685458139111 * r),
    b: mt(e * 0.0176398574453108 - t * 0.0427706132578085 + 0.9421031212354739 * r)
  };
  return i !== void 0 && (a.alpha = i), a;
}, Lr = 1.09929682680944, kn = 0.018053968510807, bt = (e = 0) => {
  let t = Math.abs(e);
  return t < kn * 4.5 ? e / 4.5 : (Math.sign(e) || 1) * Math.pow((t + Lr - 1) / Lr, 1 / 0.45);
}, Nr = (e) => {
  let t = bt(e.r), r = bt(e.g), i = bt(e.b), a = {
    mode: "xyz65",
    x: 0.6369580483012911 * t + 0.1446169035862083 * r + 0.1688809751641721 * i,
    y: 0.262700212011267 * t + 0.6779980715188708 * r + 0.059301716469862 * i,
    z: 0 * t + 0.0280726930490874 * r + 1.0609850577107909 * i
  };
  return e.alpha !== void 0 && (a.alpha = e.alpha), a;
}, _n = {
  ...re,
  mode: "rec2020",
  fromMode: {
    xyz65: Cr,
    rgb: (e) => Cr(U(e))
  },
  toMode: {
    xyz65: Nr,
    rgb: (e) => Z(Nr(e))
  },
  parse: ["rec2020"],
  serialize: "rec2020"
}, J = 0.0037930732552754493, pa = Math.cbrt(J), gt = (e) => Math.cbrt(e) - pa, Pn = (e) => {
  const { r: t, g: r, b: i, alpha: a } = ae(e), n = gt(0.3 * t + 0.622 * r + 0.078 * i + J), o = gt(0.23 * t + 0.692 * r + 0.078 * i + J), l = gt(0.2434226892454782 * t + 0.2047674442449682 * r + 0.5518098665095535 * i + J), s = {
    mode: "xyb",
    x: (n - o) / 2,
    y: (n + o) / 2,
    b: l - (n + o) / 2
  };
  return a !== void 0 && (s.alpha = a), s;
}, yt = (e) => Math.pow(e + pa, 3), Sn = ({ x: e, y: t, b: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  const a = yt(e + t) - J, n = yt(t - e) - J, o = yt(r + t) - J, l = ie({
    r: 11.031566904639861 * a - 9.866943908131562 * n - 0.16462299650829934 * o,
    g: -3.2541473810744237 * a + 4.418770377582723 * n - 0.16462299650829934 * o,
    b: -3.6588512867136815 * a + 2.7129230459360922 * n + 1.9459282407775895 * o
  });
  return i !== void 0 && (l.alpha = i), l;
}, zn = {
  mode: "xyb",
  channels: [
    "x",
    "y",
    "b",
    "alpha"
  ],
  parse: ["--xyb"],
  serialize: "--xyb",
  toMode: { rgb: Sn },
  fromMode: { rgb: Pn },
  ranges: {
    x: [-0.0154, 0.0281],
    y: [0, 0.8453],
    b: [-0.2778, 0.388]
  },
  interpolate: {
    x: u,
    y: u,
    b: u,
    alpha: {
      use: u,
      fixup: P
    }
  }
}, An = {
  mode: "xyz50",
  parse: ["xyz-d50"],
  serialize: "xyz-d50",
  toMode: {
    rgb: me,
    lab: Yt
  },
  fromMode: {
    rgb: be,
    lab: jt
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
    x: u,
    y: u,
    z: u,
    alpha: {
      use: u,
      fixup: P
    }
  }
}, $n = (e) => {
  let { x: t, y: r, z: i, alpha: a } = e;
  t === void 0 && (t = 0), r === void 0 && (r = 0), i === void 0 && (i = 0);
  let n = {
    mode: "xyz50",
    x: 1.0479298208405488 * t + 0.0229467933410191 * r - 0.0501922295431356 * i,
    y: 0.0296278156881593 * t + 0.990434484573249 * r - 0.0170738250293851 * i,
    z: -0.0092430581525912 * t + 0.0150551448965779 * r + 0.7518742899580008 * i
  };
  return a !== void 0 && (n.alpha = a), n;
}, Tn = (e) => {
  let { x: t, y: r, z: i, alpha: a } = e;
  t === void 0 && (t = 0), r === void 0 && (r = 0), i === void 0 && (i = 0);
  let n = {
    mode: "xyz65",
    x: 0.9554734527042182 * t - 0.0230985368742614 * r + 0.0632593086610217 * i,
    y: -0.0283697069632081 * t + 1.0099954580058226 * r + 0.021041398966943 * i,
    z: 0.0123140016883199 * t - 0.0205076964334779 * r + 1.3303659366080753 * i
  };
  return a !== void 0 && (n.alpha = a), n;
}, En = {
  mode: "xyz65",
  toMode: {
    rgb: Z,
    xyz50: $n
  },
  fromMode: {
    rgb: U,
    xyz50: Tn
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
    x: u,
    y: u,
    z: u,
    alpha: {
      use: u,
      fixup: P
    }
  }
}, Cn = ({ r: e, g: t, b: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  const a = {
    mode: "yiq",
    y: 0.29889531 * e + 0.58662247 * t + 0.11448223 * r,
    i: 0.59597799 * e - 0.2741761 * t - 0.32180189 * r,
    q: 0.21147017 * e - 0.52261711 * t + 0.31114694 * r
  };
  return i !== void 0 && (a.alpha = i), a;
}, Ln = ({ y: e, i: t, q: r, alpha: i }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  const a = {
    mode: "rgb",
    r: e + 0.95608445 * t + 0.6208885 * r,
    g: e - 0.27137664 * t - 0.6486059 * r,
    b: e - 1.10561724 * t + 1.70250126 * r
  };
  return i !== void 0 && (a.alpha = i), a;
}, Nn = {
  mode: "yiq",
  toMode: { rgb: Ln },
  fromMode: { rgb: Cn },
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
    y: u,
    i: u,
    q: u,
    alpha: {
      use: u,
      fixup: P
    }
  }
}, In = (e, t) => Math.round(e * (t = Math.pow(10, t))) / t, Wn = (e = 4) => (t) => typeof t == "number" ? In(t, e) : t, Bo = Wn(2), Rn = (e) => Math.max(0, Math.min(1, e || 0)), Mt = (e) => Math.round(Rn(e) * 255), Hn = Ft("rgb"), Xo = Ft("hsl"), On = (e) => {
  if (e === void 0) return;
  let t = Mt(e.r), r = Mt(e.g), i = Mt(e.b);
  return "#" + (1 << 24 | t << 16 | r << 8 | i).toString(16).slice(1);
}, Xe = (e) => On(Hn(e)), jo = M(yi), Yo = M(Si), Vo = M(zi), Jo = M(Ai), Uo = M(Ei), Zo = M(Kr), Ko = M(ea), Go = M(Di), Qo = M(Fi), el = M(Yi), tl = M(Vi), rl = M(Vt), al = M(Ui), il = M(Jt), nl = M(Ki), ol = M(sn), ll = M(dn), sl = M(hn), dl = M(fn), hl = M(pn), cl = M(mn), ue = M(gn), ul = M(yn), fl = M(Mn), pl = M(_n), vl = M(re), ml = M(zn), bl = M(An), gl = M(En), yl = M(Nn), va = (e, t = "l") => e.sort((r, i) => Math.sign(ue({
  mode: "rgb",
  r: r[0],
  g: r[1],
  b: r[2]
})?.[t] - ue({
  mode: "rgb",
  r: i[0],
  g: i[1],
  b: i[2]
})?.[t]) || 0), Kt = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1], e[2] - t[2]), qn = (e, t) => {
  let r = Array.from({ length: t.length }, () => ({
    points: [],
    mean: null
  }));
  return e.forEach((i) => {
    let a = 1e4, n = 0;
    t.forEach((o, l) => {
      const s = Kt(i, o);
      (typeof a > "u" || a > s) && (a = s, n = l);
    }), r[n].points.push(i);
  }), r;
}, Dn = (e) => e?.length > 0 ? e.reduce((t, r) => [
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
], Fn = (e, t) => {
  let r = va(Bn(e, t));
  const i = 10;
  for (let a = 0; a < i; a++) {
    const n = qn(e, r).map((o) => o.points.length > 0 ? Dn(o.points) : null);
    if (n.every((o, l) => o && Kt(o, r[l]) < 1e-3)) break;
    r = n;
  }
  return r;
}, Bn = (e, t) => {
  const r = [e[Math.floor(Math.random() * e.length)]];
  for (; r.length < t; ) {
    const i = e.map((s) => Math.min(...r.map((f) => Kt(s, f)))), a = i.reduce((s, f) => s + f, 0), n = i.map((s) => s / a);
    let o = 0;
    const l = Math.random();
    for (let s = 0; s < n.length; s++)
      if (o += n[s], l < o) {
        r.push(e[s]);
        break;
      }
  }
  return r;
}, Xn = 16, wt = 0.125, jn = async (e) => {
  const t = e instanceof Blob || e instanceof File ? e : await fetch(e)?.then?.((i) => i?.blob?.()), r = await createImageBitmap(t);
  try {
    const i = Math.max(1, Math.round(r.width * wt)), a = Math.max(1, Math.round(r.height * wt)), n = (typeof OffscreenCanvas == "function" ? new OffscreenCanvas(i, a) : Object.assign(document.createElement("canvas"), {
      width: i,
      height: a
    })).getContext("2d");
    n && (n.filter = `blur(${Math.max(1, Math.round(Xn * wt))}px)`, n.drawImage(r, 0, 0, i, a));
    const o = n?.getImageData?.(0, 0, i, a, {
      storageFormat: "float32",
      pixelFormat: "rgba-float32",
      colorSpace: "srgb"
    })?.data;
    if (!o) return [];
    const l = i * a || 0, s = 1 / 255, f = [];
    for (let c = 0; c < l; c++) {
      const h = c * 4;
      f.push(o instanceof Float32Array || o instanceof Float16Array ? [
        o?.[h + 0] || 0,
        o?.[h + 1] || 0,
        o?.[h + 2] || 0
      ] : [
        (o?.[h + 0] || 0) * s,
        (o?.[h + 1] || 0) * s,
        (o?.[h + 2] || 0) * s
      ]);
    }
    return f;
  } finally {
    r.close?.();
  }
}, Yn = async (e) => {
  const t = await jn(e);
  return va(Fn(t, 4), "h");
}, Vn = "rs-wallpaper-theme", Jn = "rs-wallpaper-primary", Un = "rs-wallpaper-theme-src", Gt = Vn, Zn = Jn, Ir = Un, Qt = 0.52, Kn = 0.025, he = {
  underlying: "#16161a",
  contrast: "#f7f7f8"
}, I = null, Gn = 0.03, Qn = [
  ["--color-primary", "primary"],
  ["--color-secondary", "secondary"],
  ["--color-tertiary", "tertiary"],
  ["--wf-md-primary", "primary"],
  ["--wf-md-seed", "primary"],
  ["--primary", "primary"],
  ["--secondary", "secondary"],
  ["--tertiary", "tertiary"]
], eo = "body, html, .wf-demo-root, ui-window, .view-explorer, [data-view='explorer'], .view-viewer, [data-view='viewer'], .view-settings, [data-view='settings'], .cw-network-view, .cw-network-view-host", ma = () => {
  if (typeof document > "u") return [];
  const e = /* @__PURE__ */ new Set();
  return document.querySelectorAll(eo).forEach((t) => e.add(t)), [...e];
}, Et = (e, t, r) => Math.min(r, Math.max(t, e)), to = {
  light: {
    lMin: 0.36,
    lMax: 0.6,
    cMax: 0.16
  },
  dark: {
    lMin: 0.58,
    lMax: 0.84,
    cMax: 0.16
  }
}, ba = () => {
  try {
    if (typeof document < "u") {
      const e = document.documentElement, t = String(e.dataset.theme || e.getAttribute("data-theme") || "").trim().toLowerCase();
      if (t === "light" || t === "dark") return t;
      const r = String(getComputedStyle(e).colorScheme || "").toLowerCase(), i = r.includes("dark"), a = r.includes("light");
      if (i && !a) return "dark";
      if (a && !i) return "light";
    }
    return globalThis.matchMedia?.("(prefers-color-scheme: dark)")?.matches ? "dark" : "light";
  } catch {
    return "light";
  }
}, xt = (e, t = ba()) => {
  const r = String(e || "").trim();
  if (!/^#[0-9a-f]{6}$/i.test(r)) return r;
  const i = ue(Bt(r));
  if (!i) return r;
  const a = to[t], n = Et(Number(i.l ?? 0.5), a.lMin, a.lMax), o = Et(Number(i.c ?? 0), 0, a.cMax), l = Number.isFinite(Number(i.h)) ? Number(i.h) : 0;
  return Xe({
    mode: "oklch",
    l: n,
    c: o,
    h: l
  }) || r;
}, Wr = (e, t, r, i) => Xe({
  mode: "oklch",
  l: e,
  c: t,
  h: r
}) || i, ro = (e) => {
  const [t, r, i] = e;
  if (![
    t,
    r,
    i
  ].every((o) => Number.isFinite(o))) return null;
  const a = Xe({
    mode: "rgb",
    r: t,
    g: r,
    b: i
  });
  if (!a) return null;
  const n = ue({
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
}, ao = (e) => ue(e)?.l ?? 0.4, io = (e) => e ? {
  shadow: "rgb(0 0 0 / 0.88)",
  glow: "rgb(0 0 0 / 0.45)"
} : {
  shadow: "rgb(255 255 255 / 0.72)",
  glow: "rgb(255 255 255 / 0.35)"
}, er = (e) => Number.isFinite(e) && e >= Gn && e <= 1, no = (e, t) => {
  if (!e.length && t == null) return { ...he };
  const r = e.map((c) => c.l).sort((c, h) => c - h), i = e.length ? e.reduce((c, h) => c + h.l, 0) / e.length : t, a = r.length ? r[Math.floor(r.length / 2)] : i, n = Et(t != null && er(t) ? t : Math.max(i, a), 0.08, 0.94), o = e.length ? [...e].sort((c, h) => c.c - h.c || Math.abs(c.l - n) - Math.abs(h.l - n))[0] : null, l = o ? Math.min(Kn, Math.max(0, o.c * 0.2)) : 0, s = o?.h || 0, f = n < Qt;
  return {
    underlying: Wr(n, l, s, f ? he.underlying : "#e8e6e2"),
    contrast: Wr(f ? 0.93 : 0.16, 8e-3, s, f ? he.contrast : "#141416")
  };
}, oo = async (e) => {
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
    let s = 0, f = 0;
    for (let h = 0; h < l.length; h += 16) {
      if ((l[h + 3] ?? 255) < 16) continue;
      const v = l[h] / 255, m = l[h + 1] / 255, b = l[h + 2] / 255;
      s += 0.2126 * v + 0.7152 * m + 0.0722 * b, f++;
    }
    if (f < 8) return null;
    const c = s / f;
    return er(c) ? c : null;
  } catch {
    return null;
  }
}, lo = (e) => e <= Qt ? { ...he } : {
  underlying: "#e8e6e2",
  contrast: "#141416"
}, so = (e) => !!(e.underlying && e.contrast), ho = (e, t) => {
  const r = e.map(ro).filter(Boolean);
  if (!r.length) return null;
  const i = r.filter((h) => h.l >= 0.18 && h.l <= 0.88 && h.c >= 0.02).sort((h, v) => v.c - h.c || Math.abs(v.l - 0.55) - Math.abs(h.l - 0.55)), a = i.length ? i : [...r].sort((h, v) => v.c - h.c), n = a[0];
  if (!n) return null;
  const o = (h, v) => {
    const m = Math.abs(h - v) % 360;
    return m > 180 ? 360 - m : m;
  }, l = (h) => {
    const v = a.filter((m) => !h.includes(m));
    if (!v.length) {
      const m = h[h.length - 1] ?? n, b = Xe({
        mode: "oklch",
        l: Math.min(0.85, Math.max(0.2, m.l + (h.length === 1 ? -0.12 : 0.1))),
        c: Math.max(0.04, m.c * 0.85),
        h: m.h
      });
      return {
        ...m,
        hex: b || m.hex,
        l: m.l
      };
    }
    return [...v].sort((m, b) => Math.min(...h.map((g) => o(b.h, g.h))) - Math.min(...h.map((g) => o(m.h, g.h))) || b.c - m.c)[0] ?? v[0];
  }, s = l([n]), f = l([n, s]), c = no(r, t);
  return {
    primary: n.hex,
    secondary: s.hex,
    tertiary: f.hex,
    ...c
  };
}, ga = () => {
  const e = /* @__PURE__ */ new Set();
  return e.add(document.documentElement), document.querySelectorAll(".env-shell-root, .wf-demo-root, ui-window").forEach((t) => e.add(t)), [...e];
}, co = () => {
  if (typeof document > "u") return !0;
  const e = String(document.documentElement.dataset.colorSource || "");
  return e ? e === "wallpaper" || e === "speed-dial" || e === "system-wallpaper" : !0;
}, V = (e) => !!Bt(e), Ct = (e, t = []) => {
  if (typeof document > "u") return;
  const r = ao(e.underlying) < Qt, { shadow: i, glow: a } = io(r), n = new Set(ga());
  for (const o of t) n.add(o);
  if (V(e.underlying) && V(e.contrast) && V(i) && V(a)) {
    se("--wallpaper-underlying-color", e.underlying), se("--wallpaper-contrast-color", e.contrast), se("--env-launcher-fg", e.contrast), se("--env-launcher-fg-shadow", i), se("--env-launcher-fg-glow", a);
    for (const o of n)
      H(o, "--wallpaper-underlying-color", e.underlying), H(o, "--wallpaper-contrast-color", e.contrast), H(o, "--env-launcher-fg", e.contrast), H(o, "--env-launcher-fg-shadow", i), H(o, "--env-launcher-fg-glow", a);
    for (const o of ma())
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
}, uo = (e) => {
  try {
    const t = $e();
    if (!t) return;
    localStorage.setItem(Gt, JSON.stringify({
      ...t,
      underlying: e.underlying,
      contrast: e.contrast
    }));
  } catch {
  }
}, fo = (e, t = []) => {
  if (!er(e))
    return I ? (Ct(I, t), I) : { ...he };
  const r = lo(e);
  return I = r, Ct(r, t), uo(r), r;
}, ke = (e) => {
  const t = I ? {
    ...e,
    ...I
  } : e;
  try {
    localStorage.setItem(Gt, JSON.stringify(t)), localStorage.setItem(Zn, t.primary);
  } catch {
  }
  if (so(t) && Ct(t), !co()) return;
  const r = ba(), i = {
    ...t,
    primary: xt(t.primary, r),
    secondary: xt(t.secondary, r),
    tertiary: xt(t.tertiary, r)
  };
  for (const a of ga()) {
    for (const [n, o] of Qn) H(a, n, i[o]);
    a.style.removeProperty("--base-color");
  }
  if (V(i.primary) && V(i.secondary) && V(i.tertiary)) {
    for (const a of ma())
      H(a, "--color-primary", i.primary), a.style.removeProperty("--base-color"), H(a, "--color-secondary", i.secondary), H(a, "--color-tertiary", i.tertiary);
    document.dispatchEvent(new CustomEvent("u2-theme-change", { detail: {
      source: "wallpaper",
      seeds: i
    } }));
  }
}, $e = () => {
  try {
    const e = localStorage.getItem(Gt);
    if (!e) return null;
    const t = JSON.parse(e);
    return !t?.primary || !t?.secondary || !t?.tertiary ? null : t;
  } catch {
    return null;
  }
}, ya = async (e, t) => {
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
  const i = await oo(e);
  if (i != null && fo(i), !t?.force) try {
    if (localStorage.getItem(Ir) === r) {
      const a = $e();
      if (a)
        return ke(a), I ? {
          ...a,
          ...I
        } : a;
    }
  } catch {
  }
  try {
    const a = await Yn(e), n = ho(a, i ?? void 0);
    if (!n) return null;
    ke(n);
    try {
      localStorage.setItem(Ir, r);
    } catch {
    }
    return I ? {
      ...n,
      ...I
    } : n;
  } catch (a) {
    console.warn("[fest/image] applyThemeFromWallpaper failed", a);
    const n = $e();
    return n ? (ke(n), n) : null;
  }
}, po = () => {
  const e = $e();
  return e && ke(e), e;
}, Ma = "rs-wallpaper-image", wa = "rs-wallpaper-layout", E = "/assets/wallpaper.jpg", tr = "/assets/user-wallpaper", xa = "cwsp-user-wallpaper", ka = "idb:rs-wallpaper", vo = "cwsp-wallpaper-v1", te = "blobs", Lt = "current", _a = 512e3, rr = '[data-app-layer="canvas"] canvas[is="ui-canvas"], [data-app-layer="canvas"] canvas.ui-canvas', mo = rr + ', canvas[slot="backdrop"][is="ui-canvas"]', Nt = 4096, Pa = 8388608, Rr = 32, Sa = Math.PI / 2, R = null, A = 0, B = null, It, bo = /* @__PURE__ */ Symbol.for("image.canvas.blob"), go = /* @__PURE__ */ Symbol.for("image.canvas.delayed"), yo = /* @__PURE__ */ Symbol.for("image.canvas.scheduler"), Mo = /* @__PURE__ */ Symbol.for("image.canvas.failedWallpaperSrc"), wo = /* @__PURE__ */ Symbol.for("image.canvas.bindCache"), ye = globalThis, kt = ye[bo] ??= /* @__PURE__ */ new WeakMap(), xo = ye[go] ??= /* @__PURE__ */ new Map(), Ml = ye[yo] ??= ja(), O = ye[Mo] ??= /* @__PURE__ */ new Set(), Hr = ye[wo] ??= /* @__PURE__ */ new WeakMap(), Q = () => Ya?.[Xa()] ?? 0, za = (e) => e.naturalWidth || e.width || 1, Aa = (e) => e.naturalHeight || e.height || 1, Te = (e) => e.startsWith("idb:"), $a = (e) => /^(data|blob):/i.test(e), ar = (e) => /^blob:/i.test(e) || /^data:/i.test(e) && (!/^data:image\//i.test(e) || e.length > _a), fe = () => {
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
}, Me = () => {
  try {
    return localStorage.getItem(Ma)?.trim() || E;
  } catch {
    return E;
  }
}, Ee = (e) => {
  if (/^blob:/i.test(e)) return !1;
  try {
    return localStorage.setItem(Ma, e), !0;
  } catch {
    return !1;
  }
}, Ta = () => {
  if (A += 1, R) try {
    URL.revokeObjectURL(R);
  } catch {
  }
  R = null, B = null;
}, Ea = (e, t) => t !== A ? null : (R || (R = URL.createObjectURL(e)), R), Ca = () => new Promise((e, t) => {
  if (typeof indexedDB > "u") {
    t(/* @__PURE__ */ new Error("IndexedDB unavailable"));
    return;
  }
  const r = indexedDB.open(vo, 1);
  r.onupgradeneeded = () => {
    const i = r.result;
    i.objectStoreNames.contains(te) || i.createObjectStore(te);
  }, r.onsuccess = () => e(r.result), r.onerror = () => t(r.error || /* @__PURE__ */ new Error("IndexedDB open failed"));
}), La = async (e) => {
  const t = await Ca();
  try {
    await new Promise((r, i) => {
      const a = t.transaction(te, "readwrite"), n = a.objectStore(te);
      a.oncomplete = () => r(), a.onerror = a.onabort = () => {
        i(a.error || /* @__PURE__ */ new Error("IndexedDB write failed"));
      }, e ? n.put(e, Lt) : n.delete(Lt);
    });
  } finally {
    t.close();
  }
}, ir = async () => {
  const e = await Ca();
  try {
    return await new Promise((t, r) => {
      const i = e.transaction(te, "readonly"), a = i.objectStore(te).get(Lt);
      a.onsuccess = () => {
        t(a.result instanceof Blob ? a.result : null);
      }, a.onerror = i.onabort = () => {
        r(a.error || i.error || /* @__PURE__ */ new Error("IndexedDB read failed"));
      };
    });
  } finally {
    e.close();
  }
}, Na = async (e) => {
  if (typeof caches > "u" || e.size <= 0) return;
  const t = await caches.open(xa), r = e.type.startsWith("image/") ? e.type : "image/jpeg";
  await t.put(new Request(tr), new Response(e, { headers: { "Content-Type": r } }));
}, ko = async () => {
  typeof caches > "u" || await (await caches.open(xa)).delete(new Request(tr));
}, pe = async () => {
  if (R) return R;
  const e = Me();
  if (Te(e) || ar(e)) {
    const t = A;
    try {
      const r = await ir();
      if (t !== A) return pe();
      const i = r ? Ea(r, t) : null;
      if (i)
        return Te(e) || Ee(ka), i;
    } catch (r) {
      if (t !== A) return pe();
      console.warn("[fest/image] wallpaper IndexedDB restore failed", r);
    }
    return fe() ? "" : E;
  }
  return e === E && fe() ? "" : e;
}, wl = () => Me(), _o = () => {
  if (B) return B;
  const e = A;
  return B = (async () => {
    const t = Me();
    if (Te(t) || ar(t)) {
      const a = await ir();
      if (!a || e !== A) return null;
      Na(a).catch(() => {
      });
      const n = Ea(a, e);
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
    return e !== A || !i.size || i.type && !i.type.startsWith("image/") ? null : {
      url: t,
      blob: i
    };
  })().catch((t) => (console.warn("[fest/image] wallpaper warm-up failed", t), null)), B;
}, Po = async (e) => {
  if (!B || !e) return null;
  const t = await B;
  return t && (t.url === e || t.url === e.split("#")[0]) ? t.blob : null;
}, ve = (e, t) => {
  const r = String(t);
  e.getAttribute("data-orient") !== r && e.setAttribute("data-orient", r), e.getAttribute("orient") !== r && e.setAttribute("orient", r), e.style.setProperty("--orient", r);
}, So = (e) => {
  const t = () => {
    const r = Q();
    ve(e, r), e.orient = r;
  };
  return t(), Va(t);
}, xl = () => {
  if (typeof document > "u") return;
  const e = Q();
  document.querySelectorAll(rr).forEach((t) => {
    ve(t, e);
  });
}, Ce = (e) => {
  if (typeof document > "u") return;
  const t = Q();
  document.querySelectorAll(rr).forEach((r) => {
    ve(r, t), r.getAttribute("data-src") !== e && r.setAttribute("data-src", e);
  });
}, kl = () => {
  const e = A;
  pe().then((t) => {
    e === A && Ce(t);
  });
}, Wt = (e) => {
  e.style.background = "none", e.style.backgroundColor = "transparent";
}, Rt = (e) => {
  ya(e, { force: !0 }).then(() => {
    document.querySelectorAll(".app-canvas__glow").forEach(Wt);
  }).catch((t) => {
    console.warn("[fest/image] wallpaper theme failed", t);
  });
}, Ia = (e, t) => {
  try {
    globalThis.dispatchEvent?.(new CustomEvent("cwsp-wallpaper-change", { detail: {
      pointer: e,
      url: t
    } }));
  } catch {
  }
}, zo = async (e) => {
  if (!(e instanceof Blob) || e.size <= 0)
    return Ao(E), E;
  Ta();
  const t = A, r = URL.createObjectURL(e);
  R = r, B = Promise.resolve({
    url: r,
    blob: e
  }), O.delete(r), Ce(r), Rt(e);
  let i = Me();
  try {
    await La(e), t === A && (Ee("idb:rs-wallpaper") && (i = ka), Na(e).catch(() => {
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
      t === A && n && !ar(n) && Ee(n) && (i = n);
    } catch {
    }
  }
  return t === A && Ia(i, r), R ?? pe();
}, Ao = (e) => {
  const t = String(e || "").trim() || E;
  if ($a(t) || t.length > _a) {
    (async () => {
      try {
        const i = await fetch(t);
        if (!i.ok) throw new Error(`Wallpaper HTTP ${i.status}`);
        await zo(await i.blob());
      } catch (i) {
        console.warn("[fest/image] inline wallpaper persist failed", i);
        const a = /^blob:/i.test(t) ? E : t;
        O.delete(a), Ce(a), Rt(a);
      }
    })();
    return;
  }
  Ta(), La().catch(() => {
  }), ko().catch(() => {
  }), Ee(t) || console.warn("[fest/image] wallpaper pointer persist failed");
  const r = t === E && fe() ? "" : t;
  r && O.delete(r), Ce(r), r && Rt(r), Ia(t, r);
}, Wa = (e) => {
  const t = typeof e == "number" ? e : typeof e == "string" ? Number(e.trim().toLowerCase().replace(/x$/, "")) : NaN;
  return Number.isFinite(t) && t > 0 ? t : 1;
}, Ht = (e) => {
  const t = typeof e == "string" ? e.trim().toLowerCase() : "";
  if (t === "start" || t === "center" || t === "end") return t;
  if (/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)%$/.test(t)) {
    const r = Number(t.slice(0, -1));
    if (Number.isFinite(r)) return `${Math.max(0, Math.min(100, r))}%`;
  }
  return "center";
}, Or = (e) => {
  const t = Ht(e);
  return t === "start" ? 0 : t === "center" ? 0.5 : t === "end" ? 1 : Number(t.slice(0, -1)) / 100;
}, Ot = (e) => ({
  scale: Wa(e?.scale),
  positionX: Ht(e?.positionX),
  positionY: Ht(e?.positionY),
  androidScaled: !!e?.androidScaled
}), je = () => {
  if (It) return { ...It };
  try {
    return Ot(JSON.parse(localStorage.getItem(wa) ?? "null"));
  } catch {
    return Ot();
  }
}, nr = (e) => ({
  scale: String(e.scale),
  "position-x": e.positionX,
  "position-y": e.positionY
}), Ra = je(), Ha = nr(Ra), Oa = Ra.androidScaled, qa = (e, t) => {
  for (const [r, i] of Object.entries(nr(t))) e.getAttribute(r) !== i && e.setAttribute(r, i);
  t.androidScaled ? e.hasAttribute("android-scaled") || e.setAttribute("android-scaled", "") : e.hasAttribute("android-scaled") && e.removeAttribute("android-scaled");
}, $o = () => {
  const e = je();
  Ha = nr(e), Oa = e.androidScaled, !(typeof document > "u") && document.querySelectorAll(mo).forEach((t) => {
    qa(t, e);
  });
}, _l = (e) => {
  const t = Ot({
    ...je(),
    ...e
  });
  It = t;
  try {
    localStorage.setItem(wa, JSON.stringify(t));
  } catch {
  }
  $o();
}, Pl = (e, t) => {
  xo.set(e, t);
}, Sl = (e, t, r = 1, i, a = 0) => {
  const { width: n, height: o } = e.canvas;
  e.translate(Math.round(n / 2), Math.round(o / 2)), e.rotate(Math.round((-a || 0) + (1 - i)) * Sa), e.translate(Math.round(-(za(t) / 2) * r), Math.round(-(Aa(t) / 2) * r));
}, To = (e) => {
  const t = kt.get(e);
  if (t) return t;
  const r = createImageBitmap(e).catch((i) => {
    throw kt.delete(e), i;
  });
  return kt.set(e, r), r;
}, Eo = (e, t) => {
  const r = Hr.get(t);
  if (typeof r == "function") return r;
  const i = e.bind(t);
  return Hr.set(t, i), i;
}, Co = (e) => Promise.race([Ja(), new Promise((t) => {
  e.requestAnimationFrame(t);
})]), Lo = (e) => {
  try {
    return e.getContext("2d", { alpha: !0 });
  } catch (t) {
    return console.warn("[ui-canvas] 2D context creation failed", t), null;
  }
}, qr = (e) => Math.max(1, Math.ceil(e / Rr) * Rr), Dr = (e, t, r, i) => {
  const a = qr(Math.min(e, screen.width) * r * i), n = qr(Math.min(t, screen.height) * r * i), o = Math.min(1, Nt / a, Nt / n, Math.sqrt(Pa / (a * n)));
  return {
    width: Math.max(1, Math.floor(a * o)),
    height: Math.max(1, Math.floor(n * o)),
    limited: o < 1
  };
}, qt = null;
typeof HTMLCanvasElement < "u" ? qt = class extends HTMLCanvasElement {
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
  #d = !1;
  #h = null;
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
  #u() {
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
    const o = (c, h) => {
      i.setProperty(c, h, "important");
    };
    o("writing-mode", "horizontal-tb"), o("direction", "ltr"), o("position", "fixed"), o("top", "0px"), o("left", "0px"), o("right", "auto"), o("bottom", "auto"), o("inset-inline-start", "0px"), o("inset-inline-end", "auto"), o("inset-block-start", "0px"), o("inset-block-end", "auto"), o("margin-top", "0px"), o("margin-right", "0px"), o("margin-bottom", "0px"), o("margin-left", "0px"), o("padding-top", "0px"), o("padding-right", "0px"), o("padding-bottom", "0px"), o("padding-left", "0px"), o("border-top-width", "0px"), o("border-right-width", "0px"), o("border-bottom-width", "0px"), o("border-left-width", "0px"), o("box-sizing", "border-box"), o("min-width", "0px"), o("min-height", "0px"), o("max-width", "none"), o("max-height", "none"), o("min-inline-size", "0px"), o("min-block-size", "0px"), o("max-inline-size", "none"), o("max-block-size", "none"), o("aspect-ratio", "auto"), o("object-fit", "fill"), o("object-position", "center"), o("transform-origin", "0 0");
    let l = null;
    const s = () => {
      if (l = null, !this.isConnected) return;
      const c = r?.width ?? t.innerWidth, h = r?.height ?? t.innerHeight, v = r?.offsetLeft ?? 0, m = r?.offsetTop ?? 0, b = r?.scale ?? 1, g = this.ownerDocument.documentElement, y = g.clientWidth || t.innerWidth, x = g.clientHeight || t.innerHeight, k = t.devicePixelRatio || 1;
      if (![
        c,
        h,
        b,
        k,
        y,
        x
      ].every((F) => Number.isFinite(F) && F > 0) || !Number.isFinite(v) || !Number.isFinite(m)) return;
      const w = Dr(c, h, b, k);
      w.limited && !this.#c && console.warn("[ui-canvas] Canvas resolution limited to", `${w.width}×${w.height}`, {
        visualViewport: {
          width: c,
          height: h,
          scale: b
        },
        dpr: k,
        maxDimension: Nt,
        maxPixels: Pa
      }), this.#c = w.limited, this.width !== w.width && (this.width = w.width), this.height !== w.height && (this.height = w.height), this.#h = {
        left: v,
        top: m,
        width: c,
        height: h,
        layoutWidth: y,
        layoutHeight: x,
        pixelsWide: w.width,
        pixelsHigh: w.height
      };
      const C = `${w.width}px`, L = `${w.height}px`;
      o("width", C), o("height", L), o("inline-size", C), o("block-size", L);
      const S = c / w.width, T = h / w.height;
      o("transform", `translate(${v}px, ${m}px) scale(${S}, ${T})`), this.$renderPass();
    }, f = () => {
      l === null && (l = t.requestAnimationFrame(s));
    };
    r?.addEventListener("resize", f), r?.addEventListener("scroll", f), t.addEventListener("resize", f), t.addEventListener("scroll", f, { passive: !0 }), this.#o = () => {
      r?.removeEventListener("resize", f), r?.removeEventListener("scroll", f), t.removeEventListener("resize", f), t.removeEventListener("scroll", f), l !== null && (t.cancelAnimationFrame(l), l = null);
      for (const c of a) i.removeProperty(c);
      for (const c of n) c.value && i.setProperty(c.name, c.value, c.priority);
      this.#h = null, this.#o = void 0, this.#c = !1;
    }, s();
  }
  #y(t) {
    if (this.#l) return;
    const r = () => {
      if (!this.isConnected) return;
      const n = this.getBoundingClientRect(), o = t.devicePixelRatio || 1;
      if (!Number.isFinite(n.width) || !Number.isFinite(n.height) || n.width <= 0 || n.height <= 0) return;
      const l = Dr(n.width, n.height, 1, o);
      this.#s = [l.width, l.height], ve(this, Q()), this.#r();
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
  #f() {
    const t = this.ownerDocument.defaultView;
    !t || !this.isConnected || (this.#u(), this.#b() ? this.#g(t) : this.#y(t));
  }
  attributeChangedCallback(t, r, i) {
    if (r !== i) {
      if (t === "data-src") {
        this.isConnected && this.#n && this.#v(i);
        return;
      }
      if (t === "data-visual-viewport") {
        this.isConnected && this.#n && (this.#f(), this.#r());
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
    }), this.style.setProperty("background-color", "transparent", "important"), this.style.setProperty("opacity", "1", "important"), this.style.setProperty("image-rendering", "auto", "important"), this.ctx = Lo(this), this.addEventListener("contextlost", () => {
      console.warn("[ui-canvas] 2D context lost");
    }), this.addEventListener("contextrestored", () => {
      console.warn("[ui-canvas] 2D context restored"), this.#r();
    }), this.#n = !0), ve(this, Q()), this.#f(), this.hasAttribute("data-src") && this.#v(this.getAttribute("data-src")), this.#r());
  }
  connectedCallback() {
    this.#p();
  }
  adoptedCallback() {
    this.#u(), this.#p();
  }
  disconnectedCallback() {
    this.#u();
  }
  async $useImageAsSource(t, r = null) {
    const i = r || this.#t;
    if (i !== this.#t) return t;
    const a = this.#e;
    try {
      const n = typeof ImageBitmap == "function" && t instanceof ImageBitmap ? t : await To(t);
      a === this.#e && i === this.#t && (this.image = n, this.#i = i, this.#r());
    } catch (n) {
      console.warn("[ui-canvas] wallpaper decode failed", n);
    }
    return t;
  }
  $renderPass(t) {
    const r = this.ctx, i = this.image;
    if (!r || !i || t != null && t !== this.#i && t !== this.#t) return;
    const a = this.#h;
    if (!a) {
      const S = Math.max(1, Math.floor(this.#s[0])), T = Math.max(1, Math.floor(this.#s[1]));
      this.width !== S && (this.width = S), this.height !== T && (this.height = T), this.style.aspectRatio = `${this.width} / ${this.height}`;
    }
    const n = a?.layoutWidth ?? this.width, o = a?.layoutHeight ?? this.height, l = za(i), s = Aa(i), f = Math.round(1 - (l <= s ? 1 : 0) - this.#m), c = Math.abs(f % 2) === 1, h = c ? s : l, v = c ? l : s, m = Math.max(n / Math.max(h, 1), o / Math.max(v, 1)), b = (S) => this.getAttribute(S) ?? Ha[S], g = m * Wa(b("scale")) * (this.hasAttribute("android-scaled") || Oa ? 1.1 : 1), y = l * g, x = s * g;
    if (!Number.isFinite(y) || !Number.isFinite(x) || y <= 0 || x <= 0) return;
    const k = c ? x : y, w = c ? y : x, C = (n - k) * Or(b("position-x")), L = (o - w) * Or(b("position-y"));
    r.save();
    try {
      if (r.setTransform(1, 0, 0, 1, 0, 0), r.clearRect(0, 0, this.width, this.height), a) {
        const S = this.width / a.width, T = this.height / a.height;
        r.setTransform(S, 0, 0, T, -a.left * S, -a.top * T);
      }
      r.translate(C + k / 2, L + w / 2), r.rotate(f * Sa), r.imageSmoothingEnabled = !0, r.imageSmoothingQuality = "high", r.drawImage(i, -y / 2, -x / 2, y, x);
    } catch (S) {
      console.warn("[ui-canvas] wallpaper render failed", S);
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
      let a = await Po(r);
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
    if (!t || !this.ctx || !this.image || this.#d || !this.isConnected) return;
    this.#d = !0;
    const r = () => {
      this.#d = !1, this.isConnected && Eo(this.$renderPass, this)();
    };
    Co(t).then(r, r);
  }
} : qt = class {
  ctx = null;
  image = null;
  $renderPass(t) {
  }
  $useImageAsSource(t, r) {
    return t;
  }
};
var $l = (e, { visualViewport: t = !0 } = {}) => {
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
  }), Wt(a);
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
  const o = Me(), l = Te(o) ? tr : $a(o) ? "" : o, s = A, f = _o();
  qa(n, je());
  const c = So(n);
  return l && !O.has(l) && n.setAttribute("data-src", l), r.append(n), po(), (async () => {
    const h = await pe();
    if (s !== A || !r.contains(n) || !h || O.has(h)) return;
    n.getAttribute("data-src") !== h && n.setAttribute("data-src", h);
    const v = h.startsWith("blob:") ? await f : null, m = h.startsWith("blob:") && (v?.url === h ? v.blob : await ir().catch(() => null)) || h, b = () => {
      s !== A || !n.isConnected || ya(m).then(() => {
        Wt(a);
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
}, No = () => {
  const e = globalThis.customElements;
  if (!(!e || typeof e.define != "function"))
    try {
      if (e.get("ui-canvas")) return;
      e.define("ui-canvas", qt, { extends: "canvas" });
    } catch (t) {
      console.warn("[ui-canvas] customized built-in registration failed", t);
    }
};
No();
export {
  qt as UICanvas,
  xa as USER_WALLPAPER_CACHE,
  tr as USER_WALLPAPER_PATH,
  ka as WALLPAPER_IDB_MARKER,
  Jn as WALLPAPER_PRIMARY_STORAGE_KEY,
  Un as WALLPAPER_THEME_SRC_STORAGE_KEY,
  Vn as WALLPAPER_THEME_STORAGE_KEY,
  ya as applyThemeFromWallpaper,
  fo as applyWallpaperPaperFromLuma,
  Ct as applyWallpaperPaperTokens,
  ke as applyWallpaperThemeSeeds,
  Hr as bindCache,
  kt as blobImageMap,
  Pl as callByFrame,
  xt as clampWallpaperSeedColor,
  Sl as cover,
  To as createImageBitmapCache,
  xo as delayed,
  lo as deriveWallpaperPaperTokensFromLuma,
  Ho as electronAPI,
  O as failedWallpaperSrc,
  je as getAppWallpaperLayout,
  Yn as getDominantColors,
  wl as getWallpaperStoragePointer,
  $l as initializeAppCanvasLayer,
  $e as loadCachedWallpaperTheme,
  Oo as qualityMode,
  ho as rankWallpaperSeeds,
  kl as refreshAppWallpaperPaint,
  se as registerColorProperty,
  pe as resolveAppWallpaperUrl,
  ba as resolveWallpaperSeedTheme,
  po as restoreWallpaperThemeCache,
  Ml as schedulerRf,
  Ao as setAppWallpaper,
  zo as setAppWallpaperFromBlob,
  _l as setAppWallpaperLayout,
  xl as syncAppWallpaperOrient,
  So as syncCanvasOrient,
  $o as syncWallpaperLayoutAttrs,
  ga as themeHosts,
  _o as warmAppWallpaper
};

//# sourceMappingURL=image.js.map