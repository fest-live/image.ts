import { setStyleProperty as E } from "@fest-lib/style-lib";
import { getCorrectOrientation as Na, makeRAFCycle as Wa, orientationNumberMap as La, whenAnyScreenChanges as Ra } from "@fest-lib/dom";
import { yieldToMain as Ha } from "@fest-lib/core";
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
}, Oa = {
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
}, qa = (e) => Rr(Oa[e.toLowerCase()], 6), Ba = /^#?([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})$/i, Da = (e) => {
  let t;
  return (t = e.match(Ba)) ? Rr(parseInt(t[1], 16), t[1].length) : void 0;
}, W = "([+-]?\\d*\\.?\\d+(?:[eE][+-]?\\d+)?)", ce = `${W}%`, It = `(?:${W}%|${W})`, Xa = `(?:${W}%|${W}|none)`, Fa = `(?:${W}(deg|grad|rad|turn)|${W})`, Q = "\\s*,\\s*", Eo = new RegExp("^" + Xa + "$"), ja = new RegExp(`^rgba?\\(\\s*${W}${Q}${W}${Q}${W}\\s*(?:,\\s*${It}\\s*)?\\)$`), Ya = new RegExp(`^rgba?\\(\\s*${ce}${Q}${ce}${Q}${ce}\\s*(?:,\\s*${It}\\s*)?\\)$`), Za = (e) => {
  let t = { mode: "rgb" }, r;
  if (r = e.match(ja))
    r[1] !== void 0 && (t.r = r[1] / 255), r[2] !== void 0 && (t.g = r[2] / 255), r[3] !== void 0 && (t.b = r[3] / 255);
  else if (r = e.match(Ya))
    r[1] !== void 0 && (t.r = r[1] / 100), r[2] !== void 0 && (t.g = r[2] / 100), r[3] !== void 0 && (t.b = r[3] / 100);
  else return;
  return r[4] !== void 0 ? t.alpha = Math.max(0, Math.min(1, r[4] / 100)) : r[5] !== void 0 && (t.alpha = Math.max(0, Math.min(1, +r[5]))), t;
}, Ja = (e, t) => e === void 0 ? void 0 : typeof e != "object" ? Br(e) : e.mode !== void 0 ? e : t ? {
  ...e,
  mode: t
} : void 0, Nt = (e = "rgb") => (t) => (t = Ja(t, e)) !== void 0 ? t.mode === e ? t : I[t.mode][e] ? I[t.mode][e](t) : e === "rgb" ? I[t.mode].rgb(t) : I.rgb[e](I[t.mode].rgb(t)) : void 0, I = {}, Hr = {}, Me = [], Or = {}, Ka = (e) => e, b = (e) => (I[e.mode] = {
  ...I[e.mode],
  ...e.toMode
}, Object.keys(e.fromMode || {}).forEach((t) => {
  I[t] || (I[t] = {}), I[t][e.mode] = e.fromMode[t];
}), e.ranges || (e.ranges = {}), e.difference || (e.difference = {}), e.channels.forEach((t) => {
  if (e.ranges[t] === void 0 && (e.ranges[t] = [0, 1]), !e.interpolate[t]) throw new Error(`Missing interpolator for: ${t}`);
  typeof e.interpolate[t] == "function" && (e.interpolate[t] = { use: e.interpolate[t] }), e.interpolate[t].fixup || (e.interpolate[t].fixup = Ka);
}), Hr[e.mode] = e, (e.parse || []).forEach((t) => {
  Ga(t, e.mode);
}), Nt(e.mode)), Ua = (e) => Hr[e], Ga = (e, t) => {
  if (typeof e == "string") {
    if (!t) throw new Error("'mode' required when 'parser' is a string");
    Or[e] = t;
  } else typeof e == "function" && Me.indexOf(e) < 0 && Me.push(e);
}, Mt = /[^\x00-\x7F]|[a-zA-Z_]/, Va = /[^\x00-\x7F]|[-\w]/, s = {
  Function: "function",
  Ident: "ident",
  Number: "number",
  Percentage: "percentage",
  ParenClose: ")",
  None: "none",
  Hue: "hue",
  Alpha: "alpha"
}, p = 0;
function me(e) {
  let t = e[p], r = e[p + 1];
  return t === "-" || t === "+" ? /\d/.test(r) || r === "." && /\d/.test(e[p + 2]) : t === "." ? /\d/.test(r) : /\d/.test(t);
}
function wt(e) {
  if (p >= e.length) return !1;
  let t = e[p];
  if (Mt.test(t)) return !0;
  if (t === "-") {
    if (e.length - p < 2) return !1;
    let r = e[p + 1];
    return !!(r === "-" || Mt.test(r));
  }
  return !1;
}
var Qa = {
  deg: 1,
  rad: 180 / Math.PI,
  grad: 0.9,
  turn: 360
};
function le(e) {
  let t = "";
  if ((e[p] === "-" || e[p] === "+") && (t += e[p++]), t += ge(e), e[p] === "." && /\d/.test(e[p + 1]) && (t += e[p++] + ge(e)), (e[p] === "e" || e[p] === "E") && ((e[p + 1] === "-" || e[p + 1] === "+") && /\d/.test(e[p + 2]) ? t += e[p++] + e[p++] + ge(e) : /\d/.test(e[p + 1]) && (t += e[p++] + ge(e))), wt(e)) {
    let r = we(e);
    return r === "deg" || r === "rad" || r === "turn" || r === "grad" ? {
      type: s.Hue,
      value: t * Qa[r]
    } : void 0;
  }
  return e[p] === "%" ? (p++, {
    type: s.Percentage,
    value: +t
  }) : {
    type: s.Number,
    value: +t
  };
}
function ge(e) {
  let t = "";
  for (; /\d/.test(e[p]); ) t += e[p++];
  return t;
}
function we(e) {
  let t = "";
  for (; p < e.length && Va.test(e[p]); ) t += e[p++];
  return t;
}
function ei(e) {
  let t = we(e);
  return e[p] === "(" ? (p++, {
    type: s.Function,
    value: t
  }) : t === "none" ? {
    type: s.None,
    value: void 0
  } : {
    type: s.Ident,
    value: t
  };
}
function ti(e = "") {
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
      r.push({ type: s.ParenClose });
      continue;
    }
    if (a === "+") {
      if (p--, me(t)) {
        r.push(le(t));
        continue;
      }
      return;
    }
    if (a === "-") {
      if (p--, me(t)) {
        r.push(le(t));
        continue;
      }
      if (wt(t)) {
        r.push({
          type: s.Ident,
          value: we(t)
        });
        continue;
      }
      return;
    }
    if (a === ".") {
      if (p--, me(t)) {
        r.push(le(t));
        continue;
      }
      return;
    }
    if (a === "/") {
      for (; p < t.length && (t[p] === `
` || t[p] === "	" || t[p] === " "); ) p++;
      let i;
      if (me(t) && (i = le(t), i.type !== s.Hue)) {
        r.push({
          type: s.Alpha,
          value: i
        });
        continue;
      }
      if (wt(t) && we(t) === "none") {
        r.push({
          type: s.Alpha,
          value: {
            type: s.None,
            value: void 0
          }
        });
        continue;
      }
      return;
    }
    if (/\d/.test(a)) {
      p--, r.push(le(t));
      continue;
    }
    if (Mt.test(a)) {
      p--, r.push(ei(t));
      continue;
    }
    return;
  }
  return r;
}
function ri(e) {
  e._i = 0;
  let t = e[e._i++];
  if (!t || t.type !== s.Function || t.value !== "color" || (t = e[e._i++], t.type !== s.Ident)) return;
  const r = Or[t.value];
  if (!r) return;
  const a = { mode: r }, i = qr(e, !1);
  if (!i) return;
  const n = Ua(r).channels;
  for (let o = 0, l, c; o < n.length; o++)
    l = i[o], c = n[o], l.type !== s.None && (a[c] = l.type === s.Number ? l.value : l.value / 100, c === "alpha" && (a[c] = Math.max(0, Math.min(1, a[c]))));
  return a;
}
function qr(e, t) {
  const r = [];
  let a;
  for (; e._i < e.length; ) {
    if (a = e[e._i++], a.type === s.None || a.type === s.Number || a.type === s.Alpha || a.type === s.Percentage || t && a.type === s.Hue) {
      r.push(a);
      continue;
    }
    if (a.type === s.ParenClose) {
      if (e._i < e.length) return;
      continue;
    }
    return;
  }
  if (!(r.length < 3 || r.length > 4)) {
    if (r.length === 4) {
      if (r[3].type !== s.Alpha) return;
      r[3] = r[3].value;
    }
    return r.length === 3 && r.push({
      type: s.None,
      value: void 0
    }), r.every((i) => i.type !== s.Alpha) ? r : void 0;
  }
}
function ai(e, t) {
  e._i = 0;
  let r = e[e._i++];
  if (!r || r.type !== s.Function) return;
  let a = qr(e, t);
  if (a)
    return a.unshift(r.value), a;
}
var Br = (e) => {
  if (typeof e != "string") return;
  const t = ti(e), r = t ? ai(t, !0) : void 0;
  let a, i = 0, n = Me.length;
  for (; i < n; ) if ((a = Me[i++](e, r)) !== void 0) return a;
  return t ? ri(t) : void 0;
};
function ii(e, t) {
  if (!t || t[0] !== "rgb" && t[0] !== "rgba") return;
  const r = { mode: "rgb" }, [, a, i, n, o] = t;
  if (!(a.type === s.Hue || i.type === s.Hue || n.type === s.Hue))
    return a.type !== s.None && (r.r = a.type === s.Number ? a.value / 255 : a.value / 100), i.type !== s.None && (r.g = i.type === s.Number ? i.value / 255 : i.value / 100), n.type !== s.None && (r.b = n.type === s.Number ? n.value / 255 : n.value / 100), o.type !== s.None && (r.alpha = Math.min(1, Math.max(0, o.type === s.Number ? o.value : o.value / 100))), r;
}
var ni = (e) => e === "transparent" ? {
  mode: "rgb",
  r: 0,
  g: 0,
  b: 0,
  alpha: 0
} : void 0, oi = (e, t, r) => e + r * (t - e), li = (e) => {
  let t = [];
  for (let r = 0; r < e.length - 1; r++) {
    let a = e[r], i = e[r + 1];
    a === void 0 && i === void 0 ? t.push(void 0) : a !== void 0 && i !== void 0 ? t.push([a, i]) : t.push(a !== void 0 ? [a, a] : [i, i]);
  }
  return t;
}, si = (e) => (t) => {
  let r = li(t);
  return (a) => {
    let i = a * r.length, n = a >= 1 ? r.length - 1 : Math.max(Math.floor(i), 0), o = r[n];
    return o === void 0 ? void 0 : e(o[0], o[1], i - n);
  };
}, h = si(oi), x = (e) => {
  let t = !1, r = e.map((a) => a !== void 0 ? (t = !0, a) : 1);
  return t ? r : e;
}, ee = {
  mode: "rgb",
  channels: [
    "r",
    "g",
    "b",
    "alpha"
  ],
  parse: [
    ii,
    Da,
    Za,
    qa,
    ni,
    "srgb"
  ],
  serialize: "srgb",
  interpolate: {
    r: h,
    g: h,
    b: h,
    alpha: {
      use: h,
      fixup: x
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
}, Ue = (e = 0) => Math.pow(Math.abs(e), 563 / 256) * Math.sign(e), sr = (e) => {
  let t = Ue(e.r), r = Ue(e.g), a = Ue(e.b), i = {
    mode: "xyz65",
    x: 0.5766690429101305 * t + 0.1855582379065463 * r + 0.1882286462349947 * a,
    y: 0.297344975250536 * t + 0.6273635662554661 * r + 0.0752914584939979 * a,
    z: 0.0270313613864123 * t + 0.0706888525358272 * r + 0.9913375368376386 * a
  };
  return e.alpha !== void 0 && (i.alpha = e.alpha), i;
}, Ge = (e) => Math.pow(Math.abs(e), 256 / 563) * Math.sign(e), cr = ({ x: e, y: t, z: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = {
    mode: "a98",
    r: Ge(e * 2.0415879038107465 - t * 0.5650069742788597 - 0.3447313507783297 * r),
    g: Ge(e * -0.9692436362808798 + t * 1.8759675015077206 + 0.0415550574071756 * r),
    b: Ge(e * 0.0134442806320312 - t * 0.1183623922310184 + 1.0151749943912058 * r)
  };
  return a !== void 0 && (i.alpha = a), i;
}, Ve = (e = 0) => {
  const t = Math.abs(e);
  return t <= 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * Math.pow((t + 0.055) / 1.055, 2.4);
}, te = ({ r: e, g: t, b: r, alpha: a }) => {
  let i = {
    mode: "lrgb",
    r: Ve(e),
    g: Ve(t),
    b: Ve(r)
  };
  return a !== void 0 && (i.alpha = a), i;
}, Z = (e) => {
  let { r: t, g: r, b: a, alpha: i } = te(e), n = {
    mode: "xyz65",
    x: 0.4123907992659593 * t + 0.357584339383878 * r + 0.1804807884018343 * a,
    y: 0.2126390058715102 * t + 0.715168678767756 * r + 0.0721923153607337 * a,
    z: 0.0193308187155918 * t + 0.119194779794626 * r + 0.9505321522496607 * a
  };
  return i !== void 0 && (n.alpha = i), n;
}, Qe = (e = 0) => {
  const t = Math.abs(e);
  return t > 31308e-7 ? (Math.sign(e) || 1) * (1.055 * Math.pow(t, 1 / 2.4) - 0.055) : e * 12.92;
}, re = ({ r: e, g: t, b: r, alpha: a }, i = "rgb") => {
  let n = {
    mode: i,
    r: Qe(e),
    g: Qe(t),
    b: Qe(r)
  };
  return a !== void 0 && (n.alpha = a), n;
}, J = ({ x: e, y: t, z: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = re({
    r: e * 3.2409699419045226 - t * 1.537383177570094 - 0.4986107602930034 * r,
    g: e * -0.9692436362808796 + t * 1.8759675015077204 + 0.0415550574071756 * r,
    b: e * 0.0556300796969936 - t * 0.2039769588889765 + 1.0569715142428784 * r
  });
  return a !== void 0 && (i.alpha = a), i;
}, ci = {
  ...ee,
  mode: "a98",
  parse: ["a98-rgb"],
  serialize: "a98-rgb",
  fromMode: {
    rgb: (e) => cr(Z(e)),
    xyz65: cr
  },
  toMode: {
    rgb: (e) => J(sr(e)),
    xyz65: sr
  }
}, z = (e) => (e = e % 360) < 0 ? e + 360 : e, hi = (e, t) => e.map((r, a, i) => {
  if (r === void 0) return r;
  let n = z(r);
  return a === 0 || e[a - 1] === void 0 ? n : t(n - z(i[a - 1]));
}).reduce((r, a) => !r.length || a === void 0 || r[r.length - 1] === void 0 ? (r.push(a), r) : (r.push(a + r[r.length - 1]), r), []), L = (e) => hi(e, (t) => Math.abs(t) <= 180 ? t : t - 360 * Math.sign(t)), P = [
  -0.14861,
  1.78277,
  -0.29227,
  -0.90649,
  1.97294,
  0
], di = Math.PI / 180, ui = 180 / Math.PI, hr = P[3] * P[4], dr = P[1] * P[4], ur = P[1] * P[2] - P[0] * P[3], fi = ({ r: e, g: t, b: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = (ur * r + e * hr - t * dr) / (ur + hr - dr), n = r - i, o = (P[4] * (t - i) - P[2] * n) / P[3], l = {
    mode: "cubehelix",
    l: i,
    s: i === 0 || i === 1 ? void 0 : Math.sqrt(n * n + o * o) / (P[4] * i * (1 - i))
  };
  return l.s && (l.h = Math.atan2(o, n) * ui - 120), a !== void 0 && (l.alpha = a), l;
}, pi = ({ h: e, s: t, l: r, alpha: a }) => {
  let i = { mode: "rgb" };
  e = (e === void 0 ? 0 : e + 120) * di, r === void 0 && (r = 0);
  let n = t === void 0 ? 0 : t * r * (1 - r), o = Math.cos(e), l = Math.sin(e);
  return i.r = r + n * (P[0] * o + P[1] * l), i.g = r + n * (P[2] * o + P[3] * l), i.b = r + n * (P[4] * o + P[5] * l), a !== void 0 && (i.alpha = a), i;
}, Ce = (e, t) => {
  if (e.h === void 0 || t.h === void 0 || !e.s || !t.s) return 0;
  let r = z(e.h), a = z(t.h), i = Math.sin((a - r + 360) / 2 * Math.PI / 180);
  return 2 * Math.sqrt(e.s * t.s) * i;
}, vi = (e, t) => {
  if (e.h === void 0 || t.h === void 0) return 0;
  let r = z(e.h), a = z(t.h);
  return Math.abs(a - r) > 180 ? r - (a - 360 * Math.sign(a - r)) : a - r;
}, Ee = (e, t) => {
  if (e.h === void 0 || t.h === void 0 || !e.c || !t.c) return 0;
  let r = z(e.h), a = z(t.h), i = Math.sin((a - r + 360) / 2 * Math.PI / 180);
  return 2 * Math.sqrt(e.c * t.c) * i;
}, R = (e) => {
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
}, mi = {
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
  fromMode: { rgb: fi },
  toMode: { rgb: pi },
  interpolate: {
    h: {
      use: h,
      fixup: L
    },
    s: h,
    l: h,
    alpha: {
      use: h,
      fixup: x
    }
  },
  difference: { h: Ce },
  average: { h: R }
}, O = ({ l: e, a: t, b: r, alpha: a }, i = "lch") => {
  t === void 0 && (t = 0), r === void 0 && (r = 0);
  let n = Math.sqrt(t * t + r * r), o = {
    mode: i,
    l: e,
    c: n
  };
  return n && (o.h = z(Math.atan2(r, t) * 180 / Math.PI)), a !== void 0 && (o.alpha = a), o;
}, q = ({ l: e, c: t, h: r, alpha: a }, i = "lab") => {
  r === void 0 && (r = 0);
  let n = {
    mode: i,
    l: e,
    a: t ? t * Math.cos(r / 180 * Math.PI) : 0,
    b: t ? t * Math.sin(r / 180 * Math.PI) : 0
  };
  return a !== void 0 && (n.alpha = a), n;
}, Dr = Math.pow(29, 3) / Math.pow(3, 3), Xr = Math.pow(6, 3) / Math.pow(29, 3), w = {
  X: 0.3457 / 0.3585,
  Y: 1,
  Z: 0.2958 / 0.3585
}, G = {
  X: 0.3127 / 0.329,
  Y: 1,
  Z: 0.3583 / 0.329
}, Io = Math.pow(29, 3) / Math.pow(3, 3), No = Math.pow(6, 3) / Math.pow(29, 3), et = (e) => Math.pow(e, 3) > Xr ? Math.pow(e, 3) : (116 * e - 16) / Dr, Fr = ({ l: e, a: t, b: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = (e + 16) / 116, n = t / 500 + i, o = i - r / 200, l = {
    mode: "xyz65",
    x: et(n) * G.X,
    y: et(i) * G.Y,
    z: et(o) * G.Z
  };
  return a !== void 0 && (l.alpha = a), l;
}, Ie = (e) => J(Fr(e)), tt = (e) => e > Xr ? Math.cbrt(e) : (Dr * e + 16) / 116, jr = ({ x: e, y: t, z: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = tt(e / G.X), n = tt(t / G.Y), o = tt(r / G.Z), l = {
    mode: "lab65",
    l: 116 * n - 16,
    a: 500 * (i - n),
    b: 200 * (n - o)
  };
  return a !== void 0 && (l.alpha = a), l;
}, Ne = (e) => {
  let t = jr(Z(e));
  return e.r === e.b && e.b === e.g && (t.a = t.b = 0), t;
}, de = 26 / 180 * Math.PI, xe = Math.cos(de), ke = Math.sin(de), Yr = 100 / Math.log(1.39), xt = ({ l: e, c: t, h: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = {
    mode: "lab65",
    l: (Math.exp(e * 1 / Yr) - 1) / 39e-4
  }, n = (Math.exp(0.0435 * t * 1 * 1) - 1) / 0.075, o = n * Math.cos(r / 180 * Math.PI - de), l = n * Math.sin(r / 180 * Math.PI - de);
  return i.a = o * xe - l / 0.83 * ke, i.b = o * ke + l / 0.83 * xe, a !== void 0 && (i.alpha = a), i;
}, kt = ({ l: e, a: t, b: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = t * xe + r * ke, n = 0.83 * (r * xe - t * ke), o = Math.sqrt(i * i + n * n), l = {
    mode: "dlch",
    l: Yr / 1 * Math.log(1 + 39e-4 * e),
    c: Math.log(1 + 0.075 * o) / (0.0435 * 1 * 1)
  };
  return l.c && (l.h = z((Math.atan2(n, i) + de) / Math.PI * 180)), a !== void 0 && (l.alpha = a), l;
}, fr = (e) => xt(O(e, "dlch")), pr = (e) => q(kt(e), "dlab"), gi = {
  mode: "dlab",
  parse: ["--din99o-lab"],
  serialize: "--din99o-lab",
  toMode: {
    lab65: fr,
    rgb: (e) => Ie(fr(e))
  },
  fromMode: {
    lab65: pr,
    rgb: (e) => pr(Ne(e))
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
    l: h,
    a: h,
    b: h,
    alpha: {
      use: h,
      fixup: x
    }
  }
}, bi = {
  mode: "dlch",
  parse: ["--din99o-lch"],
  serialize: "--din99o-lch",
  toMode: {
    lab65: xt,
    dlab: (e) => q(e, "dlab"),
    rgb: (e) => Ie(xt(e))
  },
  fromMode: {
    lab65: kt,
    dlab: (e) => O(e, "dlch"),
    rgb: (e) => kt(Ne(e))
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
    l: h,
    c: h,
    h: {
      use: h,
      fixup: L
    },
    alpha: {
      use: h,
      fixup: x
    }
  },
  difference: { h: Ee },
  average: { h: R }
};
function yi({ h: e, s: t, i: r, alpha: a }) {
  e = z(e !== void 0 ? e : 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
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
function Mi({ r: e, g: t, b: r, alpha: a }) {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Math.max(e, t, r), n = Math.min(e, t, r), o = {
    mode: "hsi",
    s: e + t + r === 0 ? 0 : 1 - 3 * n / (e + t + r),
    i: (e + t + r) / 3
  };
  return i - n !== 0 && (o.h = (i === e ? (t - r) / (i - n) + (t < r) * 6 : i === t ? (r - e) / (i - n) + 2 : (e - t) / (i - n) + 4) * 60), a !== void 0 && (o.alpha = a), o;
}
var wi = {
  mode: "hsi",
  toMode: { rgb: yi },
  parse: ["--hsi"],
  serialize: "--hsi",
  fromMode: { rgb: Mi },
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
      use: h,
      fixup: L
    },
    s: h,
    i: h,
    alpha: {
      use: h,
      fixup: x
    }
  },
  difference: { h: Ce },
  average: { h: R }
};
function xi({ h: e, s: t, l: r, alpha: a }) {
  e = z(e !== void 0 ? e : 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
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
function ki({ r: e, g: t, b: r, alpha: a }) {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Math.max(e, t, r), n = Math.min(e, t, r), o = {
    mode: "hsl",
    s: i === n ? 0 : (i - n) / (1 - Math.abs(i + n - 1)),
    l: 0.5 * (i + n)
  };
  return i - n !== 0 && (o.h = (i === e ? (t - r) / (i - n) + (t < r) * 6 : i === t ? (r - e) / (i - n) + 2 : (e - t) / (i - n) + 4) * 60), a !== void 0 && (o.alpha = a), o;
}
var Pi = (e, t) => {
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
}, Si = new RegExp(`^hsla?\\(\\s*${Fa}${Q}${ce}${Q}${ce}\\s*(?:,\\s*${It}\\s*)?\\)$`), _i = (e) => {
  let t = e.match(Si);
  if (!t) return;
  let r = { mode: "hsl" };
  return t[3] !== void 0 ? r.h = +t[3] : t[1] !== void 0 && t[2] !== void 0 && (r.h = Pi(t[1], t[2])), t[4] !== void 0 && (r.s = Math.min(Math.max(0, t[4] / 100), 1)), t[5] !== void 0 && (r.l = Math.min(Math.max(0, t[5] / 100), 1)), t[6] !== void 0 ? r.alpha = Math.max(0, Math.min(1, t[6] / 100)) : t[7] !== void 0 && (r.alpha = Math.max(0, Math.min(1, +t[7]))), r;
};
function zi(e, t) {
  if (!t || t[0] !== "hsl" && t[0] !== "hsla") return;
  const r = { mode: "hsl" }, [, a, i, n, o] = t;
  if (a.type !== s.None) {
    if (a.type === s.Percentage) return;
    r.h = a.value;
  }
  if (i.type !== s.None) {
    if (i.type === s.Hue) return;
    r.s = i.value / 100;
  }
  if (n.type !== s.None) {
    if (n.type === s.Hue) return;
    r.l = n.value / 100;
  }
  return o.type !== s.None && (r.alpha = Math.min(1, Math.max(0, o.type === s.Number ? o.value : o.value / 100))), r;
}
var Zr = {
  mode: "hsl",
  toMode: { rgb: xi },
  fromMode: { rgb: ki },
  channels: [
    "h",
    "s",
    "l",
    "alpha"
  ],
  ranges: { h: [0, 360] },
  gamut: "rgb",
  parse: [zi, _i],
  serialize: (e) => `hsl(${e.h !== void 0 ? e.h : "none"} ${e.s !== void 0 ? e.s * 100 + "%" : "none"} ${e.l !== void 0 ? e.l * 100 + "%" : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  interpolate: {
    h: {
      use: h,
      fixup: L
    },
    s: h,
    l: h,
    alpha: {
      use: h,
      fixup: x
    }
  },
  difference: { h: Ce },
  average: { h: R }
};
function Jr({ h: e, s: t, v: r, alpha: a }) {
  e = z(e !== void 0 ? e : 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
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
function Kr({ r: e, g: t, b: r, alpha: a }) {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Math.max(e, t, r), n = Math.min(e, t, r), o = {
    mode: "hsv",
    s: i === 0 ? 0 : 1 - n / i,
    v: i
  };
  return i - n !== 0 && (o.h = (i === e ? (t - r) / (i - n) + (t < r) * 6 : i === t ? (r - e) / (i - n) + 2 : (e - t) / (i - n) + 4) * 60), a !== void 0 && (o.alpha = a), o;
}
var Ur = {
  mode: "hsv",
  toMode: { rgb: Jr },
  parse: ["--hsv"],
  serialize: "--hsv",
  fromMode: { rgb: Kr },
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
      use: h,
      fixup: L
    },
    s: h,
    v: h,
    alpha: {
      use: h,
      fixup: x
    }
  },
  difference: { h: Ce },
  average: { h: R }
};
function Ti({ h: e, w: t, b: r, alpha: a }) {
  if (t === void 0 && (t = 0), r === void 0 && (r = 0), t + r > 1) {
    let i = t + r;
    t /= i, r /= i;
  }
  return Jr({
    h: e,
    s: r === 1 ? 1 : 1 - t / (1 - r),
    v: 1 - r,
    alpha: a
  });
}
function $i(e) {
  let t = Kr(e);
  if (t === void 0) return;
  let r = t.s !== void 0 ? t.s : 0, a = t.v !== void 0 ? t.v : 0, i = {
    mode: "hwb",
    w: (1 - r) * a,
    b: 1 - a
  };
  return t.h !== void 0 && (i.h = t.h), t.alpha !== void 0 && (i.alpha = t.alpha), i;
}
function Ai(e, t) {
  if (!t || t[0] !== "hwb") return;
  const r = { mode: "hwb" }, [, a, i, n, o] = t;
  if (a.type !== s.None) {
    if (a.type === s.Percentage) return;
    r.h = a.value;
  }
  if (i.type !== s.None) {
    if (i.type === s.Hue) return;
    r.w = i.value / 100;
  }
  if (n.type !== s.None) {
    if (n.type === s.Hue) return;
    r.b = n.value / 100;
  }
  return o.type !== s.None && (r.alpha = Math.min(1, Math.max(0, o.type === s.Number ? o.value : o.value / 100))), r;
}
var Ci = {
  mode: "hwb",
  toMode: { rgb: Ti },
  fromMode: { rgb: $i },
  channels: [
    "h",
    "w",
    "b",
    "alpha"
  ],
  ranges: { h: [0, 360] },
  gamut: "rgb",
  parse: [Ai],
  serialize: (e) => `hwb(${e.h !== void 0 ? e.h : "none"} ${e.w !== void 0 ? e.w * 100 + "%" : "none"} ${e.b !== void 0 ? e.b * 100 + "%" : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  interpolate: {
    h: {
      use: h,
      fixup: L
    },
    w: h,
    b: h,
    alpha: {
      use: h,
      fixup: x
    }
  },
  difference: { h: vi },
  average: { h: R }
}, We = 0.1593017578125, Gr = 78.84375, Le = 0.8359375, Re = 18.8515625, He = 18.6875;
function rt(e) {
  if (e < 0) return 0;
  const t = Math.pow(e, 1 / Gr);
  return 1e4 * Math.pow(Math.max(0, t - Le) / (Re - He * t), 1 / We);
}
function at(e) {
  if (e < 0) return 0;
  const t = Math.pow(e / 1e4, We);
  return Math.pow((Le + Re * t) / (1 + He * t), Gr);
}
var it = (e) => Math.max(e / 203, 0), vr = ({ i: e, t, p: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  const i = rt(e + 0.008609037037932761 * t + 0.11102962500302593 * r), n = rt(e - 0.00860903703793275 * t - 0.11102962500302599 * r), o = rt(e + 0.5600313357106791 * t - 0.32062717498731885 * r), l = {
    mode: "xyz65",
    x: it(2.070152218389422 * i - 1.3263473389671556 * n + 0.2066510476294051 * o),
    y: it(0.3647385209748074 * i + 0.680566024947227 * n - 0.0453045459220346 * o),
    z: it(-0.049747207535812 * i - 0.0492609666966138 * n + 1.1880659249923042 * o)
  };
  return a !== void 0 && (l.alpha = a), l;
}, nt = (e = 0) => Math.max(e * 203, 0), mr = ({ x: e, y: t, z: r, alpha: a }) => {
  const i = nt(e), n = nt(t), o = nt(r), l = at(0.3592832590121217 * i + 0.6976051147779502 * n - 0.0358915932320289 * o), c = at(-0.1920808463704995 * i + 1.1004767970374323 * n + 0.0753748658519118 * o), d = at(0.0070797844607477 * i + 0.0748396662186366 * n + 0.8433265453898765 * o), f = {
    mode: "itp",
    i: 0.5 * l + 0.5 * c,
    t: 1.61376953125 * l - 3.323486328125 * c + 1.709716796875 * d,
    p: 4.378173828125 * l - 4.24560546875 * c - 0.132568359375 * d
  };
  return a !== void 0 && (f.alpha = a), f;
}, Ei = {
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
    xyz65: vr,
    rgb: (e) => J(vr(e))
  },
  fromMode: {
    xyz65: mr,
    rgb: (e) => mr(Z(e))
  },
  ranges: {
    i: [0, 0.581],
    t: [-0.369, 0.272],
    p: [-0.164, 0.331]
  },
  interpolate: {
    i: h,
    t: h,
    p: h,
    alpha: {
      use: h,
      fixup: x
    }
  }
}, Ii = 134.03437499999998, Ni = 16295499532821565e-27, ot = (e) => {
  if (e < 0) return 0;
  let t = Math.pow(e / 1e4, We);
  return Math.pow((Le + Re * t) / (1 + He * t), Ii);
}, lt = (e = 0) => Math.max(e * 203, 0), Vr = ({ x: e, y: t, z: r, alpha: a }) => {
  e = lt(e), t = lt(t), r = lt(r);
  let i = 1.15 * e - 0.15 * r, n = 0.66 * t + 0.34 * e, o = ot(0.41478972 * i + 0.579999 * n + 0.014648 * r), l = ot(-0.20151 * i + 1.120649 * n + 0.0531008 * r), c = ot(-0.0166008 * i + 0.2648 * n + 0.6684799 * r), d = (o + l) / 2, f = {
    mode: "jab",
    j: 0.44 * d / (1 - 0.56 * d) - Ni,
    a: 3.524 * o - 4.066708 * l + 0.542708 * c,
    b: 0.199076 * o + 1.096799 * l - 1.295875 * c
  };
  return a !== void 0 && (f.alpha = a), f;
}, Wi = 134.03437499999998, gr = 16295499532821565e-27, st = (e) => {
  if (e < 0) return 0;
  let t = Math.pow(e, 1 / Wi);
  return 1e4 * Math.pow((Le - t) / (He * t - Re), 1 / We);
}, ct = (e) => e / 203, Qr = ({ j: e, a: t, b: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = (e + gr) / (0.44 + 0.56 * (e + gr)), n = st(i + 0.13860504 * t + 0.058047316 * r), o = st(i - 0.13860504 * t - 0.058047316 * r), l = st(i - 0.096019242 * t - 0.8118919 * r), c = {
    mode: "xyz65",
    x: ct(1.661373024652174 * n - 0.914523081304348 * o + 0.23136208173913045 * l),
    y: ct(-0.3250758611844533 * n + 1.571847026732543 * o - 0.21825383453227928 * l),
    z: ct(-0.090982811 * n - 0.31272829 * o + 1.5227666 * l)
  };
  return a !== void 0 && (c.alpha = a), c;
}, ea = (e) => {
  let t = Vr(Z(e));
  return e.r === e.b && e.b === e.g && (t.a = t.b = 0), t;
}, ta = (e) => J(Qr(e)), Li = {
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
    xyz65: Vr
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
    j: h,
    a: h,
    b: h,
    alpha: {
      use: h,
      fixup: x
    }
  }
}, br = ({ j: e, a: t, b: r, alpha: a }) => {
  t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Math.sqrt(t * t + r * r), n = {
    mode: "jch",
    j: e,
    c: i
  };
  return i && (n.h = z(Math.atan2(r, t) * 180 / Math.PI)), a !== void 0 && (n.alpha = a), n;
}, yr = ({ j: e, c: t, h: r, alpha: a }) => {
  r === void 0 && (r = 0);
  let i = {
    mode: "jab",
    j: e,
    a: t ? t * Math.cos(r / 180 * Math.PI) : 0,
    b: t ? t * Math.sin(r / 180 * Math.PI) : 0
  };
  return a !== void 0 && (i.alpha = a), i;
}, Ri = {
  mode: "jch",
  parse: ["--jzczhz"],
  serialize: "--jzczhz",
  toMode: {
    jab: yr,
    rgb: (e) => ta(yr(e))
  },
  fromMode: {
    rgb: (e) => br(ea(e)),
    jab: br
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
      use: h,
      fixup: L
    },
    c: h,
    j: h,
    alpha: {
      use: h,
      fixup: x
    }
  },
  difference: { h: Ee },
  average: { h: R }
}, Oe = Math.pow(29, 3) / Math.pow(3, 3), Wt = Math.pow(6, 3) / Math.pow(29, 3), ht = (e) => Math.pow(e, 3) > Wt ? Math.pow(e, 3) : (116 * e - 16) / Oe, Lt = ({ l: e, a: t, b: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = (e + 16) / 116, n = t / 500 + i, o = i - r / 200, l = {
    mode: "xyz50",
    x: ht(n) * w.X,
    y: ht(i) * w.Y,
    z: ht(o) * w.Z
  };
  return a !== void 0 && (l.alpha = a), l;
}, fe = ({ x: e, y: t, z: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = re({
    r: e * 3.1341359569958707 - t * 1.6173863321612538 - 0.4906619460083532 * r,
    g: e * -0.978795502912089 + t * 1.916254567259524 + 0.03344273116131949 * r,
    b: e * 0.07195537988411677 - t * 0.2289768264158322 + 1.405386058324125 * r
  });
  return a !== void 0 && (i.alpha = a), i;
}, ra = (e) => fe(Lt(e)), pe = (e) => {
  let { r: t, g: r, b: a, alpha: i } = te(e), n = {
    mode: "xyz50",
    x: 0.436065742824811 * t + 0.3851514688337912 * r + 0.14307845442264197 * a,
    y: 0.22249319175623702 * t + 0.7168870538238823 * r + 0.06061979053616537 * a,
    z: 0.013923904500943465 * t + 0.09708128566574634 * r + 0.7140993584005155 * a
  };
  return i !== void 0 && (n.alpha = i), n;
}, dt = (e) => e > Wt ? Math.cbrt(e) : (Oe * e + 16) / 116, Rt = ({ x: e, y: t, z: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = dt(e / w.X), n = dt(t / w.Y), o = dt(r / w.Z), l = {
    mode: "lab",
    l: 116 * n - 16,
    a: 500 * (i - n),
    b: 200 * (n - o)
  };
  return a !== void 0 && (l.alpha = a), l;
}, aa = (e) => {
  let t = Rt(pe(e));
  return e.r === e.b && e.b === e.g && (t.a = t.b = 0), t;
};
function Hi(e, t) {
  if (!t || t[0] !== "lab") return;
  const r = { mode: "lab" }, [, a, i, n, o] = t;
  if (!(a.type === s.Hue || i.type === s.Hue || n.type === s.Hue))
    return a.type !== s.None && (r.l = Math.min(Math.max(0, a.value), 100)), i.type !== s.None && (r.a = i.type === s.Number ? i.value : i.value * 125 / 100), n.type !== s.None && (r.b = n.type === s.Number ? n.value : n.value * 125 / 100), o.type !== s.None && (r.alpha = Math.min(1, Math.max(0, o.type === s.Number ? o.value : o.value / 100))), r;
}
var Ht = {
  mode: "lab",
  toMode: {
    xyz50: Lt,
    rgb: ra
  },
  fromMode: {
    xyz50: Rt,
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
  parse: [Hi],
  serialize: (e) => `lab(${e.l !== void 0 ? e.l : "none"} ${e.a !== void 0 ? e.a : "none"} ${e.b !== void 0 ? e.b : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  interpolate: {
    l: h,
    a: h,
    b: h,
    alpha: {
      use: h,
      fixup: x
    }
  }
}, Oi = {
  ...Ht,
  mode: "lab65",
  parse: ["--lab-d65"],
  serialize: "--lab-d65",
  toMode: {
    xyz65: Fr,
    rgb: Ie
  },
  fromMode: {
    xyz65: jr,
    rgb: Ne
  },
  ranges: {
    l: [0, 100],
    a: [-125, 125],
    b: [-125, 125]
  }
};
function qi(e, t) {
  if (!t || t[0] !== "lch") return;
  const r = { mode: "lch" }, [, a, i, n, o] = t;
  if (a.type !== s.None) {
    if (a.type === s.Hue) return;
    r.l = Math.min(Math.max(0, a.value), 100);
  }
  if (i.type !== s.None && (r.c = Math.max(0, i.type === s.Number ? i.value : i.value * 150 / 100)), n.type !== s.None) {
    if (n.type === s.Percentage) return;
    r.h = n.value;
  }
  return o.type !== s.None && (r.alpha = Math.min(1, Math.max(0, o.type === s.Number ? o.value : o.value / 100))), r;
}
var Ot = {
  mode: "lch",
  toMode: {
    lab: q,
    rgb: (e) => ra(q(e))
  },
  fromMode: {
    rgb: (e) => O(aa(e)),
    lab: O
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
  parse: [qi],
  serialize: (e) => `lch(${e.l !== void 0 ? e.l : "none"} ${e.c !== void 0 ? e.c : "none"} ${e.h !== void 0 ? e.h : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  interpolate: {
    h: {
      use: h,
      fixup: L
    },
    c: h,
    l: h,
    alpha: {
      use: h,
      fixup: x
    }
  },
  difference: { h: Ee },
  average: { h: R }
}, Bi = {
  ...Ot,
  mode: "lch65",
  parse: ["--lch-d65"],
  serialize: "--lch-d65",
  toMode: {
    lab65: (e) => q(e, "lab65"),
    rgb: (e) => Ie(q(e, "lab65"))
  },
  fromMode: {
    rgb: (e) => O(Ne(e), "lch65"),
    lab65: (e) => O(e, "lch65")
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
  return i && (n.h = z(Math.atan2(r, t) * 180 / Math.PI)), a !== void 0 && (n.alpha = a), n;
}, na = ({ l: e, c: t, h: r, alpha: a }) => {
  r === void 0 && (r = 0);
  let i = {
    mode: "luv",
    l: e,
    u: t ? t * Math.cos(r / 180 * Math.PI) : 0,
    v: t ? t * Math.sin(r / 180 * Math.PI) : 0
  };
  return a !== void 0 && (i.alpha = a), i;
}, oa = (e, t, r) => 4 * e / (e + 15 * t + 3 * r), la = (e, t, r) => 9 * t / (e + 15 * t + 3 * r), Di = oa(w.X, w.Y, w.Z), Xi = la(w.X, w.Y, w.Z), Fi = (e) => e <= Wt ? Oe * e : 116 * Math.cbrt(e) - 16, Pt = ({ x: e, y: t, z: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Fi(t / w.Y), n = oa(e, t, r), o = la(e, t, r);
  !isFinite(n) || !isFinite(o) ? i = n = o = 0 : (n = 13 * i * (n - Di), o = 13 * i * (o - Xi));
  let l = {
    mode: "luv",
    l: i,
    u: n,
    v: o
  };
  return a !== void 0 && (l.alpha = a), l;
}, ji = (e, t, r) => 4 * e / (e + 15 * t + 3 * r), Yi = (e, t, r) => 9 * t / (e + 15 * t + 3 * r), Zi = ji(w.X, w.Y, w.Z), Ji = Yi(w.X, w.Y, w.Z), St = ({ l: e, u: t, v: r, alpha: a }) => {
  if (e === void 0 && (e = 0), e === 0) return {
    mode: "xyz50",
    x: 0,
    y: 0,
    z: 0
  };
  t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = t / (13 * e) + Zi, n = r / (13 * e) + Ji, o = w.Y * (e <= 8 ? e / Oe : Math.pow((e + 16) / 116, 3)), l = {
    mode: "xyz50",
    x: o * (9 * i) / (4 * n),
    y: o,
    z: o * (12 - 3 * i - 20 * n) / (4 * n)
  };
  return a !== void 0 && (l.alpha = a), l;
}, Ki = (e) => ia(Pt(pe(e))), Ui = (e) => fe(St(na(e))), Gi = {
  mode: "lchuv",
  toMode: {
    luv: na,
    rgb: Ui
  },
  fromMode: {
    rgb: Ki,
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
      use: h,
      fixup: L
    },
    c: h,
    l: h,
    alpha: {
      use: h,
      fixup: x
    }
  },
  difference: { h: Ee },
  average: { h: R }
}, Vi = {
  ...ee,
  mode: "lrgb",
  toMode: { rgb: re },
  fromMode: { rgb: te },
  parse: ["srgb-linear"],
  serialize: "srgb-linear"
}, Qi = {
  mode: "luv",
  toMode: {
    xyz50: St,
    rgb: (e) => fe(St(e))
  },
  fromMode: {
    xyz50: Pt,
    rgb: (e) => Pt(pe(e))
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
    l: h,
    u: h,
    v: h,
    alpha: {
      use: h,
      fixup: x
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
}, qe = (e) => {
  let t = sa(te(e));
  return e.r === e.b && e.b === e.g && (t.a = t.b = 0), t;
}, ve = ({ l: e, a: t, b: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Math.pow(e + 0.3963377773761749 * t + 0.2158037573099136 * r, 3), n = Math.pow(e - 0.1055613458156586 * t - 0.0638541728258133 * r, 3), o = Math.pow(e - 0.0894841775298119 * t - 1.2914855480194092 * r, 3), l = {
    mode: "lrgb",
    r: 4.076741636075957 * i - 3.3077115392580616 * n + 0.2309699031821044 * o,
    g: -1.2684379732850317 * i + 2.6097573492876887 * n - 0.3413193760026573 * o,
    b: -0.0041960761386756 * i - 0.7034186179359362 * n + 1.7076146940746117 * o
  };
  return a !== void 0 && (l.alpha = a), l;
}, Be = (e) => re(ve(e));
function _t(e) {
  const a = 1.170873786407767;
  return 0.5 * (a * e - 0.206 + Math.sqrt((a * e - 0.206) * (a * e - 0.206) + 4 * 0.03 * a * e));
}
function Pe(e) {
  return (e * e + 0.206 * e) / (1.206 / 1.03 * (e + 0.03));
}
function en(e, t) {
  let r, a, i, n, o, l, c, d;
  -1.88170328 * e - 0.80936493 * t > 1 ? (r = 1.19086277, a = 1.76576728, i = 0.59662641, n = 0.75515197, o = 0.56771245, l = 4.0767416621, c = -3.3077115913, d = 0.2309699292) : 1.81444104 * e - 1.19445276 * t > 1 ? (r = 0.73956515, a = -0.45954404, i = 0.08285427, n = 0.1254107, o = 0.14503204, l = -1.2684380046, c = 2.6097574011, d = -0.3413193965) : (r = 1.35733652, a = -915799e-8, i = -1.1513021, n = -0.50559606, o = 692167e-8, l = -0.0041960863, c = -0.7034186147, d = 1.707614701);
  let f = r + a * e + i * t + n * e * e + o * e * t, u = 0.3963377774 * e + 0.2158037573 * t, v = -0.1055613458 * e - 0.0638541728 * t, m = -0.0894841775 * e - 1.291485548 * t;
  {
    let g = 1 + f * u, y = 1 + f * v, M = 1 + f * m, S = g * g * g, k = y * y * y, A = M * M * M, D = 3 * u * g * g, X = 3 * v * y * y, H = 3 * m * M * M, ae = 6 * u * u * g, ie = 6 * v * v * y, ne = 6 * m * m * M, K = l * S + c * k + d * A, F = l * D + c * X + d * H, oe = l * ae + c * ie + d * ne;
    f = f - K * F / (F * F - 0.5 * K * oe);
  }
  return f;
}
function qt(e, t) {
  let r = en(e, t), a = ve({
    l: 1,
    a: r * e,
    b: r * t
  }), i = Math.cbrt(1 / Math.max(a.r, a.g, a.b));
  return [i, i * r];
}
function tn(e, t, r, a, i, n = null) {
  n || (n = qt(e, t));
  let o;
  if ((r - i) * n[1] - (n[0] - i) * a <= 0) o = n[1] * i / (a * n[0] + n[1] * (i - r));
  else {
    o = n[1] * (i - 1) / (a * (n[0] - 1) + n[1] * (i - r));
    {
      let l = r - i, c = a, d = 0.3963377774 * e + 0.2158037573 * t, f = -0.1055613458 * e - 0.0638541728 * t, u = -0.0894841775 * e - 1.291485548 * t, v = l + c * d, m = l + c * f, g = l + c * u;
      {
        let y = i * (1 - o) + o * r, M = o * a, S = y + M * d, k = y + M * f, A = y + M * u, D = S * S * S, X = k * k * k, H = A * A * A, ae = 3 * v * S * S, ie = 3 * m * k * k, ne = 3 * g * A * A, K = 6 * v * v * S, F = 6 * m * m * k, oe = 6 * g * g * A, rr = 4.0767416621 * D - 3.3077115913 * X + 0.2309699292 * H - 1, Fe = 4.0767416621 * ae - 3.3077115913 * ie + 0.2309699292 * ne, Ca = 4.0767416621 * K - 3.3077115913 * F + 0.2309699292 * oe, ar = Fe / (Fe * Fe - 0.5 * rr * Ca), je = -rr * ar, ir = -1.2684380046 * D + 2.6097574011 * X - 0.3413193965 * H - 1, Ye = -1.2684380046 * ae + 2.6097574011 * ie - 0.3413193965 * ne, Ea = -1.2684380046 * K + 2.6097574011 * F - 0.3413193965 * oe, nr = Ye / (Ye * Ye - 0.5 * ir * Ea), Ze = -ir * nr, or = -0.0041960863 * D - 0.7034186147 * X + 1.707614701 * H - 1, Je = -0.0041960863 * ae - 0.7034186147 * ie + 1.707614701 * ne, Ia = -0.0041960863 * K - 0.7034186147 * F + 1.707614701 * oe, lr = Je / (Je * Je - 0.5 * or * Ia), Ke = -or * lr;
        je = ar >= 0 ? je : 1e6, Ze = nr >= 0 ? Ze : 1e6, Ke = lr >= 0 ? Ke : 1e6, o += Math.min(je, Math.min(Ze, Ke));
      }
    }
  }
  return o;
}
function Bt(e, t, r = null) {
  r || (r = qt(e, t));
  let a = r[0], i = r[1];
  return [i / a, i / (1 - a)];
}
function ca(e, t, r) {
  let a = qt(t, r), i = tn(t, r, e, 1, e, a), n = Bt(t, r, a), o = 0.11516993 + 1 / (7.4477897 + 4.1590124 * r + t * (-2.19557347 + 1.75198401 * r + t * (-2.13704948 - 10.02301043 * r + t * (-4.24894561 + 5.38770819 * r + 4.69891013 * t)))), l = 0.11239642 + 1 / (1.6132032 - 0.68124379 * r + t * (0.40370612 + 0.90148123 * r + t * (-0.27087943 + 0.6122399 * r + t * (299215e-8 - 0.45399568 * r - 0.14661872 * t)))), c = i / Math.min(e * n[0], (1 - e) * n[1]), d = e * o, f = (1 - e) * l, u = 0.9 * c * Math.sqrt(Math.sqrt(1 / (1 / (d * d * d * d) + 1 / (f * f * f * f))));
  return d = e * 0.4, f = (1 - e) * 0.8, [
    Math.sqrt(1 / (1 / (d * d) + 1 / (f * f))),
    u,
    i
  ];
}
function Mr(e) {
  const t = e.l !== void 0 ? e.l : 0, r = e.a !== void 0 ? e.a : 0, a = e.b !== void 0 ? e.b : 0, i = {
    mode: "okhsl",
    l: _t(t)
  };
  e.alpha !== void 0 && (i.alpha = e.alpha);
  let n = Math.sqrt(r * r + a * a);
  if (!n)
    return i.s = 0, i;
  let [o, l, c] = ca(t, r / n, a / n), d;
  if (n < l) {
    let f = 0, u = 0.8 * o, v = 1 - u / l;
    d = (n - f) / (u + v * (n - f)) * 0.8;
  } else {
    let f = l, u = 0.2 * l * l * 1.25 * 1.25 / o, v = 1 - u / (c - l);
    d = 0.8 + 0.2 * ((n - f) / (u + v * (n - f)));
  }
  return d && (i.s = d, i.h = z(Math.atan2(a, r) * 180 / Math.PI)), i;
}
function wr(e) {
  let t = e.h !== void 0 ? e.h : 0, r = e.s !== void 0 ? e.s : 0, a = e.l !== void 0 ? e.l : 0;
  const i = {
    mode: "oklab",
    l: Pe(a)
  };
  if (e.alpha !== void 0 && (i.alpha = e.alpha), !r || a === 1)
    return i.a = i.b = 0, i;
  let n = Math.cos(t / 180 * Math.PI), o = Math.sin(t / 180 * Math.PI), [l, c, d] = ca(i.l, n, o), f, u, v, m;
  r < 0.8 ? (f = 1.25 * r, u = 0, v = 0.8 * l, m = 1 - v / c) : (f = 5 * (r - 0.8), u = c, v = 0.2 * c * c * 1.25 * 1.25 / l, m = 1 - v / (d - c));
  let g = u + f * v / (1 - m * f);
  return i.a = g * n, i.b = g * o, i;
}
var rn = {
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
    oklab: Mr,
    rgb: (e) => Mr(qe(e))
  },
  toMode: {
    oklab: wr,
    rgb: (e) => Be(wr(e))
  }
};
function xr(e) {
  let t = e.l !== void 0 ? e.l : 0, r = e.a !== void 0 ? e.a : 0, a = e.b !== void 0 ? e.b : 0, i = Math.sqrt(r * r + a * a), n = i ? r / i : 1, o = i ? a / i : 1, [l, c] = Bt(n, o), d = 0.5, f = 1 - d / l, u = c / (i + t * c), v = u * t, m = u * i, g = Pe(v), y = m * g / v, M = ve({
    l: g,
    a: n * y,
    b: o * y
  }), S = Math.cbrt(1 / Math.max(M.r, M.g, M.b, 0));
  t = t / S, i = i / S * _t(t) / t, t = _t(t);
  const k = {
    mode: "okhsv",
    s: i ? (d + c) * m / (c * d + c * f * m) : 0,
    v: t ? t / v : 0
  };
  return k.s && (k.h = z(Math.atan2(a, r) * 180 / Math.PI)), e.alpha !== void 0 && (k.alpha = e.alpha), k;
}
function kr(e) {
  const t = { mode: "oklab" };
  e.alpha !== void 0 && (t.alpha = e.alpha);
  const r = e.h !== void 0 ? e.h : 0, a = e.s !== void 0 ? e.s : 0, i = e.v !== void 0 ? e.v : 0, n = Math.cos(r / 180 * Math.PI), o = Math.sin(r / 180 * Math.PI), [l, c] = Bt(n, o), d = 0.5, f = 1 - d / l, u = 1 - a * d / (d + c - c * f * a), v = a * c * d / (d + c - c * f * a), m = Pe(u), g = v * m / u, y = ve({
    l: m,
    a: n * g,
    b: o * g
  }), M = Math.cbrt(1 / Math.max(y.r, y.g, y.b, 0)), S = Pe(i * u), k = v * S / u;
  return t.l = S * M, t.a = k * n * M, t.b = k * o * M, t;
}
var an = {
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
    oklab: xr,
    rgb: (e) => xr(qe(e))
  },
  toMode: {
    oklab: kr,
    rgb: (e) => Be(kr(e))
  }
};
function nn(e, t) {
  if (!t || t[0] !== "oklab") return;
  const r = { mode: "oklab" }, [, a, i, n, o] = t;
  if (!(a.type === s.Hue || i.type === s.Hue || n.type === s.Hue))
    return a.type !== s.None && (r.l = Math.min(Math.max(0, a.type === s.Number ? a.value : a.value / 100), 1)), i.type !== s.None && (r.a = i.type === s.Number ? i.value : i.value * 0.4 / 100), n.type !== s.None && (r.b = n.type === s.Number ? n.value : n.value * 0.4 / 100), o.type !== s.None && (r.alpha = Math.min(1, Math.max(0, o.type === s.Number ? o.value : o.value / 100))), r;
}
var on = {
  ...Ht,
  mode: "oklab",
  toMode: {
    lrgb: ve,
    rgb: Be
  },
  fromMode: {
    lrgb: sa,
    rgb: qe
  },
  ranges: {
    l: [0, 1],
    a: [-0.4, 0.4],
    b: [-0.4, 0.4]
  },
  parse: [nn],
  serialize: (e) => `oklab(${e.l !== void 0 ? e.l : "none"} ${e.a !== void 0 ? e.a : "none"} ${e.b !== void 0 ? e.b : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`
};
function ln(e, t) {
  if (!t || t[0] !== "oklch") return;
  const r = { mode: "oklch" }, [, a, i, n, o] = t;
  if (a.type !== s.None) {
    if (a.type === s.Hue) return;
    r.l = Math.min(Math.max(0, a.type === s.Number ? a.value : a.value / 100), 1);
  }
  if (i.type !== s.None && (r.c = Math.max(0, i.type === s.Number ? i.value : i.value * 0.4 / 100)), n.type !== s.None) {
    if (n.type === s.Percentage) return;
    r.h = n.value;
  }
  return o.type !== s.None && (r.alpha = Math.min(1, Math.max(0, o.type === s.Number ? o.value : o.value / 100))), r;
}
var sn = {
  ...Ot,
  mode: "oklch",
  toMode: {
    oklab: (e) => q(e, "oklab"),
    rgb: (e) => Be(q(e, "oklab"))
  },
  fromMode: {
    rgb: (e) => O(qe(e), "oklch"),
    oklab: (e) => O(e, "oklch")
  },
  parse: [ln],
  serialize: (e) => `oklch(${e.l !== void 0 ? e.l : "none"} ${e.c !== void 0 ? e.c : "none"} ${e.h !== void 0 ? e.h : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  ranges: {
    l: [0, 1],
    c: [0, 0.4],
    h: [0, 360]
  }
}, Pr = (e) => {
  let { r: t, g: r, b: a, alpha: i } = te(e), n = {
    mode: "xyz65",
    x: 0.486570948648216 * t + 0.265667693169093 * r + 0.1982172852343625 * a,
    y: 0.2289745640697487 * t + 0.6917385218365062 * r + 0.079286914093745 * a,
    z: 0 * t + 0.0451133818589026 * r + 1.043944368900976 * a
  };
  return i !== void 0 && (n.alpha = i), n;
}, Sr = ({ x: e, y: t, z: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = re({
    r: e * 2.4934969119414263 - t * 0.9313836179191242 - 0.402710784450717 * r,
    g: e * -0.8294889695615749 + t * 1.7626640603183465 + 0.0236246858419436 * r,
    b: e * 0.0358458302437845 - t * 0.0761723892680418 + 0.9568845240076871 * r
  }, "p3");
  return a !== void 0 && (i.alpha = a), i;
}, cn = {
  ...ee,
  mode: "p3",
  parse: ["display-p3"],
  serialize: "display-p3",
  fromMode: {
    rgb: (e) => Sr(Z(e)),
    xyz65: Sr
  },
  toMode: {
    rgb: (e) => J(Pr(e)),
    xyz65: Pr
  }
}, ut = (e) => {
  let t = Math.abs(e);
  return t >= 1 / 512 ? Math.sign(e) * Math.pow(t, 1 / 1.8) : 16 * e;
}, _r = ({ x: e, y: t, z: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = {
    mode: "prophoto",
    r: ut(e * 1.3457868816471585 - t * 0.2555720873797946 - 0.0511018649755453 * r),
    g: ut(e * -0.5446307051249019 + t * 1.5082477428451466 + 0.0205274474364214 * r),
    b: ut(e * 0 + t * 0 + 1.2119675456389452 * r)
  };
  return a !== void 0 && (i.alpha = a), i;
}, ft = (e = 0) => {
  let t = Math.abs(e);
  return t >= 0.03125 ? Math.sign(e) * Math.pow(t, 1.8) : e / 16;
}, zr = (e) => {
  let t = ft(e.r), r = ft(e.g), a = ft(e.b), i = {
    mode: "xyz50",
    x: 0.7977666449006423 * t + 0.1351812974005331 * r + 0.0313477341283922 * a,
    y: 0.2880748288194013 * t + 0.7118352342418731 * r + 899369387256e-16 * a,
    z: 0 * t + 0 * r + 0.8251046025104602 * a
  };
  return e.alpha !== void 0 && (i.alpha = e.alpha), i;
}, hn = {
  ...ee,
  mode: "prophoto",
  parse: ["prophoto-rgb"],
  serialize: "prophoto-rgb",
  fromMode: {
    xyz50: _r,
    rgb: (e) => _r(pe(e))
  },
  toMode: {
    xyz50: zr,
    rgb: (e) => fe(zr(e))
  }
}, dn = 1.09929682680944, un = 0.018053968510807, pt = (e) => {
  const t = Math.abs(e);
  return t > un ? (Math.sign(e) || 1) * (dn * Math.pow(t, 0.45) - 0.09929682680944008) : 4.5 * e;
}, Tr = ({ x: e, y: t, z: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = {
    mode: "rec2020",
    r: pt(e * 1.7166511879712683 - t * 0.3556707837763925 - 0.2533662813736599 * r),
    g: pt(e * -0.6666843518324893 + t * 1.6164812366349395 + 0.0157685458139111 * r),
    b: pt(e * 0.0176398574453108 - t * 0.0427706132578085 + 0.9421031212354739 * r)
  };
  return a !== void 0 && (i.alpha = a), i;
}, $r = 1.09929682680944, fn = 0.018053968510807, vt = (e = 0) => {
  let t = Math.abs(e);
  return t < fn * 4.5 ? e / 4.5 : (Math.sign(e) || 1) * Math.pow((t + $r - 1) / $r, 1 / 0.45);
}, Ar = (e) => {
  let t = vt(e.r), r = vt(e.g), a = vt(e.b), i = {
    mode: "xyz65",
    x: 0.6369580483012911 * t + 0.1446169035862083 * r + 0.1688809751641721 * a,
    y: 0.262700212011267 * t + 0.6779980715188708 * r + 0.059301716469862 * a,
    z: 0 * t + 0.0280726930490874 * r + 1.0609850577107909 * a
  };
  return e.alpha !== void 0 && (i.alpha = e.alpha), i;
}, pn = {
  ...ee,
  mode: "rec2020",
  fromMode: {
    xyz65: Tr,
    rgb: (e) => Tr(Z(e))
  },
  toMode: {
    xyz65: Ar,
    rgb: (e) => J(Ar(e))
  },
  parse: ["rec2020"],
  serialize: "rec2020"
}, Y = 0.0037930732552754493, ha = Math.cbrt(Y), mt = (e) => Math.cbrt(e) - ha, vn = (e) => {
  const { r: t, g: r, b: a, alpha: i } = te(e), n = mt(0.3 * t + 0.622 * r + 0.078 * a + Y), o = mt(0.23 * t + 0.692 * r + 0.078 * a + Y), l = mt(0.2434226892454782 * t + 0.2047674442449682 * r + 0.5518098665095535 * a + Y), c = {
    mode: "xyb",
    x: (n - o) / 2,
    y: (n + o) / 2,
    b: l - (n + o) / 2
  };
  return i !== void 0 && (c.alpha = i), c;
}, gt = (e) => Math.pow(e + ha, 3), mn = ({ x: e, y: t, b: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  const i = gt(e + t) - Y, n = gt(t - e) - Y, o = gt(r + t) - Y, l = re({
    r: 11.031566904639861 * i - 9.866943908131562 * n - 0.16462299650829934 * o,
    g: -3.2541473810744237 * i + 4.418770377582723 * n - 0.16462299650829934 * o,
    b: -3.6588512867136815 * i + 2.7129230459360922 * n + 1.9459282407775895 * o
  });
  return a !== void 0 && (l.alpha = a), l;
}, gn = {
  mode: "xyb",
  channels: [
    "x",
    "y",
    "b",
    "alpha"
  ],
  parse: ["--xyb"],
  serialize: "--xyb",
  toMode: { rgb: mn },
  fromMode: { rgb: vn },
  ranges: {
    x: [-0.0154, 0.0281],
    y: [0, 0.8453],
    b: [-0.2778, 0.388]
  },
  interpolate: {
    x: h,
    y: h,
    b: h,
    alpha: {
      use: h,
      fixup: x
    }
  }
}, bn = {
  mode: "xyz50",
  parse: ["xyz-d50"],
  serialize: "xyz-d50",
  toMode: {
    rgb: fe,
    lab: Rt
  },
  fromMode: {
    rgb: pe,
    lab: Lt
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
    x: h,
    y: h,
    z: h,
    alpha: {
      use: h,
      fixup: x
    }
  }
}, yn = (e) => {
  let { x: t, y: r, z: a, alpha: i } = e;
  t === void 0 && (t = 0), r === void 0 && (r = 0), a === void 0 && (a = 0);
  let n = {
    mode: "xyz50",
    x: 1.0479298208405488 * t + 0.0229467933410191 * r - 0.0501922295431356 * a,
    y: 0.0296278156881593 * t + 0.990434484573249 * r - 0.0170738250293851 * a,
    z: -0.0092430581525912 * t + 0.0150551448965779 * r + 0.7518742899580008 * a
  };
  return i !== void 0 && (n.alpha = i), n;
}, Mn = (e) => {
  let { x: t, y: r, z: a, alpha: i } = e;
  t === void 0 && (t = 0), r === void 0 && (r = 0), a === void 0 && (a = 0);
  let n = {
    mode: "xyz65",
    x: 0.9554734527042182 * t - 0.0230985368742614 * r + 0.0632593086610217 * a,
    y: -0.0283697069632081 * t + 1.0099954580058226 * r + 0.021041398966943 * a,
    z: 0.0123140016883199 * t - 0.0205076964334779 * r + 1.3303659366080753 * a
  };
  return i !== void 0 && (n.alpha = i), n;
}, wn = {
  mode: "xyz65",
  toMode: {
    rgb: J,
    xyz50: yn
  },
  fromMode: {
    rgb: Z,
    xyz50: Mn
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
    x: h,
    y: h,
    z: h,
    alpha: {
      use: h,
      fixup: x
    }
  }
}, xn = ({ r: e, g: t, b: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  const i = {
    mode: "yiq",
    y: 0.29889531 * e + 0.58662247 * t + 0.11448223 * r,
    i: 0.59597799 * e - 0.2741761 * t - 0.32180189 * r,
    q: 0.21147017 * e - 0.52261711 * t + 0.31114694 * r
  };
  return a !== void 0 && (i.alpha = a), i;
}, kn = ({ y: e, i: t, q: r, alpha: a }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  const i = {
    mode: "rgb",
    r: e + 0.95608445 * t + 0.6208885 * r,
    g: e - 0.27137664 * t - 0.6486059 * r,
    b: e - 1.10561724 * t + 1.70250126 * r
  };
  return a !== void 0 && (i.alpha = a), i;
}, Pn = {
  mode: "yiq",
  toMode: { rgb: kn },
  fromMode: { rgb: xn },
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
    y: h,
    i: h,
    q: h,
    alpha: {
      use: h,
      fixup: x
    }
  }
}, Sn = (e, t) => Math.round(e * (t = Math.pow(10, t))) / t, _n = (e = 4) => (t) => typeof t == "number" ? Sn(t, e) : t, Wo = _n(2), zn = (e) => Math.max(0, Math.min(1, e || 0)), bt = (e) => Math.round(zn(e) * 255), Tn = Nt("rgb"), Lo = Nt("hsl"), $n = (e) => {
  if (e === void 0) return;
  let t = bt(e.r), r = bt(e.g), a = bt(e.b);
  return "#" + (1 << 24 | t << 16 | r << 8 | a).toString(16).slice(1);
}, Dt = (e) => $n(Tn(e)), Ro = b(ci), Ho = b(mi), Oo = b(gi), qo = b(bi), Bo = b(wi), Do = b(Zr), Xo = b(Ur), Fo = b(Ci), jo = b(Ei), Yo = b(Li), Zo = b(Ri), Jo = b(Ht), Ko = b(Oi), Uo = b(Ot), Go = b(Bi), Vo = b(Gi), Qo = b(Vi), el = b(Qi), tl = b(rn), rl = b(an), al = b(on), Se = b(sn), il = b(cn), nl = b(hn), ol = b(pn), ll = b(ee), sl = b(gn), cl = b(bn), hl = b(wn), dl = b(Pn), da = (e, t = "l") => e.sort((r, a) => Math.sign(Se({
  mode: "rgb",
  r: r[0],
  g: r[1],
  b: r[2]
})?.[t] - Se({
  mode: "rgb",
  r: a[0],
  g: a[1],
  b: a[2]
})?.[t]) || 0), Xt = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1], e[2] - t[2]), An = (e, t) => {
  let r = Array.from({ length: t.length }, () => ({
    points: [],
    mean: null
  }));
  return e.forEach((a) => {
    let i = 1e4, n = 0;
    t.forEach((o, l) => {
      const c = Xt(a, o);
      (typeof i > "u" || i > c) && (i = c, n = l);
    }), r[n].points.push(a);
  }), r;
}, Cn = (e) => e?.length > 0 ? e.reduce((t, r) => [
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
], En = (e, t) => {
  let r = da(In(e, t));
  const a = 10;
  for (let i = 0; i < a; i++) {
    const n = An(e, r).map((o) => o.points.length > 0 ? Cn(o.points) : null);
    if (n.every((o, l) => o && Xt(o, r[l]) < 1e-3)) break;
    r = n;
  }
  return r;
}, In = (e, t) => {
  const r = [e[Math.floor(Math.random() * e.length)]];
  for (; r.length < t; ) {
    const a = e.map((c) => Math.min(...r.map((d) => Xt(c, d)))), i = a.reduce((c, d) => c + d, 0), n = a.map((c) => c / i);
    let o = 0;
    const l = Math.random();
    for (let c = 0; c < n.length; c++)
      if (o += n[c], l < o) {
        r.push(e[c]);
        break;
      }
  }
  return r;
}, Nn = 16, yt = 0.125, Wn = async (e) => {
  const t = e instanceof Blob || e instanceof File ? e : await fetch(e)?.then?.((a) => a?.blob?.()), r = await createImageBitmap(t);
  try {
    const a = Math.max(1, Math.round(r.width * yt)), i = Math.max(1, Math.round(r.height * yt)), n = (typeof OffscreenCanvas == "function" ? new OffscreenCanvas(a, i) : Object.assign(document.createElement("canvas"), {
      width: a,
      height: i
    })).getContext("2d");
    n && (n.filter = `blur(${Math.max(1, Math.round(Nn * yt))}px)`, n.drawImage(r, 0, 0, a, i));
    const o = n?.getImageData?.(0, 0, a, i, {
      storageFormat: "float32",
      pixelFormat: "rgba-float32",
      colorSpace: "srgb"
    })?.data;
    if (!o) return [];
    const l = a * i || 0, c = 1 / 255, d = [];
    for (let f = 0; f < l; f++) {
      const u = f * 4;
      d.push(o instanceof Float32Array || o instanceof Float16Array ? [
        o?.[u + 0] || 0,
        o?.[u + 1] || 0,
        o?.[u + 2] || 0
      ] : [
        (o?.[u + 0] || 0) * c,
        (o?.[u + 1] || 0) * c,
        (o?.[u + 2] || 0) * c
      ]);
    }
    return d;
  } finally {
    r.close?.();
  }
}, Ln = async (e) => {
  const t = await Wn(e);
  return da(En(t, 4), "h");
}, Rn = "rs-wallpaper-theme", Hn = "rs-wallpaper-primary", On = "rs-wallpaper-theme-src", Ft = Rn, qn = Hn, Cr = On, jt = 0.52, Bn = 0.025, he = {
  underlying: "#16161a",
  contrast: "#f7f7f8"
}, N = null, Dn = 0.03, Xn = [
  ["--color-primary", "primary"],
  ["--color-secondary", "secondary"],
  ["--color-tertiary", "tertiary"],
  ["--base-color", "primary"],
  ["--wf-md-primary", "primary"],
  ["--wf-md-seed", "primary"],
  ["--primary", "primary"],
  ["--secondary", "secondary"],
  ["--tertiary", "tertiary"]
], Fn = "body, html, .wf-demo-root, ui-window, .view-explorer, [data-view='explorer'], .view-viewer, [data-view='viewer'], .view-settings, [data-view='settings'], .cw-network-view, .cw-network-view-host", ua = () => {
  if (typeof document > "u") return [];
  const e = /* @__PURE__ */ new Set();
  return document.querySelectorAll(Fn).forEach((t) => e.add(t)), [...e];
}, jn = (e, t, r) => Math.min(r, Math.max(t, e)), Er = (e, t, r, a) => Dt({
  mode: "oklch",
  l: e,
  c: t,
  h: r
}) || a, Yn = (e) => {
  const [t, r, a] = e;
  if (![
    t,
    r,
    a
  ].every((o) => Number.isFinite(o))) return null;
  const i = Dt({
    mode: "rgb",
    r: t,
    g: r,
    b: a
  });
  if (!i) return null;
  const n = Se({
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
}, Zn = (e) => Se(e)?.l ?? 0.4, Jn = (e) => e ? {
  shadow: "rgb(0 0 0 / 0.88)",
  glow: "rgb(0 0 0 / 0.45)"
} : {
  shadow: "rgb(255 255 255 / 0.72)",
  glow: "rgb(255 255 255 / 0.35)"
}, Yt = (e) => Number.isFinite(e) && e >= Dn && e <= 1, Kn = (e, t) => {
  if (!e.length && t == null) return { ...he };
  const r = e.map((f) => f.l).sort((f, u) => f - u), a = e.length ? e.reduce((f, u) => f + u.l, 0) / e.length : t, i = r.length ? r[Math.floor(r.length / 2)] : a, n = jn(t != null && Yt(t) ? t : Math.max(a, i), 0.08, 0.94), o = e.length ? [...e].sort((f, u) => f.c - u.c || Math.abs(f.l - n) - Math.abs(u.l - n))[0] : null, l = o ? Math.min(Bn, Math.max(0, o.c * 0.2)) : 0, c = o?.h || 0, d = n < jt;
  return {
    underlying: Er(n, l, c, d ? he.underlying : "#e8e6e2"),
    contrast: Er(d ? 0.93 : 0.16, 8e-3, c, d ? he.contrast : "#141416")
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
    let c = 0, d = 0;
    for (let u = 0; u < l.length; u += 16) {
      if ((l[u + 3] ?? 255) < 16) continue;
      const v = l[u] / 255, m = l[u + 1] / 255, g = l[u + 2] / 255;
      c += 0.2126 * v + 0.7152 * m + 0.0722 * g, d++;
    }
    if (d < 8) return null;
    const f = c / d;
    return Yt(f) ? f : null;
  } catch {
    return null;
  }
}, Gn = (e) => e <= jt ? { ...he } : {
  underlying: "#e8e6e2",
  contrast: "#141416"
}, Vn = (e) => !!(e.underlying && e.contrast), Qn = (e, t) => {
  const r = e.map(Yn).filter(Boolean);
  if (!r.length) return null;
  const a = r.filter((u) => u.l >= 0.18 && u.l <= 0.88 && u.c >= 0.02).sort((u, v) => v.c - u.c || Math.abs(v.l - 0.55) - Math.abs(u.l - 0.55)), i = a.length ? a : [...r].sort((u, v) => v.c - u.c), n = i[0];
  if (!n) return null;
  const o = (u, v) => {
    const m = Math.abs(u - v) % 360;
    return m > 180 ? 360 - m : m;
  }, l = (u) => {
    const v = i.filter((m) => !u.includes(m));
    if (!v.length) {
      const m = u[u.length - 1] ?? n, g = Dt({
        mode: "oklch",
        l: Math.min(0.85, Math.max(0.2, m.l + (u.length === 1 ? -0.12 : 0.1))),
        c: Math.max(0.04, m.c * 0.85),
        h: m.h
      });
      return {
        ...m,
        hex: g || m.hex,
        l: m.l
      };
    }
    return [...v].sort((m, g) => Math.min(...u.map((y) => o(g.h, y.h))) - Math.min(...u.map((y) => o(m.h, y.h))) || g.c - m.c)[0] ?? v[0];
  }, c = l([n]), d = l([n, c]), f = Kn(r, t);
  return {
    primary: n.hex,
    secondary: c.hex,
    tertiary: d.hex,
    ...f
  };
}, fa = () => {
  const e = /* @__PURE__ */ new Set();
  return e.add(document.documentElement), document.querySelectorAll(".env-shell-root, .wf-demo-root, ui-window").forEach((t) => e.add(t)), [...e];
}, eo = () => {
  if (typeof document > "u") return !0;
  const e = String(document.documentElement.dataset.colorSource || "");
  return e ? e === "wallpaper" || e === "speed-dial" || e === "system-wallpaper" : !0;
}, j = (e) => !!Br(e), zt = (e, t = []) => {
  if (typeof document > "u") return;
  const r = Zn(e.underlying) < jt, { shadow: a, glow: i } = Jn(r), n = new Set(fa());
  for (const o of t) n.add(o);
  if (j(e.underlying) && j(e.contrast) && j(a) && j(i)) {
    se("--wallpaper-underlying-color", e.underlying), se("--wallpaper-contrast-color", e.contrast), se("--env-launcher-fg", e.contrast), se("--env-launcher-fg-shadow", a), se("--env-launcher-fg-glow", i);
    for (const o of n)
      E(o, "--wallpaper-underlying-color", e.underlying), E(o, "--wallpaper-contrast-color", e.contrast), E(o, "--env-launcher-fg", e.contrast), E(o, "--env-launcher-fg-shadow", a), E(o, "--env-launcher-fg-glow", i);
    for (const o of ua())
      o.style.setProperty("--wallpaper-underlying-color", e.underlying), o.style.setProperty("--wallpaper-contrast-color", e.contrast), o.style.setProperty("--env-launcher-fg", e.contrast), o.style.setProperty("--env-launcher-fg-shadow", a), o.style.setProperty("--env-launcher-fg-glow", i);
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
}, to = (e) => {
  try {
    const t = _e();
    if (!t) return;
    localStorage.setItem(Ft, JSON.stringify({
      ...t,
      underlying: e.underlying,
      contrast: e.contrast
    }));
  } catch {
  }
}, ro = (e, t = []) => {
  if (!Yt(e))
    return N ? (zt(N, t), N) : { ...he };
  const r = Gn(e);
  return N = r, zt(r, t), to(r), r;
}, ye = (e) => {
  const t = N ? {
    ...e,
    ...N
  } : e;
  try {
    localStorage.setItem(Ft, JSON.stringify(t)), localStorage.setItem(qn, t.primary);
  } catch {
  }
  if (Vn(t) && zt(t), !!eo()) {
    for (const r of fa()) for (const [a, i] of Xn) E(r, a, t[i]);
    if (j(t.primary) && j(t.secondary) && j(t.tertiary)) {
      for (const r of ua())
        E(r, "--color-primary", t.primary), E(r, "--base-color", t.primary), E(r, "--color-secondary", t.secondary), E(r, "--color-tertiary", t.tertiary);
      document.dispatchEvent(new CustomEvent("u2-theme-change", { detail: {
        source: "wallpaper",
        seeds: t
      } }));
    }
  }
}, _e = () => {
  try {
    const e = localStorage.getItem(Ft);
    if (!e) return null;
    const t = JSON.parse(e);
    return !t?.primary || !t?.secondary || !t?.tertiary ? null : t;
  } catch {
    return null;
  }
}, ze = async (e, t) => {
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
  if (a != null && ro(a), !t?.force) try {
    if (localStorage.getItem(Cr) === r) {
      const i = _e();
      if (i)
        return ye(i), N ? {
          ...i,
          ...N
        } : i;
    }
  } catch {
  }
  try {
    const i = await Ln(e), n = Qn(i, a ?? void 0);
    if (!n) return null;
    ye(n);
    try {
      localStorage.setItem(Cr, r);
    } catch {
    }
    return N ? {
      ...n,
      ...N
    } : n;
  } catch (i) {
    console.warn("[fest/image] applyThemeFromWallpaper failed", i);
    const n = _e();
    return n ? (ye(n), n) : null;
  }
}, ao = () => {
  const e = _e();
  return e && ye(e), e;
}, pa = "rs-wallpaper-image", $ = "/assets/wallpaper.jpg", Zt = "/assets/user-wallpaper", va = "cwsp-user-wallpaper", Tt = "idb:rs-wallpaper", io = "cwsp-wallpaper-v1", B = "blobs", Jt = "current", ma = 512e3, _ = null, De = 0, T = () => La?.[Na()] ?? 0, Te = (e) => e === "idb:rs-wallpaper" || e.startsWith("idb:"), ga = (e) => /^blob:/i.test(e) || /^data:/i.test(e) && (!/^data:image\//i.test(e) || e.length > ma), ba = () => {
  if (De += 1, _ && _.startsWith("blob:")) try {
    URL.revokeObjectURL(_);
  } catch {
  }
  _ = null;
}, ya = (e, t) => (t !== De || _ || (_ = URL.createObjectURL(e)), _), Kt = () => new Promise((e, t) => {
  if (typeof indexedDB > "u") {
    t(/* @__PURE__ */ new Error("indexedDB unavailable"));
    return;
  }
  const r = indexedDB.open(io, 1);
  r.onupgradeneeded = () => {
    const a = r.result;
    a.objectStoreNames.contains(B) || a.createObjectStore(B);
  }, r.onsuccess = () => e(r.result), r.onerror = () => t(r.error || /* @__PURE__ */ new Error("IDB open failed"));
}), no = async (e) => {
  const t = await Kt();
  try {
    await new Promise((r, a) => {
      const i = t.transaction(B, "readwrite");
      i.objectStore(B).put(e, Jt), i.oncomplete = () => r(), i.onerror = () => a(i.error || /* @__PURE__ */ new Error("IDB put failed"));
    });
  } finally {
    t.close();
  }
}, Ut = async () => {
  const e = await Kt();
  try {
    return await new Promise((t, r) => {
      const a = e.transaction(B, "readonly").objectStore(B).get(Jt);
      a.onsuccess = () => {
        const i = a.result;
        t(i instanceof Blob ? i : null);
      }, a.onerror = () => r(a.error || /* @__PURE__ */ new Error("IDB get failed"));
    });
  } finally {
    e.close();
  }
}, Ma = async (e) => {
  if (typeof caches > "u" || !(e instanceof Blob) || e.size <= 0) return;
  const t = await caches.open(va), r = e.type && e.type.startsWith("image/") ? e.type : "image/jpeg";
  await t.put(new Request(Zt), new Response(e, { headers: { "Content-Type": r } }));
}, oo = async () => {
  if (!(typeof caches > "u"))
    try {
      await (await caches.open(va)).delete(new Request(Zt));
    } catch {
    }
}, lo = async () => {
  try {
    const e = await Kt();
    try {
      await new Promise((t, r) => {
        const a = e.transaction(B, "readwrite");
        a.objectStore(B).delete(Jt), a.oncomplete = () => t(), a.onerror = () => r(a.error || /* @__PURE__ */ new Error("IDB delete failed"));
      });
    } finally {
      e.close();
    }
  } catch {
  }
}, Xe = () => {
  try {
    const e = localStorage.getItem(pa);
    return e && e.trim() ? e.trim() : $;
  } catch {
    return $;
  }
}, $e = (e) => {
  if (e.startsWith("blob:")) return !1;
  try {
    return localStorage.setItem(pa, e), !0;
  } catch {
    return !1;
  }
}, so = async () => {
  if (_) return _;
  const e = De;
  try {
    const t = await Ut();
    return t ? ya(t, e) : null;
  } catch (t) {
    return console.warn("[fest/image] wallpaper IDB restore failed", t), null;
  }
}, co = (e) => e.startsWith("data:") || e.startsWith("blob:"), wa = async () => {
  if (_) return _;
  const e = Xe();
  if (Te(e) || ga(e)) {
    const t = await so();
    return t ? (Te(e) || $e(Tt), t) : Ct() ? "" : $;
  }
  return Ct() && (!e || e === $) ? "" : e || $;
}, U = null, ho = () => U || (U = (async () => {
  const e = Xe();
  if (Te(e) || ga(e)) {
    const i = await Ut();
    if (!i) return null;
    Ma(i).catch(() => {
    });
    const n = ya(i, De);
    return n ? {
      url: n,
      blob: i
    } : null;
  }
  const t = e || $;
  if (!t || t === $) try {
    if (String(document.documentElement?.dataset?.cwspSku || "").toLowerCase() === "process") return null;
  } catch {
    return null;
  }
  if (!t) return null;
  const r = await fetch(t, {
    cache: "force-cache",
    priority: "high"
  });
  if (!r.ok) return null;
  const a = await r.blob();
  return !a.size || a.type && !a.type.startsWith("image/") ? null : {
    url: t,
    blob: a
  };
})().catch(() => null), U), uo = async (e) => {
  if (!U || !e) return null;
  const t = await U;
  return t && (t.url === e || t.url === e.split("#")[0]) ? t.blob : null;
}, ul = () => Xe(), Ir = (e) => {
  const t = () => {
    const r = T(), a = String(r);
    e.getAttribute("data-orient") !== a && e.setAttribute("data-orient", a), e.getAttribute("orient") !== a && e.setAttribute("orient", a), e.style.setProperty("--orient", a), e.orient = r;
  };
  return t(), Ra(t);
}, fo = () => {
  document.querySelectorAll('[data-app-layer="canvas"] canvas[is="ui-canvas"], [data-app-layer="canvas"] canvas.ui-canvas').forEach((e) => {
    const t = T(), r = String(t);
    e.setAttribute("data-orient", r), e.setAttribute("orient", r), e.style.setProperty("--orient", r);
  });
}, fl = () => {
  wa().then((e) => {
    fo(), Ae(e);
  });
}, V = (e) => {
  getComputedStyle(document.documentElement).getPropertyValue("--color-primary").trim(), e.style.background = "none", e.style.backgroundColor = "transparent";
}, Ae = (e) => {
  const t = document.querySelectorAll('[data-app-layer="canvas"] canvas[is="ui-canvas"], [data-app-layer="canvas"] canvas.ui-canvas'), r = String(T());
  t.forEach((a) => {
    a.setAttribute("data-src", e), a.setAttribute("data-orient", r), a.setAttribute("orient", r), a.style.setProperty("--orient", r);
  });
}, po = async (e) => (await fetch(e)).blob(), vo = async (e) => {
  if (!(e instanceof Blob) || e.size <= 0)
    return yo($), $;
  ba(), _ = URL.createObjectURL(e), Ae(_), ze(e, { force: !0 }).then(() => {
    document.querySelectorAll(".app-canvas__glow").forEach(V);
  });
  try {
    await no(e), $e(Tt), Ma(e).catch(() => {
    });
  } catch (t) {
    console.warn("[fest/image] wallpaper IDB persist failed", t);
    try {
      const r = new FileReader(), a = await new Promise((i, n) => {
        r.onload = () => i(String(r.result || "")), r.onerror = () => n(r.error || /* @__PURE__ */ new Error("read failed")), r.readAsDataURL(e);
      });
      a && !$e(a) && console.warn("[fest/image] wallpaper localStorage persist also failed (quota?)");
    } catch {
    }
  }
  try {
    globalThis.dispatchEvent?.(new CustomEvent("cwsp-wallpaper-change", { detail: {
      pointer: Tt,
      url: _
    } }));
  } catch {
  }
  return _;
}, pl = (e) => {
  const t = e;
  t.replaceChildren(), t.dataset.appLayer = "canvas", t.style.position = "absolute", t.style.inset = "0", t.style.overflow = "hidden", t.style.background = "none", t.style.backgroundColor = "transparent";
  const r = document.createElement("div");
  r.className = "app-canvas__glow", r.style.position = "absolute", r.style.inset = "0", r.style.pointerEvents = "none", r.style.opacity = "0", r.style.background = "none", r.style.backgroundColor = "transparent";
  const a = document.createElement("canvas", { is: "ui-canvas" });
  a.className = "app-canvas__image ui-canvas", a.style.position = "absolute", a.style.inset = "0", a.style.pointerEvents = "none", a.style.inlineSize = "min(100cqi, 100dvi)", a.style.blockSize = "min(100cqb, 100dvb)", a.style.maxInlineSize = "min(100cqi, 100dvi)", a.style.maxBlockSize = "min(100cqb, 100dvb)", a.style.opacity = "1", a.style.mixBlendMode = "normal", a.style.filter = "none", a.style.backdropFilter = "none", a.style.setProperty("dynamic-range-limit", "no-limit"), a.style.setProperty("color-space", tr() || "display-p3"), a.style.setProperty("background-color", "transparent", "important"), a.style.setProperty("opacity", "1", "important"), a.setAttribute("is", "ui-canvas");
  const i = document.createElement("img");
  i.className = "app-canvas__poster", i.alt = "", i.decoding = "async", i.setAttribute("fetchpriority", "high"), i.draggable = !1, i.style.position = "absolute", i.style.inset = "0", i.style.inlineSize = "min(100cqi, 100dvi)", i.style.blockSize = "min(100cqb, 100dvb)", i.style.objectFit = "cover", i.style.objectPosition = "center", i.style.pointerEvents = "none", t.append(a), i.addEventListener("load", () => {
    try {
      document.documentElement.removeAttribute("data-cwsp-wallpaper-poster");
    } catch {
    }
  }, { once: !0 }), i.addEventListener("error", () => {
    i.style.display = "none", i.src.includes("/assets/user-wallpaper") && i.removeAttribute("src");
  }), wo();
  const n = Xe(), o = Te(n) ? Zt : n.startsWith("data:") || n.startsWith("blob:") ? "" : n, l = ho();
  o && !C.has(o) && (a.setAttribute("data-src", o), i.src = o), l.then((d) => {
    if (!(!d || !i.isConnected)) {
      if (d.url.startsWith("blob:")) {
        i.src = d.url, a.setAttribute("data-src", d.url);
        return;
      }
      i.getAttribute("src") || (i.src = d.url);
    }
  });
  const c = Ir(a);
  return xa(a, er()), ao(), V(r), (async () => {
    const d = await wa();
    if (!d || C.has(d)) {
      V(r);
      return;
    }
    a.setAttribute("data-src", d), i.isConnected && (i.src = d), Ir(a);
    const f = d.startsWith("blob:") && await Ut() || d, u = () => {
      ze(f).then(() => V(r));
    }, v = globalThis.requestIdleCallback;
    typeof v == "function" ? v(u, { timeout: 1200 }) : globalThis.setTimeout?.(u, 320);
  })(), {
    root: t,
    canvas: a,
    glow: r,
    disposeOrient: c
  };
}, Gt = "rs-wallpaper-layout", mo = '[data-app-layer="canvas"] canvas[is="ui-canvas"], [data-app-layer="canvas"] canvas.ui-canvas', Vt = (e) => {
  const t = typeof e == "number" ? e : typeof e == "string" ? Number(e.trim().toLowerCase().replace(/x$/, "")) : NaN;
  return Number.isFinite(t) && t > 0 ? t : 1;
}, ue = (e) => {
  const t = typeof e == "string" ? e.trim().toLowerCase() : "";
  if (t === "start" || t === "center" || t === "end") return t;
  if (/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)%$/.test(t)) {
    const r = Number(t.slice(0, -1));
    if (Number.isFinite(r)) return `${Math.max(0, Math.min(100, r))}%`;
  }
  return "center";
}, Nr = (e) => {
  const t = ue(e);
  return t === "start" ? 0 : t === "center" ? 0.5 : t === "end" ? 1 : Number(t.slice(0, -1)) / 100;
}, $t = (e) => ({
  scale: Vt(e?.scale || 1),
  positionX: ue(e?.positionX ?? "center"),
  positionY: ue(e?.positionY ?? "center")
}), At, Qt = {
  scale: "1",
  "position-x": "center",
  "position-y": "center"
}, go = () => {
  try {
    const e = JSON.parse(localStorage.getItem(Gt) ?? "null");
    if (!e || typeof e != "object") return;
    Qt = {
      scale: String(Vt(e.scale)),
      "position-x": ue(e.positionX ?? "center"),
      "position-y": ue(e.positionY ?? "center")
    };
  } catch {
  }
}, bo = () => {
  const e = er();
  Qt = {
    scale: String(e.scale),
    "position-x": e.positionX,
    "position-y": e.positionY
  }, !(typeof document > "u") && document.querySelectorAll(mo).forEach((t) => xa(t, e));
};
go();
var er = () => {
  if (At) return { ...At };
  try {
    return $t(JSON.parse(localStorage.getItem(Gt) ?? "null"));
  } catch {
    return $t();
  }
}, xa = (e, t) => {
  e.setAttribute("scale", String(t.scale)), e.setAttribute("position-x", t.positionX), e.setAttribute("position-y", t.positionY);
}, vl = (e) => {
  const t = $t({
    ...er(),
    ...e
  });
  At = t;
  try {
    localStorage.setItem(Gt, JSON.stringify(t));
  } catch {
  }
  bo();
}, yo = (e) => {
  const t = String(e || "").trim() || $;
  if (co(t) || t.length > ma) {
    (async () => {
      try {
        const r = t.startsWith("blob:") ? await (await fetch(t)).blob() : await po(t);
        await vo(r);
      } catch (r) {
        console.warn("[fest/image] setAppWallpaper inline persist failed", r);
        const a = t.startsWith("blob:") ? $ : t;
        Ae(a), ze(a, { force: !0 }).then(() => {
          document.querySelectorAll(".app-canvas__glow").forEach(V);
        });
      }
    })();
    return;
  }
  lo(), oo(), ba(), $e(t) || console.warn("[fest/image] wallpaper pointer write failed"), Ae(t), ze(t, { force: !0 }).then(() => {
    document.querySelectorAll(".app-canvas__glow").forEach(V);
  });
  try {
    globalThis.dispatchEvent?.(new CustomEvent("cwsp-wallpaper-change", { detail: {
      pointer: t,
      url: t
    } }));
  } catch {
  }
}, ka = /* @__PURE__ */ Symbol.for("image.canvas.blob");
globalThis[ka] ??= /* @__PURE__ */ new WeakMap();
var be = globalThis[ka], Pa = /* @__PURE__ */ Symbol.for("image.canvas.delayed");
globalThis[Pa] ??= /* @__PURE__ */ new Map([]);
var Mo = globalThis[Pa], Sa = /* @__PURE__ */ Symbol.for("image.canvas.scheduler");
globalThis[Sa] ??= Wa();
var ml = globalThis[Sa], _a = /* @__PURE__ */ Symbol.for("image.canvas.failedWallpaperSrc");
globalThis[_a] ??= /* @__PURE__ */ new Set();
var C = globalThis[_a], Ct = () => {
  try {
    if (String(document.documentElement?.dataset?.cwspSku || "").toLowerCase() === "process") return !0;
    const e = String(globalThis.location?.hostname || "").toLowerCase();
    return e === "process.u2re.space" || e === "workcenter.u2re.space" || e === "ai.u2re.space";
  } catch {
    return !1;
  }
}, wo = () => {
  Ct() && C.add($);
}, za = (e) => e?.naturalWidth || e?.width || 1, Ta = (e) => e?.naturalHeight || e?.height || 1;
function tr() {
  return window.matchMedia("(color-gamut: rec2020)").matches ? "rec2020" : window.matchMedia("(color-gamut: p3)").matches ? "display-p3" : (window.matchMedia("(color-gamut: srgb)").matches, "srgb");
}
var xo = (e) => {
  const t = {
    alpha: !0,
    desynchronized: !0,
    powerPreference: "high-performance",
    preserveDrawingBuffer: !0,
    colorSpace: tr() || "display-p3",
    colorType: "float16",
    pixelFormat: "rgba-float16"
  };
  typeof document < "u" && document.documentElement?.dataset?.cwspNativeShell;
  try {
    return e.getContext("2d", t);
  } catch {
    return e.getContext("2d");
  }
}, $a = 1.5707963267948966, gl = (e, t) => {
  Mo.set(e, t);
}, bl = (e, t, r = 1, a, i = 0) => {
  const n = e.canvas;
  e.translate(Math.round(n.width / 2), Math.round(n.height / 2)), e.rotate(Math.round((-i || 0) + (1 - a)) * $a), e.translate(Math.round(-(za(t) / 2) * r), Math.round(-(Ta(t) / 2) * r));
}, ko = (e) => e ? typeof Blob == "function" && e instanceof Blob || typeof File == "function" && e instanceof File || typeof OffscreenCanvas == "function" && e instanceof OffscreenCanvas || typeof ImageBitmap == "function" && e instanceof ImageBitmap || typeof Image == "function" && e instanceof Image ? !0 : typeof e == "object" : !1, Po = (e) => {
  if (!be.has(e) && ko(e)) {
    const t = (() => {
      const a = Math.min(globalThis.devicePixelRatio || 1, 2), i = Math.max(globalThis.screen?.width || 0, globalThis.screen?.height || 0, 800);
      return Math.round(Math.max(16, i * a));
    })(), r = (async () => {
      if (typeof Blob == "function" && e instanceof Blob && e.size > 18e4) try {
        return await createImageBitmap(e, {
          resizeWidth: t,
          resizeQuality: "high"
        });
      } catch {
      }
      return createImageBitmap(e);
    })().catch((a) => {
      throw be.delete(e), a;
    });
    be.set(e, r);
  }
  return be.get(e);
}, Aa = /* @__PURE__ */ Symbol.for("image.canvas.bindCache");
globalThis[Aa] ??= /* @__PURE__ */ new WeakMap();
var Wr = globalThis[Aa], So = (e, t) => {
  const r = Wr.get(t);
  if (typeof r == "function") return r;
  const a = e.bind(t);
  return Wr.set(t, a), a;
}, Lr = () => Promise.race([Ha(), new Promise((e) => requestAnimationFrame(e))]), Et = null;
typeof HTMLCanvasElement < "u" ? Et = class extends HTMLCanvasElement {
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
  #e = [1, 1];
  #t = "";
  #r = "";
  get #a() {
    const t = this.getAttribute("data-orient") ?? this.getAttribute("orient") ?? "0", r = Number.parseInt(t, 10) || T();
    return Number.isFinite(r) ? r : T();
  }
  set #a(t) {
    const r = String(t ?? T());
    this.setAttribute("data-orient", r), this.setAttribute("orient", r);
  }
  attributeChangedCallback(t, r, a) {
    if (t === "data-src") {
      this.#l(a);
      return;
    }
    r !== a && this.#i(this.#r);
  }
  #n = !1;
  #o() {
    const t = this, r = this.parentNode, a = () => {
      const i = this.#e;
      try {
        this.#a = T();
      } catch {
      }
      this.#e = [Math.min(Math.min(Math.max(this.clientWidth || r?.clientWidth || 1, 1), r?.clientWidth || 1) * (this.currentCSSZoom || 1), Math.min(screen?.width, globalThis?.screen?.availWidth || screen?.width) || 1) * (devicePixelRatio || 1), Math.min(Math.min(Math.max(this.clientHeight || r?.clientHeight || 1, 1), r?.clientHeight || 1) * (this.currentCSSZoom || 1), Math.min(screen?.height, globalThis?.screen?.availHeight || screen?.height) || 1) * (devicePixelRatio || 1)], (i?.[0] != this.#e[0] || i?.[1] != this.#e[1]) && this.#i(this.#r);
    };
    try {
      this.inert = !0, this.style.objectFit = "cover", this.style.objectPosition = "center", this.classList.contains("u-canvas") || this.classList.add("u-canvas"), this.classList.contains("u2-canvas") || this.classList.add("u2-canvas"), this.classList.contains("ui-canvas") || this.classList.add("ui-canvas"), this.style.setProperty("inline-size", "min(100cqi, 100dvi)"), this.style.setProperty("block-size", "min(100cqb, 100dvb)"), this.style.setProperty("max-inline-size", "min(100cqi, 100dvi)"), this.style.setProperty("max-block-size", "min(100cqb, 100dvb)"), this.style.setProperty("dynamic-range-limit", "no-limit"), this.style.setProperty("color-space", tr() || "display-p3"), this.style.setProperty("background-color", "transparent", "important"), this.style.setProperty("opacity", "1", "important"), this.style.setProperty("image-rendering", "auto", "important"), this.style.setProperty("filter", "none"), this.style.setProperty("backdrop-filter", "none"), this.style.setProperty("mix-blend-mode", "normal"), this.style.setProperty("background-blend-mode", "normal"), this.style.setProperty("isolation", "isolate");
    } catch {
    }
    try {
      this.#a = T();
    } catch {
    }
    if (!this.#n) {
      Lr?.()?.then?.(() => {
        this.isConnected && a();
      }), this.#e = [Math.min(Math.min(Math.max(this.clientWidth || r?.clientWidth || 1, 1), r?.clientWidth || 1) * (this.currentCSSZoom || 1), Math.min(screen?.width, globalThis?.screen?.availWidth || screen?.width) || 1) * (devicePixelRatio || 1), Math.min(Math.min(Math.max(this.clientHeight || r?.clientHeight || 1, 1), r?.clientHeight || 1) * (this.currentCSSZoom || 1), Math.min(screen?.height, globalThis?.screen?.availHeight || screen?.height) || 1) * (devicePixelRatio || 1)], this.ctx = xo(t);
      try {
        this.ctx?.configureHighDynamicRange?.({ mode: "extended" }), t?.configureHighDynamicRange?.({ mode: "extended" });
      } catch {
      }
      a();
      try {
        new ResizeObserver((i) => {
          for (const n of i) {
            const o = n?.devicePixelContentBoxSize?.[0] ?? n?.contentBoxSize?.[0];
            if (o) {
              const l = this.#e, c = n?.devicePixelContentBoxSize?.[0] ? 1 : devicePixelRatio || 1;
              this.#e = [Math.max(o.inlineSize * c || this.width, 1), Math.max(o.blockSize * c || this.height, 1)], this.#a = T(), (l?.[0] != this.#e[0] || l?.[1] != this.#e[1]) && this.#i(this.#r);
            }
          }
        }).observe(this, { box: "device-pixel-content-box" });
      } catch (i) {
        console.warn("[ui-canvas] ResizeObserver unavailable:", i);
      }
      this.#n = !0;
    }
    this.#l(this.#t = this.dataset.src || this.#t), this.#a = T(), this.image && this.#i(this.#r);
  }
  adoptedCallback() {
    this.#o(), this.image && this.#i(this.#r || this.#t);
  }
  connectedCallback() {
    this.#o(), this.image && this.#i(this.#r || this.#t);
  }
  constructor() {
    super();
  }
  async $useImageAsSource(t, r) {
    r ||= this.#t;
    const a = typeof ImageBitmap == "function" && t instanceof ImageBitmap ? t : await Po(t).catch(console.warn.bind(console));
    return a && r == this.#t && (this.image = a, this.#i(r)), t;
  }
  $renderPass(t) {
    const r = this, a = this.ctx, i = this.image;
    if (i && a && (t == null || t == this.#t || t == this.#r)) {
      t && (this.#r = t), this.width != this.#e[0] && (this.width = this.#e[0]), this.height != this.#e[1] && (this.height = this.#e[1]), this.style.aspectRatio = `${this.width || 1} / ${this.height || 1}`, ((this.#a ?? T()) || 0) % 2;
      const n = za(i), o = Ta(i), l = Math.round(1 - (n <= o ? 1 : 0) - (this.#a ?? T())), c = Math.abs(l % 2) === 1, d = c ? o : n, f = c ? n : o, u = Math.max(r.width / d, r.height / f), v = (H) => this.getAttribute(H) ?? Qt[H], m = u * Vt(v("scale")), g = n * m, y = o * m;
      if (!Number.isFinite(g) || !Number.isFinite(y)) return;
      const M = c ? y : g, S = c ? g : y, k = Nr(v("position-x")), A = Nr(v("position-y")), D = (r.width - M) * k, X = (r.height - S) * A;
      a.save();
      try {
        a.clearRect(0, 0, r.width, r.height), a.translate(D + M / 2, X + S / 2), a.rotate(l * $a), a.imageSmoothingEnabled = !0, a.imageSmoothingQuality = "high", a.drawImage(i, -g / 2, -y / 2, g, y);
      } finally {
        a.restore();
      }
    }
  }
  #l(t) {
    const r = t || this.#t;
    return this.#t = r, !r || typeof r != "string" || C.has(r) ? Promise.resolve() : r.startsWith("data:") && !/^data:image\//i.test(r) ? (C.add(r), Promise.resolve()) : uo(r).then((a) => a && r === this.#t ? this.$useImageAsSource(a, r)?.catch?.(() => {
      C.add(r);
    }) : fetch(r, {
      cache: "force-cache",
      mode: "same-origin",
      priority: "high"
    })?.then?.(async (i) => {
      if (!i.ok) {
        C.add(r);
        return;
      }
      const n = await i.blob();
      if (!n?.size || n.type && !n.type.startsWith("image/")) {
        C.add(r);
        return;
      }
      return this.$useImageAsSource(n, r)?.catch?.(() => {
        C.add(r);
      });
    })?.catch?.(() => {
      C.add(r);
    }));
  }
  #i(t) {
    const r = this.ctx;
    this.image && r && (t == null || t == this.#t || t == this.#r) && Lr?.()?.then?.(() => So(this.$renderPass, this)(t));
  }
} : Et = class {
  constructor() {
  }
  $renderPass(t) {
  }
  $useImageAsSource(t, r) {
    return t;
  }
  #e(t) {
    return Promise.resolve();
  }
  #t(t) {
  }
  #r = T();
  #a = "";
  #n = "";
  #o = [1, 1];
  ctx = null;
  image = null;
};
var _o = () => {
  const e = globalThis.customElements;
  if (!(!e || typeof e.define != "function"))
    try {
      if (typeof e.get == "function" && e.get("ui-canvas")) return;
      e.define("ui-canvas", Et, { extends: "canvas" });
    } catch {
    }
};
_o();
export {
  Et as UICanvas,
  va as USER_WALLPAPER_CACHE,
  Zt as USER_WALLPAPER_PATH,
  Tt as WALLPAPER_IDB_MARKER,
  Hn as WALLPAPER_PRIMARY_STORAGE_KEY,
  On as WALLPAPER_THEME_SRC_STORAGE_KEY,
  Rn as WALLPAPER_THEME_STORAGE_KEY,
  ze as applyThemeFromWallpaper,
  ro as applyWallpaperPaperFromLuma,
  zt as applyWallpaperPaperTokens,
  ye as applyWallpaperThemeSeeds,
  Wr as bindCache,
  be as blobImageMap,
  gl as callByFrame,
  bl as cover,
  Po as createImageBitmapCache,
  Mo as delayed,
  Gn as deriveWallpaperPaperTokensFromLuma,
  Ao as electronAPI,
  C as failedWallpaperSrc,
  er as getAppWallpaperLayout,
  Ln as getDominantColors,
  ul as getWallpaperStoragePointer,
  pl as initializeAppCanvasLayer,
  _e as loadCachedWallpaperTheme,
  Co as qualityMode,
  Qn as rankWallpaperSeeds,
  fl as refreshAppWallpaperPaint,
  se as registerColorProperty,
  wa as resolveAppWallpaperUrl,
  ao as restoreWallpaperThemeCache,
  ml as schedulerRf,
  yo as setAppWallpaper,
  vo as setAppWallpaperFromBlob,
  vl as setAppWallpaperLayout,
  fo as syncAppWallpaperOrient,
  Ir as syncCanvasOrient,
  bo as syncWallpaperLayoutAttrs,
  fa as themeHosts,
  ho as warmAppWallpaper
};

//# sourceMappingURL=image.js.map